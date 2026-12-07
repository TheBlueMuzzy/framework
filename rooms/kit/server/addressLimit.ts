// A LIMIT PER ADDRESS — the front door refuses one address that knocks too often (0.16.0, security pass 2026-12-07).
// A script making room after room (room-code squatting, the free plan's daily writes) or flooding a form
// (Glyphtender's /words/submit) is stopped before it reaches a room. A real player opens a handful of connections a minute.
//
//   // party/worker.ts — in fetch(), after /health:
//   const limited = await limitRooms(request, env)
//   if (limited) return limited
//
//   // wrangler.json — Cloudflare's own rate-limit setting (no storage, no migration; the installer prints it):
//   "ratelimits": [{ "name": "ROOMS_LIMIT", "namespace_id": "<a number only this game uses>", "simple": { "limit": 30, "period": 60 } }]
//
// How many and how long live in wrangler.json, the one place Cloudflare reads them (period: 10 or 60 s only).
// Cloudflare's count is per location and approximate (https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/):
// it stops a flood, it is not exact accounting. It is keyed by address because there are no accounts; IPv6 by its /64,
// since one home or phone is handed a whole /64 and can change the rest at will.
// No setting yet, no address, or a local / home-network address (wrangler dev, e2e, a phone on the Wi-Fi) → never refused.

/** Cloudflare's rate-limit binding, as much of it as we use (a fake in tests). */
export interface AddressLimiter {
  limit(options: { key: string }): Promise<{ success: boolean }>
}

/** The binding name in wrangler.json that limitRooms() reads. */
export const ROOMS_LIMIT_BINDING = 'ROOMS_LIMIT'

const RETRY_AFTER_SECONDS = '60' // tuning-ok: the longest window Cloudflare offers; a refused client may try again then

function ipv4Key(ip: string): string | null {
  const parts = ip.split('.')
  if (parts.length !== 4 || parts.some((p) => !/^\d{1,3}$/.test(p) || Number(p) > 255)) return null
  const [a, b] = parts.map(Number)
  // local + home-network ranges: never seen from the internet, always seen in local tests
  if (a === 127 || a === 10 || a === 0 || (a === 192 && b === 168) || (a === 172 && b >= 16 && b <= 31) || (a === 169 && b === 254)) return null
  return parts.map(Number).join('.')
}

function ipv6Key(ip: string): string | null {
  const lower = ip.toLowerCase()
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(lower)
  if (mapped) return ipv4Key(mapped[1])
  if (!/^[0-9a-f:]+$/.test(lower) || !lower.includes(':')) return null
  const halves = lower.split('::')
  if (halves.length > 2) return null
  const head = halves[0] ? halves[0].split(':') : []
  const tail = halves.length === 2 && halves[1] ? halves[1].split(':') : []
  const missing = 8 - head.length - tail.length
  if (halves.length === 1 ? head.length !== 8 : missing < 1) return null
  const groups = [...head, ...Array(halves.length === 2 ? missing : 0).fill('0'), ...tail]
  if (groups.some((g) => !/^[0-9a-f]{1,4}$/.test(g))) return null
  const first = parseInt(groups[0], 16)
  // ::1 (loopback), :: , fc00::/7 (home network), fe80::/10 (link-local)
  if (groups.every((g, i) => parseInt(g, 16) === (i === 7 ? 1 : 0)) || groups.every((g) => parseInt(g, 16) === 0)) return null
  if ((first & 0xfe00) === 0xfc00 || (first & 0xffc0) === 0xfe80) return null
  return `${groups.slice(0, 4).map((g) => parseInt(g, 16).toString(16)).join(':')}::/64`
}

/** Who is knocking, as a counting key: the public IPv4 address, or the IPv6 /64. null = don't limit (see the top). */
export function addressKey(request: Request): string | null {
  const ip = (request.headers.get('cf-connecting-ip') ?? '').trim()
  if (!ip) return null
  return ip.includes(':') ? ipv6Key(ip) : ipv4Key(ip)
}

const isLimiter = (value: unknown): value is AddressLimiter =>
  Boolean(value) && typeof (value as AddressLimiter).limit === 'function'

/** 429 once this address has used up `bucket`'s allowance, else null (carry on). Fails open: a limiter that throws lets it in. */
export async function limitByAddress(
  request: Request,
  limiter: unknown,
  bucket: string,
  headers: Record<string, string> = {},
): Promise<Response | null> {
  if (!isLimiter(limiter)) return null
  const key = addressKey(request)
  if (!key) return null
  let allowed = true
  try { allowed = (await limiter.limit({ key: `${bucket}:${key}` })).success } catch { allowed = true }
  if (allowed) return null
  return new Response(JSON.stringify({ ok: false, code: 'too-many' }), {
    status: 429,
    headers: { 'content-type': 'application/json', 'retry-after': RETRY_AFTER_SECONDS, ...headers },
  })
}

/** The rooms' limit: every request to a room address (/parties/…: each new connection, so each new room) counts. */
export function limitRooms(request: Request, env: Record<string, unknown>): Promise<Response | null> {
  if (!new URL(request.url).pathname.startsWith('/parties/')) return Promise.resolve(null)
  return limitByAddress(request, env[ROOMS_LIMIT_BINDING], 'rooms')
}
