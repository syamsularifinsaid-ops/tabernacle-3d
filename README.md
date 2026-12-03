# 성막 3D · Korean edition

포항은혜침례교회에서 연구 및 교육을 위해 한글화하고 개선한 3D 성막 관람 프로젝트입니다.

- 원본 / Upstream: https://github.com/ThePottersHand/tabernacle-3d
- 원본 제작자: ThePottersHand
- Original project: The Tabernacle: A 3D Journey
- 한국어 인터페이스, 17단계 안내 관람, 열두 지파 진영 탐색, 성막 모형 개선, 구름기둥·불기둥 표현, 장절 연결.
- 실행: index.html을 최신 브라우저에서 열거나 로컬 HTTP 서버에서 실행합니다.
- 마제스티 성경 본문 전문 데이터는 이 공개 포크에 포함하지 않습니다. 관련 장절은 https://phgbc.kr/study/ 에 연결합니다.
- 원본 프로젝트에 별도 라이선스 파일이 확인되지 않았습니다. 이 포크는 GitHub의 포크 기능으로 유지하며, 별도 라이선스나 GitHub 외부 재배포 권한을 부여하지 않습니다.
- 성경에 명시되지 않은 모형의 세부 사항은 복원상의 추정입니다.

## Upstream README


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
