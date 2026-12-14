# Game Framework — Roadmap
Release target: none — a library; each milestone releases on its own (latest v0.32.0, 2026-10-27)

## v0.1 — Game UI kit  ✅ released (prototype) 2026-09-28
Goal: any game can get good-looking, standard menus, settings, dialogs and HUD in one of 5 styles, built passively by the `game-ui` skill. Design: `design/ui-kit.md`.
- ✅ F01 🧱 Parts + style engine — must:prototype · sprint 1
  what: 5 layout boxes (Screen, Panel, Stack, Row, Grid), the controls, style.json → CSS variables at runtime, accessibility floor, preset test
- ✅ F02 🎮 5 style presets (Clean, Cozy, Cartoon, Pixel, Neon) — must:prototype · needs: F01 · sprint 1
  why: one structure, many skins → every game looks finished from day one → less look-and-feel back-and-forth
- ✅ F03 🧱 Screen stack + transitions — must:prototype · needs: F01 · sprint 1
- ✅ F04 🎮 Built screens: menu, list-driven settings, pause, dialogs, loading, flow/results, lobby, HUD frame + pieces — must:prototype · needs: F01, F03 · sprint 2
- ✅ F05 🔧 Gallery app (every catalog entry × every preset; phone + desktop screenshots; style switcher) — must:prototype · needs: F01, ~F04 · sprint 2
- ✅ F06 🧱 `game-ui` skill + recipe catalog + wiring into /develop and /define — must:prototype · needs: F04, F05 · sprint 3
- ✅ F07 ❓ Try it: pick a game + a real screen to rebuild; adjust from what we learn — needs: F06 · sprint 3

```mermaid
flowchart LR
  F01[✅ F01 Parts + style engine] --> F02[✅ F02 5 presets]
  F01 --> F03[✅ F03 Screen stack]
  F01 --> F04[✅ F04 Built screens]
  F03 --> F04
  F01 --> F05[✅ F05 Gallery]
  F04 -.working.-> F05
  F04 --> F06[✅ F06 game-ui skill]
  F05 --> F06
  F06 --> F07[✅ F07 Try it on a game]
```

