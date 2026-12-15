# Just a normal website

V0.7 – The Personality Update.

A single `index.html`. No server, no CDN, no external API, no build step. Unzip and open the file locally (also works from `file://`, designed for Android Chrome on a Galaxy A15 5G).

## What's new in V0.7
- 8 emotional states (relaxed, suspicious, annoyed, panicked, exhausted, confident, sly, desperate) blended smoothly; they drive movement, reaction time, body language, dialogue and sound.
- Spring-based character animation: acceleration/braking, squash and stretch, weight shift, stumble, slip, feints, hops, backpedalling, exhaustion pauses, hat slipping off, falling and being fetched again. The button always stays catchable (mercy windows, generous touch radius).
- Voice: best local English system voice with stutter, emphasis and pauses; single voice channel, no overlapping speech. Without TTS (or with a silent/non-English one) a synthesized cartoon babble takes over automatically. The UFO scene has no alien voices.
- Reworked synthesized SFX (soft clicks, varied steps, sneaking, slides, stumbles, cloth/hat, safe, cartoon), with a limiter and compressor against loud spikes.
- Polished story chapters: hat gag, escape, disguise, clone army, lawyer and vacation, UFO, safe, finale, existing control room.
- Replayability: shuffle-bag randomness that never repeats the last pick, random scene order and safe combination, rare easter eggs, a local run counter ("Oh no. It's you again.").

## Privacy
Everything stays on the device. Only `localStorage` keys prefixed `jnw07.` are used (shuffle history, run counter, easter eggs seen). Nothing is sent anywhere. Clear site data to reset.

## Debugging
Open `index.html#debug` to expose `window.__jnw` (state getter, scene jump, reset). Not present otherwise.
