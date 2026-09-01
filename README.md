# The Tabernacle: A 3D Journey

An interactive, browser-based 3D explainer of the Tabernacle of Exodus 25–40, written for biblically curious Christians.

## Run it

**Live site:** https://thepottershand.github.io/tabernacle-3d/

Or run it locally: open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari). No server, build step, or internet connection is required: the three.js library is bundled in `vendor/`, and every texture, sound, and piece of music is generated in the browser.

If `vendor/three.min.js` is ever missing, the page falls back to loading the same version from a CDN.

## What's inside

- **Guided tour** with 17 stops, from the courtyard gate to the torn veil. Play/pause, step with the arrow keys, or click any object.
- **Accurate scale**: 1 unit = 1 cubit. Every dimension Scripture records is modelled; where Scripture is silent the traditional reconstruction is used and the notes say so.
- **Cutaway views**: full tent, frame only, or open interior. The coverings stop peels the four layers away one at a time.
- **Day / night**: the cloud of glory becomes the pillar of fire.
- **Animation**: flickering lamps and altar fire, rising smoke and incense, drifting cloud, shimmering water, and the veil tearing from top to bottom at the finale.
- **Audio**: ambient music in a Phrygian-dominant mode, a shofar to begin, chimes and whooshes on navigation, a deep swell at the Ark, crackling fire and trickling water as you approach the altar and basin. All synthesised live with the Web Audio API.
- **Labels, tooltips, compass, unit conversion** (cubits to metres or feet), and a help overlay.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Page shell and UI markup |
| `css/style.css` | Styling and responsive layout |
| `js/data.js` | All text content: descriptions, dimensions, references, camera positions |
| `js/textures.js` | Procedural canvas textures (linen, embroidery, goat hair, skins, sand) |
| `js/audio.js` | Music and sound-cue synthesis |
| `js/build.js` | Builds the 3D scene (court, tent, furniture, cloud, camp) |
| `js/effects.js` | Particles, flames, cloud drift, day/night transition |
| `js/app.js` | Camera flights, tour, picking, labels, UI wiring |
| `vendor/` | three.js r147 and OrbitControls |

## Editing the content

All descriptive text lives in `js/data.js`. Each element has a name, Hebrew term, references, summary, detail paragraphs, dimensions, materials, a "Pointing to Christ" note, and a "Did you know?" fact. Scripture quotations are from the ESV.
