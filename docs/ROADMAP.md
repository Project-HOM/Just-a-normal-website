# JUST A NORMAL WEBSITE — Integration roadmap
Date: 2026-12-15
Status: proposed implementation order; gameplay not changed.
Source of story decisions: docs/CHAPTER_01_FALSE_FINALE.md.
Current verified main: V0.6. Claude is reportedly working on V0.7; no open PR visible at the time of this check. Do not assume it is finished.

## Phase 1 — Character foundation
- V0.7: Review Claude's delivered diff, verify complete playthrough, audio, mobile and replay before merging. Preserve working V0.6 as fallback.
- V0.8: Only if necessary, consolidate button character appearance, press feedback, pose, movement, emotion, accessories, sound and interaction into reusable logic. Avoid a rewrite if Claude has already addressed this. Add scene lifecycle cleanup and clear progression state; make randomness bounded and replayable. Ensure all existing scenes look as good as the beginning.

## Phase 2 — Button story
- V0.9: Refine Chapter I tension, false finale: drumroll, middle finger / ALL FOR THIS? (2–3 s), Rickroll gag (2–3 s, authorized media or original alternative), seamless fake reset that preserves chapter state.
- V0.10: Chapter II scolding in button language, villain finger chase, improvised elevated refuge, clasped hands, HELP and YES/NO. NO loops with YES still accessible; final outcome TBD.
- V0.11: Simulated finger scan (no biometric data), spawn player finger, build and test satisfying fair controls before integrating short fight; victory, gift and first voluntary press.

## Phase 3 — Beyond the website
- V0.12: Reveal hidden website, decide visual language and navigation. Prototype small coherent scene rather than a menu/catalogue. Keep button alive as recurring character.
- V0.13: Build isolated virtual mouse prototype on mobile and desktop. Native desktop cursor controls an on-screen mouse with its own separate virtual cursor. Oval body, left/right buttons, animated wheel, rear circular drag area and rear power switch. Test click/drag/wheel, cursor boundaries, power-off and reactivation. Pickup gag TBD.
- V0.14: Add the create-a-world choice, secret house inside virtual cursor, zoom/open, tiny resident, movement-driven physics and animated subtitles/voice. Ensure movement intensity uses normalized speed and sustained motion; do not let an ordinary swipe trigger extreme state.
- V0.15: Screen-filling text escalation, abrupt silence, passive non-graphic resident aftermath, countdown starting only when inspecting house, cleanup and new resident. Timer 10/30/60 seconds discussed; 60 seconds candidate for first run, test before fixing. Cleanup character and later endings TBD.

## Release gate for each version
- Work on one coherent slice in separate branch if other work is active; no competing edits to Claude's files.
- Check syntax and behavior; test touch, desktop, rapid input, scene transitions, resize, audio availability, reset and local ZIP. Do not claim real-device or browser tests unless done.
- Keep a working release and provide direct ZIP link after each tested increment. User tests on Samsung A15; address feedback before next chapter.
- No mandatory external dependencies, real biometrics, or network for local core experience.
- Preserve minimalist first impression, consistent button quality, controlled randomness and surprising story; avoid menu clutter and endless feature additions.
