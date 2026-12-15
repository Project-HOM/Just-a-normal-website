# Just a Normal Website

A single-file comedy game about a red button. Open `index.html` in a browser. No build step is required.

## Playing v0.11.0

Start at the plain white page. Keep playing after the apparent reset. To test Chapter II directly, open `index.html#evil-finger` and press the button once. The shortcut leaves the run counter alone. Replay and Escape return to Chapter I.

- Try NO more than once. YES remains available.
- Tap the glove once. The scan is a visual gag using an ordinary button click.
- Tap the masked fingertip or drag your glove to it. A keyboard player can focus the arena and press Enter or Space. Three hits finish the encounter. Misses have no penalty.
- Accept the invitation to enter the existing control room preview. The next world is still in development.

## Sound and privacy

The game uses local browser storage under `jnw07.` for playthroughs and variation. No fingerprints, photos or biometric identifiers are read or stored. The three recorded lines in Chapter I use external preview audio URLs and may be silent offline or after expiry. Chapter II uses local Web Audio effects and subtitles.

## Debugging

Open `index.html#debug` for `window.__jnw`. Use `__jnw.goto('finale')` to test the transition from the emergency button through the false ending or `__jnw.goto('fakeSurface')` to skip ahead.
