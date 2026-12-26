# Glowtide

[Go diving](https://short-matthew-f.github.io/glowtide/)

Slide anywhere over the water to steer your little yellow sub. The bottom strip gives your thumb room without covering hazards. On a keyboard use A/D or the arrow keys. Press Escape to pause.

- Collect pearls, chests and creatures in bubbles. A full sonar bar sends out a pulse that destroys hazards and pulls in loot.
- Watch your oxygen and hull. O₂ bubbles refill seven seconds of air. Unshielded hits cost a hull plate and air.
- Pick a temporary upgrade every 360 m. Each third zone opens a new launch point on the chart. Past the 12th zone, the dive continues.
- Keep your gold and rescues through every dive. Visit the dry dock for six permanent upgrade paths. Each region has two species. Bring one of your aquarium buddies to gain its perk. Rescue all 24 for a permanent extra shield.

The simulation tests cover sonar, oxygen, collisions, equipment, resuming saved dives and traversal of all 12 regions.

## Install and develop

On iPhone, open the game in Safari and use Share → Add to Home Screen. Launch once online for offline play. Saves live on the current device in the browser or installed app. Clearing site data erases them. Updates download automatically and wait for a break in play before reloading.

Open index.html directly to play from source. No package installation is required.

- `node test.mjs` runs the game logic tests.
- `node pack.mjs` builds a portable HTML file in the parent directory.
- `node pack.mjs --pages` builds the PWA in _site. Serve that directory on localhost for offline testing.

GitHub Actions tests and publishes main to Pages. The art is drawn in Canvas and SVG. Audio cues use Web Audio. Font licenses are in fonts/.
