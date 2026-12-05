/* ============================================================================
   G0459 – NETWORK BUILDER
   Complete 2D HTML5 Cybersecurity Puzzle Game
   ============================================================================ */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // CONSTANTS & CONFIGURATION
  // --------------------------------------------------------------------------
  const LOGICAL_WIDTH = 1000;
  const LOGICAL_HEIGHT = 620;
  const NODE_RADIUS = 25;
  const SERVER_RADIUS = 33;
  const STORAGE_KEY = "g0459_network_builder_save_v1";

  const STATES = {
    MENU: "MENU",
    LEVEL_SELECT: "LEVEL_SELECT",
    HOW_TO_PLAY: "HOW_TO_PLAY",
    SETTINGS: "SETTINGS",
    PLAYING: "PLAYING",
    PAUSED: "PAUSED",
    HELP: "HELP",
    LEVEL_COMPLETE: "LEVEL_COMPLETE",
    GAME_OVER: "GAME_OVER",
    VICTORY: "VICTORY"
  };

  const TOOLS = {
    SELECT: "select",
    CONNECT: "connect",
    INSPECT: "inspect",
    ERASE: "erase"
  };

  const COLORS = {
    bgDark: "#040814",
    gridLine: "rgba(0, 240, 255, 0.065)",
    gridMajor: "rgba(46, 125, 255, 0.13)",
    cyan: "#00f0ff",
    blue: "#2e7dff",
    purple: "#8b5cf6",
    green: "#00ff9d",
    amber: "#ffb800",
    red: "#ff3358",
    textMain: "#e6f2ff",
    textDim: "#8ea7cc"
  };

  // --------------------------------------------------------------------------
  // LEVEL DEFINITIONS
  // --------------------------------------------------------------------------
  const LEVEL_CONFIGS = {
    1: {
      id: 1,
      name: "LEVEL 01 – NETWORK INITIATION",
      difficulty: "Easy",
      timeLimit: 120,
      objective: "Connect all 5 required devices securely to the Central Server.",
      introTip: "Select CONNECT [2], then drag from the Central Server to safe devices (avoid red threats and server racks).",
      nodes: [
        {
          id: "SRV-CORE",
          label: "CENTRAL SERVER",
          role: "server",
          icon: "server",
          x: 160,
          y: 310,
          description: "Primary core mainframe. All required devices must reach this node via a safe path."
        },
        {
          id: "WS-01",
          label: "WORKSTATION ALPHA",
          role: "device",
          icon: "workstation",
          x: 375,
          y: 135,
          description: "Engineering workstation. Safe endpoint ready for encrypted link."
        },
        {
          id: "DB-02",
          label: "VAULT DATABASE",
          role: "device",
          icon: "database",
          x: 375,
          y: 485,
          description: "Encrypted storage cluster. Requires a verified route to the Central Server."
        },
        {
          id: "TRM-03",
          label: "CONTROL TERMINAL",
          role: "device",
          icon: "terminal",
          x: 665,
          y: 135,
          description: "Operations terminal. Can chain safely through Workstation Alpha."
        },
        {
          id: "SEC-04",
          label: "FIREWALL NODE",
          role: "device",
          icon: "firewall",
          x: 665,
          y: 485,
          description: "Perimeter packet filter. Route below the interference zone."
        },
        {
          id: "UPL-05",
          label: "SATELLITE UPLINK",
          role: "device",
          icon: "uplink",
          x: 855,
          y: 310,
          description: "External telemetry array. Link through Control Terminal or Firewall Node."
        },
        {
          id: "INF-01",
          label: "INFECTED TERMINAL",
          role: "infected",
          icon: "infected",
          x: 520,
          y: 230,
          description: "COMPROMISED HOST: Contains active worm payload. Connecting here triggers a -25 pt breach penalty!"
        }
      ],
      obstacles: [
        {
          id: "RACK-A",
          label: "Shielded Server Rack A",
          x: 275,
          y: 255,
          w: 56,
          h: 110,
          kind: "wall"
        },
        {
          id: "RACK-B",
          label: "Shielded Server Rack B",
          x: 590,
          y: 265,
          w: 56,
          h: 90,
          kind: "wall"
        }
      ],
      hazardZones: [
        {
          id: "VLN-01",
          label: "Unshielded Threat Zone",
          x: 520,
          y: 405,
          r: 40,
          description: "Unencrypted interference pocket. Routing cables through this zone compromises traffic (-25 pts)."
        }
      ],
      movingObstacles: [],
      shiftingBarriers: []
    },

    2: {
      id: 2,
      name: "LEVEL 02 – SECURITY BREACH",
      difficulty: "Medium",
      timeLimit: 90,
      objective: "Connect all 7 required devices securely before time expires while bypassing shifting barriers.",
      introTip: "Watch moving firewall sweepers and shifting phase gates! Reroute around red hazards and blocked ports.",
      nodes: [
        {
          id: "SRV-CORE",
          label: "CENTRAL SERVER",
          role: "server",
          icon: "server",
          x: 120,
          y: 310,
          description: "Hardened core server. Route all 7 devices safely around active security threats."
        },
        {
          id: "GW-01",
          label: "GATEWAY ALPHA",
          role: "device",
          icon: "router",
          x: 285,
          y: 125,
          description: "Upper ingress gateway. Safe link to Central Server and Packet Router."
        },
        {
          id: "AUT-02",
          label: "AUTH CLUSTER",
          role: "device",
          icon: "firewall",
          x: 285,
          y: 495,
          description: "Identity verification node. Safe lower backbone entry point."
        },
        {
          id: "RTR-03",
          label: "PACKET ROUTER",
          role: "device",
          icon: "router",
          x: 515,
          y: 110,
          description: "High-speed routing switch. Beware of Shifting Phase Gate A to the east!"
        },
        {
          id: "VLT-04",
          label: "CIPHER VAULT",
          role: "device",
          icon: "database",
          x: 515,
          y: 510,
          description: "Cryptographic key store along the secure southern corridor."
        },
        {
          id: "TEL-05",
          label: "TELEMETRY HUB",
          role: "device",
          icon: "uplink",
          x: 740,
          y: 140,
          description: "Sensor aggregator. If Phase Gate A blocks the west lane, link via Mainframe Link!"
        },
        {
          id: "IDS-06",
          label: "INTRUSION SENSOR",
          role: "device",
          icon: "terminal",
          x: 740,
          y: 480,
          description: "Deep packet monitor. Bridges Cipher Vault toward Mainframe Link."
        },
        {
          id: "MNF-07",
          label: "MAINFRAME LINK",
          role: "device",
          icon: "workstation",
          x: 885,
          y: 310,
          description: "Eastern command relay. Safely bridges southern and northeastern sectors."
        },
        {
          id: "INF-A",
          label: "TROJAN HOST",
          role: "infected",
          icon: "infected",
          x: 395,
          y: 225,
          description: "INFECTED NODE: Trojan beacon active. Any connection attempt deducts 25 points."
        },
        {
          id: "INF-B",
          label: "RANSOMWARE NODE",
          role: "infected",
          icon: "infected",
          x: 635,
          y: 385,
          description: "INFECTED NODE: Encrypted malware payload. Do not connect!"
        },
        {
          id: "BLK-01",
          label: "QUARANTINED PORT",
          role: "blocked",
          icon: "blocked",
          x: 395,
          y: 395,
          description: "BLOCKED PORT: Hardware port locked by emergency quarantine (-25 pts if targeted)."
        }
      ],
      obstacles: [
        {
          id: "WALL-1",
          label: "Containment Wall A",
          x: 195,
          y: 255,
          w: 46,
          h: 110,
          kind: "wall"
        },
        {
          id: "WALL-2",
          label: "Containment Wall B",
          x: 785,
          y: 265,
          w: 46,
          h: 90,
          kind: "wall"
        }
      ],
      hazardZones: [
        {
          id: "VLN-02",
          label: "Malware Jamming Field",
          x: 635,
          y: 225,
          r: 40,
          description: "High-risk interference zone. Any cable passing through triggers a security breach (-25 pts)."
        }
      ],
      movingObstacles: [
        {
          id: "SWEEP-1",
          label: "Firewall Sweeper",
          w: 68,
          h: 42,
          baseX: 480,
          baseY: 289,
          ampX: 145,
          ampY: 0,
          speed: 1.55,
          phase: 0,
          x: 480,
          y: 289
        }
      ],
      shiftingBarriers: [
        {
          id: "GATE-A",
          label: "Shifting Phase Gate A",
          x: 618,
          w: 28,
          h: 86,
          minY: 75,
          maxY: 185,
          speed: 1.35,
          phase: 0,
          y: 75
        },
        {
          id: "GATE-B",
          label: "Shifting Phase Gate B",
          x: 382,
          w: 28,
          h: 72,
          minY: 255,
          maxY: 365,
          speed: 1.15,
          phase: Math.PI,
          y: 365
        }
      ]
    }
  };

  // --------------------------------------------------------------------------
  // PERSISTENCE & SETTINGS
  // --------------------------------------------------------------------------
  function loadSaveData() {
    const defaults = {
      settings: {
        sound: true,
        music: true,
        animations: true
      },
      progress: {
        level1Completed: false,
        level2Completed: false,
        level2Unlocked: false,
        bestScores: { 1: 0, 2: 0 }
      }
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        settings: {
          sound: parsed?.settings?.sound ?? true,
          music: parsed?.settings?.music ?? true,
          animations: parsed?.settings?.animations ?? true
        },
        progress: {
          level1Completed: Boolean(parsed?.progress?.level1Completed),
          level2Completed: Boolean(parsed?.progress?.level2Completed),
          level2Unlocked: Boolean(parsed?.progress?.level2Unlocked),
          bestScores: {
            1: Number(parsed?.progress?.bestScores?.[1] || 0),
            2: Number(parsed?.progress?.bestScores?.[2] || 0)
          }
        }
      };
    } catch {
      return defaults;
    }
  }

  function saveStateData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  // --------------------------------------------------------------------------
  // WEB AUDIO ENGINE (SFX + AMBIENT MUSIC)
  // --------------------------------------------------------------------------
  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.musicInterval = null;
      this.musicStep = 0;
      this.soundEnabled = true;
      this.musicEnabled = true;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    playTone({ freq = 440, endFreq = null, type = "sine", duration = 0.12, volume = 0.12, delay = 0 }) {
      if (!this.soundEnabled) return;
      this.ensureContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playClick() {
      this.playTone({ freq: 620, endFreq: 420, type: "triangle", duration: 0.07, volume: 0.09 });
    }

    playSelect() {
      this.playTone({ freq: 540, endFreq: 720, type: "sine", duration: 0.09, volume: 0.08 });
    }

    playConnect() {
      this.playTone({ freq: 440, endFreq: 660, type: "sine", duration: 0.12, volume: 0.11 });
      this.playTone({ freq: 660, endFreq: 880, type: "triangle", duration: 0.14, volume: 0.09, delay: 0.06 });
    }

    playSecure() {
      this.playTone({ freq: 523.25, type: "sine", duration: 0.14, volume: 0.1 });
      this.playTone({ freq: 659.25, type: "sine", duration: 0.15, volume: 0.1, delay: 0.07 });
      this.playTone({ freq: 783.99, type: "triangle", duration: 0.22, volume: 0.1, delay: 0.14 });
    }

    playWarning() {
      this.playTone({ freq: 190, endFreq: 130, type: "sawtooth", duration: 0.18, volume: 0.12 });
      this.playTone({ freq: 165, endFreq: 110, type: "square", duration: 0.2, volume: 0.09, delay: 0.12 });
    }

    playErase() {
      this.playTone({ freq: 460, endFreq: 210, type: "triangle", duration: 0.12, volume: 0.09 });
    }

    playLevelComplete() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this.playTone({ freq: n, type: "triangle", duration: 0.22, volume: 0.12, delay: idx * 0.09 });
      });
    }

    playGameOver() {
      const notes = [392.0, 329.63, 261.63, 196.0];
      notes.forEach((n, idx) => {
        this.playTone({ freq: n, type: "sawtooth", duration: 0.24, volume: 0.09, delay: idx * 0.14 });
      });
    }

    syncMusic(shouldPlay) {
      if (!shouldPlay || !this.musicEnabled) {
        this.stopMusic();
        return;
      }
      if (this.musicInterval) return;

      const scale = [130.81, 164.81, 196.0, 246.94, 196.0, 164.81, 146.83, 220.0];
      this.musicInterval = window.setInterval(() => {
        if (!this.musicEnabled || !this.ctx || this.ctx.state !== "running") return;
        const note = scale[this.musicStep % scale.length];
        this.musicStep++;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(note, now);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(560, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.032, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.9);
      }, 950);
    }

    stopMusic() {
      if (this.musicInterval) {
        clearInterval(this.musicInterval);
        this.musicInterval = null;
      }
    }
  }

  // --------------------------------------------------------------------------
  // GEOMETRY & COLLISION HELPERS
  // --------------------------------------------------------------------------
  function dist(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
  }

  function distPointToSegment(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return dist(px, py, x1, y1);
    let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
    t = Math.max(0, Math.min(1, t));
    const projX = x1 + t * dx;
    const projY = y1 + t * dy;
    return dist(px, py, projX, projY);
  }

  function segmentsIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
    const ccw = (p1x, p1y, p2x, p2y, p3x, p3y) =>
      (p3y - p1y) * (p2x - p1x) > (p2y - p1y) * (p3x - p1x);
    return (
      ccw(ax, ay, cx, cy, dx, dy) !== ccw(bx, by, cx, cy, dx, dy) &&
      ccw(ax, ay, bx, by, cx, cy) !== ccw(ax, ay, bx, by, dx, dy)
    );
  }

  function segmentIntersectsRect(x1, y1, x2, y2, rect, pad = 4) {
    const left = rect.x - pad;
    const right = rect.x + rect.w + pad;
    const top = rect.y - pad;
    const bottom = rect.y + rect.h + pad;

    const inside = (x, y) => x >= left && x <= right && y >= top && y <= bottom;
    if (inside(x1, y1) || inside(x2, y2)) return true;

    return (
      segmentsIntersect(x1, y1, x2, y2, left, top, right, top) ||
      segmentsIntersect(x1, y1, x2, y2, right, top, right, bottom) ||
      segmentsIntersect(x1, y1, x2, y2, right, bottom, left, bottom) ||
      segmentsIntersect(x1, y1, x2, y2, left, bottom, left, top)
    );
  }

  function formatTime(seconds) {
    const clamped = Math.max(0, Math.ceil(seconds));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  // --------------------------------------------------------------------------
  // DOM REFERENCES
  // --------------------------------------------------------------------------
  const dom = {
    screens: {
      menu: document.getElementById("screen-menu"),
      levels: document.getElementById("screen-levels"),
      howto: document.getElementById("screen-howto"),
      settings: document.getElementById("screen-settings"),
      game: document.getElementById("screen-game")
    },
    modals: {
      pause: document.getElementById("modal-pause"),
      help: document.getElementById("modal-help"),
      complete: document.getElementById("modal-complete"),
      gameover: document.getElementById("modal-gameover"),
      victory: document.getElementById("modal-victory")
    },
    menuBgCanvas: document.getElementById("menu-bg-canvas"),
    gameCanvas: document.getElementById("game-canvas"),
    canvasStage: document.getElementById("canvas-stage"),
    victoryFxCanvas: document.getElementById("victory-fx-canvas"),

    menuClearedCount: document.getElementById("menu-cleared-count"),
    menuTotalBest: document.getElementById("menu-total-best"),
    menuSoundIcon: document.getElementById("menu-sound-icon"),
    menuSoundLabel: document.getElementById("menu-sound-label"),

    l1Status: document.getElementById("l1-status"),
    l1BestScore: document.getElementById("l1-best-score"),
    l2Status: document.getElementById("l2-status"),
    l2BestScore: document.getElementById("l2-best-score"),
    l2UnlockTag: document.getElementById("l2-unlock-tag"),

    toggleSound: document.getElementById("toggle-sound"),
    toggleMusic: document.getElementById("toggle-music"),
    toggleAnim: document.getElementById("toggle-anim"),

    hudLevelName: document.getElementById("hud-level-name"),
    hudScore: document.getElementById("hud-score"),
    hudTimer: document.getElementById("hud-timer"),
    hudTimerBox: document.getElementById("hud-timer-box"),
    hudConnected: document.getElementById("hud-connected"),
    hudTotal: document.getElementById("hud-total"),
    hudSecurityStatus: document.getElementById("hud-security-status"),
    hudSoundIcon: document.getElementById("hud-sound-icon"),
    hudSoundText: document.getElementById("hud-sound-text"),

    toolButtons: Array.from(document.querySelectorAll(".tool-btn")),
    uiTooltip: document.getElementById("ui-tooltip"),

    contextTipBanner: document.getElementById("context-tip-banner"),
    contextTipText: document.getElementById("context-tip-text"),
    inspectCard: document.getElementById("inspect-card"),
    inspectTitle: document.getElementById("inspect-title"),
    inspectBody: document.getElementById("inspect-body"),

    bottomObjective: document.getElementById("bottom-objective"),
    bottomInstructions: document.getElementById("bottom-instructions"),
    bottomStatusBox: document.getElementById("bottom-status-box"),
    bottomStatusTag: document.getElementById("bottom-status-tag"),
    bottomMessage: document.getElementById("bottom-message"),

    resConnected: document.getElementById("res-connected"),
    resTime: document.getElementById("res-time"),
    resSecurity: document.getElementById("res-security"),
    resTimeBonus: document.getElementById("res-time-bonus"),
    resFinalScore: document.getElementById("res-final-score"),
    btnCompleteNext: document.getElementById("btn-complete-next"),

    goConnected: document.getElementById("go-connected"),
    goPenalties: document.getElementById("go-penalties"),
    goFinalScore: document.getElementById("go-final-score"),

    vicL1Score: document.getElementById("vic-l1-score"),
    vicL2Score: document.getElementById("vic-l2-score"),
    vicStatus: document.getElementById("vic-status"),
    vicTotalScore: document.getElementById("vic-total-score")
  };

  // --------------------------------------------------------------------------
  // MAIN APPLICATION STATE
  // --------------------------------------------------------------------------
  const saveData = loadSaveData();
  const audio = new AudioEngine();
  audio.soundEnabled = saveData.settings.sound;
  audio.musicEnabled = saveData.settings.music;

  const app = {
    state: STATES.MENU,
    returnScreenFromSettings: STATES.MENU,
    returnScreenFromHowTo: STATES.MENU,
    activeTool: TOOLS.CONNECT,
    globalTime: 0,
    lastFrameTime: 0,

    // Canvas viewport mapping
    view: {
      dpr: 1,
      width: 1000,
      height: 620,
      scale: 1,
      offsetX: 0,
      offsetY: 0
    },

    // Active level runtime
    level: null,
    nodes: [],
    nodeMap: new Map(),
    edges: [],
    obstacles: [],
    hazardZones: [],
    movingObstacles: [],
    shiftingBarriers: [],

    score: 0,
    penalties: 0,
    timeRemaining: 0,
    levelElapsed: 0,
    awardedNodeIds: new Set(),
    connectedRequiredIds: new Set(),
    requiredTotal: 0,
    campaignScores: { 1: 0, 2: 0 },

    // Interaction state
    selectedNodeId: null,
    hoveredNodeId: null,
    hoveredEdgeId: null,
    dragStartNodeId: null,
    isDragging: false,
    pointerLogical: { x: 0, y: 0 },
    lastDisruptionSoundTime: -10,
    securityFlashTimer: 0,

    // Visual effects
    particles: [],
    floatingTexts: [],
    menuNodes: [],
    victoryParticles: []
  };

  // --------------------------------------------------------------------------
  // BACKGROUND NETWORK ANIMATION (MENU)
  // --------------------------------------------------------------------------
  function initMenuBackground() {
    const count = 34;
    app.menuNodes = [];
    for (let i = 0; i < count; i++) {
      app.menuNodes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 28,
        vy: (Math.random() - 0.5) * 28,
        r: 2 + Math.random() * 2.5,
        hue: i % 3 === 0 ? COLORS.purple : COLORS.cyan
      });
    }
  }

  function renderMenuBackground(dt) {
    const canvas = dom.menuBgCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      if (app.menuNodes.length === 0) initMenuBackground();
    }

    ctx.clearRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = "rgba(0, 240, 255, 0.04)";
    ctx.lineWidth = 1;
    const step = 48;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const animate = saveData.settings.animations;
    for (const n of app.menuNodes) {
      if (animate) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        n.x = Math.max(0, Math.min(w, n.x));
        n.y = Math.max(0, Math.min(h, n.y));
      }
    }

    for (let i = 0; i < app.menuNodes.length; i++) {
      const a = app.menuNodes[i];
      for (let j = i + 1; j < app.menuNodes.length; j++) {
        const b = app.menuNodes[j];
        const d = dist(a.x, a.y, b.x, b.y);
        if (d < 175) {
          ctx.strokeStyle = `rgba(0, 240, 255, ${(1 - d / 175) * 0.24})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const n of app.menuNodes) {
      ctx.fillStyle = n.hue;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // --------------------------------------------------------------------------
  // SCREEN & MODAL MANAGEMENT
  // --------------------------------------------------------------------------
  function hideAllModals() {
    Object.values(dom.modals).forEach((m) => m.classList.add("hidden"));
  }

  function showScreen(screenKey) {
    Object.values(dom.screens).forEach((s) => s.classList.remove("active"));
    if (screenKey && dom.screens[screenKey]) {
      dom.screens[screenKey].classList.add("active");
    }
  }

  function setGameState(nextState) {
    app.state = nextState;
    hideAllModals();

    switch (nextState) {
      case STATES.MENU:
        showScreen("menu");
        refreshMenuAndLevelUI();
        break;
      case STATES.LEVEL_SELECT:
        showScreen("levels");
        refreshMenuAndLevelUI();
        break;
      case STATES.HOW_TO_PLAY:
        showScreen("howto");
        break;
      case STATES.SETTINGS:
        showScreen("settings");
        refreshSettingsUI();
        break;
      case STATES.PLAYING:
        showScreen("game");
        resizeGameCanvas();
        audio.syncMusic(true);
        break;
      case STATES.PAUSED:
        audio.syncMusic(false);
        showScreen("game");
        dom.modals.pause.classList.remove("hidden");
        break;
      case STATES.HELP:
        showScreen("game");
        dom.modals.help.classList.remove("hidden");
        break;
      case STATES.LEVEL_COMPLETE:
        audio.syncMusic(false);
        showScreen("game");
        dom.modals.complete.classList.remove("hidden");
        break;
      case STATES.GAME_OVER:
        audio.syncMusic(false);
        showScreen("game");
        dom.modals.gameover.classList.remove("hidden");
        break;
      case STATES.VICTORY:
        audio.syncMusic(false);
        showScreen("game");
        dom.modals.victory.classList.remove("hidden");
        initVictoryParticles();
        break;
    }
  }

  function refreshMenuAndLevelUI() {
    const p = saveData.progress;
    const cleared = (p.level1Completed ? 1 : 0) + (p.level2Completed ? 1 : 0);
    const totalBest = p.bestScores[1] + p.bestScores[2];

    dom.menuClearedCount.textContent = `${cleared} / 2`;
    dom.menuTotalBest.textContent = totalBest;

    dom.l1Status.textContent = p.level1Completed ? "COMPLETED" : "NOT COMPLETED";
    dom.l1Status.className = `meta-v ${p.level1Completed ? "txt-green" : ""}`;
    dom.l1BestScore.textContent = p.bestScores[1];

    dom.l2Status.textContent = p.level2Completed ? "COMPLETED" : "NOT COMPLETED";
    dom.l2Status.className = `meta-v ${p.level2Completed ? "txt-green" : ""}`;
    dom.l2BestScore.textContent = p.bestScores[2];

    if (p.level2Unlocked || p.level1Completed) {
      dom.l2UnlockTag.textContent = "UNLOCKED";
      dom.l2UnlockTag.classList.add("unlocked");
    } else {
      dom.l2UnlockTag.textContent = "DIRECT ACCESS";
      dom.l2UnlockTag.classList.remove("unlocked");
    }

    refreshSoundButtonsUI();
  }

  function refreshSoundButtonsUI() {
    const on = saveData.settings.sound;
    dom.menuSoundLabel.textContent = on ? "SOUND: ON" : "SOUND: OFF";
    dom.menuSoundIcon.innerHTML = on ? "&#128266;" : "&#128263;";
    dom.hudSoundIcon.innerHTML = on ? "&#128266;" : "&#128263;";
    dom.hudSoundText.textContent = on ? "SOUND" : "MUTED";
  }

  function refreshSettingsUI() {
    const s = saveData.settings;
    const updateToggle = (el, val) => {
      el.textContent = val ? "ON" : "OFF";
      el.classList.toggle("active", val);
      el.setAttribute("aria-pressed", String(val));
    };
    updateToggle(dom.toggleSound, s.sound);
    updateToggle(dom.toggleMusic, s.music);
    updateToggle(dom.toggleAnim, s.animations);
    refreshSoundButtonsUI();
  }

  // --------------------------------------------------------------------------
  // LEVEL INITIALIZATION & RESET
  // --------------------------------------------------------------------------
  function startLevel(levelId) {
    const cfg = LEVEL_CONFIGS[levelId];
    if (!cfg) return;

    app.level = cfg;
    app.nodes = cfg.nodes.map((n) => ({
      ...n,
      radius: n.role === "server" ? SERVER_RADIUS : NODE_RADIUS,
      secureConnected: n.role === "server",
      partiallyLinked: false,
      pulseOffset: Math.random() * Math.PI * 2
    }));

    app.nodeMap = new Map(app.nodes.map((n) => [n.id, n]));
    app.edges = [];
    app.obstacles = cfg.obstacles.map((o) => ({ ...o }));
    app.hazardZones = cfg.hazardZones.map((h) => ({ ...h }));
    app.movingObstacles = cfg.movingObstacles.map((m) => ({ ...m }));
    app.shiftingBarriers = cfg.shiftingBarriers.map((b) => ({ ...b }));

    app.score = 0;
    app.penalties = 0;
    app.timeRemaining = cfg.timeLimit;
    app.levelElapsed = 0;
    app.awardedNodeIds = new Set();
    app.connectedRequiredIds = new Set();
    app.requiredTotal = app.nodes.filter((n) => n.role === "device").length;

    app.selectedNodeId = null;
    app.hoveredNodeId = null;
    app.hoveredEdgeId = null;
    app.dragStartNodeId = null;
    app.isDragging = false;
    app.particles = [];
    app.floatingTexts = [];
    app.securityFlashTimer = 0;
    app.lastDisruptionSoundTime = -10;

    setTool(TOOLS.CONNECT);
    closeInspectCard();

    dom.hudLevelName.textContent = cfg.name;
    dom.hudTotal.textContent = String(app.requiredTotal);
    dom.bottomObjective.textContent = cfg.objective;
    showContextTip(cfg.introTip);
    setBottomStatus("READY", "Select CONNECT [2] and link devices to the Central Server.", "normal");

    recalculateNetworkGraph();
    updateHUD();
    setGameState(STATES.PLAYING);
  }

  function setTool(tool) {
    app.activeTool = tool;
    app.dragStartNodeId = null;
    app.isDragging = false;

    dom.toolButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tool === tool);
    });

    const guideText = {
      [TOOLS.SELECT]: "Click any node to highlight it and inspect its status.",
      [TOOLS.CONNECT]: "Drag (or click-then-click) between two safe nodes to lay a network cable.",
      [TOOLS.INSPECT]: "Click any node, threat, or barrier to inspect security diagnostics.",
      [TOOLS.ERASE]: "Click any existing cable to disconnect and remove it."
    };
    dom.bottomInstructions.textContent = guideText[tool] || "";
    updateCanvasCursor();
  }

  function updateCanvasCursor() {
    if (app.activeTool === TOOLS.ERASE) {
      dom.gameCanvas.style.cursor = "crosshair";
    } else if (app.activeTool === TOOLS.INSPECT) {
      dom.gameCanvas.style.cursor = "help";
    } else if (app.activeTool === TOOLS.CONNECT) {
      dom.gameCanvas.style.cursor = "pointer";
    } else {
      dom.gameCanvas.style.cursor = "default";
    }
  }

  function showContextTip(text) {
    dom.contextTipText.textContent = text;
    dom.contextTipBanner.classList.remove("hidden");
  }

  function setBottomStatus(tag, message, tone = "normal") {
    dom.bottomStatusTag.textContent = tag;
    dom.bottomMessage.textContent = message;
    dom.bottomStatusBox.classList.remove("warning", "success");
    if (tone === "warning") dom.bottomStatusBox.classList.add("warning");
    if (tone === "success") dom.bottomStatusBox.classList.add("success");
  }

  function showInspectCard(title, rows) {
    dom.inspectTitle.textContent = title;
    dom.inspectBody.innerHTML = rows
      .map(
        (r) =>
          `<div class="inspect-row"><span>${r.label}</span><strong>${r.value}</strong></div>`
      )
      .join("");
    dom.inspectCard.classList.remove("hidden");
  }

  function closeInspectCard() {
    dom.inspectCard.classList.add("hidden");
  }

  // --------------------------------------------------------------------------
  // GRAPH VALIDATION, COLLISION CHECKS & SCORING
  // --------------------------------------------------------------------------
  function getActiveDynamicRects() {
    return [...app.movingObstacles, ...app.shiftingBarriers];
  }

  function evaluateConnectionSegment(nodeA, nodeB) {
    if (!nodeA || !nodeB) {
      return { valid: false, reason: "Invalid endpoint.", securityPenalty: false };
    }
    if (nodeA.id === nodeB.id) {
      return { valid: false, reason: "Self-connections are not allowed.", securityPenalty: false };
    }

    const duplicate = app.edges.some(
      (e) => (e.from === nodeA.id && e.to === nodeB.id) || (e.from === nodeB.id && e.to === nodeA.id)
    );
    if (duplicate) {
      return { valid: false, reason: "Duplicate connection already exists.", securityPenalty: false };
    }

    if (nodeA.role === "infected" || nodeB.role === "infected") {
      return {
        valid: false,
        reason: "SECURITY ALERT: Infected malware host detected (-25 pts)!",
        securityPenalty: true
      };
    }

    if (nodeA.role === "blocked" || nodeB.role === "blocked") {
      return {
        valid: false,
        reason: "SECURITY ALERT: Quarantined port rejects connections (-25 pts)!",
        securityPenalty: true
      };
    }

    // Check if cable passes through any other threat node
    for (const node of app.nodes) {
      if (node.id === nodeA.id || node.id === nodeB.id) continue;
      if (node.role === "infected" || node.role === "blocked") {
        const d = distPointToSegment(node.x, node.y, nodeA.x, nodeA.y, nodeB.x, nodeB.y);
        if (d <= node.radius + 6) {
          return {
            valid: false,
            reason: `SECURITY ALERT: Route passes through ${node.label} (-25 pts)!`,
            securityPenalty: true
          };
        }
      }
    }

    // Check vulnerable hazard zones
    for (const hz of app.hazardZones) {
      const d = distPointToSegment(hz.x, hz.y, nodeA.x, nodeA.y, nodeB.x, nodeB.y);
      if (d <= hz.r + 3) {
        return {
          valid: false,
          reason: `VULNERABLE ROUTE: Cable crosses ${hz.label} (-25 pts)!`,
          securityPenalty: true
        };
      }
    }

    // Check moving obstacles and shifting security barriers
    for (const dyn of getActiveDynamicRects()) {
      if (segmentIntersectsRect(nodeA.x, nodeA.y, nodeB.x, nodeB.y, dyn, 4)) {
        return {
          valid: false,
          reason: `SECURITY BARRIER: Path blocked by ${dyn.label} (-25 pts)!`,
          securityPenalty: true
        };
      }
    }

    // Check harmless static obstacles
    for (const wall of app.obstacles) {
      if (segmentIntersectsRect(nodeA.x, nodeA.y, nodeB.x, nodeB.y, wall, 4)) {
        return {
          valid: false,
          reason: `Path obstructed by ${wall.label}. Route around the rack.`,
          securityPenalty: false
        };
      }
    }

    return { valid: true, reason: "Secure cable verified.", securityPenalty: false };
  }

  function attemptConnection(fromId, toId) {
    const nodeA = app.nodeMap.get(fromId);
    const nodeB = app.nodeMap.get(toId);
    const check = evaluateConnectionSegment(nodeA, nodeB);

    if (!check.valid) {
      if (check.securityPenalty) {
        triggerSecurityPenalty(check.reason, nodeB || nodeA);
      } else {
        audio.playWarning();
        setBottomStatus("BLOCKED", check.reason, "warning");
        spawnFloatingText((nodeA.x + nodeB.x) / 2, (nodeA.y + nodeB.y) / 2, "BLOCKED", COLORS.amber);
      }
      return false;
    }

    const edge = {
      id: `${fromId}__${toId}`,
      from: fromId,
      to: toId,
      disrupted: false,
      disruptedBy: null,
      inSecureTree: false,
      createdAt: app.globalTime
    };

    app.edges.push(edge);
    spawnParticles((nodeA.x + nodeB.x) / 2, (nodeA.y + nodeB.y) / 2, COLORS.cyan, 12);

    const newlySecuredCount = recalculateNetworkGraph();
    if (newlySecuredCount > 0) {
      audio.playSecure();
      setBottomStatus(
        "CONNECTED",
        `Link established! ${app.connectedRequiredIds.size}/${app.requiredTotal} devices secured.`,
        "success"
      );
    } else {
      audio.playConnect();
      setBottomStatus(
        "LINKED",
        `Cable placed (${nodeA.id} ↔ ${nodeB.id}). Connect chain to Central Server to activate.`,
        "normal"
      );
    }

    updateHUD();
    checkLevelVictory();
    return true;
  }

  function triggerSecurityPenalty(message, targetNode) {
    app.penalties += 1;
    app.score = Math.max(0, app.score - 25);
    app.securityFlashTimer = 0.65;
    audio.playWarning();
    setBottomStatus("ALERT -25", message, "warning");

    if (targetNode) {
      spawnParticles(targetNode.x, targetNode.y, COLORS.red, 16);
      spawnFloatingText(targetNode.x, targetNode.y - 24, "-25 SECURITY PENALTY", COLORS.red);
    }
    updateHUD();
  }

  function removeEdge(edgeId) {
    const idx = app.edges.findIndex((e) => e.id === edgeId);
    if (idx === -1) return;
    const edge = app.edges[idx];
    const a = app.nodeMap.get(edge.from);
    const b = app.nodeMap.get(edge.to);
    app.edges.splice(idx, 1);

    if (a && b) {
      spawnParticles((a.x + b.x) / 2, (a.y + b.y) / 2, COLORS.amber, 8);
    }

    audio.playErase();
    recalculateNetworkGraph();
    setBottomStatus("ERASED", `Removed cable ${edge.from} ↔ ${edge.to}.`, "normal");
    updateHUD();
  }

  /**
   * Graph-based BFS validation from Central Server (SRV-CORE).
   * Only traverses safe nodes and non-disrupted edges.
   * Returns count of newly awarded devices in this recalculation.
   */
  function recalculateNetworkGraph() {
    for (const node of app.nodes) {
      node.secureConnected = node.role === "server";
      node.partiallyLinked = false;
    }

    const adjacency = new Map();
    for (const node of app.nodes) {
      adjacency.set(node.id, []);
    }

    for (const edge of app.edges) {
      edge.inSecureTree = false;
      if (edge.disrupted) continue;
      const a = app.nodeMap.get(edge.from);
      const b = app.nodeMap.get(edge.to);
      if (!a || !b) continue;
      if (a.role === "infected" || a.role === "blocked" || b.role === "infected" || b.role === "blocked") {
        continue;
      }
      adjacency.get(a.id).push({ neighborId: b.id, edge });
      adjacency.get(b.id).push({ neighborId: a.id, edge });

      if (a.role === "device") a.partiallyLinked = true;
      if (b.role === "device") b.partiallyLinked = true;
    }

    // BFS from SRV-CORE
    const visited = new Set(["SRV-CORE"]);
    const queue = ["SRV-CORE"];

    while (queue.length > 0) {
      const currentId = queue.shift();
      const neighbors = adjacency.get(currentId) || [];
      for (const { neighborId, edge } of neighbors) {
        if (!visited.has(neighborId)) {
          visited.add(neighborId);
          queue.push(neighborId);
          edge.inSecureTree = true;
          const target = app.nodeMap.get(neighborId);
          if (target) {
            target.secureConnected = true;
          }
        } else {
          // Edge between two reachable nodes also carries live secure traffic
          if (visited.has(currentId) && visited.has(neighborId)) {
            edge.inSecureTree = true;
          }
        }
      }
    }

    const newConnectedSet = new Set();
    let newlyAwarded = 0;

    for (const node of app.nodes) {
      if (node.role === "device" && node.secureConnected) {
        newConnectedSet.add(node.id);
        if (!app.awardedNodeIds.has(node.id)) {
          app.awardedNodeIds.add(node.id);
          app.score += 100;
          newlyAwarded++;
          spawnParticles(node.x, node.y, COLORS.green, 14);
          spawnFloatingText(node.x, node.y - 28, "+100 SECURE", COLORS.green);
        }
      }
    }

    app.connectedRequiredIds = newConnectedSet;
    return newlyAwarded;
  }

  function updateDynamicObstacles(dt) {
    if (!app.level) return;

    for (const m of app.movingObstacles) {
      const t = app.levelElapsed * m.speed + m.phase;
      m.x = m.baseX + Math.sin(t) * m.ampX;
      m.y = m.baseY + Math.cos(t) * m.ampY;
    }

    for (const b of app.shiftingBarriers) {
      const t = (Math.sin(app.levelElapsed * b.speed + b.phase) + 1) * 0.5; // 0..1
      b.y = b.minY + (b.maxY - b.minY) * t;
    }

    // Revalidate existing edges against moving obstacles and shifting barriers
    const dynRects = getActiveDynamicRects();
    if (dynRects.length === 0) return;

    let stateChanged = false;
    let newlyDisruptedEdge = null;

    for (const edge of app.edges) {
      const a = app.nodeMap.get(edge.from);
      const b = app.nodeMap.get(edge.to);
      if (!a || !b) continue;

      let hitBarrier = null;
      for (const rect of dynRects) {
        if (segmentIntersectsRect(a.x, a.y, b.x, b.y, rect, 2)) {
          hitBarrier = rect;
          break;
        }
      }

      const wasDisrupted = edge.disrupted;
      edge.disrupted = Boolean(hitBarrier);
      edge.disruptedBy = hitBarrier ? hitBarrier.label : null;

      if (wasDisrupted !== edge.disrupted) {
        stateChanged = true;
        if (edge.disrupted) {
          newlyDisruptedEdge = { edge, a, b, blocker: hitBarrier };
        }
      }
    }

    if (stateChanged) {
      recalculateNetworkGraph();
      updateHUD();

      if (newlyDisruptedEdge) {
        app.securityFlashTimer = 0.5;
        if (app.globalTime - app.lastDisruptionSoundTime > 0.7) {
          audio.playWarning();
          app.lastDisruptionSoundTime = app.globalTime;
        }
        const { a, b, blocker } = newlyDisruptedEdge;
        spawnParticles((a.x + b.x) / 2, (a.y + b.y) / 2, COLORS.red, 10);
        setBottomStatus(
          "DISRUPTED",
          `${blocker.label} severed ${a.id} ↔ ${b.id}! Reroute safely around shifting barriers.`,
          "warning"
        );
      } else {
        checkLevelVictory();
      }
    }
  }

  function checkLevelVictory() {
    if (app.state !== STATES.PLAYING) return;
    if (app.connectedRequiredIds.size !== app.requiredTotal) return;

    // Ensure no disrupted edges are relied upon (already guaranteed by BFS skipping disrupted edges)
    const noPenaltyBonus = app.penalties === 0 ? 50 : 0;
    const timeBonus = Math.max(0, Math.round(app.timeRemaining) * 5);
    const finalScore = app.score + noPenaltyBonus + timeBonus;
    app.score = finalScore;

    const lvlId = app.level.id;
    app.campaignScores[lvlId] = finalScore;

    if (lvlId === 1) {
      saveData.progress.level1Completed = true;
      saveData.progress.level2Unlocked = true;
    } else if (lvlId === 2) {
      saveData.progress.level2Completed = true;
    }
    if (finalScore > saveData.progress.bestScores[lvlId]) {
      saveData.progress.bestScores[lvlId] = finalScore;
    }
    saveStateData(saveData);

    audio.playLevelComplete();
    updateHUD();

    if (lvlId === 2) {
      // Show Level Complete first or Final Victory? Let's show Level Complete with NEXT -> FINAL VICTORY or directly show Level Complete with "VIEW CAMPAIGN VICTORY" / let's check Requirement 16:
      // "FINAL VICTORY SCREEN: After successfully completing Level 2: Display NETWORK SECURED. Show total score from both levels..."
      // Showing Level 2 Complete with a "COMPLETE MISSION" / "NEXT" button OR transitioning straight to Final Victory?
      // Wait: if someone plays Level 2 directly, showing Level Complete first (displaying Level 2's breakdown) and having "NEXT LEVEL" say "FINAL VICTORY" -> opens Final Victory screen gives the user BOTH Level 2 Complete breakdown AND Final Victory screen! Let's check:
      populateLevelCompleteModal(lvlId, noPenaltyBonus, timeBonus, finalScore);
      dom.btnCompleteNext.textContent = "FINAL VICTORY";
      setGameState(STATES.LEVEL_COMPLETE);
    } else {
      populateLevelCompleteModal(lvlId, noPenaltyBonus, timeBonus, finalScore);
      dom.btnCompleteNext.textContent = "NEXT LEVEL";
      setGameState(STATES.LEVEL_COMPLETE);
    }
  }

  function populateLevelCompleteModal(lvlId, noPenaltyBonus, timeBonus, finalScore) {
    dom.resConnected.textContent = `${app.connectedRequiredIds.size} / ${app.requiredTotal}`;
    dom.resTime.textContent = formatTime(app.timeRemaining);
    dom.resSecurity.textContent =
      app.penalties === 0 ? "ZERO BREACHES (+50)" : `${app.penalties} ALERT(S) (NO BONUS)`;
    dom.resSecurity.className = `res-val ${app.penalties === 0 ? "txt-green" : "txt-red"}`;
    dom.resTimeBonus.textContent = `+${timeBonus}`;
    dom.resFinalScore.textContent = String(finalScore);
  }

  function triggerGameOver() {
    if (app.state !== STATES.PLAYING) return;
    audio.playGameOver();
    dom.goConnected.textContent = `${app.connectedRequiredIds.size} / ${app.requiredTotal}`;
    dom.goPenalties.textContent = String(app.penalties);
    dom.goFinalScore.textContent = String(app.score);
    setGameState(STATES.GAME_OVER);
  }

  function showFinalVictoryScreen() {
    const l1 = app.campaignScores[1] || saveData.progress.bestScores[1] || 0;
    const l2 = app.campaignScores[2] || saveData.progress.bestScores[2] || 0;
    const cleared = (saveData.progress.level1Completed ? 1 : 0) + (saveData.progress.level2Completed ? 1 : 0);

    dom.vicL1Score.textContent = String(l1);
    dom.vicL2Score.textContent = String(l2);
    dom.vicStatus.textContent = `${cleared} / 2 SECURED`;
    dom.vicTotalScore.textContent = String(l1 + l2);
    setGameState(STATES.VICTORY);
  }

  function updateHUD() {
    if (!app.level) return;

    dom.hudScore.textContent = String(app.score);
    dom.hudTimer.textContent = formatTime(app.timeRemaining);
    dom.hudConnected.textContent = String(app.connectedRequiredIds.size);
    dom.hudTotal.textContent = String(app.requiredTotal);

    dom.hudTimerBox.classList.remove("warning", "critical");
    if (app.timeRemaining <= 15) {
      dom.hudTimerBox.classList.add("critical");
    } else if (app.timeRemaining <= 30) {
      dom.hudTimerBox.classList.add("warning");
    }

    const hasDisrupted = app.edges.some((e) => e.disrupted);
    dom.hudSecurityStatus.classList.remove("secure", "caution", "alert");
    if (app.securityFlashTimer > 0 || hasDisrupted) {
      dom.hudSecurityStatus.textContent = hasDisrupted ? "LINK DISRUPTED" : "THREAT ALERT";
      dom.hudSecurityStatus.classList.add("alert");
    } else if (app.penalties > 0) {
      dom.hudSecurityStatus.textContent = `CAUTION (${app.penalties})`;
      dom.hudSecurityStatus.classList.add("caution");
    } else if (app.connectedRequiredIds.size === app.requiredTotal) {
      dom.hudSecurityStatus.textContent = "NETWORK SECURED";
      dom.hudSecurityStatus.classList.add("secure");
    } else {
      dom.hudSecurityStatus.textContent = "SECURE";
      dom.hudSecurityStatus.classList.add("secure");
    }
  }

  // --------------------------------------------------------------------------
  // PARTICLES & FLOATING FEEDBACK
  // --------------------------------------------------------------------------
  function spawnParticles(x, y, color, count = 10) {
    if (!saveData.settings.animations) return;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 40 + Math.random() * 90;
      app.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.8,
        size: 2 + Math.random() * 2.5,
        color
      });
    }
  }

  function spawnFloatingText(x, y, text, color) {
    app.floatingTexts.push({
      x,
      y,
      text,
      color,
      life: 1.25,
      maxLife: 1.25
    });
  }

  function updateEffects(dt) {
    for (let i = app.particles.length - 1; i >= 0; i--) {
      const p = app.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= dt;
      if (p.life <= 0) app.particles.splice(i, 1);
    }

    for (let i = app.floatingTexts.length - 1; i >= 0; i--) {
      const ft = app.floatingTexts[i];
      ft.y -= 26 * dt;
      ft.life -= dt;
      if (ft.life <= 0) app.floatingTexts.splice(i, 1);
    }
  }

  function initVictoryParticles() {
    app.victoryParticles = [];
    for (let i = 0; i < 42; i++) {
      app.victoryParticles.push({
        x: Math.random() * 640,
        y: Math.random() * 440,
        vx: (Math.random() - 0.5) * 45,
        vy: -20 - Math.random() * 55,
        r: 2 + Math.random() * 3,
        color: i % 2 === 0 ? COLORS.green : COLORS.cyan
      });
    }
  }

  function renderVictoryParticles(dt) {
    if (app.state !== STATES.VICTORY) return;
    const canvas = dom.victoryFxCanvas;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (canvas.width !== Math.floor(rect.width) || canvas.height !== Math.floor(rect.height)) {
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    }
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!saveData.settings.animations) return;
    for (const p of app.victoryParticles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;

      ctx.globalAlpha = 0.65;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // --------------------------------------------------------------------------
  // CANVAS SIZING & COORDINATE CONVERSION
  // --------------------------------------------------------------------------
  function resizeGameCanvas() {
    const stage = dom.canvasStage;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    dom.gameCanvas.width = Math.floor(rect.width * dpr);
    dom.gameCanvas.height = Math.floor(rect.height * dpr);

    const scale = Math.min(rect.width / LOGICAL_WIDTH, rect.height / LOGICAL_HEIGHT);
    app.view = {
      dpr,
      width: rect.width,
      height: rect.height,
      scale,
      offsetX: (rect.width - LOGICAL_WIDTH * scale) / 2,
      offsetY: (rect.height - LOGICAL_HEIGHT * scale) / 2
    };
  }

  function clientToLogical(clientX, clientY) {
    const rect = dom.gameCanvas.getBoundingClientRect();
    const x = (clientX - rect.left - app.view.offsetX) / app.view.scale;
    const y = (clientY - rect.top - app.view.offsetY) / app.view.scale;
    return { x, y };
  }

  function findNodeAt(lx, ly) {
    for (let i = app.nodes.length - 1; i >= 0; i--) {
      const n = app.nodes[i];
      if (dist(lx, ly, n.x, n.y) <= n.radius + 7) {
        return n;
      }
    }
    return null;
  }

  function findEdgeAt(lx, ly) {
    let bestEdge = null;
    let bestDist = 14;
    for (const edge of app.edges) {
      const a = app.nodeMap.get(edge.from);
      const b = app.nodeMap.get(edge.to);
      if (!a || !b) continue;
      const d = distPointToSegment(lx, ly, a.x, a.y, b.x, b.y);
      if (d < bestDist) {
        bestDist = d;
        bestEdge = edge;
      }
    }
    return bestEdge;
  }

  function findObstacleOrHazardAt(lx, ly) {
    for (const hz of app.hazardZones) {
      if (dist(lx, ly, hz.x, hz.y) <= hz.r) {
        return { kind: "hazard", item: hz };
      }
    }
    for (const dyn of getActiveDynamicRects()) {
      if (lx >= dyn.x && lx <= dyn.x + dyn.w && ly >= dyn.y && ly <= dyn.y + dyn.h) {
        return { kind: "dynamic", item: dyn };
      }
    }
    for (const w of app.obstacles) {
      if (lx >= w.x && lx <= w.x + w.w && ly >= w.y && ly <= w.y + w.h) {
        return { kind: "wall", item: w };
      }
    }
    return null;
  }

  // --------------------------------------------------------------------------
  // CANVAS RENDERING
  // --------------------------------------------------------------------------
  function renderGameplayCanvas() {
    if (!app.level) return;
    const canvas = dom.gameCanvas;
    const ctx = canvas.getContext("2d");
    const { dpr, width, height, scale, offsetX, offsetY } = app.view;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    // Outer backdrop
    ctx.fillStyle = COLORS.bgDark;
    ctx.fillRect(0, 0, width, height);

    // Transform to logical 1000x620 stage
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    drawStageGrid(ctx);
    drawHazardZones(ctx);
    drawStaticObstacles(ctx);
    drawDynamicBarriers(ctx);
    drawEdges(ctx);
    drawDragPreview(ctx);
    drawNodes(ctx);
    drawEffects(ctx);

    // Security flash vignette when penalty occurs
    if (app.securityFlashTimer > 0) {
      ctx.strokeStyle = `rgba(255, 51, 88, ${Math.min(0.85, app.securityFlashTimer)})`;
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, LOGICAL_WIDTH - 6, LOGICAL_HEIGHT - 6);
    }

    ctx.restore();
  }

  function drawStageGrid(ctx) {
    const animate = saveData.settings.animations;
    const drift = animate ? (app.globalTime * 12) % 40 : 0;

    // Frame border
    ctx.fillStyle = app.level.id === 1 ? "rgba(6, 14, 34, 0.88)" : "rgba(10, 11, 34, 0.9)";
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    ctx.clip();

    ctx.strokeStyle = COLORS.gridLine;
    ctx.lineWidth = 1;
    for (let x = -40 + drift; x <= LOGICAL_WIDTH; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, LOGICAL_HEIGHT);
      ctx.stroke();
    }
    for (let y = -40 + drift; y <= LOGICAL_HEIGHT; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(LOGICAL_WIDTH, y);
      ctx.stroke();
    }

    ctx.strokeStyle = COLORS.gridMajor;
    for (let x = 0; x <= LOGICAL_WIDTH; x += 200) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, LOGICAL_HEIGHT);
      ctx.stroke();
    }
    for (let y = 0; y <= LOGICAL_HEIGHT; y += 200) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(LOGICAL_WIDTH, y);
      ctx.stroke();
    }

    // Sector watermark
    ctx.fillStyle = "rgba(0, 240, 255, 0.045)";
    ctx.font = "800 44px Consolas, monospace";
    ctx.textAlign = "right";
    ctx.fillText(app.level.id === 1 ? "SECTOR 01 // INITIATION" : "SECTOR 02 // BREACH", LOGICAL_WIDTH - 22, LOGICAL_HEIGHT - 20);
    ctx.restore();

    ctx.strokeStyle = "rgba(0, 240, 255, 0.25)";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, LOGICAL_WIDTH - 2, LOGICAL_HEIGHT - 2);
  }

  function drawHazardZones(ctx) {
    const animate = saveData.settings.animations;
    for (const hz of app.hazardZones) {
      const pulse = animate ? 0.88 + Math.sin(app.globalTime * 4) * 0.12 : 1;

      const grad = ctx.createRadialGradient(hz.x, hz.y, 4, hz.x, hz.y, hz.r * 1.15);
      grad.addColorStop(0, "rgba(255, 51, 88, 0.34)");
      grad.addColorStop(0.7, "rgba(255, 51, 88, 0.12)");
      grad.addColorStop(1, "rgba(255, 51, 88, 0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(hz.x, hz.y, hz.r * 1.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(hz.x, hz.y);
      if (animate) ctx.rotate(app.globalTime * 0.8);
      ctx.strokeStyle = "rgba(255, 51, 88, 0.78)";
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, hz.r * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#ff859a";
      ctx.font = "700 10px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText("THREAT ZONE", hz.x, hz.y + 4);
    }
  }

  function drawStaticObstacles(ctx) {
    for (const wall of app.obstacles) {
      ctx.fillStyle = "rgba(18, 32, 66, 0.94)";
      ctx.strokeStyle = "rgba(92, 136, 255, 0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(wall.x, wall.y, wall.w, wall.h, 7);
      ctx.fill();
      ctx.stroke();

      // Rack horizontal vents
      ctx.strokeStyle = "rgba(0, 240, 255, 0.22)";
      ctx.lineWidth = 1.5;
      for (let y = wall.y + 14; y < wall.y + wall.h - 10; y += 14) {
        ctx.beginPath();
        ctx.moveTo(wall.x + 8, y);
        ctx.lineTo(wall.x + wall.w - 8, y);
        ctx.stroke();
      }

      ctx.fillStyle = COLORS.textDim;
      ctx.font = "700 10px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText("RACK", wall.x + wall.w / 2, wall.y + wall.h + 14);
    }
  }

  function drawDynamicBarriers(ctx) {
    const animate = saveData.settings.animations;

    // Moving sweepers (draw track rail first)
    for (const m of app.movingObstacles) {
      const minX = m.baseX - m.ampX;
      const maxX = m.baseX + m.ampX + m.w;
      const railY = m.baseY + m.h / 2;
      ctx.strokeStyle = "rgba(255, 51, 88, 0.24)";
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(minX, railY);
      ctx.lineTo(maxX, railY);
      ctx.stroke();
      ctx.setLineDash([]);

      drawBarrierRect(ctx, m, "SWEEPER", animate);
    }

    // Shifting stage gates (draw vertical shift track)
    for (const b of app.shiftingBarriers) {
      const cx = b.x + b.w / 2;
      ctx.strokeStyle = "rgba(255, 184, 0, 0.26)";
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, b.minY);
      ctx.lineTo(cx, b.maxY + b.h);
      ctx.stroke();
      ctx.setLineDash([]);

      drawBarrierRect(ctx, b, "SHIFT GATE", animate);
    }
  }

  function drawBarrierRect(ctx, rect, tag, animate) {
    ctx.save();
    ctx.shadowColor = COLORS.red;
    ctx.shadowBlur = animate ? 14 : 6;
    ctx.fillStyle = "rgba(85, 16, 36, 0.9)";
    ctx.strokeStyle = COLORS.red;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Diagonal hazard stripes
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 6);
    ctx.clip();
    ctx.strokeStyle = "rgba(255, 120, 140, 0.32)";
    ctx.lineWidth = 3;
    for (let sx = rect.x - rect.h; sx < rect.x + rect.w + rect.h; sx += 12) {
      ctx.beginPath();
      ctx.moveTo(sx, rect.y);
      ctx.lineTo(sx + rect.h, rect.y + rect.h);
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = "#ff99ab";
    ctx.font = "700 9px Consolas, monospace";
    ctx.textAlign = "center";
    ctx.fillText(tag, rect.x + rect.w / 2, rect.y - 6);
  }

  function drawEdges(ctx) {
    const animate = saveData.settings.animations;

    for (const edge of app.edges) {
      const a = app.nodeMap.get(edge.from);
      const b = app.nodeMap.get(edge.to);
      if (!a || !b) continue;

      const isHoveredErase = app.activeTool === TOOLS.ERASE && app.hoveredEdgeId === edge.id;

      ctx.save();
      if (edge.disrupted) {
        ctx.strokeStyle = COLORS.red;
        ctx.shadowColor = COLORS.red;
        ctx.shadowBlur = 12;
        ctx.lineWidth = isHoveredErase ? 6 : 4;
        ctx.setLineDash([8, 6]);
        if (animate) ctx.lineDashOffset = -app.globalTime * 45;
      } else if (edge.inSecureTree) {
        ctx.strokeStyle = isHoveredErase ? COLORS.red : COLORS.blue;
        ctx.shadowColor = isHoveredErase ? COLORS.red : COLORS.cyan;
        ctx.shadowBlur = animate ? 16 : 8;
        ctx.lineWidth = isHoveredErase ? 7 : 5;
      } else {
        ctx.strokeStyle = isHoveredErase ? COLORS.red : "rgba(120, 170, 255, 0.55)";
        ctx.lineWidth = isHoveredErase ? 6 : 3.5;
        ctx.setLineDash([7, 5]);
      }

      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Inner glowing cable core
      if (!edge.disrupted && edge.inSecureTree && !isHoveredErase) {
        ctx.setLineDash([]);
        ctx.strokeStyle = COLORS.cyan;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.restore();

      // Animated data packets on live secure links
      if (animate && !edge.disrupted && edge.inSecureTree && !isHoveredErase) {
        const len = dist(a.x, a.y, b.x, b.y);
        const packets = Math.max(1, Math.floor(len / 110));
        for (let i = 0; i < packets; i++) {
          const t = ((app.globalTime * 0.7 + i / packets) % 1);
          const px = a.x + (b.x - a.x) * t;
          const py = a.y + (b.y - a.y) * t;
          ctx.fillStyle = COLORS.green;
          ctx.beginPath();
          ctx.arc(px, py, 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  function drawDragPreview(ctx) {
    if (app.activeTool !== TOOLS.CONNECT || !app.dragStartNodeId) return;
    const startNode = app.nodeMap.get(app.dragStartNodeId);
    if (!startNode) return;

    const hoveredNode = app.hoveredNodeId ? app.nodeMap.get(app.hoveredNodeId) : null;
    const targetX = hoveredNode ? hoveredNode.x : app.pointerLogical.x;
    const targetY = hoveredNode ? hoveredNode.y : app.pointerLogical.y;

    let previewColor = COLORS.cyan;
    let isValidPreview = true;

    if (hoveredNode && hoveredNode.id !== startNode.id) {
      const check = evaluateConnectionSegment(startNode, hoveredNode);
      isValidPreview = check.valid;
      previewColor = check.valid ? COLORS.green : COLORS.red;
    } else {
      // Check preview ray against static/dynamic obstacles & hazard zones
      for (const hz of app.hazardZones) {
        if (distPointToSegment(hz.x, hz.y, startNode.x, startNode.y, targetX, targetY) <= hz.r + 3) {
          isValidPreview = false;
          previewColor = COLORS.red;
          break;
        }
      }
      if (isValidPreview) {
        for (const rect of [...app.obstacles, ...getActiveDynamicRects()]) {
          if (segmentIntersectsRect(startNode.x, startNode.y, targetX, targetY, rect, 4)) {
            isValidPreview = false;
            previewColor = COLORS.red;
            break;
          }
        }
      }
    }

    ctx.save();
    ctx.strokeStyle = previewColor;
    ctx.lineWidth = 3.2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(startNode.x, startNode.y);
    ctx.lineTo(targetX, targetY);
    ctx.stroke();

    ctx.fillStyle = previewColor;
    ctx.beginPath();
    ctx.arc(targetX, targetY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawNodes(ctx) {
    const animate = saveData.settings.animations;

    for (const node of app.nodes) {
      const isSelected = app.selectedNodeId === node.id || app.dragStartNodeId === node.id;
      const isHovered = app.hoveredNodeId === node.id;

      let ringColor = COLORS.amber;
      let fillColor = "#0c1836";

      if (node.role === "server") {
        ringColor = COLORS.cyan;
        fillColor = "#0b2248";
      } else if (node.role === "infected" || node.role === "blocked") {
        ringColor = COLORS.red;
        fillColor = "#2a0b18";
      } else if (node.secureConnected) {
        ringColor = COLORS.green;
        fillColor = "#082924";
      } else if (node.partiallyLinked) {
        ringColor = COLORS.blue;
        fillColor = "#0d1f44";
      }

      // Pulsating outer aura for server, secure nodes, or threats
      if (animate) {
        const pulse = (Math.sin(app.globalTime * 3.2 + node.pulseOffset) + 1) * 0.5;
        if (node.role === "server" || node.role === "infected" || node.secureConnected) {
          ctx.save();
          ctx.strokeStyle = ringColor;
          ctx.globalAlpha = 0.25 + pulse * 0.25;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 6 + pulse * 6, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Selection / hover halo
      if (isSelected || isHovered) {
        ctx.save();
        ctx.strokeStyle = isSelected ? COLORS.cyan : "rgba(255, 255, 255, 0.7)";
        ctx.lineWidth = isSelected ? 3 : 2;
        ctx.setLineDash(isSelected ? [6, 4] : []);
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Node body
      ctx.save();
      ctx.shadowColor = ringColor;
      ctx.shadowBlur = animate ? 14 : 6;
      ctx.fillStyle = fillColor;
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Icon inside node
      drawNodeIcon(ctx, node, ringColor);

      // Status indicator badge (green dot for secure devices, red ! for threats)
      if (node.role === "device") {
        ctx.fillStyle = node.secureConnected ? COLORS.green : COLORS.amber;
        ctx.beginPath();
        ctx.arc(node.x + node.radius * 0.7, node.y - node.radius * 0.7, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#040814";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Label under node
      ctx.fillStyle = COLORS.textMain;
      ctx.font = "700 11px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(node.id, node.x, node.y + node.radius + 16);

      ctx.fillStyle = node.role === "infected" || node.role === "blocked" ? "#ff94a8" : COLORS.textDim;
      ctx.font = "600 10px 'Segoe UI', sans-serif";
      ctx.fillText(node.label, node.x, node.y + node.radius + 29);
    }
  }

  function drawNodeIcon(ctx, node, color) {
    ctx.save();
    ctx.translate(node.x, node.y);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;

    switch (node.icon) {
      case "server": {
        ctx.strokeRect(-12, -14, 24, 8);
        ctx.strokeRect(-12, -4, 24, 8);
        ctx.strokeRect(-12, 6, 24, 8);
        ctx.fillRect(-8, -11, 4, 2);
        ctx.fillRect(-8, -1, 4, 2);
        ctx.fillRect(-8, 9, 4, 2);
        break;
      }
      case "workstation":
      case "terminal": {
        ctx.strokeRect(-10, -9, 20, 13);
        ctx.beginPath();
        ctx.moveTo(-4, 4);
        ctx.lineTo(4, 4);
        ctx.moveTo(-7, 9);
        ctx.lineTo(7, 9);
        ctx.stroke();
        break;
      }
      case "database": {
        ctx.beginPath();
        ctx.ellipse(0, -8, 10, 4, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-10, -8);
        ctx.lineTo(-10, 7);
        ctx.ellipse(0, 7, 10, 4, 0, 0, Math.PI);
        ctx.lineTo(10, -8);
        ctx.stroke();
        break;
      }
      case "firewall": {
        ctx.beginPath();
        ctx.moveTo(0, -11);
        ctx.lineTo(10, -6);
        ctx.lineTo(8, 6);
        ctx.lineTo(0, 12);
        ctx.lineTo(-8, 6);
        ctx.lineTo(-10, -6);
        ctx.closePath();
        ctx.stroke();
        break;
      }
      case "router":
      case "uplink": {
        ctx.beginPath();
        ctx.arc(0, 4, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, 4, 9, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 4, 14, Math.PI * 1.2, Math.PI * 1.8);
        ctx.stroke();
        break;
      }
      case "infected": {
        // Warning triangle
        ctx.beginPath();
        ctx.moveTo(0, -11);
        ctx.lineTo(11, 9);
        ctx.lineTo(-11, 9);
        ctx.closePath();
        ctx.stroke();
        ctx.fillRect(-1.2, -5, 2.4, 7);
        ctx.fillRect(-1.2, 4.5, 2.4, 2.4);
        break;
      }
      case "blocked": {
        // Crossed lock / X
        ctx.beginPath();
        ctx.moveTo(-8, -8);
        ctx.lineTo(8, 8);
        ctx.moveTo(8, -8);
        ctx.lineTo(-8, 8);
        ctx.stroke();
        break;
      }
    }
    ctx.restore();
  }

  function drawEffects(ctx) {
    for (const p of app.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (const ft of app.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.fillStyle = ft.color;
      ctx.font = "800 12px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // CANVAS MOUSE / POINTER INTERACTION
  // --------------------------------------------------------------------------
  function handleCanvasMouseDown(e) {
    if (app.state !== STATES.PLAYING) return;
    audio.ensureContext();

    if (e.button === 2) {
      // Right-click cancels active connect drag
      app.dragStartNodeId = null;
      app.isDragging = false;
      return;
    }

    const pos = clientToLogical(e.clientX, e.clientY);
    app.pointerLogical = pos;
    const hitNode = findNodeAt(pos.x, pos.y);

    if (app.activeTool === TOOLS.SELECT) {
      if (hitNode) {
        app.selectedNodeId = hitNode.id;
        audio.playSelect();
        const statusStr =
          hitNode.role === "server"
            ? "CORE ONLINE"
            : hitNode.role === "infected"
            ? "INFECTED (THREAT)"
            : hitNode.role === "blocked"
            ? "QUARANTINED"
            : hitNode.secureConnected
            ? "SECURELY CONNECTED"
            : "UNLINKED";
        setBottomStatus("SELECTED", `${hitNode.id} (${hitNode.label}) — ${statusStr}`, "normal");
      } else {
        app.selectedNodeId = null;
      }
      return;
    }

    if (app.activeTool === TOOLS.INSPECT) {
      if (hitNode) {
        audio.playSelect();
        app.selectedNodeId = hitNode.id;
        const statusText =
          hitNode.role === "server"
            ? "ONLINE (CORE)"
            : hitNode.role === "infected"
            ? "INFECTED / MALWARE"
            : hitNode.role === "blocked"
            ? "BLOCKED / QUARANTINED"
            : hitNode.secureConnected
            ? "SECURE TO SERVER"
            : hitNode.partiallyLinked
            ? "LINKED (NO SERVER PATH)"
            : "DISCONNECTED";

        showInspectCard(`${hitNode.id} – ${hitNode.label}`, [
          { label: "ROLE", value: hitNode.role.toUpperCase() },
          { label: "STATUS", value: statusText },
          { label: "DETAILS", value: hitNode.description }
        ]);
        setBottomStatus("INSPECT", `Viewing diagnostics for ${hitNode.id}.`, "normal");
        return;
      }

      const hitObstacle = findObstacleOrHazardAt(pos.x, pos.y);
      if (hitObstacle) {
        audio.playSelect();
        const item = hitObstacle.item;
        const kindLabel =
          hitObstacle.kind === "hazard"
            ? "VULNERABLE ZONE"
            : hitObstacle.kind === "dynamic"
            ? "MOVING SECURITY BARRIER"
            : "HARDWARE OBSTACLE";
        const detail =
          item.description ||
          (hitObstacle.kind === "dynamic"
            ? "Actively patrols or shifts lanes. Severs any cable intersecting its barrier."
            : "Physical server rack. Cables cannot pass through; route around it.");
        showInspectCard(item.label, [
          { label: "TYPE", value: kindLabel },
          { label: "BEHAVIOUR", value: detail }
        ]);
        return;
      }

      closeInspectCard();
      return;
    }

    if (app.activeTool === TOOLS.ERASE) {
      const hitEdge = findEdgeAt(pos.x, pos.y);
      if (hitEdge) {
        removeEdge(hitEdge.id);
      } else {
        setBottomStatus("ERASE", "Click directly on a network cable to remove it.", "normal");
      }
      return;
    }

    if (app.activeTool === TOOLS.CONNECT) {
      if (hitNode) {
        // Support both click-then-click AND click-drag-release
        if (app.dragStartNodeId && app.dragStartNodeId !== hitNode.id) {
          attemptConnection(app.dragStartNodeId, hitNode.id);
          app.dragStartNodeId = null;
          app.isDragging = false;
        } else {
          if (hitNode.role === "infected" || hitNode.role === "blocked") {
            triggerSecurityPenalty(
              `SECURITY ALERT: ${hitNode.label} cannot initiate connections (-25 pts)!`,
              hitNode
            );
            app.dragStartNodeId = null;
            app.isDragging = false;
            return;
          }
          app.dragStartNodeId = hitNode.id;
          app.isDragging = true;
          audio.playSelect();
          setBottomStatus("CONNECTING", `Drag or click destination node from ${hitNode.id}.`, "normal");
        }
      } else {
        app.dragStartNodeId = null;
        app.isDragging = false;
      }
    }
  }

  function handleCanvasMouseMove(e) {
    if (app.state !== STATES.PLAYING) return;
    const pos = clientToLogical(e.clientX, e.clientY);
    app.pointerLogical = pos;

    const hitNode = findNodeAt(pos.x, pos.y);
    app.hoveredNodeId = hitNode ? hitNode.id : null;

    if (app.activeTool === TOOLS.ERASE) {
      const hitEdge = findEdgeAt(pos.x, pos.y);
      app.hoveredEdgeId = hitEdge ? hitEdge.id : null;
    } else {
      app.hoveredEdgeId = null;
    }
  }

  function handleCanvasMouseUp(e) {
    if (app.state !== STATES.PLAYING) return;
    if (app.activeTool !== TOOLS.CONNECT || !app.isDragging || !app.dragStartNodeId) return;

    const pos = clientToLogical(e.clientX, e.clientY);
    const hitNode = findNodeAt(pos.x, pos.y);

    if (hitNode && hitNode.id !== app.dragStartNodeId) {
      attemptConnection(app.dragStartNodeId, hitNode.id);
      app.dragStartNodeId = null;
      app.isDragging = false;
    } else {
      // If released on the same start node, keep dragStartNodeId active for click-then-click!
      app.isDragging = false;
    }
  }

  // --------------------------------------------------------------------------
  // MAIN ANIMATION LOOP
  // --------------------------------------------------------------------------
  function gameLoop(timestamp) {
    if (!app.lastFrameTime) app.lastFrameTime = timestamp;
    const dt = Math.min(0.05, (timestamp - app.lastFrameTime) / 1000);
    app.lastFrameTime = timestamp;
    app.globalTime += dt;

    if (app.state === STATES.PLAYING && app.level) {
      app.levelElapsed += dt;
      app.timeRemaining -= dt;
      if (app.securityFlashTimer > 0) {
        app.securityFlashTimer = Math.max(0, app.securityFlashTimer - dt);
      }

      updateDynamicObstacles(dt);
      updateEffects(dt);
      updateHUD();

      if (app.timeRemaining <= 0) {
        app.timeRemaining = 0;
        updateHUD();
        triggerGameOver();
      }
    }

    if (
      app.state === STATES.PLAYING ||
      app.state === STATES.PAUSED ||
      app.state === STATES.HELP ||
      app.state === STATES.LEVEL_COMPLETE ||
      app.state === STATES.GAME_OVER ||
      app.state === STATES.VICTORY
    ) {
      renderGameplayCanvas();
      renderVictoryParticles(dt);
    } else {
      renderMenuBackground(dt);
    }

    window.requestAnimationFrame(gameLoop);
  }

  // --------------------------------------------------------------------------
  // EVENT BINDINGS (BOUND ONCE ON INIT)
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Unlock Web Audio on first user interaction
    const unlockAudio = () => audio.ensureContext();
    window.addEventListener("pointerdown", unlockAudio, { once: true });
    window.addEventListener("keydown", unlockAudio, { once: true });

    // Main Menu
    document.getElementById("btn-play-game").addEventListener("click", () => {
      audio.playClick();
      startLevel(1);
    });

    document.getElementById("btn-level-select").addEventListener("click", () => {
      audio.playClick();
      setGameState(STATES.LEVEL_SELECT);
    });

    document.getElementById("btn-how-to-play").addEventListener("click", () => {
      audio.playClick();
      app.returnScreenFromHowTo = STATES.MENU;
      setGameState(STATES.HOW_TO_PLAY);
    });

    document.getElementById("btn-settings").addEventListener("click", () => {
      audio.playClick();
      app.returnScreenFromSettings = STATES.MENU;
      setGameState(STATES.SETTINGS);
    });

    document.getElementById("btn-menu-sound").addEventListener("click", () => {
      toggleSoundSetting();
      audio.playClick();
    });

    // Level Select
    document.getElementById("btn-levels-back").addEventListener("click", () => {
      audio.playClick();
      setGameState(STATES.MENU);
    });

    document.getElementById("btn-start-level-1").addEventListener("click", () => {
      audio.playClick();
      startLevel(1);
    });

    document.getElementById("btn-start-level-2").addEventListener("click", () => {
      audio.playClick();
      startLevel(2);
    });

    // How To Play
    document.getElementById("btn-howto-back").addEventListener("click", () => {
      audio.playClick();
      setGameState(app.returnScreenFromHowTo);
    });

    // Settings
    document.getElementById("btn-settings-back").addEventListener("click", () => {
      audio.playClick();
      setGameState(app.returnScreenFromSettings);
    });

    dom.toggleSound.addEventListener("click", () => {
      toggleSoundSetting();
      audio.playClick();
    });

    dom.toggleMusic.addEventListener("click", () => {
      saveData.settings.music = !saveData.settings.music;
      audio.musicEnabled = saveData.settings.music;
      audio.syncMusic(app.state === STATES.PLAYING);
      saveStateData(saveData);
      refreshSettingsUI();
      audio.playClick();
    });

    dom.toggleAnim.addEventListener("click", () => {
      saveData.settings.animations = !saveData.settings.animations;
      saveStateData(saveData);
      refreshSettingsUI();
      audio.playClick();
    });

    document.getElementById("btn-settings-howto").addEventListener("click", () => {
      audio.playClick();
      app.returnScreenFromHowTo = STATES.SETTINGS;
      setGameState(STATES.HOW_TO_PLAY);
    });

    // Top HUD Controls
    document.getElementById("btn-hud-sound").addEventListener("click", () => {
      toggleSoundSetting();
      audio.playClick();
    });

    document.getElementById("btn-hud-help").addEventListener("click", () => {
      audio.playClick();
      if (app.state === STATES.PLAYING) {
        setGameState(STATES.HELP);
      }
    });

    document.getElementById("btn-hud-restart").addEventListener("click", () => {
      audio.playClick();
      if (app.level) startLevel(app.level.id);
    });

    document.getElementById("btn-hud-pause").addEventListener("click", () => {
      audio.playClick();
      if (app.state === STATES.PLAYING) {
        setGameState(STATES.PAUSED);
      }
    });

    // Left Toolbar Tools + Hover Tooltips
    dom.toolButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        audio.playClick();
        setTool(btn.dataset.tool);
      });

      btn.addEventListener("mouseenter", (e) => {
        const text = btn.dataset.tooltip;
        if (!text) return;
        const rect = btn.getBoundingClientRect();
        dom.uiTooltip.textContent = text;
        dom.uiTooltip.style.left = `${rect.right + 12}px`;
        dom.uiTooltip.style.top = `${rect.top + 6}px`;
        dom.uiTooltip.classList.remove("hidden");
      });

      btn.addEventListener("mouseleave", () => {
        dom.uiTooltip.classList.add("hidden");
      });
    });

    // Context tip & Inspect close
    document.getElementById("btn-close-tip").addEventListener("click", () => {
      dom.contextTipBanner.classList.add("hidden");
    });

    document.getElementById("btn-close-inspect").addEventListener("click", () => {
      closeInspectCard();
    });

    // Pause Modal
    document.getElementById("btn-pause-resume").addEventListener("click", () => {
      audio.playClick();
      setGameState(STATES.PLAYING);
    });

    document.getElementById("btn-pause-restart").addEventListener("click", () => {
      audio.playClick();
      if (app.level) startLevel(app.level.id);
    });

    document.getElementById("btn-pause-settings").addEventListener("click", () => {
      audio.playClick();
      app.returnScreenFromSettings = STATES.PAUSED;
      setGameState(STATES.SETTINGS);
    });

    document.getElementById("btn-pause-menu").addEventListener("click", () => {
      audio.playClick();
      audio.stopMusic();
      setGameState(STATES.MENU);
    });

    // Help Modal
    document.getElementById("btn-help-close").addEventListener("click", () => {
      audio.playClick();
      setGameState(STATES.PLAYING);
    });

    // Level Complete Modal
    dom.btnCompleteNext.addEventListener("click", () => {
      audio.playClick();
      if (app.level && app.level.id === 1) {
        startLevel(2);
      } else {
        showFinalVictoryScreen();
      }
    });

    document.getElementById("btn-complete-replay").addEventListener("click", () => {
      audio.playClick();
      if (app.level) startLevel(app.level.id);
    });

    document.getElementById("btn-complete-menu").addEventListener("click", () => {
      audio.playClick();
      audio.stopMusic();
      setGameState(STATES.MENU);
    });

    // Game Over Modal
    document.getElementById("btn-gameover-retry").addEventListener("click", () => {
      audio.playClick();
      if (app.level) startLevel(app.level.id);
    });

    document.getElementById("btn-gameover-menu").addEventListener("click", () => {
      audio.playClick();
      audio.stopMusic();
      setGameState(STATES.MENU);
    });

    // Victory Modal
    document.getElementById("btn-victory-again").addEventListener("click", () => {
      audio.playClick();
      app.campaignScores = { 1: 0, 2: 0 };
      startLevel(1);
    });

    document.getElementById("btn-victory-menu").addEventListener("click", () => {
      audio.playClick();
      audio.stopMusic();
      setGameState(STATES.MENU);
    });

    // Canvas Mouse Events
    dom.gameCanvas.addEventListener("mousedown", handleCanvasMouseDown);
    dom.gameCanvas.addEventListener("mousemove", handleCanvasMouseMove);
    window.addEventListener("mouseup", handleCanvasMouseUp);
    dom.gameCanvas.addEventListener("contextmenu", (e) => e.preventDefault());

    // Resize
    window.addEventListener("resize", () => {
      if (app.state === STATES.PLAYING || app.state === STATES.PAUSED || app.state === STATES.HELP) {
        resizeGameCanvas();
      }
    });

    // Keyboard Shortcuts
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (app.state === STATES.PLAYING) {
          audio.playClick();
          setGameState(STATES.PAUSED);
        } else if (app.state === STATES.PAUSED || app.state === STATES.HELP) {
          audio.playClick();
          setGameState(STATES.PLAYING);
        }
        return;
      }

      if (app.state !== STATES.PLAYING) return;

      if (e.key === "1") {
        audio.playClick();
        setTool(TOOLS.SELECT);
      } else if (e.key === "2") {
        audio.playClick();
        setTool(TOOLS.CONNECT);
      } else if (e.key === "3") {
        audio.playClick();
        setTool(TOOLS.INSPECT);
      } else if (e.key === "4") {
        audio.playClick();
        setTool(TOOLS.ERASE);
      } else if (e.key.toLowerCase() === "r") {
        audio.playClick();
        if (app.level) startLevel(app.level.id);
      } else if (e.key.toLowerCase() === "h") {
        audio.playClick();
        setGameState(STATES.HELP);
      } else if (e.key.toLowerCase() === "m") {
        toggleSoundSetting();
        audio.playClick();
      }
    });
  }

  function toggleSoundSetting() {
    saveData.settings.sound = !saveData.settings.sound;
    audio.soundEnabled = saveData.settings.sound;
    saveStateData(saveData);
    refreshSettingsUI();
  }

  // --------------------------------------------------------------------------
  // BOOTSTRAP
  // --------------------------------------------------------------------------
  function init() {
    initMenuBackground();
    bindEvents();
    refreshMenuAndLevelUI();
    refreshSettingsUI();
    setGameState(STATES.MENU);
    window.requestAnimationFrame(gameLoop);
  }

  init();
})();
