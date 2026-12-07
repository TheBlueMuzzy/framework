# Rule capsules — is it smart, and how to do it (2026-12-07)

Asked by Muzzy while writing the Sirius Smugglers rulebook: "think critically; is this smart; if so how best to approach it; I could be talking out of my ass."
Research by a helper: current sources (listed at the end), plus a read of the framework's Table module and Glyphtender's rules code.
Not first-hand: no capsule was built or tested here; Sirius rules are read from the GDD record (`games/sirius-smugglers-bmuz-test/.bmuz`), and two readings are flagged "(my reading)".

---

## 1. Verdict

**Smart — with one correction.** Your list is right; it's just two different things mixed together.

- **What's right**
  - Breaking a turn into small, named rule-paths, each with "what's true before / after", is what serious rules engines do.
  - Board Game Arena's own guide says a game's state machine (the list of "where the game can be and what may happen next") "should resemble 'round/turn overview' from the game rule-book" ([BGA](https://en.doc.boardgamearena.com/Your_game_state_machine:_states.inc.php)).
  - Your "function with arguments" picture is exactly how boardgame.io, Redux and our own framework model a move: `(state, action) → new state` ([boardgame.io](https://raw.githubusercontent.com/boardgameio/boardgame.io/main/docs/documentation/concepts.md), [Redux](https://redux.js.org/tutorials/fundamentals/part-3-state-actions-reducers)).
  - "True before / after" has a name in software: **Design by Contract** — preconditions (true before), postconditions (true after), invariants (always true) ([Wikipedia](https://en.wikipedia.org/wiki/Design_by_contract)).
  - **We already build games this way.** The framework's Table has one rules contract with `check` (= before) and `apply → state + events` (= after + what it triggers), and Glyphtender keeps one file per action kind (`draft.ts`, `turn.ts`, `refresh.ts`, each with its own `checkX` / `applyX`). A capsule is that, written down.

- **The correction: A.1 and A.2 are not two capsules — they are two paths through one capsule.**
  - The code unit is the **action** the player chooses: Shuttle, Hypergate, Barter (3 capsules).
  - The lettered list (A.1, A.2, C.1a…) is the list of **paths** through them — the different outcomes.
  - Paths are perfect as **tests and rulebook examples**, bad as separate code: two copies of "Shuttle" drift apart when one gets fixed.
  - Testers call this **equivalence partitioning**: split the inputs into groups that behave the same, test one of each, plus the edges ([Wikipedia](https://en.wikipedia.org/wiki/Equivalence_partitioning)).

- **What your list is missing (the hidden part you suspected)**
  - **Shared rules no capsule owns** — "whenever you land on a Planet with your Evidence, recover it" happens in Shuttle, Hypergate, Chartered Ship, High Alert… Copy it into each capsule and one copy will be wrong.
  - **Follow-ups and their order** — Space Force move → collect Evidence → maybe the game ends — must run in one written order.
  - **The turn itself** (pick, lock, which actions are free) — that's not a capsule, it's the "flow" around capsules.
  - **Choices made after a reveal** — if you only learn something mid-capsule (a Trap springs, Inside Man peeks), the capsule must pause for a choice.

- **The case against (honest)**
  - A rulebook organised as 10 coded cases reads like a legal document; players learn best from goal → overview → actions → examples (see §5).
  - Capsules can hide interactions between capsules: each one passes its own test while the chain breaks. Needs chain tests (§4.9).
  - For a game with few interactions, a capsule card per action can feel like paperwork. Sirius is right on the line: 3 actions + Space Force + 10 card abilities + Traps = worth it.
  - Big engines warn against "every rule its own module" at card level: MTG Arena keeps base rules (priority, phases) in one engine and lets each card's rule edit a shared to-do list, so cards never need special-case code for each other ([Wizards](https://magic.wizards.com/news/mtg-arena/on-whiteboards-naps-and-living-breakthrough)). Sirius is much smaller, but the lesson holds: shared rules live in one place.

**Recommendation:** adopt capsules as **"one card per action, with its paths listed"** — the card is the GDD Part 2 rule, the TDD entry and the test list at once — on top of the framework's existing Rules contract. No new engine.

---

## 2. The shape of a capsule (the "capsule card")

One card per player action (and one per automatic follow-up, like the Space Force, and one per card ability).

| Field | Plain meaning | Framework part it maps to |
|---|---|---|
| **Name + id** | `A — Shuttle` | the action's `type` |
| **When it can run** (before) | what must be true for the player to pick it | `check()` → plain-English "no" |
| **Arguments** | the choices the player makes up front | the action's fields |
| **What it changes** | the steps, in order | `apply()` |
| **What's true after** | promises once it's done | assertions in its tests |
| **What it triggers** | follow-ups that run next, in order | events + the next step in the flow |
| **Hidden from whom** | who sees what (card faces, hands) | `viewFor`, each event's `seen` |
| **Paths** | the different outcomes (A.1, A.2…) | one test each |
| **Edges** | the boundary cases | one test each |
| **Open** | rules not decided yet | GDD Open Questions |

Rules for the card:
- Paths are **outcomes**, not copies of the capsule.
- A rule used by 2+ capsules becomes a **shared rule** with its own small card (e.g. "Land on a Planet"), and capsules call it by name.
- If the player must choose something **after** a hidden thing is revealed, the capsule ends at the reveal and a **choice step** follows (boardgame.io calls this a "stage": a sub-step inside a turn where only certain players may act — [boardgame.io stages](https://raw.githubusercontent.com/boardgameio/boardgame.io/main/docs/documentation/stages.md)).

### Worked example — A: Shuttle (paths A.1 and A.2)

From the Sirius GDD's quoted rules: "Move one Planet left or right and gain a Booster token." · Booster rule: "discard any number of your Booster tokens. For each Booster token you discard, move an additional Planet in the same direction." · "There are only 12 Booster tokens. If the supply runs out, you do not collect one."

- **Name:** A — Shuttle
- **When it can run:**
  - it's your turn, and you have actions left this turn (2 per turn)
  - Shuttle isn't locked (it wasn't your 2nd action last turn) and you haven't used it this turn
  - the game isn't over
- **Arguments:** `direction` (left / right) · `boostersSpent` (0 … the Boosters you hold)
- **What it changes, in order:**
  1. Remove `boostersSpent` Boosters from you to the supply
  2. Move you `1 + boostersSpent` Planets in `direction` (around the ring of 12)
  3. **Land on a Planet** (shared rule): recover your Evidence there, …
  4. Gain 1 Booster from the supply, if any is left — **Open:** on A.2, do you still gain one? The GDD scope line says "shuttle gains 1, spend any number for +1 Planet each", which reads as yes; the rulebook's two sentences read as two different actions. (my reading — ask Muzzy)
  5. Mark Shuttle used this turn; if it's your 2nd action, it's locked next turn
- **What it triggers:** **SF.1 Space Force follows Shuttle** — it moves exactly 1 Planet toward you, never more, "even if the player shuttles multiple Planets"; it doesn't move if you're straight across the sun.
- **What's true after (promises):**
  - Boosters in the whole game still total 12 (supply + every player)
  - you're exactly `1 + boostersSpent` Planets away from where you started
  - none of your Evidence is left on the Planet you landed on
  - the Space Force moved 0 or 1 Planet, never more
- **Hidden from whom:** nothing — all public.
- **Paths (one test each):**
  - A.1 — no Boosters spent: move 1, gain 1
  - A.2 — Boosters spent: move 1 + N, Space Force still moves 1
- **Edges (one test each):** supply empty (gain nothing) · spend all your Boosters · move past Planet 12 back to 1 · land on your own Evidence · land on the Space Force's Planet · Space Force straight across the sun.

### Worked example — C.2 / C.3c: Barter with Traps (short)

Rules quoted in the GDD: "Place one of your remaining Evidence tokens on this Planet." · "Place any one of the cards in your hand on the Planet face down" (or face up, and do its ability). Trap idea: "Traps are played face down. When someone barters on a Trap, they must show it. The action is resolved and the card is discarded."

- Reading (my reading — ask Muzzy): **C.2** = you barter on a Planet whose card is a Trap (it springs on you) · **C.3c** = the card you leave behind is one of your Traps.
- **Arguments:** which card from your hand to leave · face up or face down.
- **Why this one is the hard one:**
  - The Planet's card is secret until you take it. If it's a Trap, it springs **in the middle** of your Barter.
  - If you only decide what to leave **after** seeing what you took, the choice can't be an up-front argument → Barter is two steps: **take** (reveal) → **choose what to leave** (a choice step).
  - What a Trap does (art A–H exists) isn't in the rules yet → each Trap is its own small card, like an ability.
- **Hidden from whom:** the card you take — you only; others see "took 1 card". A face-down card left — its owner only (they know what they left). A Trap that springs — everyone.
- **Undo:** none past the reveal (you've seen a secret).

### The Space Force card (the follow-up "state machine")

- **SF.1** follows Shuttle: 1 Planet toward the player · **SF.2** mimics Hypergate (same gate on its Planet) · **SF.3** a Booster spent on a Hypergate sends it out the opposite gate · **SF.4** straight across the sun: no move.
- **SF.L** lands: collects every Evidence token there, plus 1 directly from each Smuggler on that Planet — only "the moment they land".
- **SF.E** someone's 6 Evidence all collected → game ends at once (even mid-turn); the least collected wins. **Open:** ties.
- **Never** triggered by movement from a Contraband ability ("any movement from using an ability… will not cause the Space Force to move") → the move needs to know **what caused it** (an argument `cause: 'action' | 'ability'`).

---

## 3. The hidden complexities, and how the approach handles each

1. **"True before / after" isn't the whole story — some things must ALWAYS be true.**
   - These are **invariants**: always true between steps ([Design by Contract](https://en.wikipedia.org/wiki/Design_by_contract)).
   - Sirius: 12 Boosters total · each player's 6 Evidence are somewhere (in hand, on a Planet, or collected) · 1 Space Force on 1 Planet · each Planet holds the right number of cards.
   - Handled: one game-wide invariant list, checked after every step in every test and sim (the framework's `selfTest` already plays whole games and checks promises; add Sirius's own).

2. **Variant explosion (A.1 vs A.2 as separate capsules).**
   - Adding one more yes/no to a state machine doubles its states — "state explosion" ([statecharts.dev](https://statecharts.dev/state-machine-state-explosion.html)).
   - Handled: variants are **arguments** + **guards** (a guard is a yes/no check that picks which way a step goes — [XState](https://stately.ai/docs/guards)). Paths live in tests.

3. **Shared rules no capsule owns ("whenever you land…").**
   - MTG Arena solved this at huge scale: base rules in one engine; each card's rule edits a shared to-do list, so "Meddling Mage and Yawgmoth's Will" need "no special case code" ([Wizards](https://magic.wizards.com/news/mtg-arena/on-whiteboards-naps-and-living-breakthrough)).
   - Handled (Sirius-sized): a few **shared rule cards** — Land on a Planet, Place Evidence, Space Force lands — called by name.

4. **Triggers and interrupts mid-capsule (a Trap springs during a Barter).**
   - Card games formalise this: Magic puts a trigger on "the stack" "the next time a player would receive priority" ([MTG rules 113.3c](https://media.wizards.com/2025/downloads/MagicCompRules%2020250404.txt)); Hearthstone queues all triggers "in order of play" and resolves them depth-first, and the queue "becomes immutable once Hearthstone starts to resolve the first entry" ([Hearthstone wiki](https://hearthstone.wiki.gg/wiki/Advanced_rulebook)).
   - Sirius doesn't need a stack: no player can answer out of turn. Handled: each card's **"what it triggers"** lists follow-ups in a **fixed written order**; the engine runs them one after another.
   - Event-queue warning: when a follow-up runs, the world may have changed since it was queued — "captured when the event is sent" ([Nystrom](https://gameprogrammingpatterns.com/event-queue.html)). Our follow-ups run straight away, inside the same `apply`, so this stays simple.

5. **A choice in the middle (after a reveal).**
   - Handled: split into a reveal step + a choice step. The framework's Flow already has levels and "who may act"; boardgame.io's stages are the same idea ([stages](https://raw.githubusercontent.com/boardgameio/boardgame.io/main/docs/documentation/stages.md)). Blackmail ("peek at their hand and exchange 1 card") may even make **another** player choose — a response window, which the Flow supports.

6. **Hidden information (hands, face-down cards).**
   - boardgame.io strips secrets on the server per player ("stripped of any information that should be hidden from that specific player" — [secret state](https://raw.githubusercontent.com/boardgameio/boardgame.io/main/docs/documentation/secret-state.md)). GDL-II added a `sees` rule for the same reason ([Wikipedia GDL](https://en.wikipedia.org/wiki/Game_Description_Language)).
   - Handled: the card's "hidden from whom" field → `viewFor` + each event's `seen` (already in the Table). Leaks happen through side doors (events, ids, logs) — the Table design already lists them.

7. **Randomness.**
   - Reducers "must not create random values" ([Redux](https://redux.js.org/tutorials/fundamentals/part-3-state-actions-reducers)).
   - Handled: the Table's seeded random lives in the state; same seed + same moves = same game.

8. **Undo and replay.**
   - Recording each command lets you replay the game ([Nystrom, Command](https://gameprogrammingpatterns.com/command.html)). Our move record already does this.
   - Handled: undo within a turn (Table's `undoStep`), but **never past a reveal** (a Barter take, an Inside Man peek). Add this to the capsule card's "Undo" line.

9. **AI opponents need every legal move.**
   - Handled: `legalActions` = every capsule × every allowed argument value. Boosters multiply the list (direction × 0…N), still small.
   - Hidden cards: the AI imagines likely hidden cards and plays out each guess ("determinization"; ISMCTS improves on it — [Cowling, Powley, Whitehouse 2012](https://eprints.whiterose.ac.uk/75048/1/CowlingPowleyWhitehouse2012.pdf)). The Table's design already says bots see only their seat's view.

10. **The game can end mid-turn.**
    - Handled: `isOver` is checked after every step; a pending 2nd action is dropped. One test: "Space Force ends the game on your 1st action".

11. **Memory that spans capsules (the locked action).**
    - Not a capsule — it's the turn's **flow**: actions used this turn, which one is locked. BGA: a turn where one player does several things is "still only one player state… not multiple states" ([BGA](https://en.doc.boardgamearena.com/Your_game_state_machine:_states.inc.php)).
    - Handled: one Turn card (pick → capsule → pick → capsule → lock) above the capsules.

12. **Capsules surface rule gaps (a benefit).**
    - Filling the "Edges" field forces questions: High Alert direction, straight across the sun, tie-break, does A.2 gain a Booster. Each one becomes an Open Question, tagged to its card.

---

## 4. How it maps to each part of BMUZ

**4.1 Rulebook (what a player reads)**
- Players learn in **teaching order**, not engine order: goal first ("put a game overview and basic concepts first (how to win)" — [Skeleton Code Machine](https://www.skeletoncodemachine.com/p/better-rulebooks)), then the turn, then each action, with examples.
- Designers recommend: a turn overview, one worked turn with pictures, and a small per-player aid card ([search summary of designer guides](https://entrogames.substack.com/p/how-to-write-a-rulebook-for-your-board-game), [Jesse Ross](https://notes.hamatti.org/Sources/Articles/How-to-Write-a-Rulebook---Designing-a-New-Board-Game-by-Jesse-Ross)) — from search snippets, practitioner advice.
- So:
  - **Rulebook body:** one section per action (A, B, C) — the capsule's "what it changes".
  - **Paths become examples** ("Example: you spend 2 Boosters…"), not headings.
  - **Turn card = the turn overview page / flowchart.**
  - **Capsule cards in full = the reference section** and the digital game's rules help.
  - Edge cases: "clarify edge cases (but not too many)" ([Skeleton Code Machine](https://www.skeletoncodemachine.com/p/better-rulebooks)) — the rest stay in tests.

**4.2 TDD (the engineering plan)**
- One TDD section "Rules map": the Turn card + one capsule card per action, Space Force, shared rule, ability, Trap.
- Each card names its code file (Glyphtender style: `shuttle.ts` with `checkShuttle` / `applyShuttle`).

**4.3 Tests**
- One test per path and per edge, **named by its id** ("A.2 — spends Boosters; Space Force still moves 1").
- Invariant checks after every step (§3.1), in the selfTest the game already runs.
- **Chain tests:** random legal move sequences, checking invariants after each — "model-based testing" (fast-check's `commands` runs random sequences and "can efficiently shrink failing scenarios" to the shortest one that breaks — [fast-check](https://fast-check.dev/docs/advanced/model-based-testing/)). Our sims already play random games; adding invariant checks gets most of this.
- **Golden games:** recorded seeded games that must replay identically after every change ("characterization" / golden master tests describe past behaviour, not correctness — [Wikipedia](https://en.wikipedia.org/wiki/Characterization_test)). Glyphtender already has them.
- Written-first tests (F237): a fresh helper writes each card's path tests from the card alone — the card is the brief.

**4.4 Sketches (throwaway playable pages)**
- A capsule is a good sketch unit for **a decision's look and feel** — e.g. "spend Boosters with the Space Force preview" (A.2 + SF.1).
- But rhythm and feel live **across** capsules — sketch "one full turn" too.
- A sketch tests a capsule + its follow-ups, never a capsule alone.

**4.5 Designer conversations (Design stage)**
- When rules exist, Claude drafts the Turn card + every capsule card from the rulebook; Muzzy corrects **one card at a time** (matches the 2026-12-07 roadmap Ideas line on the Flow step).
- The questions Muzzy gets are the card's **Open** and **Edges** fields — concrete ("does A.2 still gain a Booster?"), never "teach me the turn".
- Cards compile into the full game: Turn card + capsule cards + shared rules + invariants = the whole rules map.

---

## 5. How it fits the framework (build on it, don't invent a parallel)

What exists (read first-hand):
- `framework/table/kit/core.ts` — `Rules` contract: `setup · legalActions · check · apply → { state, events } · isOver · toAct · viewFor`; move record + `replay`; seeded random; events tagged with who may see them.
- `framework/table/kit/flow.ts` — levels, who may act, `TurnSteps` + `undoStep` (undo never past the turn's start).
- `framework/table/kit/selfTest.ts` — plays whole games and checks the contract's promises.
- `games/glyphtender/src/engine/engine.ts` — one door that switches on `action.type` to `checkDraft/applyDraft`, `checkTurn/applyTurn`, `checkRefresh/applyRefresh`, one file each. **This is already "a capsule per action".**
- Difference: Glyphtender sends a whole turn (move + cast) as one action because no secret is revealed between the two. Sirius should send **each action separately** — the 2nd pick depends on what the 1st revealed.

Capsule field → framework part:
- When it can run → `check` · Arguments → action fields · What it changes → `apply` · What it triggers → events + flow's next step · Hidden from whom → `viewFor` / `seen` · Promises + invariants → tests + selfTest · Paths → named tests · Turn card → `flow.ts`.

What to add (small, and only once Sirius proves it):
1. **A capsule card template** in BMUZ's GDD Part 2 / TDD templates (the table in §2).
2. **Game invariants in selfTest:** let a game hand selfTest its own invariant list, checked after every move.
3. **"No undo past a reveal"** in flow (a step can be marked as revealing).
4. **A trace check (later):** every path id on a card has a test with that id in its name — the same idea as F242's reconcile, applied to rules → tests.
- Not needed: a general trigger stack, a rules language (Ludii-style "ludemes" — "units of game-related information" that compose games — [Wikipedia](https://en.wikipedia.org/wiki/Ludii), [Piette et al.](https://arxiv.org/abs/1905.05013)) or GDL-style logic rules. The Table design already decided "rules stay in code (never JSON)"; those systems trade readability for generality we don't need.

---

## 6. Prior art in one line each

- **boardgame.io:** moves are pure functions of state; phases (named chunks with their own moves, `endIf`, `next`), stages (sub-steps inside a turn, others can act), events (end turn / change phase) ([concepts](https://raw.githubusercontent.com/boardgameio/boardgame.io/main/docs/documentation/concepts.md), [phases](https://raw.githubusercontent.com/boardgameio/boardgame.io/main/docs/documentation/phases.md)). Unit = move.
- **Board Game Arena:** a state machine per game; each state lists its possible actions and transitions; automatic "game" states do rule steps; mirror the rulebook's turn overview ([BGA](https://en.doc.boardgamearena.com/Your_game_state_machine:_states.inc.php)). Unit = state.
- **Ludii:** games as trees of ludemes, more human-readable than GDL and faster ([arXiv](https://arxiv.org/abs/1905.05013)). Unit = ludeme; trades readability for a general language.
- **Stanford GDL:** rules as logic (`init`, `legal`, `next`, `terminal`); GDL-II adds `sees` and `random` for hidden info and chance ([Wikipedia](https://en.wikipedia.org/wiki/Game_Description_Language)). Later languages were made to fix its limits ([Wikipedia GGP](https://en.wikipedia.org/wiki/General_game_playing)).
- **MTG Arena:** base rules engine + per-card rules that edit a shared to-do list; card code is mostly generated from card text; the hardest thing is "it's very exacting" ([Wizards](https://magic.wizards.com/news/mtg-arena/on-whiteboards-naps-and-living-breakthrough), [search summary incl. PCGamesN](https://www.pcgamesn.com/magic-the-gathering-arena/mtg-arena-snappiness-flow)). Breaks down without a written order for triggers.
- **XMage / Forge:** abilities, effects, filters, targets and "watchers" (code that remembers what happened this turn) ([XMage PR](https://github.com/magefree/mage/pull/15591), [Forge replacements](https://github.com/Card-Forge/forge/wiki/Replacements)) — search-snippet level only; not read in depth.
- **Hearthstone:** phases, queues "in order of play", depth-first resolution, deaths checked only after the outermost phase ([wiki](https://hearthstone.wiki.gg/wiki/Advanced_rulebook)). Fan-made; shows how much hidden ordering a big card game has.

---

## Sources
- boardgame.io — Concepts: https://raw.githubusercontent.com/boardgameio/boardgame.io/main/docs/documentation/concepts.md
- boardgame.io — Phases: https://raw.githubusercontent.com/boardgameio/boardgame.io/main/docs/documentation/phases.md
- boardgame.io — Stages: https://raw.githubusercontent.com/boardgameio/boardgame.io/main/docs/documentation/stages.md
- boardgame.io — Secret state: https://raw.githubusercontent.com/boardgameio/boardgame.io/main/docs/documentation/secret-state.md
- Board Game Arena — state machine: https://en.doc.boardgamearena.com/Your_game_state_machine:_states.inc.php
- Ludii paper (Piette et al. 2019): https://arxiv.org/abs/1905.05013
- Ludii (Wikipedia): https://en.wikipedia.org/wiki/Ludii
- Game Description Language (Wikipedia): https://en.wikipedia.org/wiki/Game_Description_Language
- General game playing (Wikipedia): https://en.wikipedia.org/wiki/General_game_playing
- MTG Arena GRE — "On Whiteboards, Naps, and Living Breakthrough": https://magic.wizards.com/news/mtg-arena/on-whiteboards-naps-and-living-breakthrough
- MTG Arena interview (PCGamesN, via search summary): https://www.pcgamesn.com/magic-the-gathering-arena/mtg-arena-snappiness-flow
- MTG Comprehensive Rules (2025-04-04): https://media.wizards.com/2025/downloads/MagicCompRules%2020250404.txt
- XMage watchers PR (search snippet): https://github.com/magefree/mage/pull/15591
- Forge replacements wiki (search snippet): https://github.com/Card-Forge/forge/wiki/Replacements
- Hearthstone Advanced rulebook (fan wiki): https://hearthstone.wiki.gg/wiki/Advanced_rulebook
- Design by contract (Wikipedia): https://en.wikipedia.org/wiki/Design_by_contract
- Redux reducers: https://redux.js.org/tutorials/fundamentals/part-3-state-actions-reducers
- Statecharts — what is a statechart: https://statecharts.dev/what-is-a-statechart.html
- Statecharts — state explosion: https://statecharts.dev/state-machine-state-explosion.html
- XState guards: https://stately.ai/docs/guards
- Game Programming Patterns — Command: https://gameprogrammingpatterns.com/command.html
- Game Programming Patterns — Event Queue: https://gameprogrammingpatterns.com/event-queue.html
- fast-check model-based testing: https://fast-check.dev/docs/advanced/model-based-testing/
- Equivalence partitioning (Wikipedia): https://en.wikipedia.org/wiki/Equivalence_partitioning
- Characterization test / golden master (Wikipedia): https://en.wikipedia.org/wiki/Characterization_test
- ISMCTS (Cowling, Powley, Whitehouse 2012): https://eprints.whiterose.ac.uk/75048/1/CowlingPowleyWhitehouse2012.pdf
- Better rulebooks (Skeleton Code Machine): https://www.skeletoncodemachine.com/p/better-rulebooks
- How to write a rulebook (Entrogames, search snippet): https://entrogames.substack.com/p/how-to-write-a-rulebook-for-your-board-game
- How to write a rulebook (Jesse Ross, search snippet): https://notes.hamatti.org/Sources/Articles/How-to-Write-a-Rulebook---Designing-a-New-Board-Game-by-Jesse-Ross
- Framework (first-hand): `framework/table/kit/core.ts`, `flow.ts`, `selfTest.ts`, `.planning/design/table.md`, `.planning/ROADMAP.md` (F12, F14, F15, Ideas 2026-12-07)
- Glyphtender (first-hand): `games/glyphtender/src/engine/engine.ts`, `rules.ts`, `turn.ts`
- Sirius rules (first-hand, from the BMUZ record): `games/sirius-smugglers-bmuz-test/.bmuz/stages/2-define/checkpoint-locked.json`
