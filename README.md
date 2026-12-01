# Klecmania

3D browser racing around Klecany. Solo races against AI, freestyle, a career with seasons, and online lobbies for up to four players. The frame loop follows the display, including above 60 Hz when the monitor supports it.

**16+**

| | |
|--|--|
| **Play 0.4** | [klecmania.netlify.app](https://klecmania.netlify.app/) · [Pages](https://gittizen.github.io/Klecmania/0.4/) |
| **All versions** | [gittizen.github.io/Klecmania](https://gittizen.github.io/Klecmania/) |
| **Source** | [github.com/gittizen/Klecmania](https://github.com/gittizen/Klecmania) |

0.4 is the current release. It adds jumps, flight off the barriers, the Warcraft / Alliance / Horde theme, and four continent stages (Kalimdor, Eastern Kingdoms, Pandaria, Northrend) that show up only with that theme. The player name, seasons, and touch steering stay.

```text
0.4  Klecmania — jumps, Warcraft continents, seasons   ← current
0.3  Klecmania — career, garage, rear-view
0.2  Klec GP — Klecany brand, freestyle
0.1  Vertex GP — first playable engine
```

## Stack

Vite · TypeScript · Three.js · Netlify (this 0.4) · GitHub Pages (0.1–0.4)

## Run locally

```bash
npm install
npm run dev:all
```

Client only: `npm run dev` → http://127.0.0.1:5173/

## Layout

- `src/` — game
- `versions/` — notes and screenshots
- `VERSIONS.md` — version story
- `CHANGELOG.md` — release notes

The repository used to be named `vertex-gp`. Pages now live under `Klecmania`.
