# Game Framework — State

## ▶ RESUME HERE
2026-12-06 (after /clear) — **F241 checked by main:** 9f29f0e makes the core loop a part the order step may place anywhere (finished game → rulebook first) and lists feel sketches before the loop is played: not Muzzy's 12-06 decision. Folded into SPRINT F241 task 13; builder helper f241-core-first-builder works in .scratch/bmuz-f241 (core loop opens Design, built in; variation sketches after, from what playing showed). If cleared: judge it from its commits after 9f29f0e + its Notes bullet in SPRINT F241, re-run check:pipelines / test:node / test:plugin in the worktree, then review, merge, F242, F243.

Then (Muzzy OK'd 2026-12-06): build F242 (the record checks itself on every change, absorbs the gap walk) and F243 (hand-built sketches join the engine), each with tests, on a bmuz work branch. Evidence: Sirius Smugglers .planning/STATE.md + GDD Decisions 2026-12-06. Earlier notes: archive/log.md.


Reviewed through: F238 — Safety backstops (2026-12-01): fresh read-only reviewer ran ~160 inputs through guard-edits → 6 findings (1 high, reproduced by main), all fixed in 9c86882, re-checked by main by hand · F239 — CLAUDE.md checked against reality (2026-12-01): main read the script (read-only, no writes or commands) and re-ran its tests · older: archive/log.md

## Where we are
Stage: develop   Milestone: BMUZ 1.0 — The rebuild   Sprint: 67
Doing: F241 — Send to Claude — building on dev/f241-send-to-claude (F237 + B003 wait to merge after F236 — BMUZ hands back with a card is approved)   Branch: dev/bmuz-1-0   Version: 0.44.0 (rooms 0.15.0 · table 0.8.2 · UI kit 0.43.1 · Dev Kit 0.32.0 · crashes 0.3.1 · audio 0.5.0 · saves 0.9.0 · version 0.3.0 · ai 0.9.0 · lint 0.4.1 · tutorial 0.1.1)
Live: nothing to host (library) — repo https://github.com/TheBlueMuzzy/framework (public since 2026-10-23), tag v0.43.0

## Key facts
**What this is**
- **Live looks = making Sirius Smugglers for real (Muzzy 2026-12-05: "1. yes"; "I really want to get back to making games")**: after the Design fix (per-game plan step + rework path, F227 + F241), the remaining stage live looks (Design, Develop, Bug, Deliver…) are done by taking games/sirius-smugglers-bmuz-test through Design → Develop → Deliver with BMUZ, not separate test runs. F220 — Milestone review and F222 — BMUZ for anyone moved to Later ("yes, that makes sense").
- **Laptop installs wait for milestones (Muzzy 2026-12-01: "I won't do laptop installs until we're at major stopping points/milestones. I work mostly on my PC")**: he's on the laptop only Wed/Thu at work and rarely uses Claude there. Don't plan around or nudge the laptop to-dos (HUB.md items 8–10, F212 — BMUZ plugin on both machines task 4) until a milestone; nothing on the PC waits on them.
- **One session for BMUZ + the framework (Muzzy 2026-11-04: "yes")**: BMUZ work (~/.claude) stays planned in this roadmap and built from this session — BMUZ has no planner of its own, many fixes cross both, and BMUZ runs live in every session (weighed 2026-11-04: the split was only faster). Revisit only if BMUZ needs its own milestones alongside the framework's — give it a planner first.
- **Games wait for the framework (Muzzy 2026-11-03):** "we'll do framework updates to games after we're at a really good, solid spot with the framework and bmuz audits" — don't plan or push module updates into Glyphtender (or any game) until then; Muzzy works on Glyphtender in its own session. Waiting for it: rooms 0.15.0 (a server redeploy), templates/ports.mjs, the starter's online pattern.
- **Engineering calls are Claude's (Muzzy 2026-11-04: "remember, i don't really understand this level of technical decisions")** — decide how things are built (including code-audit verdicts), log the why in SPRINT Notes / TDD, tell him in plain words what he'll see; ask him only about what he sees, plays or wants (hand-off template rule, ~/.claude-config ded89a6).
- **Freeze LIFTED 2026-11-06 (v0.39.0 released).** Was: **Audit first: feature freeze + games paused (Muzzy 2026-11-04: "yes")** — until v0.37 A lean, measured BMUZ is done, the framework and BMUZ take bug fixes only (no new modules, parts or rules outside v0.37), and no game session extracts or updates modules (Goops parked; Glyphtender stops after its current task). Order (Muzzy OK): audit → rebuild → module recipe → games list candidates → extract → update. Each phase's report is a page Muzzy comments on.
- Muzzy 2026-10-20 (**being revisited by F183 — Framework inventory + verdicts**: it let the framework run far ahead of the games using it): build the framework as solid as possible BEFORE putting it into a game, then change it as games teach us ("having it ready and then modifying it as needed as we learn things is okay with me") — scratch-copy proofs are the norm; don't push to take a real game through each layer. Parts that hang on outside versions/accounts (store backends, Unity C#) still wait until a real build uses them.
- The Game Framework (BMUZ-PLAN step 2): reusable modules that games copy in with a version stamp; improvements get harvested back. Plan: `~/.claude/config/bmuz/BMUZ-PLAN.md`.
- Modules are copied into games (a framework change never breaks a finished game). UI kit copy goes to a game's `src/ui/kit/`.
**Rules (UI kit)**
- Parts and screens contain no colours, px sizes or fonts — only style names. The style file paints everything.
- All presets have identical setting names + pass contrast (tested). Accessibility floor lives outside presets.
- Web: plain React + plain CSS variables. No Tailwind, no component library (design §6).
- Size budget: core ≤ ~1,000 lines; built screens ≈ 60 lines each (~1,500).
**Run/deploy**
- Default branch `main`. Remote: public GitHub TheBlueMuzzy/framework (public 2026-10-23 — Actions minutes free).
- Last full check: bmuz a8b53c4 (2026-11-10 03:16, F228 — Ideate pipeline + F225 + F218 task 8, Claude Code 2.1.322 pinned): check:fast 146 node + 60 plugin; check:headless 70/78 — every fail the retired discover scenario (dead cited pages, logged for F229), all ideate-*, entry-*, define and engine checks pass · older: archive/log.md
- Security reviewed: 478bcf3 (v0.43.0..478bcf3 read by Claude 2026-11-08: Dev Kit key (F208) — 32 random bytes per dev-server run, injected only when ctx.server (a build's pages never get it), compared in constant time after hashing, every /__devkit/ route refuses without it; a cross-site page can't read the meta (same-origin); crashes 0.3.1 only refuses before moving maps — no outside input; fonts preview now fetches with the key then hands bytes to FontFace — nothing found) · older: archive/log.md
- Release: none (library) — games copy modules in with install-module.mjs; a release = merge, version, tag, push.
- **Planner (PPP):** https://claude.ai/artifact/RUwyMzciaLdgin2Vs4ySPM (first published 2026-10-25, with sketch S1)
- Dev: npm run dev in ui-kit/ → http://localhost:5180 (--host for phones)
- Dev Kit: `devkit/` — `npm test`; install with `node devkit/scripts/install-devkit.mjs <game>` (--dry-run first on updates). Game-side check: `npm run check:devkit`.

## Log
- 2026-12-05 — Send to Claude works in your Sirius Smugglers run (values and notes reach the chat). Your look also showed Design runs one fixed order for every game: next, Design plans its order per game (core loop before feel sketches for a finished board game) and handles a rejected sketch by talking it through and rebuilding. A new guard stops helpers taking each other's stashed work.
- 2026-12-01 — Two new safety guards: Claude can't read your secret files (.env, keys, logins) or delete folders outside the project it's in. /checkup now lists CLAUDE.md lines that point at files that no longer exist. Planned from your Berlin summit playbook: tests written before the build.
- 2026-11-14 — BMUZ fixes from your Sirius Smugglers look: "lock it" locks, BMUZ's own bugs go on its own list, each question asked once with an example above the box, bullets not semicolons, page links open, the scope chart is a real chart, cuts said in passing are written down, a stuck script retries at once.
- 2026-11-11 — Design (Stage 3) on the BMUZ engine built and tested on the garden race game: sketches, rulebook, content tables with an optional Google Sheet copy, players, look, screens, build plan, Blueprint Review. A review caught 8 bugs, 4 of which could lose your edits; all fixed. BMUZ now also won't let Claude skip a step's questions.
- 2026-11-11 — The BMUZ design document: the whole process from idea to release on one page, rewritten from your notes, now with the exact words BMUZ says in Ideate and Define. Design to Release scripts come next.
- 2026-11-09 — Discover on the BMUZ engine approved after your live look ("it worked really well"): each step now shows you one short line instead of a wall of grey instructions. Next idea noted: tell you which stage you're in and when you're ready for the next.
- 2026-11-09 — Overnight: BMUZ's discover run built from real Double Diamond research — it frames your goal, checks your hopes, fears and beliefs, researches through four lenses with every link checked, and ends with one card. Waiting on your live look.
- 2026-11-09 — The BMUZ engine now writes the hand-off card itself: same shape every time, one numbered question list, answers by number remembered so nothing is asked twice, and the card is the last thing on screen.
- 2026-11-09 — BMUZ engine passed Muzzy's live check: labelled messages, Approve never pre-picked, a closed window caught as a crash, the band (yellow / green / red), the watchdog restarting a frozen step, and plan mode handing in its plan. Four rough edges he found were fixed the same night.
- 2026-11-08 — BMUZ engine built in its own repo (dev/bmuz): pipeline files are checked, the engine keeps a log it can rebuild from, offers an undo list and a retry for stuck steps, overnight runs never stop to ask, and Approve is never the pre-selected button. 13 of 14 real-session checks pass; the last needs Muzzy to trust the test folder, then the live re-check.
