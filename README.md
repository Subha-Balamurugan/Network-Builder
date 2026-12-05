# G0459 – NETWORK BUILDER

A polished 2D HTML5 Canvas cybersecurity puzzle game built with HTML5, CSS3, Vanilla JavaScript, and the Web Audio API.

**Subtitle:** *BUILD SMART. CONNECT SECURE. DEFEND YOUR NETWORK.*  
**Genre:** Cyber / Tech / Puzzle  
**Difficulty:** Medium  

---

## Overview

You play as a cybersecurity network engineer inside a futuristic digital control centre. Your mission is to establish secure network paths from every required device to the **Central Server** before the countdown timer expires—while avoiding infected hosts, quarantined ports, vulnerable interference zones, static obstacles, and dynamic shifting security barriers.

---

## Features

- **Two Complete Playable Levels**
  - **Level 01 – Network Initiation (Easy, 120s):** Connect 5 required devices to the Central Server while routing around shielded server racks, an infected terminal, and an unshielded threat zone.
  - **Level 02 – Security Breach (Medium, 90s):** Connect 7 required devices while navigating moving firewall sweepers, shifting phase gates, quarantined ports, infected malware hosts, and interference fields.
- **Graph-Based Connectivity Validation**
  - Devices are modeled as graph nodes and cables as edges.
  - Breadth-First Search (BFS) from `SRV-CORE` verifies whether every required device has a live, unbroken, safe path to the Central Server.
  - Live graph recalculation updates device status whenever shifting barriers or moving sweepers intersect existing cables.
- **Complete Cybersecurity HUD & Toolbar**
  - **Top HUD:** Active level title, live score, countdown timer, connected devices counter, total devices counter, security status indicator, and Sound/Help/Restart/Pause controls.
  - **Left Toolbar:** `SELECT [1]`, `CONNECT [2]`, `INSPECT [3]`, and `ERASE [4]` tools with hover tooltips and active highlights.
  - **Bottom Information Bar:** Current objective, tool instructions, and color-coded security/gameplay alerts.
- **Procedural Audio & Animations**
  - Web Audio API synthesizer for UI clicks, cable connections, secure path chords, security alert buzzers, level completion fanfare, game over effects, and toggleable ambient synth music.
  - Animated grid, pulsing server rings, flowing data packets along secure cables, particle bursts, and victory effects (all toggleable via Settings).
- **Menus, Progression & Modals**
  - Main Menu, Level Selection (with completion status & best scores persisted in `localStorage`), How To Play, Settings, Pause Menu (`ESC`), In-Game Help (`H`), Level Complete, Game Over, and Final Victory screen.

---

## Controls

| Input | Action |
| :--- | :--- |
| **Mouse Click / Drag** | Use active tool on nodes, cables, or obstacles |
| **Right-Click** | Cancel active cable drag |
| `1` | Select Tool |
| `2` | Connect Tool |
| `3` | Inspect Tool |
| `4` | Erase Tool |
| `ESC` | Pause / Resume / Close Help |
| `R` | Restart Current Level |
| `H` | Open In-Game Help |
| `M` | Toggle Sound Effects |

---

## Scoring System

- **+100 points** the first time each required device achieves a secure path to the Central Server (duplicate scoring for re-connecting the same device is prevented).
- **-25 points** penalty when attempting an unsafe connection (infected nodes, blocked ports, vulnerable zones, or active security barriers).
- **+50 points** zero-penalty bonus upon completing a level without any security alerts.
- **+5 points per second** remaining time bonus on level completion.

---

## Project Files

- `index.html` — Semantic layout for all screens, HUD, toolbars, canvas stage, and modals.
- `style.css` — Futuristic dark-navy/neon-cyan/green/red cybersecurity styling and responsive layout.
- `game.js` — Game state machine, graph-based BFS validation, collision detection, dynamic level logic, Canvas renderer, and Web Audio synthesizer.
- `README.md` — Project documentation.

---

## Running the Game

Open `index.html` directly in any modern desktop/laptop browser (Chrome, Edge, Firefox), or serve the folder via a local HTTP server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080` in your browser.

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $

- Update $
