# MASTER POLISH — existing content only
Baseline: v0.30.0. Current implementation pass: v0.35.0.
No new chapters. Preserve the white opening, hidden discovery, mobile virtual mouse, and once-per-run recursion. All story/achievement storage remains local.

Legend: [x] implementation in v0.31–0.35 (browser acceptance still pending); [ ] remaining refinement. Earlier implementations are not marked complete merely because they already exist.

## Opening
- [x] 01. More individual greetings and timing.
- [x] 02. Refine rare false starts and their animation cleanup.
- [x] 03. Natural idle behavior and idle-to-press interruption.
- [x] 04. Recognition that references previous fictional playthrough events.
## Button
- [x] 05. Elastic press/release, held presses, sound sync.
- [x] 06. More escape trajectories without making capture frustrating.
- [x] 07. Better anticipation and response to missed clicks.
- [x] 08. Hat physics and landing consistency.
## Court
- [x] 09. Alternative case titles and charges.
- [x] 10. Optional gavel interaction with keyboard access.
- [x] 11. Verdict variants dependent on discovered evidence/gavel.
- [x] 12. Gavel callback in fictional archive.
## Resort
- [x] 13. Calm/breezy/golden weather variations.
- [x] 14. Foldable umbrella and shade reactions.
- [x] 15. Subtle environmental events.
- [x] 16. Cancellation line depends on umbrella interaction.
## Clones
- [x] 17. Distinct clone personalities.
- [x] 18. Additional non-blocking decoys and tells.
- [x] 19. Shuffle active clones only, keeping removed slots stable.
- [x] 20. Rare clone mistakes and better visual feedback.
## UFO
- [x] 21. Three scan-error variants.
- [x] 22. Inspectable window and planet.
- [x] 23. Better sound layering, no alien speech.
- [x] 24. Return trajectories and sticker continuity.
## Safe
- [x] 25. Cumulative dial rotation (no full spin at 9→0).
- [x] 26. Wrong-code feedback adapts after repeated errors.
- [x] 27. Inspectable warranty rating/seal.
- [x] 28. Mechanical bolt/hinge timing and alignment.
## Finale / Evil Finger
- [x] 29. Scene transitions and pacing.
- [x] 30. Hand contact alignment and frame-driven arm movement.
- [x] 31. More dynamic, fair responses in existing duel.
- [x] 32. Impact audio timing and cleanup.
## Mouse / Cursor
- [x] 33. More natural resident activity and interruptions.
- [x] 34. Inspectable mug with coffee incident callback.
- [x] 35. Delivery animation pacing and subtle variation.
- [x] 36. Miniature time loop improvements, no extra mandatory story.
## Secrets / engineering
- [x] 37. New prop interactions recorded in fresh timeline and referenced by fictional archive.
- [x] 38. Existing forum thread voices, readability and internal continuity.
- [ ] 39. Performance profiling, real mobile viewport and reduced motion.
- [ ] 40. Browser regression across all preview routes, resets, orientation, rapid taps, timers and keyboard.

## v0.31 acceptance evidence
Syntax checked. Five new timeline flags verified independent across resets. Dial wrap arithmetic checked across zero in both directions. 26 registered anomalies. Visual interaction, touch hitboxes and actual scene progression still require a real browser test. No external analytics. GitHub Pages deployment not assumed complete until workflow success.

## v0.32 acceptance evidence
Added sleep/wake handling, hold-dependent release spring, bounded feint trajectory, hat landing/wall bounce, alternate charges, clone temperament profiles and optional counterfeit hat incident. Syntax, anomaly registry count (27), and fresh timeline reset passed. Browser acceptance pending.

## v0.33 acceptance evidence
Added optional role reversal (30% per run), pointer/touch/keyboard controls with bounded duration and cleanup, outcome callback in archive, RAF-driven emergency arm, UFO sound fade and alternate exit paths. Syntax and registry count (28) and timeline reset checked. Interactive browser acceptance pending.

## v0.34 acceptance evidence
Added local fictional previous-incident memory, missed-click dialogue, optional resort bird, quiet-room response, delivery animation/callbacks, predictive loop hover and fictional forum replies. Syntax, registry count (31) and fresh timeline reset passed. Browser acceptance pending. Remaining: 01, 02, 28, 29, 32, 39, 40.

## v0.35 acceptance evidence
Expanded opening dialogue/timing, explicit transient animation cancellation, sequenced safe bolts, shorter finale and adjusted impact sounds; hidden-tab main animation suspension. Syntax passed. Browser smoke workflow and test script added (portrait, landscape/reduced motion, desktop; opening/reset, scene initialization, safe combination and preview routes). Test execution not yet verified. Performance profiling and complete browser regression (39–40) remain open.

## v0.35 verified smoke result
GitHub Actions browser smoke tests completed successfully on commit 87644b95cd58d886dc4e3c239ef0166de2e5e581 (run 49609874751). This covers scene initialization, safe combination and preview routes in three viewport configurations, not a complete playthrough or device performance profiling.

## v0.36 — Absolute Nonsense Engine, first pass
Optional 5% hat update incident, tiny courtroom witness, recursive mouse setup interaction and corresponding archive callbacks. 34 registered anomalies. Syntax and selection boundary checks passed; new browser run pending.