## v0.2 — Dev Kit module + kit pass  ✅ released (prototype) 2026-09-29
Goal: every web game gets the in-game Dev Kit (` key) from the framework, and the UI kit closes the gaps Roll Better found.
- ✅ F08 🧱 Dev Kit module (`devkit/`: panel, Save/Copy for Claude, release switch, colour tab, game-tab API, installer, release check) — must:prototype · sprint 4
  why: every game gets the same tuning tools on day one → taste calls happen by eye in the game, not by description
- ✅ F09 🔧 Roll Better on the framework Dev Kit (table felt becomes its game tab) — must:prototype · needs: F08 · sprint 4
- ✅ F10 ✨ Kit pass 0.2: MainMenu item list, Results dim, toast placement, Bar width, PlayerChip xs, pinned-part scale helper, check-ui scans game CSS — must:prototype · sprint 4
- ✅ F11 🔧 Roll Better on kit 0.2 (remove its stitches) — must:prototype · needs: F10 · sprint 4

```mermaid
flowchart LR
  F08[✅ F08 Dev Kit module] --> F09[✅ F09 Roll Better Dev Kit]
  F10[✅ F10 Kit pass 0.2] --> F11[✅ F11 Roll Better kit 0.2]
```

## v0.3 — Rooms, Dev Kit 0.5, kit 0.2.15  ✅ released 2026-10-03 (v0.3.0 → v0.3.1, built through Glyphtender)
Shipped while Glyphtender used them (backfilled 2026-10-04): **Rooms** module (online rooms, seats, rejoin, bot takeover, per-player views — harvested from Roll Better, proven in Glyphtender) · **Dev Kit 0.3–0.5** (snapshots, bug capture, screen previews, search + sections) · **UI kit 0.2.3–0.2.15** (screen stack, carousel that loops, cards that breathe, no orphans, PlayerChip floatUps…).

## v0.4 — The Table  (proven by Glyphtender v0.6)  ✅ released 2026-10-04
Goal: the foundation every board/tabletop game stands on — Game core + events, Turns & flow, Zones & pieces, drag referee, Hand view, seats & per-seat views — built for online play and AI (local and online). Design: `design/table.md`. Each feature is built here first and switched on in Glyphtender the same sprint (its F29–F36); Roll Better is the second-game proof after.
- ✅ F12 🧱 Game core: rules contract (setup, legalActions, check, apply → state + events, isOver, viewFor), replayable move record, fast mode, seeded random — must:prototype · needs: Glyphtender F29 (golden games) · built in table/ (kit 0.1.0), switched over in Glyphtender sprint 09
- ✅ F13 🧱 Event stream: events with visibility; listeners for screen, sound, stats, achievements, online replay — must:prototype · needs: F12
- ✅ F14 🧱 Turns & flow: stack of named levels, who may act (one · some/all · everyone), order list from the rules, ends-when, response windows; presets — must:prototype · needs: F12
- ✅ F15 🧱 Zones & pieces: zones (nesting, inherited owner/visibility), pieces with stable ids, owner field, shared vs local states, accepts by kind — must:prototype · needs: F12
- ✅ F16 🧱 Drag referee: one acceptance answer → glow, piece reaction, nope, cursor; phones show valid zones on pick-up; server re-check — must:prototype · needs: F14, F15
- ✅ F17 🧱 Hand view: zone layouts with presets (rack first; fan later) — must:prototype · needs: F16
- ✅ F18 🧱 Seats & per-seat views: one seat model (human/bot, local/online), viewer seat for pass-and-play, per-seat views + per-seat events in Rooms (replaces broadcast-to-all), leak tests — must:prototype · needs: F13, F15
```mermaid
flowchart LR
  F12[F12 Game core] --> F13[F13 Events]
  F12 --> F14[F14 Turns & flow]
  F12 --> F15[F15 Zones & pieces]
  F14 --> F16[F16 Drag referee]
  F15 --> F16
  F16 --> F17[F17 Hand view]
  F13 --> F18[F18 Seats & views]
  F15 --> F18
```

## v0.5 — The AI  (proven by Glyphtender beta, its v0.7)  ✅ released 2026-10-23 (v0.12.0)
Goal: any turn-based game can put a fair, human-feeling AI in any seat — local or online — with personalities Muzzy tunes in the Dev Kit and proves by watching behaviour across hundreds of games. Design: `design/ai.md`. Built here first and switched on in Glyphtender the same sprint (its F38–F47).
- ✅ F19 🧱 Brain: personality + skill data, see (view only) → imagine hidden → readings → mood shifts → goal roll → candidates → score (main goal + nudge) → choose like a person → explain note; seeded; game plug shape — must:beta · needs: F12, F18 · Glyphtender sprint 14 · built 2026-10-04 (ai kit 0.1.0)
- ✅ F20 🧱 Fuzzy beliefs: estimates with confidence that decays / rises from the seat's own events; drift; rebuilt from events (rejoin-safe) — must:beta · needs: F19, F13 · built 2026-10-04 (stateless beliefs.ts)
- ✅ F21 🧱 Pace + background thinking: Web Worker runner, time budget, think-time + speed presets (Slow · Normal · Fast · Instant), server runner inside the room — must:beta · needs: F19
- ✅ F107 🧱 Emotes (Muzzy 2026-10-05: "players send predefined messages (MTG Arena / Hearthstone style); the AI module plugs in its triggers + frequency"): a framework module — a short preset phrase set in content/, a picker, a speech bubble by the seat (UI kit part), mute per opponent, a spam limit, online through the rooms server — the base AI banter speaks through (Muzzy 2026-10-23: "Emotes first") — must:beta · needs: F13 · sprint 26
- ✅ F22 🧱 Banter: moments from events → line picker (chattiness, cooldown, no repeats), spoken through the emote module (its bubble, its mute) — must:beta · needs: F19, F13, F107
- ✅ F23 🔧 Dev Kit AI tab: personality editor (range sliders, goal order, nudge, shifts, skill, bio/banter) saving to content/ai/, and "watch a game" with decision notes + belief meters — must:beta · needs: F19, ~F20 · built 2026-10-04 (Dev Kit 0.6.0, devkit/kit/ai: game plugs in with aiTab(DevKitAi): files as data + validate / watch / runCheck callbacks; Run check opens the F24 report; first game: Glyphtender F41). Not yet: banter lines, pace.json, pause/step in Watch
  why: Muzzy tunes personalities by eye in the game, not by description
- ✅ F24 🔧 Arena + Personality Check: N AI-vs-AI games (Node + Dev Kit), behaviour meters, feel targets green/red, tell-apart grid, win-rate grid, skill ladder, report page — must:beta · needs: F19, ~F21 · sprint 26 (ai 0.3.0 arena + npm run ai:arena, Dev Kit 0.23.0 Run check in a worker)
  why: proves a personality *feels* like itself (behaviour), not just that its numbers are set
- ✅ F25 🔧 "What wins?" report: which situations predict winning, from self-play — should · needs: F24
- ✅ F26 🔧 Auto-tuner: suggests slider values that hit a personality's feel targets — could · needs: F24
```mermaid
flowchart LR
  F12[✅ F12 Game core] --> F19[F19 Brain]
  F18[✅ F18 Seats & views] --> F19
  F19 --> F20[F20 Fuzzy beliefs]
  F19 --> F21[F21 Pace + background]
  F19 --> F22[F22 Banter]
  F107[F107 Emotes] --> F22
  F19 --> F23[F23 Dev Kit AI tab]
  F20 -.working.-> F23
  F19 --> F24[F24 Arena + Personality Check]
  F21 -.working.-> F24
  F24 --> F25[F25 What wins?]
  F24 --> F26[F26 Auto-tuner]
```

## v0.6 — Audio  ✅ released 2026-10-10 in framework v0.5.0 (proven by Glyphtender v0.6.0)
Goal: any web game gets sound by naming its moments — content/audio.json says what they sound like, Muzzy tunes and swaps them in the Dev Kit Sound Board, and the standards (volume groups, variation, limits, phones, online catch-up) come for free. Design: `design/audio.md`. Defined with Muzzy 2026-10-09.
- ✅ F27 🧱 Audio engine + rules: pure planner (variants, random pitch/volume, voices + cooldown + priority, pitch ladder, stale/catch-up drop), Web Audio engine (unlock, buses → limiter, silent switch, hidden/interrupted = drop not queue, mono, snapshots + ducking), loader (decode sfx, stream music), content/audio.json config + validation, log (window.__audioLog), React helpers, installer; audio-setup skill → points at the module — must:beta · needs: —
  status 2026-10-09 (Glyphtender sprint 19): built in audio/ (kit 0.1.0), tests pass (90) — planner, engine, loader (decode only), config, log, settings, React helpers, installer. Left: music streaming via <audio> (moved to F28), audio-setup skill pointer, the Glyphtender proof
- ✅ F28 🧱 Music + mix: streaming long music/ambience through <audio> (F27 decodes everything for now), synced layers, gapless loop points, crossfades, stingers, rests after N loops, snapshot/duck timing — must:beta · needs: F27
- ✅ F29 🎮 UI kit Settings → Audio tab standard: Master · Music · Ambience · Effects · UI · Mute everything · Mute in background · Mono, dB-feel sliders, wired to the engine — must:beta · needs: F27
  status 2026-10-09: ui-kit 0.4.1 standard rows built, tests pass; the dB-feel curve + wiring are the audio module's useAudioSettings. Left: the Glyphtender proof
- ✅ F30 🔧 Dev Kit Sound Board: sound list + ▶ / ▶×5, every knob as sliders (live, Save, ↺), files (drop to replace → public/audio, waveform trim/loop handles), A/B, ▶ in context (game adapter), mixer + meters, play/drop log, credits nudge; binary save endpoint (public/audio only, dev only) — must:beta · needs: F27, ~F28
  why: Muzzy tunes sound by ear in the game ("I should be able to change sounds, tweak them")
- ✅ F31 🔧 Audio check script: loudness report + convert/normalize to MP3 (ffmpeg-static) + onset check (a tap/ui sound that takes > 15 ms to start is trimmed to its onset — Glyphtender B026), used by the Sound Board's drop — should · needs: F27 · sprint 24
- ✅ F32 🔧 Dev Kit Moments + feel presets (Muzzy 2026-10-09): Screens → pick a screen → its Moments (score pop, two-birds, tangle, reveal winner…) → ▶ fire / 🔁 loop while sliders change (feel tiers, timings, sound); each moment has a 3-style preset picker (research the styles other games use first — e.g. Soft · Balanced · Punchy) that sets all its values, then every slider stays tweakable — must:beta · needs: F27, ~F30
  why: Muzzy picks feel by watching it loop, not by reading numbers; presets are the easy start (like the UI kit's 5 styles)
```mermaid
flowchart LR
  F27[F27 Engine + rules] --> F28[F28 Music + mix]
  F27 --> F29[F29 Settings Audio tab]
  F27 --> F30[F30 Sound Board]
  F28 -.working.-> F30
  F27 --> F31[F31 Audio check script]
  F27 --> F32[F32 Moments + presets]
  F30 -.working.-> F32
```

## v0.7 — Drag carry styles  (proven by Glyphtender v0.11)  ✅ released 2026-10-10 in framework v0.6.0
Goal: any game picks, per drag type, how a dragged piece is carried, what its home shows, how the drop ends and what the target shows — all previewable live in the Dev Kit. Tiles/objects in zones first; card hands (insertion marker, make room) next.
- ✅ F53 🧱 Carry styles (ui-kit kit/drag/): carried solid|ghost + lift · origin solid|ghost|empty · valid landing settle/turn solid/fly from origin · invalid return fly back/fade · presets A Pick it up · B Lift, mark home · C Aim · D Float; Dev Kit Tuning dropdown field — should · Glyphtender sprint 23 (its F63) · built 2026-10-10 (ui-kit 0.5.0, Dev Kit 0.10.0)
- ✅ F54 🧱 Target feedback: highlight · ghost preview · insertion marker · make room (FLIP) · tether · magnetic snap — should · needs: F53 · Glyphtender sprint 23 (its F64) · built 2026-10-10 (ui-kit 0.6.0)

## v0.8 — Dev Kit Select Mode  ✅ released 2026-10-15 (framework v0.10.0, Dev Kit 0.16.1 — proven by Glyphtender v0.11.0; F57 3D picker stays for later) · defined 2026-10-14
Goal: click a thing in the game — or a menu button, switch, tab… — → its knobs (Tuning · UI style · Text · Sound) in one place → change them → Save. Design: `design/select-mode.md` · discovery: `research/devkit-select-mode.md`.
- ✅ F55 🔧 Select tab + picker: select mode, pink hover / picked outlines + outline slider, the picked object's knobs from the real editors grouped by its sections, recently-on-screen list, pick + slider remembered — should · Glyphtender sprint 29 (its F86)
  why: Muzzy sees something he wants changed → one click → every knob for it → no hunting through tabs and files
- ✅ F56 🔧 ~~+ Add a knob / ✕ remove~~ (taken out in 0.16.0 — Muzzy 2026-10-14: a click should simply show everything; the game's test checks every setting is on some object: unlistedSettings), pick forgotten when the Dev Kit closes, desktop panel tucks to a bar while selecting (0.15.1), checkSelectMap (unknown keys shown red + a game test), Copy for Claude of a pick — should · needs: F55 · Glyphtender sprint 29
  why: the object → knobs list grows while playing → it gets right over time without anyone planning it perfectly
- ✅ F58 🔧 UI kit parts in Select: a "style" knob kind (style.json token names, shared by every part of that kind) shown by the Color tab under a pick; the Color tab also edits the non-colour values (corners, outline, shadows, press feel, timings, menu sizes — styleValues.ts, slider / dropdown / box); things in an [inert] screen never picked; outlines never drawn over the Dev Kit panel; phone pick waits for the tap to finish — Dev Kit 0.15.0 · should · needs: F55 · Glyphtender sprint 29 (its F88), Muzzy 2026-10-14: "click on a button, or a toggle and update the settings for it"
```mermaid
flowchart LR
  F55[F55 Select tab + picker] --> F56[F56 Add knob + check]
  F55 --> F57[F57 3D picker]
  F55 --> F58[F58 UI kit parts]
```

## v0.9 — Every game wired the same  ✅ done 2026-10-26 (its pieces shipped in earlier releases; F64 moved to v0.24) · (proving ground: Goops, then Glyphtender) · planned 2026-10-18
Also covers the 2026-10-18 reliability review (`~/.claude/config/bmuz/reviews/2026-10-18-reliability/PLAN.md` — hooks, scripts, CI, evals, session hygiene: F68–F72).
Goal (Muzzy 2026-10-18): "BMUZ architects games in a consistent way that allows for the Framework and all of our tools to function without regression." Why: Goops got the Dev Kit installed with none of its hooks — nothing live, no pause — and no test noticed; the catalog already said "live via liveTuning". Rules on paper drift; this milestone makes the right wiring automatic, tested and inherited. Spec: `~/.claude/config/bmuz/MODULE-CONTRACTS.md`.
- ✅ F59 🧱 Game core: live content by default (the Dev Kit's Vite plugin makes every content/tuning import live), rules clock + looks clock (`gameClock`: game timers on the rules clock), seeded mode, adapter base, error catcher — thin: no rules, no rendering — must · building in Goops (Dev Kit 0.18.0), then pulled out as its own small module · ✅ checked 2026-10-26: it lives in the Dev Kit, not its own module — live content (the Dev Kit's Vite plugin), devkit/kit/gameClock.ts (rules + looks clocks), seeded mode (devkitGame.ts), the error catcher = the crashes module; F61's pack tests them in every game
- ✅ F60 🔧 Dev Kit Time tool: ⏸ Full pause (rAF + CSS/Web animations + audio held, game timers via the adapter) · ◐ Half pause (rules clock stopped, looks running; shown only when the game supports it) · greyed out online — then slow motion + step one frame on the same clock (should) — must · needs: F59 · ✅ checked 2026-10-26: both pauses in devkit/kit/pause/, tested by F61's pack; slow motion + step one frame → Later
- ✅ F61 🧱 Conformance pack: each module ships tests of its own promises (Dev Kit: every tuning file live, both pauses, snapshot round-trip, hotkeys skip text boxes · UI kit: no overlap / clipping / 44 px targets at every size · Audio: quiet on full pause · Table/AI: replay + bot stops on half pause); one command `check:framework` in every game's check:full and /deliver; each module README gets "What a game must provide" — must · needs: F59, F60 · sprint 5
- ✅ F62 🔧 Goops passes the pack — must · needs: F61 · ✅ checked 2026-10-26 (read-only): Goops has check:framework, its GitHub checks.yml runs it on every push, last 3 runs on dev/m5-beta green; version row done in its sprint 15 · includes: Goops gets `check:framework` (it has neither the script nor the checks yet) and the GitHub checks workflow (F70); its Settings `version` row shows the placeholder (no `info` text, found by F76)
- ✅ F63 🔧 Glyphtender passes the pack (its gaps become a list → its roadmap) — must · needs: F61 · sprint 09 (all 6 pieces newest on Glyphtender dev/framework-checks, ships at its /deliver; half pause = its F89, a known gap; Dev Kit 0.20.2) · Roll Better when it comes off the shelf
- ✅ F67 🔧 Lesson audit (BMUZ side) — first pass done 2026-10-18: ~45 candidates in `~/.claude/config/bmuz/reviews/2026-10-18-reliability/HOOK-CANDIDATES.md` (⭐ = best value; build `plan-lint.mjs` first): every checklist line in the BMUZ skills (develop ~40 lessons, game-ui, PROJECT-FILES) sorted → now automatic (delete) · becomes a pack check · becomes a default/installer step · stays prose (judgement only); skills get shorter, not longer — must · needs: F61
- ✅ F68 🔧 BMUZ hooks (do FIRST — touches only ~/.claude, no clash with the Goops helper): Muzzy's "never" rules as hard blocks (deny rules / PreToolUse: reset --hard, force-push, branch delete, his Chrome, Gmail) · /develop's skill registers a Stop gate (check:fast when code changed since the last green run; fast, timeout, stop_hook_active guard) · git commit refused when the typecheck fails · push/deploy to a live branch refused unless /deliver's smoke pass file exists · edits in src/ui → check-ui on that file. Show Muzzy each hook in plain words; prove each one blocks — must · needs: — · plan: ~/.claude/config/bmuz/reviews/2026-10-18-reliability/PLAN.md · sprint 5
- ✅ F69 🔧 Scripts for fragile procedures: module install/update (runs the module's contract check), version bump, /save, /deliver → scripts (or saved Workflows); the skills shrink to "run it; if it fails, read the message" — must · needs: F61
- ✅ F70 🔧 CI backstop: every game repo's GitHub Actions run check:fast + the conformance pack on push — should · needs: F61
- ✅ F71 🔧 Evals for the BMUZ skills (BMUZ as a plugin, `claude plugin eval`): a few cases per key skill (e.g. "install the Dev Kit into a fixture game" → contract check ran, main.tsx wired); run after skill edits + model updates; Bash cases need WSL2 on Windows; costs usage per run — should · needs: F68, F69 · sprint 08 (6 cases, ~$1.40 a run; recipe: ~/.claude/config/bmuz/evals/README.md)
- ✅ F72 🔧 Session hygiene in BMUZ: one feature per session (or per helper), STATE written between; autonomous runs start a fresh session at each feature boundary instead of the 80% checkpoint — should · needs: —
- ✅ F73 🔧 Standard hand-off card (Muzzy 2026-10-18: "I never want to see it any other way going forward! BMUZ standardizes the experience of designing as a non-technical person."): every turn with work ends with the card in `~/.claude/config/bmuz/templates/handoff.md` (Done · You'll see · Try it links · Proof · Questions · Next `/command` — what it covers) or the progress line; a Stop hook sends anything else back — must · needs: F68 · sprint 5
- ✅ F74 🔧 Self-improving loop (Muzzy 2026-10-18: "when finishing a milestone, analyze it all and see if any lessons or structure/methods can be ported to BMUZ/Framework in an ever-flowing self-improving loop"): /deliver of a milestone runs a retro — what went wrong / was repeated / was built game-only that others need → each becomes a hook, a check, a script, a framework module piece, or a checklist line (BMUZ-PLAN rule); a Stop check makes sure the retro ran and its items landed somewhere — must · needs: F67
- ✅ F66 🔧 "Framework health" row on each game's planner page (module versions + pack results) — could · needs: F61 · sprint 08 built it; Muzzy 2026-10-19: too technical → sprint 09 redoes it in plain words
- ✅ F75 🔧 "Done" means reviewed + fully checked: guard-git's `Fxx: done` also needs STATE's `Reviewed through` and `Last full check` to cover the feature (today the review and full check are honour-system; F72 only checks that STATE changed) — should · needs: F72 · from the Oct 18 list audit (2026-10-19)
- ✅ F76 🔧 Settings-row check: every Settings row that's switched on is read by the game — a UI kit conformance check (Glyphtender once shipped 12 dead rows) — should · needs: F61 · from the Oct 18 list audit
- ✅ F77 🔧 "Update available" at session start: a game whose framework pieces are behind the newest hears it when the session starts, not only when a UI task remembers to compare VERSION files — should · needs: — · from the Oct 18 list audit
- ✅ F78 🔧 Safety guards: no secret (.env…) staged on ANY commit (today only /save refuses) · ask before `git checkout <file>` / `git restore` wipes uncommitted work (Goops F17 lost a file) · `.claude/worktrees/` + `.planning/ppp.html` added to a game's .gitignore by itself · `.playwright-mcp/` cleaned up by itself — should · needs: F68 · from the Oct 18 list audit
- ✅ F79 🔧 One check run at a time in every game: Glyphtender's check-all.mjs gets the template's lock (the template has it, the game's copy predates it) — should · needs: — · from the Oct 18 list audit
- ✅ F80 🔧 Everything triggers (Muzzy 2026-10-19: "'only runs when it remembers' is a bad thing. 'always runs because it triggers' is much more solid"): go through EVERY BMUZ skill line by line (discover, define, sprint, develop, deliver, save, bug, ppp, play, sketch, checkup…) and sort each step: ① automatic (a script/hook does it) · ② judgement but checked (a trigger refuses to move on until it's on record, like F75) · ③ judgement only (kept rare). Every "remembered" step → ① or ②, starting with /save + /deliver (every step inside their scripts; ending a session with unpushed work becomes a guard, not a reminder). Standing rule: a new "always do X" line names its kind, and the milestone look-back flags remembered-only lines — should · needs: F75, F78 · sprint 12
```mermaid
flowchart LR
  F59[F59 Game core] --> F60[F60 Time tool]
  F59 --> F61[F61 Conformance pack]
  F60 --> F61
  F61 --> F62[F62 Goops passes]
  F61 --> F63[F63 Glyphtender passes]
  F61 --> F66[F66 Health row]
  F61 --> F67[F67 Lesson audit]
  F68[F68 BMUZ hooks] --> F71[F71 Skill evals]
  F68 --> F73[F73 Hand-off card]
  F67 --> F74[F74 Self-improving loop]
  F61 --> F69[F69 Scripts] --> F71
  F61 --> F70[F70 CI backstop]
  F72[F72 Session hygiene] --> F75[F75 Done = reviewed + checked]
  F61 --> F76[F76 Settings-row check]
  F68 --> F78[F78 Safety guards]
  F77[F77 Update notice]
  F79[F79 Check-run lock]
  F75 --> F80[F80 Everything triggers]
  F78 --> F80
```

## v0.10 — A whole studio around one designer  ✅ released 2026-10-21 (v0.11.0)  · planned 2026-10-19 (from F80's studio gap list)
Goal (Muzzy 2026-10-19): "If a real indie studio would do something, we should too… simulate having a full team of checks and SOPs… as automated as possible because the people who use BMUZ (me) won't KNOW what to do." Each feature is one studio role's routine (producer, QA, release engineer, tech lead…), done by a trigger, never by memory. Source: `~/.claude/config/bmuz/reviews/2026-10-19-triggers/AUDIT.md` §4 (ranked by what would hurt a solo designer most). Already landing in F80: release checklist inside release.mjs, live check after a deploy, rollback, the look-back trigger. Order is Muzzy's call at /sprint.
- ✅ F81 🔧 Producer's eye at every session start: sprint age ("Sprint 07 is 9 days old, the last 3 took ~4"), days to the milestone's `target:` date + musts done, features stuck in 🔨/🎛️ with no commits for 7+ days, open 🙋 tasks + `Ask Muzzy:` count, fixes waiting for Muzzy's check; plan-lint flags ⏳ features that became ready; archive-sprint refuses without a 3-line mini retro (went well · went wrong · change) — should · gap ranks 4, 5, 11 · sprint 13
- ✅ F82 🔧 Is the live game up? Session start does a 3-second check of STATE's Live URL and says "the live site is DOWN" only when it is; live-check.mjs also pings the room server's health URL — should · needs: F80 · gap rank 1 · sprint 17
- ✅ F83 🔧 Stage-release checks (alpha / beta / 1.0): release.mjs refuses a stage release without `.planning/archive/release-checks/<stage>.md` naming the devices tried, a first-time player who played without help, store-page screenshots newer than the last stage, TDD §7 compliance for the platform (privacy, age rating), no stand-in art left (beta+), and at 1.0 the name/trademark check + press kit — should · needs: F80 · gap ranks 7, 13, 16 · sprint 17
- ✅ F84 🔧 Patch notes players can read: release.mjs writes the bullets to CHANGELOG.md + `.planning/archive/releases/vX.Y.Z.md` (ready to paste into itch) and refuses without them — should · needs: F80 · gap rank 9 · sprint 16
- ✅ F85 🔧 Dependency + licence audit: /checkup runs `npm audit`, `npm outdated` and a licence summary per game (monthly), names high-risk packages and GPL code in a shipping game in plain words — should · gap rank 8 · sprint 16
- ✅ F86 🧱 Saves module (Muzzy 2026-10-19: "saves would be the module, versioning is a feature of that module"): a framework module games copy in for saving/loading; every save carries a version stamp and each release adds a small upgrade step for older saves; ships a check:fast test that loads a saved game from every past release (`tests/saves/*.json`), so an update can't wipe progress. Researched first (`.planning/research/saves.md`): this is layers 0 + 1 (core + save code / storage health); layers 2–8 are F93–F99. (Only Goops' progress save carries a version today; Glyphtender has a one-off marker, Roll Better saves ids only) — should · gap rank 10 · sprint 15
- ✅ F87 🔧 QA routine: plan-lint requires a `Check:` line under every sprint feature and a `Checked:` note before `Fnn: done`; an open P1 older than the sprint start that isn't a sprint task is flagged; /play's watch mode writes a playtest log (`.planning/research/playtests/<date>.md`) a stage release asks for — should · QA lead rows · sprint 13
- ✅ F88 🔧 Quality bars in check:framework: text contrast, a reduce-motion setting, a volume setting when the audio module is in, nothing touching a card's edge, cards that don't grow mid-sequence (CLAUDE.md's "breathing room" rule, now checked) — should · gap rank 12 + art/audio rows · sprint 14
- ✅ F89 🧱 Crash reports from players: a crashes module — errors caught in the game, sent once per kind per session to a small worker of its own on the game's Cloudflare that groups them; hidden source maps + a local command for real file lines; session start says "3 new errors from players since last time"; on by default with a Settings switch (Muzzy 2026-10-22). Research layer 1 (`.planning/design/crashes.md`) — could · gap rank 6 (large) · sprint 25
- ✅ F93 🧱 Saves: run resume — autosave at natural break points (end of turn / wave), "Continue?" on launch, the run deleted when it ends (research layer 2) — should · needs: F86 · sprint 18
- ✅ F94 🧱 Saves: seed + move log — a run saved as its seed + moves and rebuilt by replaying them; gives replays and daily challenges; needs rules with no hidden randomness (research layer 3) — could · needs: F86 · sprint 20
- ✅ F95 🧱 Saves: online rejoin — room id + seat token kept so a player who closed the tab gets back into the match, with the rooms kit (research layer 4) — should · needs: F86 · sprint 18
- ✅ F96 🧱 Saves: cloud via link code — a short code copies the save to another device, on our own Cloudflare (KV/D1), no accounts; progress merged by each field's rule (F86), offline first; privacy note + delete my data (research layer 5) — should · needs: F86 · sprint 19
- ✅ F98 🧱 Saves: checked leaderboards — the server replays seed + moves to verify a score, never trusts a sent one (research layer 7) — could · needs: F94, F96 · sprint 20
- ✅ F100 🧱 Rooms: a match waits until it ends — the room's seats + game state kept in the Durable Object's storage, so a player can rejoin hours later and a server restart doesn't lose the match (Muzzy 2026-10-20: "until the match ends") — should · needs: F95 · sprint 19
- ✅ F101 🧱 Saves: ready for any platform — one storage switch for the whole kit, saves opened from a slow (async) storage at start-up then read instantly, writes in the background and forced out on hide/quit, the save format written down for any language (FORMAT.md); the seams F97 / F99 plug into later — should · needs: F86 · sprint 21
- ✅ F102 🧱 Version module (Muzzy 2026-10-20: "version number visibility is important in all games… should be a built in process, possibly a 'version' framework module that gets added to every game"): one source (version.json, /save bumps it) → a Vite plugin (define + `<meta name="app-version">`), one "vX.Y.Z.B" label on the main menu, the bottom of Settings and the Dev Kit's bug files, an e2e helper that refuses a stale build / cached service worker, check:framework checks the wiring (from Goops' own copy) — should · sprint 22
- ✅ F103 🔧 Kit fixes from Goops: confirm boxes work without `...kitScreens`, Bar row "at most its share" + dock tight padding as kit options, the Dev Kit check warns when the PAUSED pill sits on the game's HUD — should · sprint 22
- ✅ F104 🔧 Portrait only, said once (sprint 22 retro + F103 proof: check:framework checked Goops sideways though Muzzy said "the game is not expected to function in horizontal/landscape mode. ever."): content/ui/style.json `orientation`, honoured by check:framework, the screenshot script, the Dev Kit's phone checks and the helper briefs — should · sprint 23
- ✅ F108 🔧 Kit pieces for shop / upgrade screens (Goops' session 2026-10-23, its F34 Upgrades screen): a `success` colour in all 5 styles, Card `tone="success"` (same size), Modal `headerAction` prop, Card `locked`, Neon `danger` glow matching `primary`, MenuHeader title that shrinks before wrapping and never splits a word — should · sprint 26
```mermaid
flowchart LR
  F80[F80 Everything triggers] --> F82[F82 Live game up]
  F80 --> F83[F83 Stage-release checks]
  F80 --> F84[F84 Patch notes]
  F81[F81 Producer's eye]
  F85[F85 Dependency audit]
  F86[F86 Saves module]
  F87[F87 QA routine]
  F88[F88 Quality bars]
  F89[F89 Crash reports] --> F105[F105 Crash reports 2]
  F105 --> F106[F106 Crash reports 3]
  F90[F90 Lint standards]
  F91[F91 Localization]
  F92[F92 Tech lead routine]
  F86 --> F93[F93 Run resume]
  F86 --> F94[F94 Seed + move log]
  F86 --> F95[F95 Online rejoin]
  F86 --> F96[F96 Link-code cloud]
  F86 --> F101[F101 Ready for any platform]
  F101 --> F97[F97 App stores + Steam]
  F94 --> F98[F98 Checked leaderboards]
  F96 --> F98
  F101 --> F99[F99 Unity port]
  F95 --> F100[F100 Rooms wait until the end]
```

## v0.11 — Games take the AI  ✅ released 2026-10-23 (v0.13.0) · planned 2026-10-23
Goal (Muzzy 2026-10-23, "a go"): the pieces a game still hand-builds before it can take emotes, banter and the AI check — so Glyphtender's session can install them in one go.
- ✅ F109 🔧 Tappable seat row: the UI kit's PlayerSeats can make each seat a button (tap → the emote picker on yours, Mute on a rival's), with the muted mark on the chip and the emote seat tags — the emotes module's `<EmoteSeats>` wires it; Glyphtender's hand-built SeatEmotes.tsx no longer needed (v0.5 look-back) — should · needs: F107 · sprint 28
- ✅ F110 🔧 Module Settings rows register themselves: each module ships its rows + what counts as "read" in one manifest the UI kit's Settings check reads, so a new module (crashes, emotes, ai…) needs no UI kit change (v0.5 look-back) — should · needs: F107, F22 · sprint 28
```mermaid
flowchart LR
  F107[F107 Emotes] --> F109[F109 Tappable seat row]
  F107 --> F110[F110 Module Settings rows]
  F22[F22 Banter] --> F110
```

## v0.12 — Story bubbles + clean installs  ✅ released 2026-10-24 (v0.14.0) · planned 2026-10-23
Goal (Muzzy 2026-10-23, "go"): a talking bubble for story moments (Goops F09 first), and modules that never break a game's own checks.
- ✅ F111 ✨ Talking bubble: a UI kit speech bubble that grows from its tail, types its text out with rests, fizzes its outline as a speech wave and pops it per syllable, squelches while waiting; a plain style without the wave; values in content/, live in the Dev Kit (Goops sketch S9, Muzzy-approved feel) — should · needs: F107 · sprint 29
- ✅ F112 🐞 Modules never trip a game's checks: install-module adds the module folder to the game's eslint ignores; the Dev Kit's checks skip every src/ folder with a VERSION file (Goops' report + F110's find) — must · sprint 29
- ✅ F113 ✨ Report rows one at a time: Victory / GameOver `reveal` (ms per row, the Results stagger, card full size from the start, `onRevealed`), a `<StatList stats reveal />` block a Modal can hold, per-row `tone` (danger / success) — Goops F41 payslip (its session's request, 2026-10-23) — should · needs: F107 · sprint 29
```mermaid
flowchart LR
  F107[F107 Emotes] --> F111[F111 Talking bubble]
  F112[F112 Clean installs]
  F107 --> F113[F113 Report rows reveal]
```

## v0.13 — Games feed the framework  ✅ released 2026-10-24 (v0.15.0) · planned 2026-10-24
Goal (Muzzy 2026-10-24, "yes. go"): a second window pulls finished game pieces out into modules while the game keeps going — just for Muzzy's BMUZ setup.
- ✅ F114 🔧 Extraction queue: a shared queue in the framework repo (game, commit, files, what it does, the e2e checks that prove it); a command to add / list entries; a warning on edits to files being extracted (bug fixes only, logged on the entry); a swap command (install the module, delete the game's copy, run its checks unchanged, one commit); rules in PROJECT-FILES + /develop; a trial on a scratch Goops — should · sprint 30
```mermaid
flowchart LR
  F114[F114 Extraction queue]
```

## v0.14 — Story pieces made solid  ✅ released 2026-10-24 (v0.16.0) · planned 2026-10-24
Goal (Muzzy 2026-10-24, /develop on the plan's pick a): the pieces Goops now uses behave well everywhere — a reveal that replays, a bubble every player can follow — and the planner stops needing hand-trimming.
- ✅ F115 ✨ StatList replays its reveal when its rows change (a Modal swapping paydays) — onRevealed once per reveal; no `key` workaround — should · needs: F113 · sprint 31
- ✅ F116 ✨ Talking bubble for every player: one lasting shared announcer so screen readers read each new line (the emote bubbles too), keyboard focus moves to a new bubble, the same line twice restarts, bad talk.json values clamped — should · needs: F111 · sprint 31
- ✅ F117 🔧 plan-lint trims the STATE Log itself: past 10 entries the oldest move to archive/log.md (newest first), said in one line — should · sprint 31
```mermaid
flowchart LR
  F113[F113 Report reveal] --> F115[F115 Reveal replays]
  F111[F111 Talking bubble] --> F116[F116 Bubble for every player]
  F117[F117 Log trims itself]
```

## v0.15 — Checks you can trust  ✅ released 2026-10-24 (v0.17.0) · planned 2026-10-24
Goal (Muzzy 2026-10-24, /develop on the plan's pick a): a red check means a real problem — a busy port says who holds it, the kit's own gallery is clean, and the framework check never builds a command line out of file names.
- ✅ F118 🔧 Port pre-flight in check:full: before any e2e starts, every port it will use is checked; a taken one fails at once with "port N is held by <command> in <folder>" (Goops' session: a leftover vite on 5291 showed up as a meta-tag timeout, two nights) — should · sprint 32
- ✅ F119 🔧 The UI kit gallery passes its own layout checks: the 56 older cut-off names and overlaps (Results names, the Room share line, Feedback toast, lobby, hud) fixed in the kit or its demos, so a new problem stands out — should · sprint 32
- ✅ F120 🔧 check-framework runs commands as an argument list, never one shell string built from file names (security review 2026-10-19, low) — should · sprint 32
- ✅ F121 ✨ TalkingBubble colours from the game's content: `colours` { fill, ink, outline, outlineWidth, more } read live like `feel` (Goops F35 — Muzzy 2026-10-24: "veteran is a light colored bubble with dark text. but you have it as a dark colored bubble with white text."); the style's colours stay the default; a contrast floor — should · needs: F111 · sprint 32
- ✅ F122 🔧 Dev Kit Fonts library lists every installed font: the PC's own font folders (Windows: C:/Windows/Fonts + the user's; mac ~/Library/Fonts + /Library/Fonts; Linux font dirs) join the designer's font folder, server side — no browser permission, any browser, Try + Add to game as today, installed fonts marked 🔴 until their licence is checked (Goops' session idea 2026-10-23) — could · sprint 32
```mermaid
flowchart LR
  F118[F118 Port pre-flight]
  F119[F119 Clean gallery]
  F120[F120 No shell strings]
  F111[F111 Talking bubble] --> F121[F121 Bubble colours]
  F122[F122 Installed fonts]
```

## v0.16 — The kit holds up on a phone  ✅ released 2026-10-24 (v0.18.0) · planned 2026-10-24
Goal (Muzzy 2026-10-24, /sprint pick a): nothing in a HUD slides under its neighbour on a small phone, the page check catches a covered bar, and check:fast stops going red by load.
- ✅ F123 🐞 HUD corner slots keep their content's width: `.kit-screen > [data-slot] { min-inline-size: 0 }` (kit.css) lets a corner shrink and slide under its neighbour — the coins chip on the end of the Health bar (upright Cozy phone), Roll crossing "40%" on a 667×375 phone; fixed in the kit at every size, the middle gives way instead — should · needs: F124 · sprint 33
- ✅ F124 🔧 uiProblems sees a covered bar: a solid chip, badge or panel on top of a bar / meter / art (no text, not a control) counts as an overlap, so F123's kind of bug can't hide — should · sprint 33
- ✅ F125 🔧 The saves install test that times out under load: find what it waits on (5.1 s under check:fast vs 2.3 s for all 10 alone) and fix the cause, not the limit — could · sprint 33
```mermaid
flowchart LR
  F124[F124 Covered bar check] --> F123[F123 Corner slots]
  F125[F125 Slow saves test]
```

## v0.17 — A clean screenshot run  ✅ released 2026-10-24 (v0.19.0) · planned 2026-10-24
Goal (Muzzy 2026-10-24, /develop on sprint option A): the kit's screenshot run comes back with 0 problems, the page check also sees a chip covering a card's text, and no installer test can time out under load.
- ✅ F127 🔧 uiProblems sees a chip covering text: F124's covered-piece rule also counts a solid chip crossing another card's words (coins over "Score 120"), with the same on-purpose exemptions — should · sprint 34
- ✅ F126 🐞 The shoot's 16 left-over finds → 0: the parts page's HUD demo at 200% text, the talking bubble over the Colours picker on a phone on its side, pinned Pixel 1 px edges — should · needs: F127 · sprint 34
- ✅ F128 🔧 Every installer asks git once per run: the 9 other installers cache their git answer like saves 0.6.2 — could · sprint 34
```mermaid
flowchart LR
  F127[F127 Chip over text check] --> F126[F126 Shoot finds to 0]
  F128[F128 Installers ask git once]
```

## v0.18 — The kit speaks up  ✅ released 2026-10-24 (v0.20.0) · planned 2026-10-24
Goal (Muzzy 2026-10-24, "A go"): the kit's own tools say so when their result can't be trusted — a screenshot run that saw the code change, a bubble that couldn't stay clear of what it avoids.
- ✅ F129 🔧 The shoot stops on a file change mid-run: an edit while `npm run shoot` runs ends it red, naming the file, so a result is about one version of the code — should · sprint 35
- ✅ F130 🔧 A bubble that can't stay clear says so: TalkingBubble / teach callout / emote bubble print one dev-console warning when no side keeps them off their `avoid` — could · sprint 35
```mermaid
flowchart LR
  F129[F129 Shoot stops on a change]
  F130[F130 Bubble avoid warning]
```

## v0.19 — Smoother tools  ✅ released 2026-10-24 (v0.21.0) · planned 2026-10-24
Goal (Muzzy 2026-10-24, "a then b. C later i think"): the Dev Kit edits every file a designer tunes and keeps hand-made layouts on Save (sprint 36), then the kit's small known bugs go (added to sprint 36 on "auto").
- ✅ F132 🔧 The Tuning tab edits more than content/tuning/: files a game lists in content/devkit.json "tuningFiles" (content/rooms.json — idle warn / takeover times) get the same sliders and Save — should · sprint 36
- ✅ F133 🔧 Save keeps a hand-wrapped list wrapped: a list laid out over a few lines (Glyphtender drag.json "_sections") no longer comes back one value per line — should · sprint 36
- ✅ F134 🐞 No stray "0" under a part: MainMenu `children && …` (frontend.tsx), and the same pattern in layout.tsx and PullHandle.tsx, render 0 when given 0 — could · sprint 36
- ✅ F135 🐞 check-ui reads CSS with a data: URL: `--css` splits on every ";" and ":" (check-ui.mjs), so a data:…;base64 value gives a false warning — could · sprint 36
- ✅ F136 🐞 Mode select fills its row on desktop: `.kit-grid` uses auto-fill, leaving an empty 4th column with 3 modes — could · sprint 36
- ✅ F137 🐞 A part-way save code tells the player to reload: SaveCodePanel shows a danger toast and stops, so the game keeps showing the old values — could · sprint 36
```mermaid
flowchart LR
  F132[F132 Tuning tab: more files]
  F133[F133 Save keeps wrapped lists]
  F134[F134 No stray 0]
  F135[F135 check-ui data URLs]
  F136[F136 Mode select row]
  F137[F137 Part-way save code reload]
```

## v0.20 — Two new looks  ✅ released 2026-10-25 (v0.22.0) · planned 2026-10-24
Goal (Muzzy 2026-10-24, "go auto" on option A): the UI kit gets "Dark console" and "Fantasy" — picked from a sketch of 3 takes each — so a game can choose from 7 looks.
- ✅ F138 ❓ Which take is each look: the sketch (3 console takes, 3 fantasy takes, knobs) — Console 1 + Fantasy 2, kept by Muzzy 2026-10-25 — must · sprint 37
- ✅ F139 ✨ The two looks in the UI kit: console.json + fantasy.json, their fonts bundled and credited, the style tests and the shoot clean — must · needs: F138 · sprint 37
- ✅ F140 🔧 Everything that lists the looks knows all 7: pick sheet, CATALOG, README, the game-ui skill — should · needs: F139 · sprint 37
```mermaid
flowchart LR
  F138[F138 Which take] --> F139[F139 Looks in the kit] --> F140[F140 Lists know 7]
```

## v0.21 — The kit meets every player  ✅ released 2026-10-25 (v0.23.0) · planned 2026-10-25
Goal (Muzzy 2026-10-25, "go auto" after v0.20): three things players notice — big text never splits a word, a gamepad player sees where they are from the first screen, and a game can say "what's new" once after an update. Old ideas checked against the code first: 4 of 7 were already done (toasts under the gallery bar, MainMenu extras counted, machine to-do at session start; the persist-to guard stays in Later).
- ✅ F141 🐞 Big text never splits a word: the ◀ option ▶ picker breaks "Accessibility" mid-word at 200% (kit.css overflow-wrap: anywhere), and the page check has no rule for it — should · sprint 38
- ✅ F142 🐞 A gamepad player sees the focus ring from the first screen: ScreenStack shows it only after a key press, so a pad-only game hides where you are — should · sprint 38
- ✅ F143 ✨ What's new after an update: once, on the first launch after the version changes — 3–5 highlights, a full-notes link, one tap to close; never on a first install or mid-game (research: research/patch-notes-and-dependencies.md) — should · sprint 38
- ✅ F144 🔧 The shoot sees every screen at 200% text: one upright and one sideways phone, every gallery screen — so big-text problems are found by the check, not by hand (F141's scan found 6 screens it never shot) — should · sprint 39
- ✅ F145 🐞 Every screen holds up at 200% text: what F144 finds — Reconnecting's title, the art Game over, the HUD overlaps, the menu buttons, Continue's line, the toast/tooltip, room's short button — should · needs: F144 · sprint 39
```mermaid
flowchart LR
  F141[F141 Words stay whole]
  F142[F142 Gamepad focus ring]
  F143[F143 What's new]
  F144[F144 Shoot at 200%] --> F145[F145 Every screen at 200%]
```

## v0.22 — Big text in every look  ✅ released 2026-10-25 (v0.24.0) · planned 2026-10-25
Goal (Muzzy 2026-10-25, after v0.23.0: "sure"): the 200% text work in every look, not only Clean — the HUD sample sideways at 200% overlaps in Cozy and Pixel (F145's HUD helper), and the shoot only shoots Clean at 200%.
- ✅ F146 🔧 The shoot sees the key screens at 200% text in every look: the 18 key screens, the 6 other looks, an upright and a sideways phone — so a look's wider font is checked, not found by hand — should · needs: F144 · sprint 40
- ✅ F147 🐞 Every look holds up at 200% text: what F146 finds — first the Cozy / Pixel HUD sideways ("Hold to Roll" on the seats row) — should · needs: F146, F145 · sprint 40
```mermaid
flowchart LR
  F146[F146 Shoot every look at 200%] --> F147[F147 Every look at 200%]
```

## v0.23 — Works on iPhone's browser  ✅ released 2026-10-26 (v0.25.0) · planned 2026-10-25
Goal (Muzzy 2026-10-25: "go auto", option A): every iPhone browser is WebKit, and the kit and saves were only ever checked in Chromium — check and fix them in WebKit (and saves in Firefox too).
- ✅ F148 🔧 The shoot runs in WebKit too: the 18 key screens, all 7 looks, both phones, 100% + 200% text, in Playwright's WebKit — should · needs: F146 · sprint 41
- ✅ F149 🐞 The kit holds up in WebKit: what F148 finds — should · needs: F148, F147 · sprint 41
- ✅ F150 🔧 Saves work in every browser engine: real Chromium, WebKit and Firefox — save, load, upgrade, save code, full disk, private window — should · needs: F86 · sprint 41
```mermaid
flowchart LR
  F148[F148 Shoot in WebKit] --> F149[F149 Kit holds up in WebKit]
  F150[F150 Saves in every engine]
```

## v0.24 — A test game guards every update  ✅ released 2026-10-26 (v0.26.0) · planned 2026-10-26
Goal (Muzzy 2026-10-26: "you focus on the framework and bmuz" — Goops' own Claude takes F59/F60/F62): a tiny turn-based game in the framework with every module wired, that runs the framework's checks on every module change — so a broken update is caught before any game takes it (this week: three GitHub-only failures in two milestones, one found only after the merge). Plus the results badge the WebKit run found.
- ✅ F151 🧱 Turn-based starter — `starters/turn-based`: a tiny turn-based game (from Glyphtender's wiring, not its code) with every module installed by install-module.mjs and wired per MODULE-CONTRACTS, `check:framework` + a smoke round green on day one; /define copies it — should · needs: F63 · sprint 42
- ✅ F65 🔧 Framework test game — the starters run the pack in the framework on every module change (check:fast + GitHub), BEFORE an update reaches a game — should · needs: F151 · F64's realtime starter joins when it's built · sprint 42
- ✅ F152 🐞 Results badge room — "1ST" touches the avatar's ring on Results / End game (both engines), and the page check misses a badge on a round avatar — should · needs: F149 · sprint 42
```mermaid
flowchart LR
  F151[F151 Turn-based starter] --> F65[F65 Framework test game]
  F152[F152 Results badge room]
```

## v0.25 — What the starter showed  ✅ released 2026-10-26 (v0.27.0) · planned 2026-10-26
Goal (Muzzy 2026-10-26: "go with your picks"): fix what building the turn-based starter showed — the page check misses light in-game words on a light page, the AI module's moments type is narrower than its README, the rooms module's local port is fixed.
- ✅ F153 🔧 Light-words contrast check — the page check flags the HUD's light on-game words when nothing dark sits behind them (only a plain light page): the starter's "Game over" all but vanished with all 10 checks green (v0.24 look-back, Sprint 42 retro) — should · sprint 43
- ✅ F154 🐞 AI moments type fix — the AI module's GamePlug.moments takes { moment, by } the way botBanter's MomentMap and the README already do; the starter drops its workaround — should · sprint 43
- ✅ F155 🐞 Rooms local port — the local room server's port comes from the game's own settings, not a fixed 1999, so two games (or a game and the starter) run online side by side — should · sprint 43
```mermaid
flowchart LR
  F153[F153 Light-words contrast check]
  F154[F154 AI moments type fix]
  F155[F155 Rooms local port]
```

## v0.26 — Rules check themselves  ✅ released 2026-10-26 (v0.28.0) · planned 2026-10-26
Goal (Muzzy 2026-10-26: "Rules check themselves"): two coding rules Claude only remembers today become lint errors in every game — no React state set inside useFrame, no tuning numbers in game logic.
- ✅ F90 🔧 Coding-standard lint rules — a framework lint module: no React state set inside useFrame, no hard-coded tuning numbers in game logic (`// tuning-ok: <why>` for real constants); install-module adds them to a game's lint — should · sprint 44
```mermaid
flowchart LR
  F90[F90 Coding-standard lint rules]
```

## v0.27 — Ready to translate  ✅ released 2026-10-27 (v0.29.0) · planned 2026-10-27
Goal (Muzzy 2026-10-27: "Ready to translate"): a game's words can be translated without surprises — words typed into code are flagged, and a long fake language shows which ones won't fit.
- ✅ F91 🔧 Translation readiness — the lint module flags player words typed into game code (games with content/text/en.json); a dev-only fake language (accented, ~40% longer) and check:framework's cut-off check run in it — should · sprint 45
```mermaid
flowchart LR
  F91[F91 Translation readiness]
```

## v0.28 — Room for longer words  ✅ released 2026-10-27 (v0.30.0) · planned 2026-10-27
Goal (Muzzy 2026-10-27: "yes next"): every kit screen holds words ~40% longer — `npm run shoot:pseudo` finds 0 cut-off, split or overlapping words.
- ✅ F156 🔧 Room for longer words — the kit's room, HUD, pinned, results and end-game screens wrap or fit words ~40% longer (427 of 961 gallery shots had a find in the fake language: names cut off, "friends" split, HUD corners overlapping; the parts page's avatar name touches its circle); `shoot:pseudo` 0 clipped / split / overlap is the bar — should · needs: F91 · sprint 46
```mermaid
flowchart LR
  F91[✅ F91 Translation readiness] --> F156[✅ F156 Room for longer words]
```

## v0.29 — Clocks you can trust  ✅ released 2026-10-27 (v0.31.0) · planned 2026-10-27
Goal (Muzzy 2026-10-27: "clock lint rule"): code that takes a clock option (`now`) uses it everywhere — a stray `Date.now()` beside it is a lint error, so a test with a fixed date can never turn red on its own a week later.
- ✅ F157 🔧 Clock lint rule — the lint module gets bmuz/own-clock: in code that takes a `now` clock option, a bare `Date.now()` (not a default value or a `?? Date.now()` fallback) is an error, `// clock-ok: <why>` for real ones; the framework's own lint uses it on every module; install-module adds it to games (found by F156 — Room for longer words: saves' link-code test went red when its fixed date turned 7 days old) — should · sprint 47
```mermaid
flowchart LR
  F157[✅ F157 Clock lint rule]
```

## v0.30 — Steadier checks  ✅ released 2026-10-27 (v0.32.0) · planned 2026-10-27
Goal (Muzzy 2026-10-27: "do A … they seem like easy adds"): the framework's own checks stop holding up merges and stop letting old slips come back — GitHub keeps its test browsers, every installer reads its version one shared way, and the starter and the fake language come out clean.
- ✅ F158 🔧 Keep test browsers on GitHub — checks.yml keeps the downloaded test browsers between runs (actions/cache on ~/.cache/ms-playwright, keyed on the Playwright version + engines), so only the system packages are fetched each run (v0.27 look-back: the saves job's browser download timed out at 15 min and held up the merge, after v0.23's 35-min hang) — should · sprint 48
- ✅ F159 🧱 One shared version helper — one framework script reads a module's VERSION + git commit once (git asked only once per run), every installer uses it, and a framework check refuses an installer that asks git itself (v0.26 look-back: the slow install was fixed twice, F128 then F90) — should · sprint 48
- ✅ F160 🐞 Starter Escape after Results — after Results, Escape leaves a faint "✕" board mark (1–3:1) and a key-press focus ring on the starter (found by F153 — Light-words contrast check's helper): measured on today's code first, then fixed at its root with a check that keeps it fixed — should · sprint 48
- ✅ F161 ✨ Fake-language leftovers — the shoot:pseudo finds left after F156 — Room for longer words (edge 95, ring 4, small 2, grows 2) and a player's name in aria-labels still rewritten: measured first, fixed or listed with a reason in knownShots — could · sprint 48
```mermaid
flowchart LR
  F158[✅ F158 Keep test browsers]
  F159[✅ F159 One version helper]
  F160[✅ F160 Starter Escape]
  F161[✅ F161 Fake-language leftovers]
```

## v0.31 — Cleaner edges  ✅ released 2026-10-29 (v0.33.0) · planned 2026-10-28
Goal (Muzzy 2026-10-28 /roadmap: "A and B both in full auto … that should be low hanging fruit"): the page check catches the cut-offs it misses today and the kit fixes them, online Results leave like the game against the computer, and a release fills in the module versions itself.
- ✅ F162 🐞 Cut-offs the page check misses — teach uiProblems the three it misses (found by F161 — Fake-language leftovers' helper): Pixel at 200%, Settings' title loses its closing "]" at the card's right edge; Pixel's ModeSelect card titles run past their cards (desktop parts page); the Room's player list at 200% upright shrinks to about one visible row. Each new rule red on today's kit first, then the kit fixed at its root — should · sprint 49
- ✅ F163 🐞 Online Results take Escape — the starter's OnlineScreen.tsx draws Results inline, not on the screen stack, so Escape does nothing and a phone's Back leaves the page; make it leave to the main menu like the game against the computer (F160 — Starter Escape after Results), with the starter's screens check guarding it — should · sprint 49
- ✅ F164 🔧 Module versions filled at release — release.mjs writes STATE's "Version: … (emotes 0.4.2 · ai 0.8.3 …)" list from each module's kit/VERSION, so it's never a release behind (v0.30 look-back) — could · sprint 49
```mermaid
flowchart LR
  F162[✅ F162 Cut-offs the check misses]
  F163[✅ F163 Online Results Escape]
  F164[✅ F164 Module versions at release]
```

## v0.32 — Smoother upgrades  ✅ released 2026-10-30 (v0.34.0) · planned 2026-10-30
Goal (Muzzy 2026-10-30: framework first, then the Glyphtender catch-up): updating a game to today's framework needs no hand fixes for the problems the Glyphtender rehearsal hit (.planning/research/2026-10-29-glyphtender-catchup.md).
- ✅ F165 🐞 Lint installer comma — install-lint puts its comma inside a word when the config list has a comment on an earlier line (Glyphtender: "re,actRefresh") — must · sprint 50
- ✅ F166 🐞 Saves read old plain values — oldSave gets an old non-JSON value as raw text (Glyphtender's tutorial "done"), and the starter test waits for a game's first createSave — must · sprint 50
- ✅ F167 🐞 Lint knows rule messages — no-player-text exempts refusal reasons returned through check* helpers (~23 false finds in Glyphtender) — must · sprint 50
- ✅ F168 🔧 Upgrade notes + install order — per-module UPGRADES.md, install-module prints the steps since a game's version and refuses a module that needs a newer Dev Kit — must · sprint 50
- ✅ F169 🐞 Audio keeps the tuned mix — audio:check --fix moves the loudness difference into volumeDb so a mix tuned by ear stays as heard — should · sprint 50
```mermaid
flowchart LR
  F165[✅ F165 Lint installer comma]
  F166[✅ F166 Saves read old plain values]
  F167[✅ F167 Lint knows rule messages]
  F168[✅ F168 Upgrade notes + install order]
  F169[✅ F169 Audio keeps the tuned mix]
```

## v0.33 — Releases that don't need babysitting  ✅ released 2026-11-03 (v0.35.0) · planned 2026-11-03
Goal (Muzzy 2026-11-03: "releases that don't need babysitting"): /deliver stops looping on the planner and live-pass messages, crash maps build themselves, and a one-line test fix doesn't cost a 24-minute re-check (Glyphtender v0.13.0 / v0.14.0 deliveries).
- ✅ F172 🔧 Planner publish recognised from any chat — stop-plan-check only counts a publish by the Artifact tool; a chat opened outside the project publishes through the artifacts connector from a scratchpad copy and was asked to republish again and again (v0.32 look-back; 3+ times again 2026-11-03) — count a publish to the project's planner slug however it was sent — must · sprint 51 · approved 2026-11-03
- ✅ F173 🔧 Release waits on Muzzy's deploy — stop-plan-check lets a release that's waiting on Muzzy's server deploy hand back once with that to-do, instead of sending the turn back on "live-pass doesn't record a live check" (Glyphtender v0.13.0 looped 6 turns; Muzzy 2026-11-02: "yes") — must · sprint 51 · approved 2026-11-03
- ✅ F174 🔧 Crash maps by the release script — release.mjs / live-check.mjs builds releases/<v>/maps with the deploy workflow's env and checks its main-*.js.map matches the live page; check builds leave no strays (Glyphtender v0.12–v0.14 by hand, strays removed twice 2026-11-03) — should · sprint 51 · approved 2026-11-03
- ✅ F175 🔧 Test-only commits + slow tests — a test-file-only commit keeps the security review; check:fast flags a test over ~2 s with no time limit before GitHub's slower runner times it out (Glyphtender v0.14.0: red Checks + a 24-min re-check for a one-line `{ timeout }`) — should · sprint 51 · approved 2026-11-03
- ✅ F176 🐞 Sync keeps unpushed edits — setup.sh (run by /sync) copies ~/.claude-config over ~/.claude whole, so a ~/.claude edit not pushed yet is silently lost; keep (and name) a file changed here since the last sync instead (sprint 51: another session's /sync wiped the F172 hook fix at 13:17:59 — Muzzy 2026-11-03: "yes") — must · sprint 51 · approved 2026-11-03
```mermaid
flowchart LR
  F172[✅ F172 Planner publish recognised from any chat]
  F173[✅ F173 Release waits on Muzzy's deploy]
  F174[✅ F174 Crash maps by the release script]
  F175[✅ F175 Test-only commits + slow tests]
  F176[✅ F176 Sync keeps unpushed edits]
```

## v0.34 — Checks that don't cry wolf  ✅ released 2026-11-03 (v0.36.0) · planned 2026-11-03
Goal (Muzzy 2026-11-03: "let's just jam all the way through those bugs"): a red check means a real problem — the port lookup sees every server (and ignores closing connections), the starter's online test stops racing on GitHub, and a busy PC is named instead of reported red.
- ✅ F177 🐞 Port lookup you can trust — templates/ports.mjs reads one `netstat -ano`: a listener started from Claude Code's shell sometimes isn't in it (stop-servers says "nothing is listening" while the server answers; test-scripts stop-servers + port-preflight red 2026-11-03), and a port with only closing rows (TIME_WAIT, owner 0) is refused as busy (Glyphtender F97 + F99) — find a lookup that sees every listener, count only real listeners — should · sprint 52 · approved 2026-11-03
- ✅ F170 🐞 Starter online test race — the starter's e2e/online.mjs went red on GitHub a 3rd time and passed on a re-run (2026-10-30, run 41052406220: "Play again left the results up" and "Back on B's online results left the game's page (about:blank)"; before: v0.31.0 main + F161's branch, 2026-10-27; a 4th time 2026-11-03, run 41702523187 on dev/v0-33-releases — a plan-only commit, the same code green 4 min earlier) — find the race on a slow runner (likely the results' screen-stack open/close vs the rematch arriving), fix it, prove it with repeated runs — should · sprint 52 · approved 2026-11-03
- ✅ F171 🔧 Checks notice a busy PC — when check:fast fails only on timeouts, say "timeouts only — the PC is busy (name the busiest process)" and re-run those modules one at a time instead of reporting red (v0.32 look-back: another chat's bot sims held the CPU all night; every run went 11–14/24 red on timeouts and each module had to be proven alone by hand) — should · sprint 52 · approved 2026-11-03
```mermaid
flowchart LR
  F177[✅ F177 Port lookup you can trust]
  F170[✅ F170 Starter online test race]
  F171[✅ F171 Checks notice a busy PC]
```

## v0.35 — Steadier rooms and checks  ✅ released 2026-11-03 (v0.37.0) · planned 2026-11-03
Goal (Muzzy 2026-11-03: "your pick", from the v0.34 look-back): an online game never shows last match's results over a new board, and two check runs at once never break each other.
- ✅ F179 🧱 Rooms messages in one order — the rooms server sends the board (view) before the room at a match's start but after it at its end, so a game drawing from room.phase alone shows old results over a new board for a beat (F170 — Starter online test race); send them in one order (or useRoom applies both together) and say the rule in the rooms README — should · sprint 53 · approved 2026-11-03
- ✅ F178 🔧 check:fast refuses a second run — the framework's check:fast takes a lock like check:full's (.check-lock): a second run (the hand-back hook's, a helper's) waits or says "a check is already running" instead of sharing crashes' node_modules/.cache/worker-typecheck folder and turning red (v0.34 look-back: TS5058 at 4:27 PM, 2026-11-03) — should · sprint 53 · approved 2026-11-03
```mermaid
flowchart LR
  F179[✅ F179 Rooms messages in one order]
  F178[✅ F178 check:fast refuses a second run]
```

## v0.36 — A sync that knows its own work  ✅ released 2026-11-03 (v0.38.0) · planned 2026-11-03
Goal (Muzzy 2026-11-03: "keep going"): the PC ↔ laptop sync never mistakes this machine's own changes for the other machine's, so it never blocks a push for nothing — and still never pushes over the laptop's real changes.
- ✅ F180 🔧 Sync knows its own pushes — config-sync.sh status said INCOMING for 6 commits this PC had made and already applied, and refused to push until setup.sh ran (v0.34 look-back, 2026-11-03); count a commit this machine pushed (or files already identical) as applied — could · sprint 54 · approved 2026-11-03
```mermaid
flowchart LR
  F180[✅ F180 Sync knows its own pushes]
```

## v0.37 — A lean, measured BMUZ  ✅ released 2026-11-06 (v0.39.0) · planned 2026-11-04
Goal (Muzzy 2026-11-04: "this can't happen. we definitely need to avoid the inner-platform effect"): every BMUZ rule earns its place and is enforced by code where it can be (a "smart exe" — Muzzy), the framework keeps only proven parts, and one recipe says how parts move between games and the framework. Measured from the session history, not guessed. Feature freeze on the framework (bug fixes only) and games paused until it's done. After it: extract through the recipe, then games update (next milestone).
- ✅ F181 🔧 Hook firing log — every hook writes one line when it fires (rule, project, blocked/warned, time) to a local log, so the audit and later checkups see what each rule really catches — must
- ✅ F182 ❓ Rule inventory + verdicts — every rule in CLAUDE.md, the skills, PROJECT-FILES and the hooks: where it lives, ①②③, how often it fired in the past sessions, false alarms, a proposed verdict (keep · merge · make it a hook · delete) — a page Muzzy comments on; ✅ when he approves the verdicts
- ✅ F183 ❓ Framework inventory + verdicts — every brick, plumbing piece and quality gate: size, proven by which game, used by which game today, a proposed verdict (keep · freeze · move back to its game · archive) + the inner-platform test (time to start a tiny game from the starter vs plain) — a page Muzzy comments on; ✅ when he approves
- ✅ F184 🧱 Hook rule runner — one shared runner + one file per rule (id, what it checks, why with Muzzy's quote, its test, on/off), lint-tool style; today's big hooks split into rules with their tests kept — must · needs: F182
- ✅ F185 🔧 Slimmed rule set — apply F182's verdicts: rules merged or deleted, judgement rules made hooks, CLAUDE.md down to the judgement-only lines with the dated quotes moved into rule files — must · needs: F182, F184
- ✅ F186 🔧 Slimmed framework — apply F183's verdicts — must · needs: F183
- ✅ F187 🔧 Bloat test both ways — every addition names what it replaces (or "nothing" and why); /checkup runs a monthly removal pass from the firing log — should · needs: F181, F185
- ✅ F188 ❓ Module recipe — one page: what counts as a brick, plumbing or a gate; how a part comes out of a game; how it goes in; what proves it — needs: F186
- ✅ F189 🎮 Games list module candidates — Glyphtender and Goops each list candidates against the recipe, nothing extracted yet — must · needs: F188
```mermaid
flowchart LR
  F181[✅ F181 Hook firing log]
  F182[✅ F182 Rule inventory + verdicts]
  F183[✅ F183 Framework inventory + verdicts]
  F184[✅ F184 Hook rule runner]
  F185[✅ F185 Slimmed rule set]
  F186[✅ F186 Slimmed framework]
  F187[✅ F187 Bloat test both ways]
  F188[✅ F188 Module recipe]
  F189[✅ F189 Games list module candidates]
  F182 --> F184
  F182 --> F185
  F184 --> F185
  F183 --> F186
  F181 --> F187
  F185 --> F187
  F186 --> F188
  F188 --> F189
```

## v0.38 — Games take what both use  ✅ released 2026-11-06 (v0.40.0) · planned 2026-11-06
Goal (Muzzy 2026-11-06: "ok"; from F189 — Games list module candidates, `research/module-candidates/README.md`): the parts both games already wrote go into the modules they belong to, Goops takes Saves + Crashes + Lint (so they stop being frozen), and each game's update is rehearsed on a throwaway copy first — the real updates then run in each game's own session. No new module.
- ✅ F190 🧱 Save check replays the moves — the golden-save check replays every saved game's moves through the rules, so a save that no longer fits is caught (the 2026-11-04 gap; before Goops' progress moves onto Saves) — must
- ✅ F191 🧱 Settings the game follows live — one small UI kit helper from Glyphtender's `src/ui/gameSettings.ts`; replaces Goops' three hand-written copies (gooStyle, wallKick, readoutSetting) — must
- ✅ F192 🧱 Phone screen handling — full screen on phones (Glyphtender `src/ui/fullscreen.ts`) + the "turn your phone upright" card (Goops `src/ui/App.tsx`) in the UI kit, each switched per game — must
- ✅ F193 🧱 New version on first visit, fixed — Goops' fix (`src/main.tsx` 16–28: the page could stay on the old version) goes into the Version module — must
- ✅ F194 🔧 Goops catch-up rehearsal — on `.scratch/goops-catchup`: Goops to v0.39 + Saves, Crashes (its crash server set up on Muzzy's Cloudflare — Muzzy 2026-11-06: yes), Lint and F191–F193; every step timed, every hand fix noted; "Send crash reports" on by default (Muzzy 2026-11-06: ok) — must · needs: F190, F191, F192, F193
- ✅ F195 🔧 Glyphtender catch-up rehearsal — the same on `.scratch/glyphtender-catchup`, with the rooms 0.15.0 server update it waits on — must · needs: F191, F192, F193
- → F196 🔧 Test helpers — moved to v0.40 — Checks any game can reuse (2026-11-07)
- ✅ F197 ❓ Tutorial trial — on a copy, rewrite Glyphtender's first 3 tutorial steps as Goops-style lesson files; verdict: one tutorial module, or each game keeps its own — should · sprint 62 · Muzzy 2026-11-06: build it now, as building blocks (→ v0.39)
```mermaid
flowchart LR
  F190[✅ F190 Save check replays the moves]
  F191[✅ F191 Settings the game follows live]
  F192[✅ F192 Phone screen handling]
  F193[✅ F193 New version on first visit, fixed]
  F194[✅ F194 Goops catch-up rehearsal]
  F195[✅ F195 Glyphtender catch-up rehearsal]
  F197[✅ F197 Tutorial trial]
  F190 --> F194
  F191 --> F194
  F192 --> F194
  F193 --> F194
  F191 --> F195
  F192 --> F195
  F193 --> F195
```

## v0.39 — Tutorial blocks  ✅ released 2026-11-07 (v0.41.0) · planned 2026-11-06
Goal (Muzzy 2026-11-06: "the tutorial module can be brought into any game, and that game can utilize any of the elements from it. Sort of how you can load a library… build it now"): a tutorial toolbox any game installs and uses only the parts it wants. Goops' lesson player is its heart (proven unchanged in Glyphtender by F197 — Tutorial trial); the UI kit's Callout, tips memory and nudge timer already exist and stay where they are. Each game keeps its own steps, words, "the player did X" checks, look and when-to-teach rules. Glyphtender keeps its tutorial until Muzzy wants it redone; Goops swaps in its own session.
- ✅ F198 🧱 Tutorial module — a new `tutorial/` brick from Goops' lesson player: steps from lesson files (+ button words: Next / Got it / Play), wait for a tap / an event / a number / time, hold the game (pause, slow, only some controls), hints and retries, one lesson at a time (a queue), words per control type (keys / mouse / phone); installer, README, tests, conformance — must · sprint 63
- ✅ F199 🧱 Spotlight + bubble placement — the UI kit gets Goops' spotlight (dim everything but the thing being taught) and Glyphtender's placement rule (the bubble covers as little of the play area as it can) as Callout options — must · sprint 63
- ✅ F200 🔧 Dev Kit Lessons tab — edit a game's lesson files live while it runs (from Goops' own tab), for any game with the tutorial module — should · needs: F198 · sprint 63
- ✅ F201 🎮 Starter teaches — the turn-based starter gets a 3-step tutorial built from the module + kit blocks, so every new game starts with one and starter-check plays it — must · needs: F198, F199 · sprint 63
```mermaid
flowchart LR
  F198[✅ F198 Tutorial module]
  F199[✅ F199 Spotlight + bubble placement]
  F200[✅ F200 Dev Kit Lessons tab]
  F201[✅ F201 Starter teaches]
  F198 --> F200
  F198 --> F201
  F199 --> F201
```

## v0.40 — Checks any game can reuse  ✅ released 2026-11-07 (v0.42.0) · planned 2026-11-07
Goal (auto mode, Muzzy 2026-11-07: "/sprint auto mode"): the test tools games keep writing for themselves come from one place — a Dev Kit helper for e2e scripts, a before/after screenshot check, a swap rehearsal on a throwaway copy — and a game hears when its copied templates fall behind, like it does for modules.
- ✅ F196 🔧 Test helpers — a Dev Kit "open the Dev Kit / open this tab" helper for e2e that waits for the panel (Glyphtender `e2e/devkit-tabs.mjs`) + the before/after screenshot check as a BMUZ template (Glyphtender `e2e/shots.mjs`), both used by the turn-based starter — could · sprint 64
- ✅ F202 🔧 Swap rehearsal mode — `extract.mjs swap <id> --rehearse` runs a swap in a throwaway copy of a game (any folder name) without touching the real queue, so a module's swap is proven before the real game takes it — should · sprint 64
- ✅ F203 🔧 Stale template warning — the BMUZ templates a game copies (check-all.mjs, ports.mjs, checks.yml, slow-tests.mjs, shots.mjs) carry a version line, and session start names a game's copy that's behind, like modules — should · needs: ~F196 · sprint 64
```mermaid
flowchart LR
  F196[✅ F196 Test helpers]
  F202[✅ F202 Swap rehearsal mode]
  F203[✅ F203 Stale template warning]
  F196 -.-> F203
```

## v0.41 — Checks that hold still  ✅ released 2026-11-07 (v0.43.0) · planned 2026-11-07
Goal (Muzzy 2026-11-07: "your pick"): checks go red only when something really broke — a game's screenshots don't break on every /save, and the starter's screen check shoots only the sizes the game plays at.
- ✅ F204 🔧 Version label holds still in screenshots — while a check holds the screen still, the version module shows a fixed label (the real version is still checked), so the before/after screenshot check doesn't go red on menu + Settings after every /save (Glyphtender's freeze.ts shownVersion, moved into the module) — should · sprint 65
- ✅ F205 🐞 Starter's screen check follows the game's orientation — starters/turn-based/e2e/screens.mjs reads content/ui/style.json orientation like the shots check, so an upright-only game copying it doesn't shoot sideways sizes — could · sprint 65
```mermaid
flowchart LR
  F204[✅ F204 Version label holds still]
  F205[✅ F205 Screen check follows orientation]
```

## v0.42 — Steadier and safer  ✅ released 2026-11-08 (v0.44.0) · planned 2026-11-07
Goal (Muzzy 2026-11-07: "1 yes", then auto mode): the starter's checks stop crying wolf on GitHub, the Dev Kit's dev-server pages answer only pages the game served, a release's crash maps can't be overwritten, and the hand-off check names features from the right project.
- ✅ F207 🐞 Starter's online test stops flaking — the online e2e waits for what each click needs (both tabs seated) instead of a bare click; 10 runs in a row green — should · sprint 66
- ✅ F208 🔧 Dev Kit pages need a pass — dev-server pages answer only pages the game served: a per-session secret in the served page, sent with every Dev Kit call; a hand-made request from the Wi-Fi is refused, every browser that opened the game still works — should · sprint 66
- ✅ F209 🔧 Release maps never overwritten — a release build refuses to replace a crash map already under releases/ — should · sprint 66
- ✅ F210 🐞 Hand-off check reads the right project — feature names from the repo the turn worked in, not the chat's start folder — should · sprint 66
```mermaid
flowchart LR
  F207[✅ F207 Online test stops flaking]
  F208[✅ F208 Dev Kit pages need a pass]
  F209[✅ F209 Release maps never overwritten]
  F210[✅ F210 Hand-off check reads the right project]
```

## BMUZ 1.0 — The rebuild  ← current · planned 2026-11-08
Goal (Muzzy 2026-11-08: "games are on hold until you can discover, define, develop, and deliver what I'm looking for from BMUZ"): BMUZ becomes a plugin whose steps are data run by an engine inside Claude Code — every process repeatable like an exe, Claude the judgement inside each step. Vision: `research/bmuz-vision/VISION.md` · how: `ARCHITECTURE.md` · plan: `REBUILD-PLAN.md` · proof: `proof-results.md`. Code lives in its own repo (dev/bmuz); planned here until BMUZ gets its own planner (F213–F218).
- ✅ F211 🧱 BMUZ engine core — the proof's mod made real: pipeline format, journal, lock, doctor, checkpoints + undo list, band, watchdog, retries, tool limits, the 7 live must-fixes — must:bmuz-1.0 · sprint 67
- ✅ F212 🧱 BMUZ plugin on the PC — one plugin from BMUZ's own repo, installed for real on the PC, Claude Code version pinned (split 2026-12-01, Muzzy "1 yes": the laptop install moved to F240 — BMUZ on the laptop, at the milestone's end) — must:bmuz-1.0 · needs: F211 · sprint 67
- ✅ F213 🧱 Engine-written hand-off card — the card, one numbered question list, open questions + decisions lists, taste questions ask first — must:bmuz-1.0 · needs: F211 · sprint 67
- 🟢 F214 🔧 Save and sync pipelines — /save and sync run through the engine (first switch-over) — must:bmuz-1.0 · needs: F212
- 🔨 F215 🔧 Bug pipeline — report → reproduce as a failing test → fix → keep the test → matching places, the same way every time — must:bmuz-1.0 · needs: F212, F213
- 🔨 F216 🔧 Develop pipeline — task flow with a separate reviewer, plan card, sprint loop, overnight runs that never stall — must:bmuz-1.0 · needs: F215
- ✅ F217 🔧 Discover pipeline — the idea talk plus a research flow with checked sources — must:bmuz-1.0 · needs: F213 · sprint 67
- 🔨 F218 🔧 Define pipeline — makes the blocks from Discover's material: the one-page concept (GDD Part 1 — story, feelings, pillars, core verbs, scope per release, risks), a concept check, lock → Design (changed 2026-11-09: the TDD, feature map and plan-check moved to F227 — Design pipeline) — must:bmuz-1.0 · needs: F217 · sprint 67
- 🔨 F219 🔧 Deliver pipeline — (2026-11-10: Deliver and Release are separate stages again, Muzzy) the finished product made ready to hand over: final checks, polish, versions, a build per platform, security scans and review, store submission — must:bmuz-1.0 · needs: F216
- 🟢 F221 🔧 First setup — tools and accounts detected and walked through, at install or as a sidequest — must:bmuz-1.0 · needs: F212
- ⏳ F223 🔧 Hook diet — keep the safety hooks, retire the rest as pipelines take over — must:bmuz-1.0 · needs: F214, F215, F216, F219
- ⏳ F224 🔧 Journey tests — journeys J1–J8 as scripted runs before every BMUZ update; the finish line — must:bmuz-1.0 · needs: F223
- 🔨 F225 🔧 Where are you starting? — (was "Start from what you have"; widened 2026-11-09 after Muzzy's F218 live look: "thick and cludgey for someone of my experience") one short self-selecting opening (what you have · what you want from this pass) puts the designer in at ANY stage of the same pipeline — even a full idea back through Discover; the engine reads what they share and sets the real entry point even if their label is off; existing notes, rulebooks or a GDD go through an intake that fills the Discover shelves (each piece of material sourced) and lists the gaps; steps their material already answers are one-tap "keep"; every stage opens with a SHORT paragraph (which stage, its goal, what you'll do); "I don't know where to start" = Discover's spark (the experience question is the seed); never different behaviour by experience level; first real test: the Escape Pod Scramble remake — must:bmuz-1.0 · needs: F217, F218 · sprint 67
- ✅ F226 🔧 Six stages, one meaning each — (2026-11-10, Muzzy: "Ideate > Define > Design > Develop > Deliver > Release with research being callable anywhere"; research/bmuz-vision/stages.md) the names, commands and meanings in every daily skill, doc, hook and the planner: /discover → /ideate, a /design and a /release, /deliver kept; a Design and an Ideate state + colour in the planner; STATE Stage values listed; the daily skills route a new project to the F225 opening; "Double Diamond stage N" headings out; the full list of places: research/bmuz-vision/stage-audit-2026-11-09.md (written for five stages: /deliver now stays) + from F227 — Design pipeline (2026-11-11): the /design command and skill; define's design.md + build-plan.md move to it; the GDD template split; /roadmap, /sprint, /tdd, /proto, PROJECT-FILES and MODULE-CONTRACTS point at Design; GG13's build-plan commit check fixed — must:bmuz-1.0 · needs: F217 · sprint 67
- 🔨 F227 🔧 Design pipeline — assembles the blocks in whatever way feels right (cutting some, tweaking others): GDD Part 2 (rules, systems, numbers via proto sims, sketches and paper playtests that settle the concept's risks and lead/backup choices, look and sound), then the build plan that closes Design — the TDD, the feature map, and the plan-check flow (GDD, TDD and feature map checked against each other; moved from R8, define-research.md §3). Also from the 2026-11-09 audit: a /design command and skill; today's define stages/design.md + build-plan.md move here and leave /define; the GDD template split into Part 1 (concept, Define) and Part 2 (design); /roadmap, /sprint, /tdd, /proto, PROJECT-FILES and MODULE-CONTRACTS point at Design for the TDD and feature map; GG13's build-plan commit check fixed (it never matched the skills' own commit names — broken before 2026-11-09). (2026-11-11 scope call: F227 is the engine's Design pipeline; the daily-skill parts — the /design command and skill, define's design.md + build-plan.md moving, the GDD template split, the pointers, GG13 — moved into F226 — Six stages, one meaning each) — must:bmuz-1.0 · needs: F218
- 🔨 F228 🔧 Ideate pipeline — (2026-11-10, replaces Discover as the first stage; evidence: research/bmuz-vision/discover-live-review-2026-11-09.md) gather the material: "show me what you have" (every file and Drive folder read), "the game so far" written back per need (fixed · ideas · open), a few gap questions in gather mode (never "which one?", never the creative's answer read back as options, no fiction questions for a fictionless game), frame first; no research by default; ends sharper than the creative walked in — must:bmuz-1.0 · needs: F225 · sprint 67
- 🔨 F229 🔧 Research, callable anywhere — (2026-11-10) the sourced research flow built for F217 — Discover pipeline, started from any stage on a trigger (a creative block, a worry about being unique, something never built, a rule that doesn't work, something to improve, a risk to test, prior art before the concept locks); findings come back as "does this change anything?", never as a menu; the flow drops dead sources itself before its source check (2026-11-10 full run: Discover's theme dig BLOCKED three tries running on cited pages that 404 or have expired certificates) — must:bmuz-1.0 · needs: F217 · sprint 67
- 🔨 F230 🔧 Release pipeline — (2026-11-10) the public experiences it: launch, the live link and live check, players' first reactions — must:bmuz-1.0 · needs: F219
- 🔨 F231 🐞 Engine fixes from the Xong live look — (2026-11-10 run, SPRINT Notes 09:00–14:40) a bad question box never turns a live window into "nobody's here"; a waiting question box is never a stall and no stale restart fires later; links given at the start aren't asked for again; the engine's own tool rows stay out of sight — must:bmuz-1.0 · needs: F228 · sprint 67
- 🔨 F232 🔧 BMUZ follows the script — (2026-11-11, Muzzy approved the word-for-word script: research/bmuz-vision/bmuz-design-doc.html, "it's working well · keep going", "yes. looking good") the start, Ideate and Define rebuilt to say exactly what the script says: the GDD's 14 chapters with levels, free answers in chat and choices in a box, a welcome per stage, sketches captured in Ideate, the project page introduced at Ideate's end; Design / Deliver / Release follow it as F227 / F219 / F230 — must:bmuz-1.0 · needs: F231 · sprint 67
- ✅ F233 🔧 Finished games come in as fixed — (2026-11-13, from the F232 — BMUZ follows the script live look on Sirius Smugglers) a creative bringing a finished, played game takes a conversion path: the rules count as fixed, Define confirms what the rulebook decides in one pass, and only what the rules leave open and what digital adds is asked — must:bmuz-1.0 · needs: F232 · sprint 67
- ✅ F234 🔧 Steps ask only what's still open — (2026-11-13, Muzzy: BMUZ is "so strongly on rails"; "if you need to know something, ask") before each Ideate and Define step the engine asks, confirms or skips from what the design document really holds and what later stages need; "already decided" skips exactly one; every skip listed and reopenable — must:bmuz-1.0 · needs: F233 · sprint 67
- ✅ F235 🐞 Fixes from the Sirius Smugglers live look — (2026-11-14, Muzzy: "ok") the 13 findings of rerun 3: the lock gate, BMUZ bugs routed to BMUZ, ask once where it's used, question craft, page links + a real scope chart, decisions said in passing recorded — must:bmuz-1.0 · needs: F234 · sprint 67
- 🔨 F236 🔧 BMUZ hands back with a card — (2026-11-15, Muzzy, Sirius Smugglers Design live look: "still running into situations where it asks me to do something, but it doesn't show me what I'm supposed to do (or answer). the way you layout Done: You'll See:, Try It:, Proof, Your To-dos: Questions: blocks are great, and that should be mirrored… in BMUZ… don't drop the question cards"; picks: "your pick (no proof)" and "two steps") every time BMUZ hands the turn to the creative mid-stage, the engine writes a short card in one message: Done (what just happened), Try it (what to open: sketch links opened for them like the project page, never a bare file:/// link), Your to-do (the one thing to do now), then the question box last; a sketch asks "Played it?" before "Did it answer the question?"; no bare "Type your answer below." (it always says what it waits for); a check refuses a hand-back without the card. Builds on F213 — Engine-written hand-off card (the end-of-stage card). Seen: after S01's "Yes, keep… paste your values" only "Type your answer below."; S02's ready line and "Did S02 answer?" came in separate turns before he had played it. Waits until his Design live look is done (his run reads the bmuz code) — must:bmuz-1.0 · needs: F235 · sprint 67
- 🔨 F237 🔧 Tests written before the build — (2026-12-01, from Muzzy's Berlin summit playbook: Sogl, Bodrov, Zilberfeld, Diamantopoulos/Theodorou) in the Develop pipeline's build flow, a fresh helper that sees only the brief and the rulebook writes the feature's tests first; the engine runs them and records that they fail (red seen) before the builder starts; the builder may not change those test files (the existing test fingerprint refuses it); rules and game logic only, look/feel tasks keep today's way. Builds on F216 — Develop pipeline (its builder, reviewer and confirmer stay). Weighed: a test the builder didn't write can't be bent to fit the code · costs one more helper per feature. Built before Muzzy's F216 live look, so he looks once — should:bmuz-1.0 · needs: F216, F236 · sprint 67
- ✅ F238 🔧 Safety backstops — (2026-12-01, Berlin playbook: Ostrovsky, Pistunovich, Kitze) the holes the git guard leaves: reading .env and key files, recursive deletes outside the project, and the always-allowed `git reset` / `git push` lines in settings.local.json narrowed; deny rules plus guard tests in test-hooks; kept by F223 — Hook diet as a safety hook — should:bmuz-1.0 · sprint 67
- ⏳ F240 🧱 BMUZ on the laptop — (split from F212 — BMUZ plugin on the PC, 2026-12-01; Muzzy: "I won't do laptop installs until we're at major stopping points/milestones") pull bmuz + framework, the same install line, a fresh project shows the band — done once, when BMUZ 1.0 is otherwise finished — must:bmuz-1.0 · needs: F224
- 🔨 F241 🔧 Send to Claude — (2026-12-05, Muzzy's Sirius Smugglers live look: B007 — Sketch "Played?" box can't take pasted values, B008 — Card and notes show only as a summary line; Muzzy: "i just aim to avoid all the inefficiency of requests for users that make no sense") every sketch gets a ➤ Send to Claude button; BMUZ waits, the press reaches the chat that asked and it carries on by itself (proven 2026-12-05 in a scratch test: the press woke the chat with the values); notes may be typed any time while it waits; then "Did it answer?" with "Something to add"; Copy + paste stays as the fallback; and the engine's words reach the screen as written, never only inside a refusal — must:bmuz-1.0 · needs: F236 · sprint 67
- 🔨 F242 🔧 The record checks itself on every change — (2026-12-06, Sirius Smugglers in Design: Define answered Platform & Play, Scope and the slice, yet the matching Open Questions stayed open and Claude re-asked them; C01 read the Contract symbols off the art and that question stayed open too; the rules say Framed / Stolen Stash, the V4 art says Deal Gone Wrong / Hidden Stash, and nothing noticed. Muzzy: "making it happen at a single specific time doesn't feel right. it should happen dynamically… when new art is provided, or the rulebook changes… then check for conflicts… I want you to think critically and try to fix it properly.") Whenever something enters the record (a chapter written or locked, a Decision, new material read: art, rulebook, a Drive file, a sketch result), the engine runs a reconcile on the chapters it touches: every Open Question tagged to them (the "(Chapter)" suffix) gets a ruling (answered → closed · still open · moot), every "Fixed:" line there gets one (still true · conflicts → flagged to Muzzy with both sides quoted); the step can't close until each has a ruling (script check). Root cause found: gdd.mjs answerOpen() closes only on a loose TEXT match of the question, so an answer worded differently never closes it, and nothing reads the chapter tag. The gap walk (design skill 1b, prose only, no step in design.json) becomes this same reconcile run over the whole GDD when a stage starts, shown as one table. Also (Sirius 2026-12-07): a correction must reach every copy of the rule it replaces, not just open questions — after Muzzy's win correction ("face up OR face down"), the GDD Decisions line said "Replaces the earlier note", yet RULEBOOK.md's Flow still read "C.2 … This is the only way to win by Contract" and GDD line 260 kept the old decision; likewise the corrected Flow left GDD ch 4's old loop line. A decision that replaces another marks the old one replaced and finds where else it was written (Flow, chapters, rulebook sections). Still there at the Rulebook's end: RULEBOOK.md now contradicts itself (the win section "face up or face down", the Flow line 64 "This is the only way to win by Contract"), GDD line 45 keeps the old loop, and the rules-done check passed it ("3 TBD, 0 Rule A / Rule B") — the rulebook's done-check must also read each Decision that replaced another against the whole rulebook — must:bmuz-1.0 · needs: F241 · sprint 67
- ⏳ F244 🔧 Capsules — (2026-12-07, Muzzy's Sirius rulebook Flow: "capsules so that they can be strung together based on what the player does"; research/rule-capsules-2026-12-07.md; Muzzy "1. your pick. Call them capsules") a game's rules break into **capsules**: chunks that join like nodes in a flow chart. A capsule holds (or points to) everything that goes with it: its rules (when it can run, its arguments, what it changes, what's true after, what it triggers, what's hidden from whom, its paths and edge cases), its UI, and the framework pieces it pulls in (e.g. "play a card" → the zone and animation-arc pieces). One capsule per action / automatic follow-up / shared rule / card ability; variants are paths inside it (arguments), one test each. Built on the Table's Rules contract (check / apply → state + events / viewFor), no rules language. The turn is shown as a **flow chart** of capsules (Muzzy, same session, on the Flow shown as a numbered list: "it is MUCH easier to see in a flow chart. Maybe that's a better layout that BMUZ can implement to explain the flow of a turn") — on the project page and in the rulebook, the list kept as the text version. Design drafts the capsules from the rules for the creative to correct one at a time (replaces "walk me through a turn" when rules exist); the rulebook keeps teaching order with capsules as its reference section; the TDD gets a capsule map (one capsule ↔ its code file + tests); sketches are cut per capsule (a decision's feel) or per chained turn (rhythm). Pilot on Sirius first, then templates (GDD Part 2, TDD), the game's always-true rules in the Table self-test, "no undo past a reveal" in the turn flow, a check that every path has its test. Folds in the 2026-12-07 Ideas line "Draft the Flow from the rules as modules" — should:bmuz-1.0 · needs: F227, F216
- 🔨 F245 🔧 A reply that asks back is not an answer — (2026-12-07, Sirius rulebook night; Ideas 2026-12-07 "On rails with a flexible brain" + BMUZ bug B014) every reply to a box is sorted first (answer · correction · asked back); asked back stores nothing, Claude answers in its own words and may reword that one box showing the thing; "… ok" boxes name and show what they check — must:bmuz-1.0 · sprint 67
- 🔨 F246 🔧 A correction reaches every copy — (2026-12-08, the F242 extension, Sirius 2026-12-07: the win correction left the old rule in the rulebook Flow, GDD line 260 and ch 4's loop, and rules-done passed it) a replacing decision marks the old one replaced and every copy of the old rule is queued for a ruling through the record check; rules-done refuses while one is left — must:bmuz-1.0 · needs: F242 · sprint 67
- 🔨 F247 🧱 BMUZ's own question card — (2026-12-14, Muzzy on Doom Dial's first boxes: "I'd rather just type directly to claude than use that current built-in box"; his pick) BMUZ draws its own card above the chat box (any number of choices, numbered; the thing asked about shown in it; always 'skip' + 'what's this for'); the chat box is the answer field; a choice runs its action and is never saved as the answer; an asked-back reply keeps the card up; Claude's built-in box is no longer used in BMUZ projects. First a one-question proof (Your Idea) Muzzy tries on his screen; if it doesn't clearly beat plain chat, plain chat wins. RULE (Muzzy 2026-12-14, proof round 3 failed: '2 In this folder' moved on before he could paste; the name had no clear place to type — "any time you need an answer from the user, you have to give them the opportunity to actually type that in, and the explanation/expectation should be clear"): every question leads with what to type; a choice is never a step (round 4, Muzzy: "don't do multiple steps to get 1 piece of info"): it is either a way to answer by typing (talk about it, paste links, type the name: its number only points the chat box's hint at it; the first is pointed at from the start) or a whole answer (number + Enter answers with the choice's own words); nothing moves on or is sent while something promised is missing; every card has a way out at any point (round 7, he could not get rid of the card and had to send to move on): a close on the card and a typed close/cancel/not now, nothing sent, the answers kept for later; the chat box empties after each answer the card takes (round 6); nothing answers until Enter (round 9, Muzzy: 'i don't like that when i type a number, that it auto sends'): no number hotkeys, a click on a choice puts its number in the chat box, a number may carry more words ('2 but only on weekends'), and the button reads Submit answers — becomes a check on script.md when F247 is built. Confidence ~75% for the box problems, ~45% for all asking problems without B015 — must:bmuz-1.0 · sprint 67
- ✅ F239 🔧 CLAUDE.md checked against reality — (2026-12-01, Berlin playbook: Shoja, Hric) /checkup reads ~/.claude/CLAUDE.md and every project CLAUDE.md, checks that each file, folder, command and hook named still exists, and lists the lines that point at nothing — could:bmuz-1.0 · sprint 67
```mermaid
flowchart LR
  F211[✅ F211 Engine core] --> F212[✅ F212 Plugin on the PC]
  F211 --> F213[✅ F213 Hand-off card]
  F212 --> F214[🟢 F214 Save + sync]
  F212 --> F215[🔨 F215 Bug pipeline]
  F213 --> F215
  F215 --> F216[🔨 F216 Develop pipeline]
  F213 --> F217[✅ F217 Discover pipeline]
  F217 --> F218[🔨 F218 Define pipeline]
  F216 --> F219[🔨 F219 Deliver pipeline]
  F212 --> F221[🟢 F221 First setup]
  F214 --> F223[⏳ F223 Hook diet]
  F215 --> F223
  F216 --> F223
  F219 --> F223
  F223 --> F224[⏳ F224 Journey tests]
  F217 --> F225[🔨 F225 Where are you starting?]
  F218 --> F225
  F217 --> F226[✅ F226 Six stages]
  F225 --> F228[🔨 F228 Ideate pipeline]
  F217 --> F229[🔨 F229 Research anywhere]
  F219 --> F230[🔨 F230 Release pipeline]
  F228 --> F231[🔨 F231 Live-look engine fixes]
  F231 --> F232[🔨 F232 BMUZ follows the script]
  F232 --> F233[✅ F233 Finished games as fixed]
  F233 --> F234[✅ F234 Ask only what is open]
  F234 --> F235[✅ F235 Sirius live-look fixes]
  F235 --> F236[🔨 F236 Hands back with a card]
  F218 --> F227[⏳ F227 Design pipeline]
  F216 --> F237[🔨 F237 Tests before the build]
  F236 --> F237
  F238[✅ F238 Safety backstops]
  F239[✅ F239 CLAUDE.md vs reality]
  F224 --> F240[⏳ F240 BMUZ on the laptop]
```

## Later
- 💤 F220 🔧 Milestone review pipeline — a retro flow that turns lessons into proposals Muzzy approves (moved to Later 2026-12-05, Muzzy: "yes, that makes sense" — doesn't block making games) — should · needs: F216
- 💤 F222 🧱 BMUZ for anyone — Muzzy's paths, accounts and machines into a profile; style rules sorted everyone / just me (moved to Later 2026-12-05, Muzzy: "yes, that makes sense" — doesn't block making games) — should · needs: F221
- 💤 F57 🔧 3D picker — click a 3D thing in the game to tune it (raycast + 3D outline, same Select tab) — could · needs: F55 · when a 3D game needs it
- 💤 F105 🧱 Crash reports, round 2 — reports kept while offline across sessions, a private web page (mark fixed, "came back" flags), freeze / long-stall signals, the rate-limit binding — could · needs: F89
- 💤 F106 🧱 Crash reports, round 3 — charts over time (Analytics Engine), a player "report a bug" button, native crashes from app-store / desktop builds — could · needs: F105
- 💤 F92 🔧 Tech-lead checks — a new content/ file or top-level src/ folder without a TDD change → sent back; a performance budget line in check:full (bundle size vs a budget in content/) — could · tech lead rows
- 💤 F97 🧱 Saves on app stores + Steam — the same saves on Capacitor (Preferences), Electron (userData files) and Steam Cloud, behind the same API (research layer 6) — could · needs: F101 · waits for the store run-through (Ideas; Claude's call 2026-10-20: built against real store builds, not stand-ins)
- 💤 F99 🧱 Saves in Unity — the same save format in C# (persistentDataPath files) (research layer 8) — could · needs: F101 · waits for the first Unity game (Claude's call 2026-10-20)
- 💤 F64 🧱 Realtime starter — `starters/realtime` (from Goops' wiring, built in the framework — framework work, not Goops') — a tiny playable realtime game with every module wired and the pack green on day one; /define copies it, the TDD only describes what's different (split 2026-10-26: the turn-based one is F151, v0.24) — should · needs: F62 · moved to Later 2026-10-26 (Muzzy: "good to go": the turn-based starter already guards every update)
- **Dev Kit Time tool extras: slow motion + step one frame** on the rules clock (F60's should-part, moved 2026-10-26 — nobody has asked yet) — should
- **Roll Better gets the safety kit when it comes off the shelf** (F79 checkup, 2026-10-19): reinstall its pieces with install-module (→ check:framework), GitHub checks, check-run lock; its privacy link still points to example.com (F76 check). Kept here, not in its repo: its master publishes the live site on any push
- **Oct 18 list, lower value** (audit 2026-10-19): a guard for wrangler `--persist-to` / a second dev server · new content/*.json → nudge to list it in the TDD · HUB.md machine to-do read at session start · plan-lint checks that a task's named files exist · a lint for raw numbers in game logic (large, noisy) · a knob sweep for sketches
- **AI standard: looks human** (Muzzy 2026-10-05: "when possible, the AI should visually come across as human. If a human would drag, they should too") — every AI action shows the same motion and timing as a person's; write into design/ai.md when Glyphtender's draft fix lands
- ✅ done (noticed 2026-10-24: the Dev Kit Color tab — every UI kit colour + "UI shape & feel" sliders, live, saved to content/ui/style.json; devkit/kit/color/). 🔧 Theme Tuner sliders in the Dev Kit (playground-style) — should
- Unity twin: sinanata UI Toolkit design system + same layout classes, screen stack, catalog names, style.json — should (when a Unity game needs UI)
- Textured extras (Kenney CC0 9-slice panels) — could
- → v0.20 F138–F140. Dark console + Fantasy presets — could (Muzzy 2026-10-24: "C later" — after v0.19; /sketch samples to pick from first)
- Next modules (BMUZ-PLAN step 2): inventory all projects for candidates — Roll Better's online rooms, drag-to-zone, physics dice

## Ideas
Marks (audit 2026-11-07): ○ OPEN still true · ◐ PARTLY · ✅ DONE by a feature · ✗ STALE · → GAME a game’s own session · → F## a feature took it. An unmarked line was already marked before.
- 2026-12-07 — ○ OPEN — Design pipeline (Muzzy's Sirius `bmuz go`, journal 2026-12-07). **Sketches start from Muzzy, and a miss is a conversation, not a bug.** Before building any UI sketch, offer: (a) he describes or sketches it himself, or (b) a few rival sketches from a short description or the GDD; then rounds of revisions. Muzzy: "I can create a few sketches showing different UI for this function based off a short description (or from the GDD). Or you can give me a new description to start from. Either way, we can do a few rounds of revisions." Same root as the S04 miss the engine filed as BMUZ bug B010 (Muzzy: "that's not a bug at all… if you deliver something that I don't like the design of, you need to be able to handle it"): sketch-play needs a "missed: talk it through, redo" path that doesn't need ➤ Send to Claude. The engine saved this only in Sirius's GDD; it belongs in Design for every game. Proven the same night: at Variation Sketches (S05 Turn controls, S03, S06, S04 again, S07) the step went straight to "Build them in this order? Yes, build them / Change…" — his decision sat in the GDD Decisions and the script never read it. Saved decisions about HOW we work must change what the steps do, not just sit in the GDD.
- 2026-12-07 — ○ OPEN — Design rulebook step (same session). **A rulebook-writer skill.** "Closest games" research is weak for an unusual game. Muzzy: read the rulebooks of the ~top 100 BGG games, analyse their order of information and style, make a "rulebook writer" subskill and call it to write/refactor a game's rulebook. The session ran it one-off as research-flow topic "prior-art" with his angle in the brief; the research flow has no "how rulebooks are written" topic. Result confirmed it (sirius .planning/research/design-rulebooks.md): his angle sat in the title, but the fixed prior-art questions still asked about "the closest games" ("How do the rulebooks of the closest games explain one turn…"), in Discover's shape (Bricks, Hooks, Twists, "So what (draft for Define)") during Design.
- 2026-12-07 — ○ OPEN — Engine, helpers (same session). **A blocked helper asks or hands off; it never just goes thinner.** A research helper in rules-research was refused Read ("a helper may not use Read in step rules-research"). Muzzy: "when that happens, it should either check with me, and/or toss the task to a claude that can (like you)." So: a tool refusal inside a helper surfaces to the session (ask Muzzy, or route the piece to the main Claude / a helper allowed to do it) instead of silently carrying on without it. Seen right after: another rules-research helper tried to hand back and was refused too ("a helper may not use SubagentHandback in step rules-research"), so the engine's own allow-list blocks the very hand-off he wants: allow handback in every helper step.
- 2026-12-07 — ○ OPEN — Engine, "any.noted" decisions (same session). **A saved decision never adds a rule he didn't say.** Muzzy: "barter a contract that is face down, it's put back face up and you get the bonuses. barter a contract that is already face up, you either win, or you don't"; saved as "…you can **only** win by bartering a Contract that's already face up" and the Flow then wrote "This is the only way to win by Contract". Fix idea: the decision line keeps his words beside the rewrite, and a rewrite that adds "only / never / always" not in his words gets read back as a question first. Confirmed wrong (same session, How to Win): "You can win by contract two ways. Barter on a face up OR face down contract while holding its 3 contraband symbols" — the added "only" survived his "This is correct" on the Flow (the long list buried it) and cost a correction round two steps later.
- 2026-12-07 — ○ OPEN — Every question the engine asks (same session, rulebook edge cases). **A question shows the thing it's about.** Asked "What happens when High Alert moves a Smuggler who's on the Space Force's Planet…" without the card's text. Muzzy: "It's best if you also include what the text on the cards say so I have direct reference. this should be a standard - always include the thing you are asking about so there's direct reference." Fix idea: a question line about a named card / rule / piece carries a `ref` slot (the card text, the rule line, or the image) and the engine refuses the box without it, the way it already refuses missing slots. Same night, the bare "Is that right?" box (design.rulebook.ok) after the Hidden-information section: "what question am I answering? reframe the question. you're waiting because you didn't ask anything." The section was said as text before the box, but the box itself names nothing — so "Is that right?" boxes carry the section name and its lines too (e.g. "Hidden information — is this right?" + the 3 lines). Worse: when Claude tried to reframe it as he asked, the engine refused ("every question box in this step comes from the script… ask exactly the box it returns") and the same bare "Is that right?" went straight back to him. The fixed-box rule must allow the creative's own request to reword — or the box's text must be good enough that he never needs to ask.
- 2026-12-07 — ○ OPEN — Design rulebook "secrets" + Define pillars (same session). **Draft what's standard, ask only the exceptions — and pillars he doesn't recognise are a Define failure.** The box "What's secret, from whom, and until when?" (options: Nothing is secret / Show me your take) cited GDD pillar "Hidden Deals" for reference. Muzzy: "this isn't really a question… listed some pillar that i'm not familiar with… a pillar is something the game is designed around. a very important, non breakable experience. cards face down are... as a state based effect... hidden. what are you even asking here?" Fixes: (1) the secrets section is drafted from the rules (hands hidden, face-down hidden until revealed = a state, peeks come from card abilities) and only asks about exceptions; (2) a pillar the creative can't place means Define wrote it for him: pillars must be his words or picked by him knowingly, and a later stage that quotes one he disowns sends it back to Define as a question (Sirius GDD §2 "Hidden Deals", Level: chosen).
- 2026-12-07 — → F245 A reply that asks back is not an answer — Engine, every box (same session; the root of the night's friction). **On rails with a flexible brain: a reply that asks back is not an answer.** After two "what question am I answering?" replies got the same bare "Is that right?" box: "you're getting stuck. you're reading a script without doing any actual thinking. you're on rails, when I want you to be on rails with a flexible brain. i said I didn't understand you, and you just restated things. is it because I'm answering in 3, and not in 4?" Checked bmuz plugin/hooks/engine.js: no — "Type something." (3) and "Chat about this" (4, F235 task 8) are both taken as the box's answer; there is no path for "I'm confused / I'm asking you something", and the fixed-box rule then forces the same box back. Fix: Claude judges each reply first — answer, correction, or question/confusion; a question or "I don't understand" gets a real reply in Claude's own words (rethink, reword, show the thing) and the step stays open; the script fixes WHAT must be settled, not the words it's asked in. Also the same night: "Show me your take" (B013), the secrets question, the "teach me a turn" Flow ask — each was the script's words winning over thinking about this game. And the Names box ("What do players call each thing and each action?"): "such a broad question that I don't even know where to begin… would be a terrible question if my game had a hundred pieces and terms… you have a rulebook that already tells you what things are called, so this is a waste of my time and frustrating to boot." Rule for every Design box: never ask the creative to produce a list Claude can read from his material — Claude drafts it (glossary from the rulebook) and asks only about the clashes it found (e.g. Framed vs Deal Gone Wrong); a "list everything" question is refused by the engine's own check.
- 2026-12-07 — → F244 Capsules — Design rulebook, the Flow step (same session). **Draft the Flow from the rules as modules; don't make him teach it.** The step asked "walk me through one turn… as if teaching a friend" with a one-line loop summary that was wrong ("pick 2 of your 3 actions → the Space Force follows your move": really pick 1 of the available, do it, pick a 2nd; Space Force only follows Shuttle/Hypergate; last 2nd action locked next turn). Muzzy: "now that you understand the high level, and you have access to the rules, I think you can organize this into modules", e.g. A.1 Shuttle no Booster · A.2 Shuttle + Booster · B.1/B.2 Hypergate · C.1a Barter Contract win · C.1b Contract incomplete · C.2 Trap · C.3a/b/c Contraband hidden/visible/Trap play: "capsules so that they can be strung together based on what the player does", plus the Space Force's own states after each move (incl. ending the game). So: when rules exist, Claude drafts the Flow as a set of chainable modules + the follow-up state machine for him to correct; the "teach me" question is for games with no rules yet. The loop summary shown back must come from the rules, not a compressed one-liner. Seen again at flow-check's end: after he corrected it and said "This is correct", the step still wrote GDD chapter 4's core loop as "You pick 2 of your 3 actions… then the Space Force follows your move" — a correction to the Flow must also rewrite the GDD's loop line (and anything else that quoted the old one). Researched 2026-12-07 (research/rule-capsules-2026-12-07.md): adopt as one capsule card per action / follow-up / shared rule / card ability (his A.1…C.3c are *paths* through 3 capsules, passed as arguments, one test each), on top of the Table's existing Rules contract (check = before, apply → state + events = after + triggers, viewFor = hidden from whom); pilot in Sirius's Flow step before templating it.
- 2026-12-05 — ○ OPEN → F216 — Develop pipeline (ICM study: github.com/RinDig/icm-architect, arXiv 2603.16021; Muzzy: "whichever takeaways you want… plan where it fits"). **Every pipeline step says what it reads.** An optional `reads` list per step in docs/pipeline-format.md (exact files, plus a "don't read" list); the engine checks they exist before the step and hands the helper only those. Replaces: the free-form helper brief (F237's tests-first helper already works this way, by hand).
- 2026-12-05 — ○ OPEN → F214 — Save and sync pipelines (ICM's "walk test"). **A cold read proves the save.** Save's last step: a fresh helper reads only STATE.md (and at most 2 files it points to) and must name the stage, what's being done and what's next; a wrong answer sends the save back. Replaces: checking ▶ RESUME HERE by eye. Also one journey in F224 — Journey tests.
- 2026-12-05 — ○ OPEN → F214 — Save and sync pipelines (ICM's links.py). **Planning links that point at nothing.** Widen scripts/claude-md-check.mjs (F239) to the links and paths in STATE, ROADMAP and SPRINT; run it in save and /checkup. Replaces: the Later line "plan-lint checks that a task's named files exist".
- 2026-12-05 — ○ OPEN → F221 — First setup (ICM's restructure mode). **Move a planning file safely.** When converting an older project, list what links to a file before moving it, and refuse a rename that only changes upper/lower case (on Windows `CONTEXT.md` silently replaces `context.md`). Replaces: ad-hoc moves in SETUP-AND-CONVERT.
- 2026-12-05 — ○ OPEN → F222 — BMUZ for anyone (Anthropic's memory docs: path-scoped `.claude/rules/`). **A slimmer always-loaded CLAUDE.md.** While sorting rules into everyone / just me, move rules that only matter in some folders into path-scoped rule files. Replaces: part of the 102 always-loaded lines. Needs a check that hooks still find each rule.
- 2026-12-05 — ✗ NOT TAKEN (ICM study). Numbered stage folders, one agent instead of helpers, a separate shared/output folder per run, an 8k-token cap per step: games loop between stages, Anthropic's own posts favour clean-context helpers, `content/` vs `.planning/` already splits the two, and the engine has step tool limits + the context check.
- 2026-12-06 — ✂️ CUT F243 — Work done off the engine joins it (Muzzy "1. a": "going forward, bmuz should be the only one making the sketches for games anyway, so it shouldn't ever NEED to accept an outside sketch"). Built + review-fixed, kept unmerged on bmuz branch dev/f243-joins-engine d346050 (this PC only); C01 transferred by hand instead (sirius ff1953b).
- 2026-12-01 — ✅ DONE by guard-git GG16 (2026-12-05, ~/.claude-config dd51abb; the F241 builder did it again). **A guard against bare `git stash` / `git stash pop` while helper worktrees exist.** Worktrees share one stash list, so a bare pop can take another helper's entry; the develop skill already says `git stash push -m "<why>"` + `apply <sha>`, but a helper used bare stash/pop anyway (checked: nothing mixed). A guard-git rule could refuse a bare `git stash` / `pop` when `git worktree list` shows more than one, naming the safe form.
- 2026-12-01 — ○ OPEN (Berlin playbook: Chawla/Koul, Vinck). **A lesson about Claude's own mistake leaves a test behind.** Today HC13 only checks that the lesson's file changed; when the lesson lands in a hook, ask for a new test-hooks case too. Decide with F223 — Hook diet.
- 2026-12-01 — ○ OPEN (Berlin playbook: Strumpflohner, Khourshid). **Overnight runs get a turn cap per feature, not only a time cap** (feature.json has watchdogMs + timeoutMs; nothing counts turns). Decide with F216 — Develop pipeline's overnight runs.
- 2026-11-11 — ○ OPEN (for F216 — Develop pipeline's overnight runs, or F223 — Hook diet). **Check how full the chat is between features, in the BMUZ engine too.** Today's skill does it (~/.claude/config/bmuz/scripts/context-check.mjs: keep going under 45%, carefully to 51%, wrap up from 52%; chats compact at ~60%). Muzzy: "that's fantastic. good addition. this a great standard we should maintain." The engine's loop should run the same check after each feature and say its line in the progress card.
- 2026-11-09 — → F225 (the stage intro paragraph + hand-over; Muzzy's live-look notes 2026-11-09). **Say which stage you're in, and when you're ready for the next.** Muzzy: "it should sort of tell you when you're in a specific stage of the process. and when you're ready to move on to the next one, unless there are revisions or something." Claude's pick: the band names the stage as well as the step ("Discover · step 4 of 11 · theme dig"), and every stage's last card ends with a ready line ("Discover is done: ready for Define — `bmuz go`") unless revisions are open, in which case it names them instead. Plan it with F226.
- 2026-11-09 — ○ OPEN (noted 2026-11-09, for R6 — Develop + overnight runs). **Overnight gates: a bedtime check.** Muzzy: "the whole point of doing an overnight run is that it works while I sleep… maybe there's a way to pre-mortem, and KNOW what it might ask for, and ask for pre approval?" Claude's pick: gates are written in the pipeline file, so before an overnight run the engine lists every gate it could hit with its default; Muzzy says yes/no per gate once. Taste gates (name, look, plan card) take the default + an Ask Muzzy line; hard-to-undo gates (publish, release, delete) always wait; surprises BLOCK and the run moves on to the next feature. Until then every gate waits (V25). Decide when R6 is planned — not before.
- 2026-11-07 — ○ OPEN (noted 2026-11-07). **The starter's first bot-speed settings test is flagged slow** (check:full's slow-test warning, sprint 66: src/game/settings.test.ts "starts at the row default, Normal" 1.8 s in the full run, ~0.8 s alone): the first `await import('./settings')` after resetModules loads the module graph cold — a one-time load, not game logic; GitHub has passed it so far. Fix when it bites: warm the import in a beforeAll (or give that one test `{ timeout: 20_000 }` with the reason).
- 2026-11-07 — → F207 — Starter's online test stops flaking (sprint 66). **The starter's online e2e flaked on GitHub again** (sprint 65, run 42412069026: `FAIL locator.click: Timeout 30000ms exceeded` in online, nothing online-related changed; the next push was green) — the v0.30 look-back noted the same timeout on main; find what the click waits on (a second tab not seated yet?) and wait for that instead.
- 2026-11-07 — → F205. **The starter's e2e/screens.mjs ignores the game's orientation** (F196 — Test helpers' helper): it always shoots the 7 sizes; a portrait game copying it would shoot sideways sizes — read content/ui/style.json orientation like templates/shots.mjs does.
- 2026-11-06 — → F202. `extract.mjs swap --rehearse`: run a swap on a throwaway copy of a game (any folder name) without touching the real queue — F198's rehearsal had to swap by hand (Sprint 63 Notes).
- 2026-11-06 — → F203. **A game's copied templates (scripts/ports.mjs, check-all.mjs) go stale silently** (F195 — Glyphtender catch-up rehearsal: its ports.mjs was behind; nothing said so): stamp templates with a version and let session start name a stale copy, like it does for modules.
- 2026-11-06 — → F209 — Release maps never overwritten (sprint 66). **A second release build of the same version overwrites its committed crash maps silently** (F195 — Glyphtender catch-up rehearsal): crashes' moveMaps could refuse to replace a map already under releases/ (or one git tracks), with a test. Rare — release.mjs bumps the version every time.
- 2026-11-05 — ○ OPEN (checked 2026-11-07). **Report-only mode doesn't cover publishing a page** (F185 — Slimmed rule set): GE10 holds edits, commits, pushes and deploys after "assess / analyze…", but the claude-artifacts publish tools aren't wired to any hook — wiring them needs a new matcher in ~/.claude/settings.json (Muzzy's file).
- 2026-11-05 — ○ OPEN (checked 2026-11-07). **HC10 (wake-up rule) can read the Stop hook's own `background_tasks` list** (docs: code.claude.com/docs/en/hooks) instead of parsing the transcript — record one real Stop input first to see the field's shape, keep the transcript read as the fallback.
- 2026-11-04 — → F190 (✅ v0.38; F206 was planned for it by mistake 2026-11-07 and dropped). **Golden-save check passes a save whose moves no longer fit the rules** (found by F183 — Framework inventory + verdicts' Nim test, `research/audit-2026-11/framework.md` §5): the starter's golden-save test still passed with a tic-tac-toe move (`{ cell: 4 }`) in a Nim save — it checks the save's shape, not that its moves replay; a game changing its moves finds out only when Continue throws. After the v0.37 freeze: replay the saved moves through the rules in the check.
- 2026-11-03 — → F178. **The hand-back hook's check:fast runs beside a check:fast already going** (sprint 52, F171 — Checks notice a busy PC proof): stop-check-fast started its own run while a background one ran; both use crashes' node_modules/.cache/worker-typecheck and one deleted it under the other (TS5058, 1 red). Fix idea: framework check:fast takes a lock like check:full's (.check-lock) and a second run waits or says "a check is already running"; or the crashes test uses its own temp folder per run.
- 2026-11-03 — → F179. **Rooms: the board and the room arrive in opposite orders** (found by F170 — Starter online test race's helper): at a match's start the server sends the new board (`view`) first, then the room (`phase: "playing"`); at its end, the room first, then the board (src/rooms/server/roomServer.ts handleStart → afterGameChanged, then sendRoomToEveryone). A game that draws from `room.phase` alone shows the last results over the new board for a beat (the starter now waits for both). Fix in the module: send the room before the board at start, or have `useRoom` apply both together — and say the rule in the rooms README.
- 2026-11-03 — → F176 (sprint 51, Muzzy "yes"). **setup.sh overwrites newer local edits in ~/.claude** (sprint 51, F172 — Planner publish recognised from any chat): another session's start-up re-copied ~/.claude-config over ~/.claude at 13:17:59 and wiped a hook fix + its tests that weren't pushed yet — nothing warned. Fix idea: setup.sh / config-sync skips (and names) a file whose ~/.claude copy is newer than the last sync and differs, instead of overwriting it; or the PostToolUse hook copies each ~/.claude edit into ~/.claude-config at once. Workaround meanwhile: push each ~/.claude edit right after it lands.
- 2026-11-03 — ◐ PARTLY — (1) done by F175 — Test-only commits + slow tests; (2) pushing the branch earlier in /deliver still open (checked 2026-11-07). **Release gates and test-only commits + slow tests on CI** (Glyphtender v0.14.0 /deliver): (1) a 3-whole-game unit test (party/savedMatch.test.ts) passed locally but hit vitest's 5 s default twice on GitHub's runner → red Checks, a fix commit, then a fresh full check + both reviews just for a one-line `{ timeout }` change. Ideas: the starter / check:fast flags a test over ~2 s locally with no explicit timeout; release.mjs lets a test-file-only commit carry the security review (nothing players get) and maybe the full check if only *.test.ts changed. (2) release.mjs's dry-run lists the open gates but the merge's Checks wait comes after the plan edits — push the branch earlier in /deliver §2 so a red CI shows before the notes are written.
- 2026-11-02 — ○ OPEN — waits on Muzzy’s go (checked 2026-11-07). **Rank ladder support (asked by the Goops session; waiting on Muzzy's go)** — Goops is shrinking 51 → 31 ranks (Muzzy: "BMUZ and the Framework should make it easier to pivot when necessary"; audit games/goops/.planning/research/ladder-30.md §4: rank gates in 14 fields / 9 content files, faces.ts hard-codes 10/20/30/40, ~525 test lines restate ranks). Asks: (1) Dev Kit **Ladder tab** — reads the game's ladder file (content/tuning/ladder.json: named beats → rank), chart rank · beats · unlocks (adapter ladderRows()), a beat's rank editable live, Save writes only the ladder's own keys; (2) lint rule **no bare rank numbers** in code/tests/e2e compared to a rank (ask rankOf('wild'); `// tuning-ok:` escape). Goops builds ladder.json + src/progress/ladder.ts first and queues it with extract.mjs → a framework `ladder` module.
- 2026-11-02 — ✅ DONE by F172 — Planner publish recognised from any chat (checked 2026-11-07). **stop-plan-check: count a planner publish made from a scratchpad copy** — a chat opened in dev/framework can't attach Glyphtender's files ("only files this session is allowed to read"), so /ppp step 2 publishes a scratchpad copy; the hook still asked for a republish 2 more times (the server answered "unchanged"). Accept a publish_files call to the planner's slug whose files have the same bytes, or ask Muzzy for /add-dir.
- 2026-11-02 — ✅ DONE by F173 — Release waits on Muzzy’s deploy (checked 2026-11-07). **stop-plan-check: let a release wait on Muzzy's server deploy** (Muzzy 2026-11-02: "yes"; next session: /update-config to let Claude edit ~/.claude/config/bmuz/hooks, then land it) — Glyphtender v0.13.0 looped 6 turns on "live-pass doesn't record a live check" while the recipe needed Muzzy to paste `! … party:deploy` (auto mode refuses wrangler deploy). Fix ready, blocked for Claude as self-modification: in ~/.claude/config/bmuz/hooks/stop-plan-check.mjs §8 skip the live-pass problem when the last message names `party:deploy`.
- 2026-11-02 — ✅ DONE by F174 — Crash maps by the release script (checked 2026-11-07). **crash maps built with the deploy's settings, by a script** (Glyphtender v0.12.0 + v0.13.0, by hand both times; v0.13.0's first copy came from e2e:update's local build — wrong hashes): release.mjs or live-check.mjs builds `releases/<v>/maps` with the deploy workflow's env (VITE_PARTY_HOST…) and checks main-*.js matches the live page; Roll Better's sw-update.mjs (Glyphtender's source, B020) still leaves its build-99 + local maps — Glyphtender's fix: e2e/sw-update.mjs. Also (2026-11-03): check:full / check:fast's own builds leave 15+ untracked maps in releases/<current>/maps (Glyphtender, after Sprint 33's checks) — the crashes module's maps plugin should write only for a release build (a flag the release sets), never for checks.
- 2026-11-02 — → F210 — Hand-off check reads the right project (sprint 66). **handoff-check names features from the wrong project** (~/.claude/config/bmuz/hooks/handoff-check.mjs:34): it reads ROADMAP from the session's start folder, so a framework-started chat working in Glyphtender had Glyphtender's Steady Story chart shot renamed to the framework's "Saves" and was sent back 3 times — read the ROADMAP of the repo the turn's tools worked in (the cd / file paths), and never suggest a name from another project.
- 2026-11-02 — → v0.34 F177. **check-all pre-flight refuses a port with only closing connections** (Glyphtender F99 — Bots wait in an empty match): after a wrangler server was stopped, check:full said "Port 1994 (online4) is held by (a system process)" twice — netstat showed only TIME_WAIT / FIN_WAIT_1 rows (owner 0), no listener; it ran once they cleared (~1 min). Fix in templates/check-all.mjs: count LISTENING only (or wait up to ~60 s for closing rows before refusing).  (BMUZ template, ~/.claude/config/bmuz/templates/check-all.mjs + each game copy)
- 2026-11-02 — ✅ LANDED 2026-11-02 (Muzzy OK, outside auto mode: live-push.mjs isDocs, /bug skill step 1, release.mjs leftover-maps refusal — tested on Glyphtender) — **From the Glyphtender v0.16 look-back (v0.12.0) — for the BMUZ session to land (auto mode refused Claude editing ~/.claude, ask Muzzy):** (a) **hook: live-push.mjs isDocs() should count releases/<v>/maps/ as not-code** — the crash maps committed after the release build forced a second smoke pass (`|| /^releases[/][^/]+[/]maps[/]/.test(file)`); (b) **checklist: /bug skill, Fixing a bug — a flaky check is run ALONE first and measured (how often, which pixels / which wait) before a fix is planned** (③ judgement; Glyphtender sprint 31 retro after two B028 guesses were ruled out); (c) **release.mjs: refuse leftover releases/<build>/maps from a local check build (not the release build) with a one-line “delete it” fix** — it currently says “commit it on the work branch”, the wrong advice for test output (Glyphtender 0.11.2.5).
- 2026-11-01 — ✅ DONE in rooms 0.14.0 (F99: bots wait in an empty match, nothing written; `bot:` ids refused — checked 2026-12-07, security pass; the per-address room limit followed in rooms 0.16.0 the same day). **Rooms: kept matches + bots let one script use up the account's daily writes** (Glyphtender F96 — Matches survive a server restart, measured): with rooms 0.10's storage a game costs ~2 rows per action (~180 rows a 2-player game, ~230 for 4; free plan 100,000 rows/day for the whole account, shared with the words list and the crash server). A script can create a room, add an AI, start and leave — bots take the seats after 60 s and play it out (~180 rows each); ~550 of those a day stop every write (online saves, submitted words, crash reports) until 00:00 UTC. Nothing limits room creation per address (README "Room-code squatting"). Fix ideas in the kit: bots don't play a match nobody is connected to (it waits for keepMatchDays instead — also what a returning player would expect), and/or a per-address new-room counter. Related design note: today a match everyone walks away from is finished by the bots with nobody watching. **Muzzy 2026-11-01 (Glyphtender, "1. a"): bots wait** — a match with nobody connected pauses until someone returns or keepMatchDays run out; build it in the rooms kit in a coming sprint (it also closes the write-budget gap). **Glyphtender v0.12.0 security review (medium, released anyway — Muzzy "1a"):** a quicker stop-gap = save to storage only once a person has moved (data.personMoved), so a bots-only match stays in memory and goes with keepEmptyRoomMs. Also (low): seats.ts joinRoom checks "my own seat" before "game started", and bot seats are owned by `bot:<n>` — the 8-character id minimum blocks it until a room has made 1,233+ seats; refuse any persistentId starting `bot:` in parseClientMessage.
- 2026-11-01 — ◐ PARTLY — (1) saveToBrowser is still private, maybe moot after F191 — Settings the game follows live; (2) not proven either way (checked 2026-11-07). **From Glyphtender F94 — Saves switch-over:** (1) **the UI kit has no way to write its settings** — `saveToBrowser` is private, only `loadSettings` is exported, so a game that changes a setting outside the Settings screen (Glyphtender's full screen toggle, src/ui/fullscreen.ts) writes the kit's key straight into localStorage and has to be listed in saves' `storageAllowed`. Export a `saveSettings(values)` (through the saves module's storage) so no game needs the exception. (2) **stop-servers.mjs fails ("couldn't list the running processes") when called from a node script whose command line holds a non-ASCII character** (the helper's Playwright proof); from the shell it works. Likely the process-list parse — make it tolerant, or read it as UTF-8.
- 2026-11-01 — ✅ DONE by F174 — Crash maps by the release script (checked 2026-11-07). **Crash maps from a local build don't fit the live code** (Glyphtender v0.11.2 /deliver): crashesMaps() keeps the maps of whatever build ran last on the PC, but the live site is built on GitHub with extra env (VITE_PARTY_HOST) → different bundle → `npm run crashes` can't read live players' lines (local main-CHhZtSj_ vs live main-DAKwLgLE; a rebuild with the deploy's env matched exactly — builds are repeatable). Fix ideas: release.mjs (or live-check.mjs) rebuilds with the deploy workflow's env after the release commit and refuses unless the maps' main-*.js name matches the live page; or deploy.yml uploads the maps as a private artifact. Also: e2e:update (sw-update.mjs, from Roll Better) builds a fake "build 99" and leaves `releases/<v>.99/` behind — it should delete it.
- 2026-11-01 — → F208 — Dev Kit pages need a pass (sprint 66). **Dev Kit's dev-server routes trust a forgeable Origin / Sec-Fetch-Site** (Glyphtender v0.12.0 security review, low, dev only, same Wi-Fi only): with `server.host: true` (phone testing), anyone on the LAN can curl the font library (`/…font-library/`, `/file?path=` — refused only when Sec-Fetch-Site says cross-site, which curl never sends; lists font folders incl. the Windows user name) and `/add` (Origin == Host, curl fakes both → copies a font into public/fonts + appends fonts.json / credits.json); the older Save endpoint has the same Origin check. Path traversal is properly blocked. Fix idea: a random per-session token the Dev Kit page gets from the server and sends as a header on every write/read route (vite-plugins/devkit/devkitVite.ts, fontLibrary.ts).
- 2026-11-01 — → F204. **The version label breaks a game's frozen screenshots after every /save** (Glyphtender F92 — Version label + crash reports): the main-menu footer shows vX.Y.Z.B, every /save bumps the build number, so every menu reference shot differs by ~55 pixels next time. Glyphtender's fix: `shownVersion(label)` in src/game/freeze.ts → "v0.0.0.0" while `?freeze` (checkVersion still checks the real one through the meta tag). Worth moving into the version module (a `frozenLabel` option / a note in its README + a check:framework hint) so Goops and the starter don't hit it.
- 2026-10-30 — ◐ PARTLY — waiting for the panel done by F196 — Test helpers; the missing upgrade lines still open (checked 2026-11-07). **Dev Kit 0.28 broke two of Glyphtender's own e2e scripts** (F90 — Quiet module updates; fixed in the game): (1) the Dev Kit now arrives ~2 s after the page (probe: 2045 ms), so a test that presses ` after a fixed 1.5 s on the main menu opens nothing (words-tab) — wait for `aside.devkit` attached first, as devkit-ai does; (2) the Sound tab keeps the original of every added file in `audio-originals/`, so a test that adds a sound and removes it from public/ leaves the kept original behind (devkit-sound). Worth a line in devkit/UPGRADES.md for 0.22 / 0.28 so Goops (and the starter) check theirs, and maybe a framework e2e helper `openDevKit(page)` that waits.
- 2026-10-30 — → v0.34 F177. **BUG, stop-servers.mjs says "nothing is listening" while a wrangler server still holds the port** — seen again 2026-11-03 (sprint 51): test-scripts.mjs stop-servers 2 + port-preflight 5 red on this PC, alone too ("nothing is listening on port 5660" for the test's own server, while netstat -ano does list a fresh listener) — stop-servers.mjs / ports.mjs unchanged since 10-26, so the lookup itself; the 2 suites need a look before the next framework release. (Glyphtender sprint 30, F90 — Quiet module updates): `npm run party:dev` up on 1997 (workerd 8012, `curl /health` answering), `stop-servers.mjs 1997` → "✓ nothing is listening on port 1997", and the server kept running. A second `party:dev` then started a second tree beside it (its workerd shows `0.0.0.0:1997 CLOSED`). From node, `listeners(1997)` (templates/ports.mjs, one `netstat -ano`) came back [] on some calls and [8012] on others while bash's netstat showed LISTENING 8012 every time, so the single netstat read is unreliable while a second process retries the port. `stop-servers.mjs wrangler` (by name) stopped both. Fix ideas: when the port lookup is empty, read netstat 2–3 times before saying "nothing", and/or when something still answers on the port (a quick TCP connect), refuse instead of ✓; check-all's port pre-flight uses the same lookup, so it can miss a busy port too. **Confirmed the same day:** a dummy `http.createServer().listen(5243, '0.0.0.0')` answered curl ("hi"), yet `netstat -ano` (bash and node) listed NO LISTENING row for 5243 at all, so Glyphtender's freshly copied pre-flight passed `check:full fullscreen` straight through (and the fullscreen script's own Vite still bound 5243 beside it). Suspect: listeners started from Claude Code's sandboxed shell don't show in netstat (wrangler's workerd showed only some of the time). Try `Get-NetTCPConnection -State Listen` or a plain connect-test (try to `listen` on the port, or connect to it) instead of netstat. **And the other way round (Glyphtender F97, 2026-10-30):** right after a helper's online-ai run, the pre-flight refused to start ("Port 5416 held by (a system process)") when 5416 only had closing connections (TIME_WAIT / FIN_WAIT, owner PID 0) — nothing listening; it cleared by itself within a minute. A PID-0 owner should count as free (or be re-checked after a few seconds).
- 2026-10-30 — ◐ PARTLY — the worst one done by F165 — Lint installer comma; saves’ non-JSON oldSave and the lint exemption still open (checked 2026-11-07). **Glyphtender framework catch-up rehearsal** (scratch copy, every module brought to v0.33.0): 10+ framework/installer problems — worst: the lint installer breaks eslint.config.js when the list has a comment (install-lint.mjs, a comment-stripped length used as an index into the original text — confirmed by Claude); also saves oldSave can't adopt a non-JSON value, lint's refusal-reason exemption only knows a function named check, no per-module upgrade notes, no 'needs Dev Kit ≥' check, crashes maps on every build + a race with the build. Full report: .planning/research/2026-10-29-glyphtender-catchup.md
- 2026-10-29 — ✅ FIXED by the Goops session the same night (Muzzy: "you didn't fix it") — build-ppp.mjs:338 `.sk[hidden], #sk-hint[hidden] { display: none; }`, checked in Playwright (0 panels before a click, 1 after); still worth the check below. **BUG, planner Sketches tab shows every sketch at once (Muzzy: "that's not how the sketches panel should work. one area for the sketch. the buttons load the specific one that's pressed into that one area")** — ~/.claude/config/bmuz/templates/ppp/build-ppp.mjs:337 `.sk { display: grid; gap: 6px; }` beats the browser's own `[hidden] { display: none }`, so all 17 tab panels show (each an empty black frame + "Open full screen") and the picked one sits far down the list. Fix (one line): add `.sk[hidden] { display: none; }` after line 337. Lesson worth a check: any class that sets `display` on an element the page hides with the `hidden` attribute needs its own `[hidden]` rule.
- 2026-10-29 — ◐ PARTLY — (b) partly by F178 — check:fast refuses a second run; (a) the wall-clock rule and (c) a helper-brief template still open (checked 2026-11-07). **From the Goops M5 Beta look-back (v0.2.0) — for the BMUZ session to land:** (a) **check: e2e that waits on wall-clock time** — the same flake hit Goops in 5 sprints (18, 20, 21, 23, B004): a check reads the look at a wall-clock moment or caps a game-clock wait in wall seconds, and fails under check:full load. Idea: a lint rule (lint module, like bmuz/own-clock) that flags `waitForTimeout(` used as a gate and short wall caps on `waitForFunction`/`until` in e2e/, plus a kit e2e helper `untilGameTime(page, ms)` that counts the engine's own ticks. (b) **save.mjs refuses while check:full runs** (Goops sprints 16 + 17: a /save mid-check bumped version.json, the version plugin restarted the dev servers, 6 tests failed) — check-all can drop a lock file; save.mjs and release.mjs refuse while it exists. (c) **helper briefs: one template** — three Goops retros each added a line a brief forgot (09: the next free TDD decision number, 21: wait on the game's clock, 24: read every dated line of ▶ RESUME HERE first — the F51 — Economy sim helper was briefed before Muzzy's design answers in STATE and had to be messaged mid-build). A templates/helper-brief.md the develop skill fills, with those lines. (d) **career sim as a framework piece** — Goops' scripts/bots/career.ts + economy*.mjs (whole careers on the real engine: XP, shop with buy styles, upgrade on/off on the same seeds, a results page, a quick mode for check:full) fit any game with ranks + upgrades; the generic half (worker pool, on/off pairing, "noticeable" = threshold AND > 2× seed wobble, results page) could be an ai-module tool.
- 2026-10-29 — ◐ PARTLY — (2) done by F172 — Planner publish recognised from any chat; (1) idle named helpers and (3) the ArtLayer text floor still open (checked 2026-11-07). **From the Goops session (Muzzy: "probably a hook… send that note to BMUZ documentation"):** (1) **Named helpers stay "working" after they report** — Muzzy saw "2 agents still working" in the CLI footer: helpers spawned with a name (Agent name=…) stay listed as running/idle until TaskStop, so finished reviews/audits pile up. Hook idea: a Stop hook (or PostToolUse on the hand-back) that lists idle named helpers whose report is in and tells Claude to TaskStop them; plus one line in the helper-brief rules. (2) **stop-plan-check only counts a tool named "Artifact" as republishing the planner** — a publish through mcp__claude-artifacts__publish_files wasn't seen, so the hook kept asking; Goops wrote .git/bmuz-ppp-published by hand. Accept the claude-artifacts publish tools too. (3) **UI kit: words in an ArtLayer grow with Text size but the art spot doesn't** (Goops B005 P2): art.css `.kit-art-layer[data-text]` max(0.625rem, …) floor + kit controls placed in one (RANK SELECT, a meter's DUE, monitor text, Upgrades beside the gear) — at 125%+ Goops' console footer runs together and Upgrades covers the gear; the kit's 200% screenshot run has no ArtStage screen. (4) **UI kit: snap text sizes to a pixel font's grid** (Goops F73 — Crisp pixel type, research: goops/.planning/research/pixel-type.md): sizes are body × 1.25ⁿ (applyStyle.ts:41-44, 18 / 22.5 / 28.1 / 35.2 px, line-height 1.4) so an 8 px pixel font never lands on its grid and blurs; idea: style.json "font-pixel-grid": 8 → CSS round() of each size and line height to grid ÷ devicePixelRatio (keeps Text size working). Goops picks the look in a sketch first.
- 2026-10-27 — → GAME — each game copies the template; session start now flags a stale copy (checked 2026-11-07). **Hand to the game sessions (v0.30 look-back):** ~/.claude/config/bmuz/templates/checks.yml now keeps the test browser + its Linux packages between GitHub runs (F158 — Keep test browsers on GitHub's cache, inline) — each game copies the new template over its .github/workflows/checks.yml and watches its next two runs (the first fills, the second should say "Cache restored"). Untested in a game yet.
- 2026-10-27 — → F207 — Starter's online test stops flaking (sprint 66; the devkit-live half is probably covered by F196 — Test helpers). **The starter's e2e went red on GitHub twice this milestone, each passing on a re-run** (v0.30 look-back): main's online check (locator.click 30 s) after v0.31.0, and devkit-live waiting for the Tuning tab on F161 — Fake-language leftovers' branch. If a third comes, find the race (the GitHub machine is ~2.5× slower) — never a longer timeout.
- 2026-10-27 — → v0.31 F164. **STATE's module versions are hand-copied at every release** (v0.30 look-back: the "Version: … (emotes 0.4.1 · ai 0.8.2 …)" line was a release behind until fixed by hand) — release.mjs could fill it from each module's kit/VERSION.
- 2026-10-27 — ✅ done in UI kit 0.37.3 (Muzzy: the normal fix — words and border fade with the background). **A kit Button's mark flickers when its style swaps** (found by F160 — Starter Escape after Results' helper): `button.kit-target` (ui-kit/kit/kit.css) fades its background over 120 ms but switches its text colour at once, so the starter's winning-line pulse shows a white ✕ on a near-white square for ~120 ms every 450 ms (the "faint ✕"). Options: change the colour at the fade's midpoint · drop the background fade · the starter pulses something else — Muzzy's call, it changes how buttons move in every game. The page check can catch the flicker now and then (it only skips words whose own element moves).
- 2026-10-27 — → v0.31 F163. **Online Results ignore Escape** (F160): OnlineScreen.tsx draws its results inline, not on the screen stack — Escape does nothing and a phone's Back leaves the page, unlike the game against the computer (now: back to the main menu).
- 2026-10-27 — → v0.31 F162. **Cut-offs the page check misses (found by F161 — Fake-language leftovers' helper, fake language):** Pixel at 200%, Settings' title loses its closing "]" at the card's right edge; the desktop parts page in Pixel, ModeSelect's card titles run past their cards; the Room's player list at 200% upright shrinks to about one visible row (it scrolls, nothing flags it). None counted by uiProblems — teach it, then fix.
- 2026-10-27 — (Muzzy 2026-10-27: accepted for now; a numbers font for Cartoon stays an option) **Cartoon's chip grows 3–4 px when a number changes** (F161): its body font, Fredoka, has no equal-width digits, so tabular-nums does nothing there — another font for numbers in Cartoon, or accept it (Muzzy's call).
- 2026-10-27 — → GAME — Glyphtender has it; Goops and Roll Better have no lint module yet (checked 2026-11-07). **Hand to the game sessions (found by F157 — Clock lint rule, read-only measure):** lint 0.3.0 adds bmuz/own-clock — Roll Better, Goops and Glyphtender each have 0 finds today, so it goes in as an error with the same `install-module.mjs lint .` that brings lint 0.1.0 / 0.2.0 (the hand-off lines below).
- 2026-10-27 — ✅ DONE by F161 — Fake-language leftovers (checked 2026-11-07). **Fake-language leftovers outside F156 — Room for longer words' bar** (full shoot:pseudo, 2026-10-27): edge 95 (words touching their box), ring 4, small 2 (an invisible 16px-tall element named after the Game over / Victory title, landscape at 200% — not a control a player taps), grows 2 (a Neon player chip 3px wider after it appeared, on a 360 phone — the fake language rewrites after first measure). And a PlayerChip's / seat button's aria-label is the player's name, which the fake language still rewrites (only drawn words are translate="no").
- 2026-10-27 — → v0.30 F158. **GitHub's test-browser download keeps the browsers between runs** (v0.27 look-back: the saves job's `playwright install --with-deps` timed out at 15 min and held up the merge — the second time after v0.23's 35-min hang; a re-run passed): keep `~/.cache/ms-playwright` with actions/cache keyed on the Playwright version in .github/workflows/checks.yml, so only the system packages are fetched each run; also in templates/checks.yml for the games.
- 2026-10-27 — → GAME — Glyphtender has it; Goops and Roll Better have no lint module yet (checked 2026-11-07). **Hand to the game sessions (found by F91 — Translation readiness, read-only measure):** each takes lint 0.2.0 and UI kit 0.36.0 with install-module (the player-text rule goes in as warnings with the list), then moves player words to content/text/en.json or marks `// text-ok: <why>`, and looks at the game with `?pseudo`. Roll Better 7 (src/hooks/useRoom.ts room errors: "Room not found", "Connection lost"… — real) · Goops 3 (Spotlight aria-label "Tip" real; "Shunt piece", "Goo failed:" dev words) · Glyphtender 31 (4 label + 2 aria-label real; ~20 move reasons from its own turn / draft / refresh helpers — real if the game shows them; AI report labels and rails-check notes → text-ok).
- 2026-10-26 — → v0.30 F159. **One shared `kitVersion()` for every installer** (v0.26 look-back): each module's installer carries its own copy (read kit/VERSION + git rev-parse + git status), and the "asks git on every install → slow under check:fast" problem has now been fixed twice (version F128, lint F90). One helper in a shared framework script, imported by every installer, so the next module can't copy the slow version.
- 2026-10-26 — → GAME — Glyphtender has it; Goops and Roll Better have no lint module yet (checked 2026-11-07). **Hand to the game sessions (found by F90 — Coding-standard lint rules, read-only measure):** each takes the lint module with `install-module.mjs lint .` — it goes in as warnings with the list — then moves each setting to `content/` or marks a real constant `// tuning-ok: <why>`, and switches the rules to errors. Roll Better 53 finds (pop/shrink timings, die + wall sizes, row spacing, haptics, 13 game timers) · Goops 31 (goo particle physics R0/RSEP/KREP/SEP/DROP_R, OUCH_SHARE, GAZE_FOLLOW; SAVE_VERSION, EPSILON, ONE_DAY_S, slot indices are real constants) · Glyphtender 25 (8 AI *_WEIGHTS groups — likely content/ai, SCORE_BEAT_MS, WAIT_FOR_VIEW_MS; FAR, MAX_PLAYERS are constants). All three have the Dev Kit's idle-load `setTimeout(mount, 1000)` in main.tsx → `// tuning-ok:` like the starter. No `useFrame` state finds (Roll Better's RowChips only sets state when the chip changes — allowed).
- 2026-10-26 — ◐ PARTLY — three engines tested by F150 — Saves work in every browser engine; the per-test launch retry only if it flakes again (checked 2026-11-07). **Saves: the real-Firefox test can lose its browser under heavy load** (Sprint 43: "Target page, context or browser has been closed", 8 tests, while 12 test browsers ran; alone 276/276 at once) — if it comes back, give that test its own browser launch retry or run it apart from the shoots.
- 2026-10-26 — → v0.30 F160. **Starter: after Results, Escape shows a faint "✕" board mark (1–3:1) and a key-press focus ring** (found by F153 — Light-words contrast check's helper, outside the starter's own checks) — look at it next time the starter is touched.
- 2026-10-26 — → v0.25 F154. **AI module: `GamePlug.moments` refuses `{ moment, by }`** (found building F151 — Turn-based starter): ai/kit/types.ts only allows a string or a list, but botBanter's MomentMap and the README allow `{ moment, by }` — the starter exports its moments separately to get round it. Widen the type.
- 2026-10-26 — → v0.25 F155. **Rooms module: the local room server port is fixed at 1999** (found building F151 — Turn-based starter): roomClient.ts uses 1999 unless VITE_PARTY_HOST is set — two games (or a game and the starter) can't run online locally side by side without it. Read the port from the game's wrangler.json / ports.mjs.
- 2026-10-26 — → v0.24 F152. **🐞 "1ST" touches the avatar's ring on Results / End game, in both engines** (found by F148's side-by-side look): the page check misses it (a badge on a round avatar). Give the rank badge room, and teach the check a ring edge.
- 2026-10-25 — → v0.22 F146 + F147. **🐞 The HUD sample sideways at 200% text overlaps in Cozy and Pixel** (F145 HUD helper): "Hold to Roll" sits on the seats row. The shoot only takes Clean at 200%, so it never sees it. Fix the room, or add the other looks' HUD at 200% to the shoot.
- 2026-10-25 — → v0.21 F144 + F145. **200% text on every screen** (found by F141's word-by-word scan; the shoot only checks Settings + parts at 200%): Reconnecting's title splits ("Reconnecti / ng…" — the word is wider than its card: a title that shrinks to fit, like MenuHeader's), the art Game over screen breaks entirely, the HUD screens overlap (hud 11, huddock 2; "Roll" past the screen edge), menu's buttons 1 px from their edge and "Play" over the tagline, continuemenu's "Turn 7 · 5 min ago" on its edge, feedback's tooltip + toast over words, room's "Play online" 32 px tall. Next step: the shoot takes every screen at 200% on one phone size, then fix what it finds.
- 2026-10-24 — → v0.18 F129. **The shoot ignores a hot reload mid-run** (F126 helper): an edit to a gallery or kit file while `npm run shoot` runs makes Vite reload some screens on new code — the run should fail on Vite's hmr line so its result is about one version of the code.
- 2026-10-24 — → v0.18 F130. **TalkingBubble / Callout `avoid` says nothing when it finds no clear side** (F126): it then covers the element it was told to avoid; a dev-console warning would tell games.
- 2026-10-24 — → v0.17 F126. **🐞 The shoot's 16 left-over finds** (sprint 33, after F123 — none are HUD corners): (1) the parts page's "HUD demo" is a plain Screen, and at 200% text "Round 2" covers part of "Health" — give plain Screens the phone fallback (middle on its own row) or build the demo with Hud; (2) talk screen on a 667×375 phone (and Pixel at 844×390, flickers): the talking bubble covers the "Colours" picker's Next (F121 area); (3) pinned, Pixel, 360×780: 8 `edge:` lines at 1 px. They were already there; F124 and the new shoot sizes made them visible.
- 2026-10-24 — → v0.17 F127. **uiProblems: a solid chip covering another card's text** (found by F124): coins over "Score 120" isn't flagged — the text rule takes the chip for "something covering it". Extend F124's covered-piece rule to text targets.
- 2026-10-24 — → v0.17 F128. **The other installers start git on every install too** (found by F125): install-ai / -audio / -crashes / -devkit / -emotes each run git rev-parse + git status per call, like saves did (2 × 0.2–0.6 s under load) — one shared kitVersion helper asked once per run, before their tests hit the same 5 s limit.
- 2026-10-24 — → v0.16 F125. **saves: the install test that times out under load**: "the Save code screen (ui/) only goes into a game with the UI kit…" took 5.1 s under check:fast's 20 side-by-side checks (2.3 s for all 10 alone) and went red once at /deliver v0.17.0. Find out what it waits on (real file copies? an npm call?) before giving it a longer limit.
- 2026-10-24 — ◐ NEARLY READY — Glyphtender’s crashes + ai now ship settings-rows.json; confirm no game holds an old copy, then delete the fallback (checked 2026-11-07). **Retire OLD_MODULE_ROWS for real** (look-back v0.15): its "out in" date has slipped twice (0.33.0 → 0.34.0) because Glyphtender still hasn't reinstalled crashes / emotes / ai. Plan it as a task in Glyphtender's next sprint (reinstall the three, its checks green), then delete the fallback in UI kit 0.35.0 (0.34.0 went to the two new looks, 2026-10-25) — and give each game the F118 port pre-flight (check-all + `scripts/ports.mjs`) in the same pass.
- 2026-10-24 — → v0.16 F123 + F124. **🐞 UI kit: a corner slot can shrink below its content** (found by F119): `.kit-screen > [data-slot] { min-inline-size: 0 }` lets a HUD corner slide under its neighbour — the coins chip sits on the end of the Health bar on an upright Cozy phone, and on a 667×375 phone the sample's Roll crosses "40%". And the page check misses it: an opaque chip covering a bar (no text, not a control) isn't an overlap it looks for — teach uiProblems that, then fix the slot rule.
- 2026-10-23 — → GAME — Glyphtender’s session (not re-checked 2026-11-07). **Hand to Glyphtender's session (found by the F25 / F26 proofs, scratch copy only):** (1) "What wins?" says players with LESS room to move win more (the Strategist keeps the most room and wins ~20%) — "glyphling freedom" may not be what wins; (2) the Strategist's "tangles a rival in ≥ 60% of games" barely moves with its sliders (the tuner's best held at 0.53 on 120 fresh games) — the gap is in its TRAP goal or the target's number; (3) set `tuneGames` 30 in its own content/ai/arena.json when it installs ai 0.7.0 (12 a try was luck twice there).
- 2026-10-23 — ○ OPEN — pick when a game first uses them (checked 2026-11-07). **Small AI-report choices left at their defaults** (Muzzy approved F25/F26 without picking): "of N games" counts each player's game once (17lands style) — "player-games" would be plainer; `ai:tune` on the PC could default to 30 games a try while the Dev Kit button stays quick. Pick when a game first uses them.
- 2026-10-23 — ✅ done in F110 (UI kit 0.30.0, settings-rows.json; noticed 2026-10-24). **A module's Settings row registers itself** (v0.5 look-back): crashes, emotes and ai each copied the same row + save pattern, and the UI kit's Settings check had to learn each new key by hand (`hideEmotes`, `botChatter`) — one shared "module settings row" shape the check reads, so a new module needs no UI kit change.
- 2026-10-23 — ✅ done (noticed 2026-10-24: emotes 0.3.0 `<EmoteSeats>` + `emoteSeatProps`, emotes/kit/ui/EmoteLayer.tsx; the UI kit's seats take `onSeatTap`). **A tappable seat row in the UI kit** (v0.5 look-back): emotes need one tappable portrait per seat; the scratch Glyphtender had to hand-build `SeatEmotes.tsx` — a kit part (seats in a row, each with `emoteSeatProps` + the muted mark) so every game with opponents gets it.
- 2026-10-23 — ✅ DONE — PROJECT-FILES.md “Game ↔ framework sessions talk directly” (checked 2026-11-07). **BMUZ rule: game ↔ framework sessions message each other** (Goops' session, its Sprint 12 retro): a game session needing a framework change messages the framework session directly (what + why + evidence, "don't install until done"), the framework session replies "done" + the install-module command, the game confirms; the request is also written in the game's STATE/SPRINT Notes; neither asks the other to do what its own rules block. F108 went ask → installed in ~1 h this way. Muzzy OK'd 2026-10-23 → landed in config/bmuz/PROJECT-FILES.md "Game ↔ framework sessions talk directly".
- 2026-10-22 — → GAME — Glyphtender now runs the framework’s ai-arena; delete its old script if it’s still there (checked 2026-11-07). **Hand to Glyphtender's session (found by the F24 proof, read-only):** its own `scripts/ai-arena.mjs` seats every 2-player table as Scholar vs Survivor, so the Strategist never plays 2-player (0% wins there vs 20% with a fair shuffle), and its Dev Kit check seats tables another way — switching to the framework arena (ai 0.3.0: `npm run ai:arena`, `src/ai/arenaGame.ts`) fixes both; the installer names its old `ai:arena` line.
- 2026-10-21 — ○ OPEN (checked 2026-11-07). **Audio: more spike shaving for very short clicks?** (F31 listen: Muzzy liked 6 dB of shaving on the 60 ms tank spin, 3.5 on the others) — if more short sounds want it, a per-file or "short sounds" maxLimitingDb in content/audio.json.
- ○ OPEN — waits on Muzzy saying he’s ready to release (checked 2026-11-07). **Store release run-through** (Muzzy 2026-10-20: "when i'm ready to actually release games… a big runthrough with you to get app store, play store, steam and itch.io (and any other platforms) figured out") — accounts, fees, store pages, signing, a real Steam Cloud test of F97; until then games go out on GitHub Pages only — could
- 2026-10-20 — → GAME — the framework side is done (F94 — Saves: seed + move log, F98 — Saves: checked leaderboards); Goops and Roll Better aren’t on saves yet (checked 2026-11-07). **Replays for Goops and Roll Better** (found planning F94): Goops needs a fixed game step (its tick takes the frame's real time) and its repair minigames' Math.random checked; Roll Better needs seeded dice instead of physics results trusted from the browser. Then both can use the saves replay piece + leaderboards.
- 2026-10-19 — → GAME — Roll Better: still on @react-three/rapier ^2.2.0, licence not confirmed (checked 2026-11-07). **Hand to Roll Better's session (found by F85's checkup §8, read-only):** `@react-three/rapier@2.2.0` ships with no licence in its package — its next release is refused until the licence is checked (repo likely MIT, unverified) and --deps-risk-ok chosen, or upstream adds one. Also 9 outdated shipped packages.
- 2026-10-19 — ◐ PARTLY — in-game notes done by F143 — What’s new after an update; Steam BBCode and the store short forms still open (checked 2026-11-07). **Patch notes, later (F84 research):** Steam BBCode + store short forms with their limits (Play 500, App Store 4,000) · an in-game "What's new" (once after an update, highlights only, never on first install or mid-game).
- 2026-10-19 — ○ OPEN (checked 2026-11-07). **Packages, later (F85 research):** npm 12 blocks dependencies' install scripts — test esbuild / Playwright / sharp first · Dependabot with a cooldown + grouped monthly PRs once several games are live · turn on GitHub's free security alerts per repo.
- 2026-10-19 — → GAME — Glyphtender done (saves 0.7.0); Goops and Roll Better not on saves yet (checked 2026-11-07). **Saves switch-over, per game (F86 proof, scratch copies):** Goops → install `saves`, goops-progress becomes a createSave (progress, v1, `oldSave` for the old {v:1} record, both fields highest), golden saves v1 + v1-module, `setSavesConfig` in main.tsx, later the Settings rows + `askToKeepSaves()`. Glyphtender → install, glyphtender:new-game v2 with the 2-letter upgrade step, golden saves v1/v2/v2-module, room code under `storageAllowed` until F95, Settings rows + Save code screen; still to move: onlineOptions.ts (same 2-letter marker), tutorial/progress.ts, wordOutbox.ts; fullscreen.ts under `storageAllowed`. Steps in `saves/README.md`.
- 2026-10-19 — → v0.19 F137. **Saves: after a part-way code import, reload the game** (review): the panel says which saves came back but the running game still shows the old values until a reload.
- 2026-10-19 — ◐ PARTLY — WebKit, Firefox and a private window covered by F150 — Saves work in every browser engine; a real Safari, an itch.io page and incognito still open (checked 2026-11-07). **Saves: test on real Safari, Firefox, a real itch.io page and a real incognito window** — Playwright Chromium only so far; the private-window guess may never fire in Chrome (same quota as a normal profile).
- 2026-10-19 — → GAME — Goops’ session; its credits are still missing (checked 2026-11-07). **Hand to Goops' session (found by F88, read-only on a scratch copy):** the new quality bars pass; 5 older gaps — 27 art files not in credits, 2 🔴 fonts (gb_boot, Press Start DX), no code reads content/credits.json, Settings "Version" row has no text, no `conformance.startPlay` in the adapter (only the first screen gets checked).
- 2026-10-19 — ✗ STALE — Goops F33, F49 and F53 are all ✅ in its ROADMAP now (checked 2026-11-07). **Hand to Goops' session (found by today's plan-lint fix, read-only):** F33, F49, F53 are ⏳ but everything they need is done — set them 🟢 (or add `· waits: <what>`).
- 2026-10-19 — ✗ STALE — Goops F30 and F32 are ✅ in its ROADMAP now (checked 2026-11-07). **Hand to Goops' session (found by F87, read-only):** its sprint 08 features F30 + F32 have no `Check:` line (their test plan) — plan-lint names them at its next plan edit, and `F30: done` / `F32: done` will need a `Checked:` line.
- 2026-10-18 — → GAME — Glyphtender and Goops planner fixes (not re-checked 2026-11-07). **Hand to the game sessions (found by F67's new checks, read-only):** Glyphtender — F31–F36 + F46 `needs:` hidden by a later " — " (planner shows none), B026 used twice, B024 verified but under Open, Open count off · Goops — tasks under "## Play-test fixes" in SPRINT.md don't show in the planner (the sprint-05 problem again), F02b/F15 done but need F02, F27 ❓ with 4 tasks, 26 own-art files not in credits.json, 2 fonts marked 🔴 still in public/, no code reads credits.json · Roll Better — 7 fixed bugs under Open, Log 22 entries, favicon + 2 app icons not in credits.json. Each session: `node ~/.claude/config/bmuz/hooks/plan-lint.mjs .` and `npm run check:framework -- --static` (UI kit 0.19+).
- 2026-10-18 — ✅ DONE by F119 — The UI kit gallery passes its own layout checks (checked 2026-11-07). **UI kit gallery fails the new overlap / cut-off checks** (F61): `npm run shoot` found 63 overlaps + 34 cut-off texts in the kit's own demos before the overlap fix (e.g. the HUD demo's "HOLD TO ROLL" banner over the player cards on a Pixel landscape phone; "Muz…" cut off on End game, landscape) — recount on UI kit 0.18.1, then fix the kit so games start clean.
- 2026-10-14 — → v0.8 F55–F57 (defined 2026-10-14). **Dev Kit Select Mode** (Muzzy: "This functionality makes Dev Kit incredibly strong"): a "Select" tab that toggles a select mode — hover = thin pink outline, click = thick outline (a transparency slider at the top, saved in the Dev Kit's own settings); it gathers every attribute ACROSS tabs (Tuning · Text · Colours · Sound) tied to that object into one filter that STAYS after leaving select mode, so you play and tweak it live. Claude's notes: the hard part is the object → attributes map (values are read in code, not on the DOM) → explicit tags (`data-devkit="anim.glide feel.landing …"`, a check fails on a tag naming a missing key; a BMUZ checklist line: new tunable → tag its object) over auto-tracking reads; clicks caught capture-phase like Glyphtender's Explore mode (F79, reuse it); freeze + a "recently on screen" list for things that flash by (score pops, a flying seed, callouts); "affects all 8 glyphlings" for shared values; "select parent" (glyphling → board → screen); same editors + same files (one source of truth); outline in its own layer (never shifts layout); a "Copy for Claude" of the selection; 3D games later need a raycast picker + 3D outline (same tab, other picker). Muzzy's calls (2026-10-14): NO freeze — a collapsible "recently on screen" list instead · NO "select parent" ("the thing I see and the thing that's actually being controlled are not always the same… My goal is the simplicity of click on a thing > see the attributes associated with it compiled in one place > update those things and hit save") — so tags are written by MEANING on what you see (the glyphling lists "lift height" even though a drag copy is what lifts) · plan for 3D, build it later ("this could be a rabbit hole") · worry: big things (a zone, the board) touch dozens of values → a short chosen list per object, grouped by section. Smallest version: Select tab + pink hover/selected outline + its slider, tags on 10–15 key objects, the recent list. Next: /discover, starting with that object → knobs list WITH Muzzy.
- 2026-10-10 — → v0.19 F133. **Dev Kit Save un-wrapped a hand-wrapped list** (Glyphtender drag.json `_sections`: a 2-line array became 18 lines on Muzzy's first Save) — readLayout (0.6.1) keeps one-line vs spread-out, but not a list wrapped by hand across a few lines. Harmless, but it buries the real change in `git diff`.
- 2026-10-10 — → F53, F54 (v0.7). **Drag carry styles** (Muzzy, from Glyphtender: dragging a draft glyphling or a seed leaves a SOLID copy in the tray — two real-looking pieces): the drag referee / Hand view gets a per-zone (or per-phase) carry style — carried solid|ghost × origin solid|ghost|empty — named A Pick it up (solid · empty), B Lift, mark home (solid · ghost), C Aim (ghost · solid; on a valid drop the real piece flies from origin to target), D Float (ghost · empty); plus how a valid drop lands (settle / turn solid / fly from origin) and how an invalid one returns (fly back from the cursor / fade). All exist; each game picks per phase; a Dev Kit switch previews them live on the real board. Muzzy: "I want to see the options first" — chart given 2026-10-10; Glyphtender guess: draft = A, plan a cast = C (or B), tray reorder = A/B. **Also (Muzzy + Claude 2026-10-10):** the TARGET side — highlight (today) · a ghost preview at the landing spot · an INSERTION MARKER between two items (Muzzy's card-hand case: a graphic, not the card) · neighbours MAKE ROOM (slide apart) · a tether/aim arrow from origin to cursor (Hearthstone/StS); lift feedback (scale + shadow, any style); magnetic snap near a valid spot; tap-then-tap already exists. Three axes: what you carry (A–D) × what the target shows × how it ends. Muzzy: solve tiles/objects in zones FIRST (next sprint) — groundwork for hands (insertion/make-room) in a near-future card game.
- 2026-10-08 — → v0.19 F132. **Dev Kit can't edit content/rooms.json** (Glyphtender F52): its Tuning tab only lists content/tuning/*.json, so room knobs (idleWarnAfterMs, idleTakeoverAfterMs…) are file/Obsidian only — let the Tuning tab take extra files (and say "restart party:dev" for server-bundled ones).
- 2026-10-08 — ✅ done in kit 0.6.0 (2026-10-12: no partykit.json at all — wrangler.json + party/worker.ts are the standard). **rooms installer made partykit.json even for wrangler games** (Glyphtender F52 deleted it).
- 2026-10-04 — ✅ done (noticed 2026-10-24: shoot.mjs waits for a visible .kit-screen). ui-kit `npm run shoot` times out on the `pause` screen (it waits for the FIRST `.kit-screen`, which under Pause is the hidden HUD — wait for a visible one instead). Also: shoot uses port 5180 with strictPort, the same port Glyphtender's /play server uses — give it its own port. (Found by the HandView helper, autonomous run.)
- 2026-09-28 — ◐ PARTLY — F136 — Mode select fills its row on desktop, F142 — A gamepad player sees the focus ring from the first screen and F141 — Big text never splits a word fixed three; the toast over the gallery bar is open, and “does VT323 still feel Pixel?” is Muzzy’s call (checked 2026-11-07). (Mode select 4th column → v0.19 F136) UI kit nitpicks to fix when a game uses them: Mode select leaves an empty 4th column on desktop · toasts briefly cover the gallery bar · gamepad-only games show the focus ring only after the first key press · does VT323 still feel "Pixel"? · "Accessibility" breaks mid-word in ◀ ▶ at 200%
- 2026-09-28 — ○ OPEN (checked 2026-11-07). Kit additions expected from a full Roll Better UI pass: "game box" mode (screens/HUD inside a fixed-aspect frame, not the window) · Lobby seat-claim list (rejoin) · kit parts inside drei <Html> labels pinned to 3D
- 2026-09-29 — ◐ PARTLY — F135 — check-ui reads CSS with a data: URL and F134 — No stray “0” under a part fixed two; the landscape MainMenu count is unverified (checked 2026-11-07). (check-ui data: URLs → v0.19 F135; MainMenu stray 0 → F134) Kit review nits: landscape MainMenu counts only items/named buttons toward "6 → two columns" (extra child buttons don't count) · check-ui --css splits on ';' (false warning on data: URLs) · MainMenu `children && …` would render a stray 0
