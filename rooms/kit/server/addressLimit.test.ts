import { describe, expect, it } from 'vitest'
import { addressKey, limitByAddress, limitRooms, type AddressLimiter } from './addressLimit'

const req = (ip: string | null, path = '/parties/main/ABCD') =>
  new Request(`https://game.example${path}`, { headers: ip === null ? {} : { 'cf-connecting-ip': ip } })

/** A fake Cloudflare limiter: allows `allow` calls per key, remembers the keys it was asked about. */
function fakeLimiter(allow: number): AddressLimiter & { keys: string[] } {
  const seen = new Map<string, number>()
  const keys: string[] = []
  return {
    keys,
    async limit({ key }) {
      keys.push(key)
      const n = (seen.get(key) ?? 0) + 1
      seen.set(key, n)
      return { success: n <= allow }
    },
  }
}

describe('addressKey', () => {
  it('keeps a public IPv4 address whole', () => {
    expect(addressKey(req('203.0.113.7'))).toBe('203.0.113.7')
  })
  it('counts IPv6 by its /64 (one home or phone gets a whole /64, so the last half is free to change)', () => {
    expect(addressKey(req('2001:db8:aa:bb:1:2:3:4'))).toBe('2001:db8:aa:bb::/64')
    expect(addressKey(req('2001:db8:aa:bb:ffff::9'))).toBe('2001:db8:aa:bb::/64')
    expect(addressKey(req('2001:DB8:AA:BB::1'))).toBe('2001:db8:aa:bb::/64')
    // :: inside the first half
    expect(addressKey(req('2001:db8::1'))).toBe('2001:db8:0:0::/64')
  })
  it('reads an IPv4 address written as IPv6', () => {
    expect(addressKey(req('::ffff:203.0.113.7'))).toBe('203.0.113.7')
  })
  it('no address, or a local / home-network one (wrangler dev, e2e, a phone on the Wi-Fi) → not limited', () => {
    for (const ip of [null, '', '127.0.0.1', '::1', '10.0.0.5', '192.168.1.20', '172.16.0.1', '172.31.255.1', 'fd00::1', 'fe80::1', '::ffff:127.0.0.1', 'not an address'])
      expect(addressKey(req(ip)), String(ip)).toBeNull()
    expect(addressKey(req('172.32.0.1'))).toBe('172.32.0.1') // just outside 172.16/12
  })
})

describe('limitByAddress', () => {
  it('lets the first ones through, then answers 429 with Retry-After', async () => {
    const limiter = fakeLimiter(2)
    expect(await limitByAddress(req('203.0.113.7'), limiter, 'rooms')).toBeNull()
    expect(await limitByAddress(req('203.0.113.7'), limiter, 'rooms')).toBeNull()
    const refused = await limitByAddress(req('203.0.113.7'), limiter, 'rooms')
    expect(refused?.status).toBe(429)
    expect(refused?.headers.get('retry-after')).toBe('60')
    expect(limiter.keys[0]).toBe('rooms:203.0.113.7')
  })
  it('each address has its own count', async () => {
    const limiter = fakeLimiter(1)
    expect(await limitByAddress(req('203.0.113.7'), limiter, 'rooms')).toBeNull()
    expect(await limitByAddress(req('198.51.100.1'), limiter, 'rooms')).toBeNull()
  })
  it('no limiter (a game without the wrangler.json setting yet) or no address → never refuses', async () => {
    expect(await limitByAddress(req('203.0.113.7'), undefined, 'rooms')).toBeNull()
    const limiter = fakeLimiter(0)
    expect(await limitByAddress(req('127.0.0.1'), limiter, 'rooms')).toBeNull()
    expect(limiter.keys).toEqual([])
  })
  it('a limiter that breaks lets the player in (a Cloudflare hiccup must not lock everyone out)', async () => {
    const broken: AddressLimiter = { limit: async () => { throw new Error('down') } }
    expect(await limitByAddress(req('203.0.113.7'), broken, 'rooms')).toBeNull()
  })
  it('extra headers ride on the refusal (CORS for a page on another site)', async () => {
    const refused = await limitByAddress(req('203.0.113.7'), fakeLimiter(0), 'words', { 'Access-Control-Allow-Origin': '*' })
    expect(refused?.headers.get('access-control-allow-origin')).toBe('*')
  })
})

describe('limitRooms', () => {
  it('limits only room addresses, through env.ROOMS_LIMIT', async () => {
    const limiter = fakeLimiter(0)
    const env = { ROOMS_LIMIT: limiter }
    expect((await limitRooms(req('203.0.113.7', '/parties/main/ABCD'), env))?.status).toBe(429)
    expect(await limitRooms(req('203.0.113.7', '/health'), env)).toBeNull()
    expect(await limitRooms(req('203.0.113.7', '/words/submit'), env)).toBeNull()
    expect(limiter.keys).toEqual(['rooms:203.0.113.7'])
  })
  it('a binding that is not a limiter is ignored, not called', async () => {
    expect(await limitRooms(req('203.0.113.7'), { ROOMS_LIMIT: 'oops' })).toBeNull()
    expect(await limitRooms(req('203.0.113.7'), {})).toBeNull()
  })
})
