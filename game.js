/* G0296 - ZOO KEEPER | Complete 2D Simulation Engine */
(() => {
  "use strict";

  const CANVAS_W = 1120;
  const CANVAS_H = 680;
  const STORAGE_KEY = "zoo_keeper_g0296_save_v1";

  // ==================== SPECIES & FOOD DATA ====================
  const FOODS = {
    meat:    { id: "meat",    name: "Meat",    emoji: "🥩", color: "#ef4444" },
    hay:     { id: "hay",     name: "Hay",     emoji: "🌾", color: "#eab308" },
    grass:   { id: "grass",   name: "Grass",   emoji: "🌿", color: "#22c55e" },
    leaves:  { id: "leaves",  name: "Leaves",  emoji: "🍃", color: "#10b981" },
    bananas: { id: "bananas", name: "Bananas", emoji: "🍌", color: "#facc15" },
    berries: { id: "berries", name: "Berries", emoji: "🫐", color: "#6366f1" },
    honey:   { id: "honey",   name: "Honey",   emoji: "🍯", color: "#f59e0b" },
    fish:    { id: "fish",    name: "Fish",    emoji: "🐟", color: "#38bdf8" }
  };

  const SPECIES = {
    lion:     { id: "lion",     label: "Lion",     food: "meat",    body: "#d97706", accent: "#92400e", theme: "#d4a373", size: 22 },
    elephant: { id: "elephant", label: "Elephant", food: "hay",     body: "#94a3b8", accent: "#64748b", theme: "#a3b18a", size: 26 },
    zebra:    { id: "zebra",    label: "Zebra",    food: "grass",   body: "#f8fafc", accent: "#1e293b", theme: "#b5c99a", size: 21 },
    giraffe:  { id: "giraffe",  label: "Giraffe",  food: "leaves",  body: "#fcd34d", accent: "#b45309", theme: "#cfe1b9", size: 23 },
    monkey:   { id: "monkey",   label: "Monkey",   food: "bananas", body: "#854d0e", accent: "#fed7aa", theme: "#84a98c", size: 19 },
    deer:     { id: "deer",     label: "Deer",     food: "berries", body: "#b45309", accent: "#fef3c7", theme: "#99c2a2", size: 20 },
    bear:     { id: "bear",     label: "Bear",     food: "honey",   body: "#57534e", accent: "#a8a29e", theme: "#8d99ae", size: 24 },
    penguin:  { id: "penguin",  label: "Penguin",  food: "fish",    body: "#1e293b", accent: "#f8fafc", theme: "#bae6fd", size: 18 }
  };

  const ANIMAL_NAMES = {
    lion: ["Leo", "Nala"],
    elephant: ["Ellie", "Dumbo"],
    zebra: ["Zara", "Ziggy"],
    giraffe: ["Gerry", "Melman"],
    monkey: ["Momo", "Coco"],
    deer: ["Bambi", "Willow"],
    bear: ["Barnaby", "Koda"],
    penguin: ["Pippin", "Pingu"]
  };

  // ==================== LEVEL DEFINITIONS (EXACTLY 4) ====================
  const LEVELS = [
    {
      id: 1,
      name: "Zoo Keeper Training",
      difficulty: "Easy",
      diffClass: "diff-easy",
      description: "Beginner-friendly park with 2 habitats, guided tutorial, and no time limit.",
      timeLimit: null,
      carryCapacity: 4,
      cleaningSupplies: 8,
      cleaningRefillAmount: 4,
      staffCharges: 0,
      maxCrowdAllowed: 14,
      crowdCongestionThreshold: 6,
      visitorSpawnRate: 5.2,
      maxVisitors: 7,
      hungerRate: 1.35,
      dirtyRate: 0.9,
      emergencyInterval: null,
      minHealthAvg: 70,
      minHabitatAvg: 65,
      minSatisfaction: 65,
      requiredFeeds: 2,
      requiredCleans: 1,
      requiredGuides: 1,
      requiredEmergencies: 0,
      requiredStaffUses: 0,
      foodStockPerSpecies: 12,
      foodReplenish: true,
      habitats: [
        { id: "h1", name: "Lion Savanna", species: "lion", x: 250, y: 85, w: 260, h: 175, count: 1, startClean: 85, startHunger: 38 },
        { id: "h2", name: "Elephant Oasis", species: "elephant", x: 610, y: 85, w: 260, h: 175, count: 1, startClean: 48, startHunger: 42 }
      ],
      blockers: []
    },
    {
      id: 2,
      name: "Busy Wildlife Park",
      difficulty: "Medium",
      diffClass: "diff-medium",
      description: "4 habitats, moving zoo carts, limited food storage, and tighter timing.",
      timeLimit: 150,
      carryCapacity: 4,
      cleaningSupplies: 6,
      cleaningRefillAmount: 3,
      staffCharges: 2,
      maxCrowdAllowed: 16,
      crowdCongestionThreshold: 5,
      visitorSpawnRate: 3.6,
      maxVisitors: 12,
      hungerRate: 2.0,
      dirtyRate: 1.45,
      emergencyInterval: null,
      minHealthAvg: 65,
      minHabitatAvg: 60,
      minSatisfaction: 65,
      requiredFeeds: 6,
      requiredCleans: 3,
      requiredGuides: 1,
      requiredEmergencies: 0,
      requiredStaffUses: 0,
      foodStockPerSpecies: 4,
      foodReplenish: false,
      habitats: [
        { id: "h1", name: "Lion Den", species: "lion", x: 240, y: 65, w: 240, h: 165, count: 1, startClean: 82, startHunger: 35 },
        { id: "h2", name: "Elephant Grove", species: "elephant", x: 635, y: 65, w: 240, h: 165, count: 1, startClean: 74, startHunger: 40 },
        { id: "h3", name: "Giraffe Canopy", species: "giraffe", x: 240, y: 445, w: 240, h: 165, count: 1, startClean: 65, startHunger: 45 },
        { id: "h4", name: "Monkey Jungle", species: "monkey", x: 635, y: 445, w: 240, h: 165, count: 1, startClean: 76, startHunger: 32 }
      ],
      blockers: [
        { id: "b1", label: "Supply Cart", color: "#f97316", x1: 220, y1: 315, x2: 910, y2: 315, speed: 115, r: 20 },
        { id: "b2", label: "Sweeper Bot", color: "#38bdf8", x1: 555, y1: 110, x2: 555, y2: 575, speed: 95, r: 18 }
      ]
    },
    {
      id: 3,
      name: "Wildlife Challenge",
      difficulty: "Hard",
      diffClass: "diff-hard",
      description: "6 species, multiple pathways, staff dispatch, strict timer & habitat emergencies.",
      timeLimit: 180,
      carryCapacity: 5,
      cleaningSupplies: 7,
      cleaningRefillAmount: 3,
      staffCharges: 4,
      maxCrowdAllowed: 20,
      crowdCongestionThreshold: 5,
      visitorSpawnRate: 2.7,
      maxVisitors: 16,
      hungerRate: 2.35,
      dirtyRate: 1.8,
      emergencyInterval: 28,
      minHealthAvg: 65,
      minHabitatAvg: 60,
      minSatisfaction: 70,
      requiredFeeds: 9,
      requiredCleans: 4,
      requiredGuides: 2,
      requiredEmergencies: 2,
      requiredStaffUses: 2,
      foodStockPerSpecies: 4,
      foodReplenish: false,
      habitats: [
        { id: "h1", name: "Lion Pride", species: "lion", x: 215, y: 60, w: 225, h: 155, count: 1, startClean: 82, startHunger: 38 },
        { id: "h2", name: "Elephant Basin", species: "elephant", x: 485, y: 60, w: 225, h: 155, count: 1, startClean: 74, startHunger: 42 },
        { id: "h3", name: "Zebra Plains", species: "zebra", x: 755, y: 60, w: 225, h: 155, count: 1, startClean: 78, startHunger: 35 },
        { id: "h4", name: "Giraffe Ridge", species: "giraffe", x: 215, y: 465, w: 225, h: 155, count: 1, startClean: 68, startHunger: 44 },
        { id: "h5", name: "Monkey Treetops", species: "monkey", x: 485, y: 465, w: 225, h: 155, count: 1, startClean: 75, startHunger: 30 },
        { id: "h6", name: "Deer Meadow", species: "deer", x: 755, y: 465, w: 225, h: 155, count: 1, startClean: 80, startHunger: 36 }
      ],
      blockers: [
        { id: "b1", label: "Ranger Buggy", color: "#f97316", x1: 205, y1: 280, x2: 985, y2: 280, speed: 135, r: 20 },
        { id: "b2", label: "Parade Float", color: "#ec4899", x1: 985, y1: 395, x2: 205, y2: 395, speed: 120, r: 22 },
        { id: "b3", label: "Service Cart", color: "#38bdf8", x1: 460, y1: 95, x2: 460, y2: 590, speed: 105, r: 18 }
      ]
    },
    {
      id: 4,
      name: "Ultimate Zoo Management",
      difficulty: "Very Hard",
      diffClass: "diff-very-hard",
      description: "All 8 species, dense crowds, strict supplies, rapid needs & simultaneous emergencies.",
      timeLimit: 210,
      carryCapacity: 5,
      cleaningSupplies: 6,
      cleaningRefillAmount: 2,
      staffCharges: 5,
      maxCrowdAllowed: 24,
      crowdCongestionThreshold: 5,
      visitorSpawnRate: 2.1,
      maxVisitors: 20,
      hungerRate: 2.75,
      dirtyRate: 2.15,
      emergencyInterval: 22,
      minHealthAvg: 70,
      minHabitatAvg: 65,
      minSatisfaction: 75,
      requiredFeeds: 12,
      requiredCleans: 5,
      requiredGuides: 2,
      requiredEmergencies: 3,
      requiredStaffUses: 3,
      foodStockPerSpecies: 3,
      foodReplenish: false,
      habitats: [
        { id: "h1", name: "Lion Canyon", species: "lion", x: 185, y: 55, w: 205, h: 150, count: 1, startClean: 80, startHunger: 40 },
        { id: "h2", name: "Elephant Valley", species: "elephant", x: 410, y: 55, w: 205, h: 150, count: 1, startClean: 74, startHunger: 42 },
        { id: "h3", name: "Zebra Steppe", species: "zebra", x: 635, y: 55, w: 205, h: 150, count: 1, startClean: 76, startHunger: 36 },
        { id: "h4", name: "Giraffe Heights", species: "giraffe", x: 860, y: 55, w: 205, h: 150, count: 1, startClean: 72, startHunger: 44 },
        { id: "h5", name: "Monkey Canopy", species: "monkey", x: 185, y: 470, w: 205, h: 150, count: 1, startClean: 78, startHunger: 35 },
        { id: "h6", name: "Deer Glade", species: "deer", x: 410, y: 470, w: 205, h: 150, count: 1, startClean: 74, startHunger: 38 },
        { id: "h7", name: "Bear Woods", species: "bear", x: 635, y: 470, w: 205, h: 150, count: 1, startClean: 70, startHunger: 40 },
        { id: "h8", name: "Penguin Cove", species: "penguin", x: 860, y: 470, w: 205, h: 150, count: 1, startClean: 82, startHunger: 34 }
      ],
      blockers: [
        { id: "b1", label: "Feed Truck", color: "#f97316", x1: 180, y1: 265, x2: 1060, y2: 265, speed: 150, r: 20 },
        { id: "b2", label: "Mascot Cart", color: "#ec4899", x1: 1060, y1: 410, x2: 180, y2: 410, speed: 140, r: 20 },
        { id: "b3", label: "Patrol Bot A", color: "#38bdf8", x1: 398, y1: 90, x2: 398, y2: 590, speed: 115, r: 17 },
        { id: "b4", label: "Patrol Bot B", color: "#a855f7", x1: 848, y1: 590, x2: 848, y2: 90, speed: 120, r: 17 }
      ]
    }
  ];

  // ==================== PERSISTENCE ====================
  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          unlockedLevel: Math.max(1, Math.min(4, Number(parsed.unlockedLevel) || 1)),
          bestScores: parsed.bestScores || {},
          completedLevels: parsed.completedLevels || {}
        };
      }
    } catch (_) {}
    return { unlockedLevel: 1, bestScores: {}, completedLevels: {} };
  }

  function writeSave(save) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch (_) {}
  }

  let saveData = loadSave();

  // ==================== SOUND ENGINE ====================
  const SoundFX = (() => {
    let ctx = null;
    let enabled = true;

    function ensureCtx() {
      if (!enabled) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function tone(freq, dur = 0.12, type = "sine", vol = 0.12, slideTo = null) {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    return {
      isEnabled: () => enabled,
      toggle: () => { enabled = !enabled; return enabled; },
      pickup: () => tone(520, 0.09, "triangle", 0.14, 780),
      feed: () => { tone(523, 0.08, "sine", 0.14); setTimeout(() => tone(659, 0.12, "sine", 0.14), 70); },
      wrong: () => tone(190, 0.2, "sawtooth", 0.1, 120),
      clean: () => tone(420, 0.14, "sine", 0.12, 880),
      repair: () => { tone(350, 0.08, "square", 0.09); setTimeout(() => tone(700, 0.12, "triangle", 0.12), 75); },
      guide: () => tone(760, 0.1, "sine", 0.1, 980),
      bump: () => tone(140, 0.15, "sawtooth", 0.12, 85),
      win: () => {
        [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.18, "triangle", 0.14), i * 100));
      },
      lose: () => {
        [360, 300, 240, 170].forEach((f, i) => setTimeout(() => tone(f, 0.2, "sawtooth", 0.1), i * 120));
      }
    };
  })();

  // ==================== DOM ELEMENTS ====================
  const $ = (id) => document.getElementById(id);
  const canvas = $("game-canvas");
  const ctx = canvas.getContext("2d");

  const screens = {
    menu: $("menu-screen"),
    instructions: $("instructions-screen"),
    levelSelect: $("level-select-screen"),
    gameplay: $("gameplay-screen")
  };

  const modals = {
    pause: $("pause-screen"),
    levelComplete: $("level-complete-screen"),
    gameOver: $("game-over-screen"),
    victory: $("victory-screen")
  };

  // ==================== GAME STATE ====================
  let game = null;
  let rafId = null;
  let lastTs = 0;
  const keysDown = new Set();
  const touchDir = { up: false, down: false, left: false, right: false };

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
    hideAllModals();
  }

  function hideAllModals() {
    Object.values(modals).forEach((m) => m.classList.add("hidden"));
  }

  // ==================== GEOMETRY HELPERS ====================
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function dist(x1, y1, x2, y2) { return Math.hypot(x2 - x1, y2 - y1); }

  function distToRect(px, py, r) {
    const cx = clamp(px, r.x, r.x + r.w);
    const cy = clamp(py, r.y, r.y + r.h);
    return Math.hypot(px - cx, py - cy);
  }

  function pushOutCircleRect(cx, cy, radius, r) {
    const nearX = clamp(cx, r.x, r.x + r.w);
    const nearY = clamp(cy, r.y, r.y + r.h);
    const dx = cx - nearX;
    const dy = cy - nearY;
    const d = Math.hypot(dx, dy);
    if (d < radius) {
      if (d > 0.0001) {
        const overlap = radius - d;
        return { x: cx + (dx / d) * overlap, y: cy + (dy / d) * overlap };
      }
      // Inside rect: push out via nearest edge
      const left = cx - r.x, right = r.x + r.w - cx;
      const top = cy - r.y, bottom = r.y + r.h - cy;
      const m = Math.min(left, right, top, bottom);
      if (m === left) return { x: r.x - radius, y: cy };
      if (m === right) return { x: r.x + r.w + radius, y: cy };
      if (m === top) return { x: cx, y: r.y - radius };
      return { x: cx, y: r.y + r.h + radius };
    }
    return { x: cx, y: cy };
  }

  // ==================== LEVEL BUILDER ====================
  function buildPathwayNetwork(levelId) {
    // Nodes: entrances, exits, junctions (clickable crowd gates), viewing points
    if (levelId === 1) {
      const nodes = [
        { id: "ent1", x: 35, y: 340, type: "entrance", label: "Main Gate" },
        { id: "g1", x: 230, y: 340, type: "gate", label: "West Fork", altMode: 0, options: ["Upper Scenic", "Lower Plaza"] },
        { id: "v1", x: 380, y: 292, type: "view", label: "Lion View" },
        { id: "v2", x: 740, y: 292, type: "view", label: "Elephant View" },
        { id: "v3", x: 560, y: 420, type: "view", label: "Garden Bench" },
        { id: "g2", x: 890, y: 340, type: "gate", label: "East Fork", altMode: 0, options: ["Direct Exit", "Garden Loop"] },
        { id: "ext1", x: 1085, y: 340, type: "exit", label: "Exit" }
      ];
      const edges = [
        ["ent1", "g1"], ["g1", "v1"], ["v1", "v2"], ["v2", "g2"],
        ["g1", "v3"], ["v3", "g2"], ["g2", "ext1"]
      ];
      return { nodes, edges };
    }

    if (levelId === 2) {
      const nodes = [
        { id: "ent1", x: 35, y: 340, type: "entrance", label: "West Gate" },
        { id: "ent2", x: 555, y: 28, type: "entrance", label: "North Gate" },
        { id: "g1", x: 215, y: 340, type: "gate", label: "West Plaza", altMode: 0, options: ["Central Ave", "South Walk"] },
        { id: "g2", x: 555, y: 265, type: "gate", label: "North Cross", altMode: 0, options: ["East Wing", "Center Plaza"] },
        { id: "v1", x: 555, y: 340, type: "view", label: "Fountain" },
        { id: "v2", x: 360, y: 405, type: "view", label: "Giraffe Deck" },
        { id: "v3", x: 755, y: 265, type: "view", label: "Elephant Deck" },
        { id: "v4", x: 755, y: 405, type: "view", label: "Monkey Deck" },
        { id: "g3", x: 910, y: 340, type: "gate", label: "East Plaza", altMode: 0, options: ["East Exit", "South Exit"] },
        { id: "ext1", x: 1085, y: 340, type: "exit", label: "East Exit" },
        { id: "ext2", x: 555, y: 652, type: "exit", label: "South Exit" }
      ];
      const edges = [
        ["ent1", "g1"], ["ent2", "g2"],
        ["g1", "v1"], ["g1", "v2"], ["g2", "v1"], ["g2", "v3"],
        ["v1", "v3"], ["v1", "v4"], ["v2", "v4"], ["v2", "ext2"],
        ["v3", "g3"], ["v4", "g3"], ["g3", "ext1"], ["v4", "ext2"]
      ];
      return { nodes, edges };
    }

    if (levelId === 3) {
      const nodes = [
        { id: "ent1", x: 35, y: 280, type: "entrance", label: "West Gate" },
        { id: "ent2", x: 35, y: 395, type: "entrance", label: "South-W Gate" },
        { id: "g1", x: 195, y: 280, type: "gate", label: "North Lane", altMode: 0, options: ["Upper Prom", "Cross Down"] },
        { id: "g2", x: 195, y: 395, type: "gate", label: "South Lane", altMode: 0, options: ["Lower Prom", "Cross Up"] },
        { id: "v1", x: 460, y: 280, type: "view", label: "Elephant Deck" },
        { id: "v2", x: 460, y: 395, type: "view", label: "Monkey Deck" },
        { id: "g3", x: 725, y: 280, type: "gate", label: "East-N Gate", altMode: 0, options: ["Zebra Walk", "Center Link"] },
        { id: "g4", x: 725, y: 395, type: "gate", label: "East-S Gate", altMode: 0, options: ["Deer Walk", "Center Link"] },
        { id: "v3", x: 995, y: 280, type: "view", label: "East North" },
        { id: "v4", x: 995, y: 395, type: "view", label: "East South" },
        { id: "ext1", x: 1085, y: 280, type: "exit", label: "North Exit" },
        { id: "ext2", x: 1085, y: 395, type: "exit", label: "South Exit" }
      ];
      const edges = [
        ["ent1", "g1"], ["ent2", "g2"],
        ["g1", "v1"], ["g1", "g2"], ["g2", "v2"],
        ["v1", "g3"], ["v1", "v2"], ["v2", "g4"],
        ["g3", "v3"], ["g3", "g4"], ["g4", "v4"],
        ["v3", "ext1"], ["v4", "ext2"], ["v3", "v4"]
      ];
      return { nodes, edges };
    }

    // Level 4: Complex 8-habitat grand boulevard
    const nodes = [
      { id: "ent1", x: 35, y: 265, type: "entrance", label: "West-N Gate" },
      { id: "ent2", x: 35, y: 410, type: "entrance", label: "West-S Gate" },
      { id: "g1", x: 175, y: 265, type: "gate", label: "West North", altMode: 0, options: ["Upper Blvd", "Mid Blvd"] },
      { id: "g2", x: 175, y: 410, type: "gate", label: "West South", altMode: 0, options: ["Lower Blvd", "Mid Blvd"] },
      { id: "v1", x: 398, y: 265, type: "view", label: "Safari View" },
      { id: "v2", x: 398, y: 338, type: "view", label: "Central Hub" },
      { id: "v3", x: 398, y: 410, type: "view", label: "Forest View" },
      { id: "g3", x: 625, y: 265, type: "gate", label: "Mid North", altMode: 0, options: ["Savanna Way", "Hub Route"] },
      { id: "g4", x: 625, y: 410, type: "gate", label: "Mid South", altMode: 0, options: ["Bear Way", "Hub Route"] },
      { id: "v4", x: 848, y: 265, type: "view", label: "Giraffe Deck" },
      { id: "v5", x: 848, y: 338, type: "view", label: "East Hub" },
      { id: "v6", x: 848, y: 410, type: "view", label: "Penguin Deck" },
      { id: "ext1", x: 1085, y: 265, type: "exit", label: "North Exit" },
      { id: "ext2", x: 1085, y: 410, type: "exit", label: "South Exit" }
    ];
    const edges = [
      ["ent1", "g1"], ["ent2", "g2"],
      ["g1", "v1"], ["g1", "v2"], ["g2", "v3"], ["g2", "v2"],
      ["v1", "g3"], ["v1", "v2"], ["v2", "v3"],
      ["v2", "g3"], ["v2", "g4"], ["v3", "g4"],
      ["g3", "v4"], ["g3", "v5"], ["g4", "v6"], ["g4", "v5"],
      ["v4", "v5"], ["v5", "v6"],
      ["v4", "ext1"], ["v6", "ext2"], ["v5", "ext1"], ["v5", "ext2"]
    ];
    return { nodes, edges };
  }

  function buildStationsAndProps(lvl) {
    const uniqueSpecies = [...new Set(lvl.habitats.map((h) => h.species))];
    const foodStations = [];

    if (lvl.id === 1) {
      uniqueSpecies.forEach((sp, i) => {
        const foodId = SPECIES[sp].food;
        foodStations.push({
          id: "fs_" + foodId,
          foodId,
          x: 92 + i * 74,
          y: 535,
          r: 24,
          stock: lvl.foodStockPerSpecies,
          maxStock: lvl.foodStockPerSpecies
        });
      });
    } else if (lvl.id === 2) {
      uniqueSpecies.forEach((sp, i) => {
        const foodId = SPECIES[sp].food;
        foodStations.push({
          id: "fs_" + foodId,
          foodId,
          x: 95,
          y: 120 + i * 115,
          r: 23,
          stock: lvl.foodStockPerSpecies,
          maxStock: lvl.foodStockPerSpecies
        });
      });
    } else {
      // Levels 3 and 4: compact 2-column food barn along the left side
      uniqueSpecies.forEach((sp, i) => {
        const foodId = SPECIES[sp].food;
        const col = i % 2;
        const row = Math.floor(i / 2);
        foodStations.push({
          id: "fs_" + foodId,
          foodId,
          x: 62 + col * 58,
          y: 95 + row * 120,
          r: 21,
          stock: lvl.foodStockPerSpecies,
          maxStock: lvl.foodStockPerSpecies
        });
      });
    }

    const cleaningStation = lvl.id === 1
      ? { x: 965, y: 535, r: 26, refillsLeft: 99 }
      : lvl.id === 2
        ? { x: 995, y: 150, r: 26, refillsLeft: 4 }
        : { x: 1030, y: 560, r: 24, refillsLeft: lvl.id === 3 ? 3 : 2 };

    // Decorative ponds & trees placed safely outside pathways/habitats
    const decorations = [];
    if (lvl.id === 1) {
      decorations.push({ type: "pond", x: 560, y: 545, rx: 68, ry: 38 });
      decorations.push({ type: "tree", x: 130, y: 145 }, { type: "tree", x: 980, y: 145 }, { type: "tree", x: 350, y: 560 });
    } else if (lvl.id === 2) {
      decorations.push({ type: "pond", x: 995, y: 530, rx: 52, ry: 36 });
      decorations.push({ type: "tree", x: 555, y: 150 }, { type: "tree", x: 555, y: 530 }, { type: "tree", x: 995, y: 245 });
    } else if (lvl.id === 3) {
      decorations.push({ type: "pond", x: 1030, y: 130, rx: 40, ry: 30 });
      decorations.push({ type: "tree", x: 1045, y: 470 });
    } else {
      decorations.push({ type: "tree", x: 1082, y: 130 }, { type: "tree", x: 1082, y: 500 });
    }

    return { foodStations, cleaningStation, decorations };
  }

  // ==================== START / RESET LEVEL ====================
  function startLevel(levelId) {
    const lvl = LEVELS.find((l) => l.id === levelId) || LEVELS[0];
    const net = buildPathwayNetwork(lvl.id);
    const { foodStations, cleaningStation, decorations } = buildStationsAndProps(lvl);

    const habitats = lvl.habitats.map((h) => ({
      ...h,
      cleanliness: h.startClean,
      safety: 100,
      comfort: h.startClean,
      foodAvailability: 70,
      capacity: Math.max(2, h.count + 1),
      emergency: null,
      wasteSpots: generateWasteSpots(h, h.startClean),
      inspected: false
    }));

    const animals = [];
    habitats.forEach((h) => {
      const names = ANIMAL_NAMES[h.species];
      for (let i = 0; i < h.count; i++) {
        animals.push({
          id: `${h.id}_a${i}`,
          name: names[i % names.length],
          species: h.species,
          habitatId: h.id,
          foodPreference: SPECIES[h.species].food,
          x: h.x + h.w * 0.5 + (i * 36 - 18),
          y: h.y + h.h * 0.55,
          vx: (Math.random() - 0.5) * 32,
          vy: (Math.random() - 0.5) * 24,
          dir: 1,
          wanderTimer: 1 + Math.random() * 2,
          hunger: h.startHunger,
          health: 95,
          happiness: 88,
          feedingStatus: "Needs Food",
          statusColor: "green",
          recentlyFedTimer: 0,
          inspected: false,
          bobPhase: Math.random() * Math.PI * 2
        });
      }
    });

    const backpack = {};
    foodStations.forEach((fs) => { backpack[fs.foodId] = 0; });
    const activeFood = foodStations.length ? foodStations[0].foodId : null;

    const blockers = lvl.blockers.map((b) => ({
      ...b,
      x: b.x1,
      y: b.y1,
      progress: 0,
      forward: true,
      pausedTimer: 0
    }));

    game = {
      level: lvl,
      state: "playing", // playing | paused | won | lost
      elapsed: 0,
      timeLeft: lvl.timeLimit,
      score: 0,
      player: {
        x: lvl.id === 1 ? 165 : 170,
        y: 340,
        r: 17,
        speed: 245,
        facingX: 1,
        facingY: 0,
        stunTimer: 0,
        moveTarget: null, // {x, y, onArrive}
        cleaningSupplies: lvl.cleaningSupplies,
        backpack,
        activeFood,
        carryCapacity: lvl.carryCapacity
      },
      habitats,
      animals,
      foodStations,
      cleaningStation,
      decorations,
      network: net,
      visitors: [],
      visitorSpawnTimer: 1.0,
      visitorSatisfaction: 90,
      overcrowdingMeter: 0,
      congestedNodes: new Set(),
      blockers,
      staff: {
        charges: lvl.staffCharges,
        activeWorkers: [],
        cooldowns: { feeder: 0, cleaner: 0, guide: 0 }
      },
      particles: [],
      floatingTexts: [],
      emergencyTimer: lvl.emergencyInterval || 9999,
      selection: null, // { type: 'animal'|'habitat', id }
      stats: {
        inspectedCount: 0,
        collectedCount: 0,
        feedsDone: 0,
        wrongFeeds: 0,
        cleansDone: 0,
        guidesDone: 0,
        emergenciesFixed: 0,
        staffUsed: 0
      },
      tutorialStep: lvl.id === 1 ? 0 : -1,
      toastTimer: 0,
      lowFoodReplenishTimer: 0
    };

    // Spawn a few initial visitors so park feels alive immediately
    for (let i = 0; i < (lvl.id === 1 ? 3 : 5); i++) {
      spawnVisitor(true);
    }

    // Auto-select first animal for immediate clarity
    if (animals.length) {
      game.selection = { type: "animal", id: animals[0].id };
    }

    showScreen("gameplay");
    updateAllHUD();
    showToast(`Level ${lvl.id}: ${lvl.name} — Good luck!`, "info");
  }

  function generateWasteSpots(hab, cleanliness) {
    const needed = Math.max(0, Math.floor((100 - cleanliness) / 14));
    const spots = [];
    for (let i = 0; i < needed; i++) {
      spots.push({
        ox: 28 + Math.random() * (hab.w - 56),
        oy: 34 + Math.random() * (hab.h - 58),
        kind: i % 2 === 0 ? "mud" : "litter"
      });
    }
    return spots;
  }

  // ==================== VISITOR AI & CROWD FLOW ====================
  function getNode(id) {
    return game.network.nodes.find((n) => n.id === id);
  }

  function getNeighbors(nodeId) {
    const out = [];
    game.network.edges.forEach(([a, b]) => {
      if (a === nodeId) out.push(b);
      else if (b === nodeId) out.push(a);
    });
    return out;
  }

  function pickNextNode(currentId, prevId) {
    const node = getNode(currentId);
    const neighbors = getNeighbors(currentId);
    if (!neighbors.length) return null;

    // Prefer moving forward (avoid immediate U-turn unless dead end)
    let candidates = neighbors.filter((nid) => nid !== prevId);
    if (!candidates.length) candidates = neighbors;

    // Avoid entrances as destinations
    const nonEnt = candidates.filter((nid) => getNode(nid).type !== "entrance");
    if (nonEnt.length) candidates = nonEnt;

    // If current node is a clickable Gate, bias choice according to gate.altMode!
    if (node && node.type === "gate" && candidates.length >= 2) {
      const sorted = [...candidates].sort((a, b) => {
        const na = getNode(a), nb = getNode(b);
        return node.altMode === 0 ? na.y - nb.y : nb.y - na.y;
      });
      // Strongly prefer the chosen branch (85%)
      return Math.random() < 0.85 ? sorted[0] : sorted[sorted.length - 1];
    }

    // Prefer less crowded neighbors if multiple options
    candidates.sort((a, b) => {
      const ca = countVisitorsNearNode(a);
      const cb = countVisitorsNearNode(b);
      return ca - cb + (Math.random() - 0.5) * 1.5;
    });
    return candidates[0];
  }

  function countVisitorsNearNode(nodeId) {
    const n = getNode(nodeId);
    if (!n) return 0;
    let c = 0;
    for (const v of game.visitors) {
      if (dist(v.x, v.y, n.x, n.y) < 62) c++;
    }
    return c;
  }

  function spawnVisitor(midway = false) {
    const entrances = game.network.nodes.filter((n) => n.type === "entrance");
    const ent = entrances[Math.floor(Math.random() * entrances.length)];
    if (!ent) return;
    const firstTarget = pickNextNode(ent.id, null) || ent.id;
    const colors = ["#ef4444", "#3b82f6", "#facc15", "#ec4899", "#a855f7", "#14b8a6"];
    const v = {
      x: ent.x + (Math.random() - 0.5) * 10,
      y: ent.y + (Math.random() - 0.5) * 10,
      prevNode: ent.id,
      targetNode: firstTarget,
      speed: 48 + Math.random() * 20,
      shirt: colors[Math.floor(Math.random() * colors.length)],
      stalledTimer: 0,
      boostTimer: 0,
      life: 0
    };
    if (midway) {
      const t = getNode(firstTarget);
      if (t) {
        const frac = 0.25 + Math.random() * 0.5;
        v.x = ent.x + (t.x - ent.x) * frac;
        v.y = ent.y + (t.y - ent.y) * frac;
      }
    }
    game.visitors.push(v);
  }

  // ==================== PLAYER ACTIONS ====================
  function totalCarried() {
    return Object.values(game.player.backpack).reduce((a, b) => a + b, 0);
  }

  function selectFoodSlot(foodId) {
    if (!game) return;
    game.player.activeFood = foodId;
    updateSidePanel();
  }

  function collectFromStation(station) {
    if (!game || game.state !== "playing") return false;
    if (station.stock <= 0) {
      showToast(`Out of ${FOODS[station.foodId].name} in storage!`, "danger");
      SoundFX.wrong();
      return false;
    }
    if (totalCarried() >= game.player.carryCapacity) {
      showToast(`Backpack full (${game.player.carryCapacity} max)! Feed an animal first.`, "warn");
      SoundFX.wrong();
      return false;
    }
    station.stock -= 1;
    game.player.backpack[station.foodId] = (game.player.backpack[station.foodId] || 0) + 1;
    game.player.activeFood = station.foodId;
    game.stats.collectedCount += 1;
    game.score += 15;
    SoundFX.pickup();
    spawnFloatingText(station.x, station.y - 20, `+1 ${FOODS[station.foodId].name}`, "#fde047");
    checkTutorialAdvance("collect");
    updateAllHUD();
    return true;
  }

  function refillCleaningSupplies() {
    if (!game || game.state !== "playing") return false;
    const cs = game.cleaningStation;
    if (cs.refillsLeft <= 0) {
      showToast("No more cleaning supply refills remaining!", "warn");
      SoundFX.wrong();
      return false;
    }
    if (game.player.cleaningSupplies >= game.level.cleaningSupplies + 2) {
      showToast("Cleaning Kit is already well-stocked!", "info");
      return false;
    }
    cs.refillsLeft -= 1;
    game.player.cleaningSupplies += game.level.cleaningRefillAmount;
    SoundFX.pickup();
    spawnFloatingText(cs.x, cs.y - 24, `+${game.level.cleaningRefillAmount} Cleaning Kit`, "#38bdf8");
    updateAllHUD();
    return true;
  }

  function inspectAnimal(animal) {
    if (!game || !animal) return;
    game.selection = { type: "animal", id: animal.id };
    if (!animal.inspected) {
      animal.inspected = true;
      game.stats.inspectedCount += 1;
      game.score += 25;
      spawnFloatingText(animal.x, animal.y - 26, `Inspected! Needs ${FOODS[animal.foodPreference].name}`, "#93c5fd");
      SoundFX.pickup();
    }
    checkTutorialAdvance("inspect");
    updateSidePanel();
  }

  function feedAnimal(animal, foodIdOverride = null) {
    if (!game || !animal || game.state !== "playing") return false;
    const foodId = foodIdOverride || game.player.activeFood;
    if (!foodId || (game.player.backpack[foodId] || 0) <= 0) {
      // Auto-pick matching food if carried!
      if ((game.player.backpack[animal.foodPreference] || 0) > 0) {
        game.player.activeFood = animal.foodPreference;
        return feedAnimal(animal, animal.foodPreference);
      }
      showToast(`No ${FOODS[animal.foodPreference].name} in backpack! Collect from Food Station.`, "warn");
      SoundFX.wrong();
      return false;
    }

    // Consume 1 unit of chosen food
    game.player.backpack[foodId] -= 1;

    if (foodId !== animal.foodPreference) {
      // Incorrect food rule!
      game.stats.wrongFeeds += 1;
      game.score = Math.max(0, game.score - 20);
      SoundFX.wrong();
      spawnFloatingText(animal.x, animal.y - 28, `Wrong food! Wants ${FOODS[animal.foodPreference].name}`, "#ef4444");
      showToast(`${animal.name} rejected ${FOODS[foodId].name}! Needs ${FOODS[animal.foodPreference].name}.`, "danger");
      checkFoodExhaustion();
      updateAllHUD();
      return false;
    }

    // Correct feeding!
    animal.hunger = Math.max(0, animal.hunger - 55);
    animal.health = Math.min(100, animal.health + 18);
    animal.happiness = Math.min(100, animal.happiness + 24);
    animal.recentlyFedTimer = 10;
    const hab = getHabitat(animal.habitatId);
    if (hab) hab.foodAvailability = Math.min(100, hab.foodAvailability + 35);

    game.stats.feedsDone += 1;
    game.score += 100;
    SoundFX.feed();
    spawnParticles(animal.x, animal.y, "#4ade80", 12);
    spawnFloatingText(animal.x, animal.y - 28, `Fed ${animal.name}! +100`, "#4ade80");
    checkTutorialAdvance("feed");
    updateAllHUD();
    return true;
  }

  function cleanOrRepairHabitat(hab) {
    if (!game || !hab || game.state !== "playing") return false;

    if (hab.emergency) {
      hab.emergency = null;
      hab.safety = 100;
      hab.cleanliness = Math.min(100, hab.cleanliness + 20);
      hab.wasteSpots = generateWasteSpots(hab, hab.cleanliness);
      game.stats.emergenciesFixed += 1;
      game.score += 140;
      SoundFX.repair();
      spawnParticles(hab.x + hab.w / 2, hab.y + hab.h / 2, "#38bdf8", 14);
      spawnFloatingText(hab.x + hab.w / 2, hab.y + 20, `Emergency Fixed! +140`, "#38bdf8");
      updateAllHUD();
      return true;
    }

    if (hab.cleanliness >= 94) {
      showToast(`${hab.name} is already spotless!`, "info");
      return false;
    }
    if (game.player.cleaningSupplies <= 0) {
      showToast("Out of Cleaning Supplies! Refill at the Cleaning Shed.", "danger");
      SoundFX.wrong();
      return false;
    }

    game.player.cleaningSupplies -= 1;
    hab.cleanliness = Math.min(100, hab.cleanliness + 42);
    hab.safety = Math.min(100, hab.safety + 12);
    hab.wasteSpots = generateWasteSpots(hab, hab.cleanliness);

    // Boost animals inside
    game.animals.filter((a) => a.habitatId === hab.id).forEach((a) => {
      a.happiness = Math.min(100, a.happiness + 12);
    });

    game.stats.cleansDone += 1;
    game.score += 85;
    SoundFX.clean();
    spawnParticles(hab.x + hab.w / 2, hab.y + hab.h / 2, "#a7f3d0", 12);
    spawnFloatingText(hab.x + hab.w / 2, hab.y + 24, `Cleaned! +85`, "#86efac");
    checkTutorialAdvance("clean");
    updateAllHUD();
    return true;
  }

  function togglePathwayGate(gateNode) {
    if (!game || !gateNode || game.state !== "playing") return;
    gateNode.altMode = gateNode.altMode === 0 ? 1 : 0;
    // Boost & disperse nearby visitors immediately
    let helped = 0;
    game.visitors.forEach((v) => {
      if (dist(v.x, v.y, gateNode.x, gateNode.y) < 120) {
        v.boostTimer = 4.5;
        v.stalledTimer = 0;
        helped++;
      }
    });
    game.overcrowdingMeter = Math.max(0, game.overcrowdingMeter - 14);
    game.visitorSatisfaction = Math.min(100, game.visitorSatisfaction + 4);
    game.stats.guidesDone += 1;
    game.score += 45 + helped * 5;
    SoundFX.guide();
    spawnParticles(gateNode.x, gateNode.y, "#facc15", 10);
    spawnFloatingText(gateNode.x, gateNode.y - 22, `Route: ${gateNode.options[gateNode.altMode]}!`, "#fde047");
    checkTutorialAdvance("guide");
    updateAllHUD();
  }

  // ==================== STAFF MANAGEMENT ====================
  function dispatchStaff(role) {
    if (!game || game.state !== "playing") return;
    if (game.level.staffCharges <= 0) {
      showToast("Staff Dispatch unlocks in Level 2+!", "info");
      return;
    }
    if (game.staff.charges <= 0) {
      showToast("No Staff Charges remaining!", "warn");
      SoundFX.wrong();
      return;
    }
    if (game.staff.cooldowns[role] > 0) {
      showToast(`${role.toUpperCase()} staff is already on duty!`, "info");
      return;
    }

    if (role === "feeder") {
      // Find hungriest animal whose food exists in storage or backpack
      const candidates = [...game.animals].sort((a, b) => b.hunger - a.hunger);
      const target = candidates.find((a) => {
        const st = game.foodStations.find((f) => f.foodId === a.foodPreference);
        return st && st.stock > 0;
      });
      if (!target) {
        showToast("No food stock left in storage for Feeder Staff!", "danger");
        SoundFX.wrong();
        return;
      }
      const st = game.foodStations.find((f) => f.foodId === target.foodPreference);
      st.stock -= 1;
      game.staff.charges -= 1;
      game.staff.cooldowns.feeder = 7;
      game.stats.staffUsed += 1;
      game.staff.activeWorkers.push({
        role: "feeder",
        label: "Feeder",
        color: "#facc15",
        x: st.x,
        y: st.y,
        tx: target.x,
        ty: target.y,
        targetId: target.id,
        speed: 220
      });
      SoundFX.pickup();
      showToast(`Feeder Staff dispatched to ${target.name}!`, "info");
    } else if (role === "cleaner") {
      const targetHab = [...game.habitats].sort((a, b) => {
        const scoreA = (a.emergency ? -100 : 0) + a.cleanliness;
        const scoreB = (b.emergency ? -100 : 0) + b.cleanliness;
        return scoreA - scoreB;
      })[0];
      if (!targetHab) return;
      game.staff.charges -= 1;
      game.staff.cooldowns.cleaner = 7;
      game.stats.staffUsed += 1;
      game.staff.activeWorkers.push({
        role: "cleaner",
        label: "Cleaner",
        color: "#38bdf8",
        x: game.cleaningStation.x,
        y: game.cleaningStation.y,
        tx: targetHab.x + targetHab.w / 2,
        ty: targetHab.y + targetHab.h / 2,
        targetId: targetHab.id,
        speed: 220
      });
      SoundFX.pickup();
      showToast(`Sanitation Staff dispatched to ${targetHab.name}!`, "info");
    } else if (role === "guide") {
      const gates = game.network.nodes.filter((n) => n.type === "gate");
      const targetNode = gates[0] || game.network.nodes[1];
      game.staff.charges -= 1;
      game.staff.cooldowns.guide = 8;
      game.stats.staffUsed += 1;
      game.staff.activeWorkers.push({
        role: "guide",
        label: "Guide",
        color: "#4ade80",
        x: game.player.x,
        y: game.player.y,
        tx: targetNode.x,
        ty: targetNode.y,
        targetId: targetNode.id,
        speed: 240
      });
      SoundFX.guide();
      showToast("Crowd Marshal dispatched to clear visitor congestion!", "info");
    }
    updateAllHUD();
  }

  // ==================== CONTEXTUAL INTERACTION (E / F / C / SPACE) ====================
  function getNearestInteractables() {
    const p = game.player;
    let nearAnimal = null, bestAD = 115;
    for (const a of game.animals) {
      const d = dist(p.x, p.y, a.x, a.y);
      const hd = distToRect(p.x, p.y, getHabitat(a.habitatId));
      const eff = Math.min(d, hd + 18);
      if (eff < bestAD) { bestAD = eff; nearAnimal = a; }
    }

    let nearHabitat = null, bestHD = 65;
    for (const h of game.habitats) {
      const d = distToRect(p.x, p.y, h);
      if (d < bestHD) { bestHD = d; nearHabitat = h; }
    }

    let nearStation = null, bestSD = 68;
    for (const s of game.foodStations) {
      const d = dist(p.x, p.y, s.x, s.y);
      if (d < bestSD) { bestSD = d; nearStation = s; }
    }

    const nearCleanShed = dist(p.x, p.y, game.cleaningStation.x, game.cleaningStation.y) < 68
      ? game.cleaningStation : null;

    let nearGate = null, bestGD = 68;
    for (const n of game.network.nodes) {
      if (n.type === "gate") {
        const d = dist(p.x, p.y, n.x, n.y);
        if (d < bestGD) { bestGD = d; nearGate = n; }
      }
    }

    return { nearAnimal, nearHabitat, nearStation, nearCleanShed, nearGate };
  }

  function handleActionKey(action) {
    if (!game || game.state !== "playing") return;
    const { nearAnimal, nearHabitat, nearStation, nearCleanShed, nearGate } = getNearestInteractables();

    if (action === "inspect") {
      if (nearStation) { collectFromStation(nearStation); return; }
      if (nearCleanShed) { refillCleaningSupplies(); return; }
      if (nearGate) { togglePathwayGate(nearGate); return; }
      if (nearHabitat && nearHabitat.emergency) { cleanOrRepairHabitat(nearHabitat); return; }
      if (nearAnimal) { inspectAnimal(nearAnimal); return; }
      if (nearHabitat) {
        game.selection = { type: "habitat", id: nearHabitat.id };
        updateSidePanel();
        return;
      }
      showToast("Move closer to an animal, food station, habitat, or path gate!", "info");
    } else if (action === "feed") {
      const target = nearAnimal || (game.selection?.type === "animal" ? game.animals.find((a) => a.id === game.selection.id) : null);
      if (!target) {
        showToast("No animal nearby or selected to feed!", "warn");
        return;
      }
      const hab = getHabitat(target.habitatId);
      if (dist(game.player.x, game.player.y, target.x, target.y) > 125 && distToRect(game.player.x, game.player.y, hab) > 65) {
        showToast(`Walk closer to ${target.name}'s habitat to feed!`, "warn");
        return;
      }
      feedAnimal(target);
    } else if (action === "clean") {
      const targetHab = nearHabitat || (game.selection?.type === "habitat" ? getHabitat(game.selection.id) : null);
      if (!targetHab) {
        showToast("Stand near a dirty habitat to clean it!", "warn");
        return;
      }
      if (distToRect(game.player.x, game.player.y, targetHab) > 68) {
        showToast(`Walk closer to ${targetHab.name} to clean it!`, "warn");
        return;
      }
      cleanOrRepairHabitat(targetHab);
    } else if (action === "space") {
      if (nearStation) { collectFromStation(nearStation); return; }
      if (nearCleanShed) { refillCleaningSupplies(); return; }
      if (nearHabitat && nearHabitat.emergency) { cleanOrRepairHabitat(nearHabitat); return; }
      if (nearAnimal && (game.player.backpack[nearAnimal.foodPreference] || 0) > 0 && nearAnimal.hunger >= 15) {
        feedAnimal(nearAnimal, nearAnimal.foodPreference);
        return;
      }
      if (nearHabitat && nearHabitat.cleanliness < 92) { cleanOrRepairHabitat(nearHabitat); return; }
      if (nearGate) { togglePathwayGate(nearGate); return; }
      if (nearAnimal) { inspectAnimal(nearAnimal); return; }
      showToast("Smart Action: Stand near food, animal, dirty habitat, or gate!", "info");
    }
  }

  // ==================== TUTORIAL & TASKS ====================
  const TUTORIAL_STEPS = [
    "Step 1/6: Walk near Leo or Ellie & press E (or click an animal) to inspect its health!",
    "Step 2/6: Check the Inspector! Collect Meat & Hay from the bottom-left Food Stations (click or press E).",
    "Step 3/6: Walk to the matching animal and press F (or Space) to feed it the right food!",
    "Step 4/6: Elephant Oasis needs cleaning! Walk near it & press C (or click the habitat) to clean it.",
    "Step 5/6: Click a yellow Crowd Gate sign on the visitor path (or press E near it) to guide visitors!",
    "Step 6/6: Awesome! Finish any remaining feedings & keep everyone healthy to graduate Training!"
  ];

  function checkTutorialAdvance(trigger) {
    if (!game || game.level.id !== 1 || game.tutorialStep < 0) return;
    if (trigger === "inspect" && game.tutorialStep === 0) game.tutorialStep = 1;
    else if (trigger === "collect" && game.tutorialStep <= 1) game.tutorialStep = 2;
    else if (trigger === "feed" && game.tutorialStep <= 2 && game.stats.feedsDone >= 2) game.tutorialStep = 3;
    else if (trigger === "clean" && game.tutorialStep <= 3 && game.stats.cleansDone >= 1) game.tutorialStep = 4;
    else if (trigger === "guide" && game.tutorialStep <= 4 && game.stats.guidesDone >= 1) game.tutorialStep = 5;
  }

  function getActiveTasks() {
    if (!game) return [];
    const l = game.level;
    const s = game.stats;
    const list = [];
    if (l.id === 1) {
      list.push({ label: "Inspect animals", cur: Math.min(2, s.inspectedCount), req: 2 });
    }
    list.push({ label: "Feed animals", cur: Math.min(l.requiredFeeds, s.feedsDone), req: l.requiredFeeds });
    list.push({ label: "Clean habitats", cur: Math.min(l.requiredCleans, s.cleansDone), req: l.requiredCleans });
    if (l.requiredGuides > 0) {
      list.push({ label: "Guide visitor routes", cur: Math.min(l.requiredGuides, s.guidesDone), req: l.requiredGuides });
    }
    if (l.requiredEmergencies > 0) {
      list.push({ label: "Fix emergencies", cur: Math.min(l.requiredEmergencies, s.emergenciesFixed), req: l.requiredEmergencies });
    }
    if (l.requiredStaffUses > 0) {
      list.push({ label: "Assign zoo staff", cur: Math.min(l.requiredStaffUses, s.staffUsed), req: l.requiredStaffUses });
    }
    return list;
  }

  // ==================== UPDATE LOOP ====================
  function getHabitat(id) {
    return game.habitats.find((h) => h.id === id);
  }

  function update(dt) {
    if (!game || game.state !== "playing") return;

    game.elapsed += dt;
    if (game.level.timeLimit !== null) {
      game.timeLeft = Math.max(0, game.timeLeft - dt);
      if (game.timeLeft <= 0) {
        triggerGameOver("Timer reached zero before all zoo management objectives were completed!");
        return;
      }
    }

    // Replenish Level 1 food gently so beginners never soft-lock
    if (game.level.foodReplenish) {
      game.lowFoodReplenishTimer += dt;
      if (game.lowFoodReplenishTimer >= 8) {
        game.lowFoodReplenishTimer = 0;
        game.foodStations.forEach((fs) => {
          if (fs.stock < fs.maxStock) fs.stock = Math.min(fs.maxStock, fs.stock + 2);
        });
      }
    }

    updatePlayer(dt);
    updateBlockers(dt);
    updateHabitats(dt);
    updateAnimals(dt);
    updateVisitors(dt);
    updateStaffWorkers(dt);
    updateParticles(dt);

    if (game.toastTimer > 0) {
      game.toastTimer -= dt;
      if (game.toastTimer <= 0) $("game-toast").classList.add("hidden");
    }

    // Periodic emergency generator (Levels 3 & 4)
    if (game.level.emergencyInterval) {
      game.emergencyTimer -= dt;
      if (game.emergencyTimer <= 0) {
        game.emergencyTimer = game.level.emergencyInterval;
        spawnHabitatEmergency();
      }
    }

    if (checkLoseConditions()) return;
    checkWinCondition();
    updateAllHUD();
  }

  function updatePlayer(dt) {
    const p = game.player;
    if (p.stunTimer > 0) p.stunTimer = Math.max(0, p.stunTimer - dt);

    let dx = 0, dy = 0;
    if (keysDown.has("KeyW") || keysDown.has("ArrowUp") || touchDir.up) dy -= 1;
    if (keysDown.has("KeyS") || keysDown.has("ArrowDown") || touchDir.down) dy += 1;
    if (keysDown.has("KeyA") || keysDown.has("ArrowLeft") || touchDir.left) dx -= 1;
    if (keysDown.has("KeyD") || keysDown.has("ArrowRight") || touchDir.right) dx += 1;

    if (dx !== 0 || dy !== 0) {
      p.moveTarget = null; // Manual input cancels click-to-walk
      const len = Math.hypot(dx, dy);
      dx /= len;
      dy /= len;
    } else if (p.moveTarget) {
      const mdx = p.moveTarget.x - p.x;
      const mdy = p.moveTarget.y - p.y;
      const mdist = Math.hypot(mdx, mdy);
      if (mdist <= 14) {
        const cb = p.moveTarget.onArrive;
        p.moveTarget = null;
        if (cb) cb();
      } else {
        dx = mdx / mdist;
        dy = mdy / mdist;
      }
    }

    if (dx !== 0 || dy !== 0) {
      const spd = p.stunTimer > 0 ? p.speed * 0.35 : p.speed;
      p.x += dx * spd * dt;
      p.y += dy * spd * dt;
      p.facingX = dx;
      p.facingY = dy;
    }

    // Clamp inside map
    p.x = clamp(p.x, 22, CANVAS_W - 22);
    p.y = clamp(p.y, 26, CANVAS_H - 22);

    // Collide with habitat fences
    for (const h of game.habitats) {
      const res = pushOutCircleRect(p.x, p.y, p.r, h);
      p.x = res.x;
      p.y = res.y;
    }

    // Collide with ponds & trees
    for (const d of game.decorations) {
      if (d.type === "pond") {
        const res = pushOutCircleRect(p.x, p.y, p.r, { x: d.x - d.rx, y: d.y - d.ry, w: d.rx * 2, h: d.ry * 2 });
        p.x = res.x;
        p.y = res.y;
      }
    }
  }

  function updateBlockers(dt) {
    const p = game.player;
    for (const b of game.blockers) {
      if (b.pausedTimer > 0) {
        b.pausedTimer -= dt;
        continue;
      }
      const totalDist = dist(b.x1, b.y1, b.x2, b.y2) || 1;
      const step = (b.speed * dt) / totalDist;
      b.progress += b.forward ? step : -step;
      if (b.progress >= 1) { b.progress = 1; b.forward = false; }
      else if (b.progress <= 0) { b.progress = 0; b.forward = true; }

      b.x = b.x1 + (b.x2 - b.x1) * b.progress;
      b.y = b.y1 + (b.y2 - b.y1) * b.progress;

      // Player collision with moving blocker
      const d = dist(p.x, p.y, b.x, b.y);
      if (d < p.r + b.r) {
        const nx = (p.x - b.x) / (d || 1);
        const ny = (p.y - b.y) / (d || 1);
        p.x = b.x + nx * (p.r + b.r + 3);
        p.y = b.y + ny * (p.r + b.r + 3);
        if (p.stunTimer <= 0) {
          p.stunTimer = 0.9;
          p.moveTarget = null;
          game.score = Math.max(0, game.score - 10);
          SoundFX.bump();
          spawnFloatingText(p.x, p.y - 24, "Watch out! Cart bumped you!", "#f97316");
        }
      }
    }
  }

  function spawnHabitatEmergency() {
    const eligible = game.habitats.filter((h) => !h.emergency);
    if (!eligible.length) return;
    const h = eligible[Math.floor(Math.random() * eligible.length)];
    const types = [
      { type: "fence", label: "Broken Fence!" },
      { type: "water", label: "Contaminated Pond!" },
      { type: "hazard", label: "Mud Hazard!" }
    ];
    h.emergency = types[Math.floor(Math.random() * types.length)];
    h.safety = Math.max(25, h.safety - 35);
    SoundFX.wrong();
    showToast(`EMERGENCY in ${h.name}: ${h.emergency.label} Click or press C/E near it!`, "danger");
  }

  function updateHabitats(dt) {
    for (const h of game.habitats) {
      const decayMult = h.emergency ? 2.1 : 1.0;
      h.cleanliness = clamp(h.cleanliness - game.level.dirtyRate * decayMult * dt, 0, 100);
      h.foodAvailability = clamp(h.foodAvailability - 1.1 * dt, 0, 100);

      if (h.emergency) {
        h.safety = clamp(h.safety - 2.6 * dt, 0, 100);
      } else if (h.cleanliness < 25) {
        h.safety = clamp(h.safety - 1.5 * dt, 0, 100);
      } else {
        h.safety = clamp(h.safety + 0.6 * dt, 0, 100);
      }

      h.comfort = Math.round(h.cleanliness * 0.55 + h.safety * 0.3 + h.foodAvailability * 0.15);

      // Update visual waste spots occasionally when dirty increases
      const targetSpots = Math.floor((100 - h.cleanliness) / 14);
      while (h.wasteSpots.length < targetSpots && h.wasteSpots.length < 7) {
        h.wasteSpots.push({
          ox: 28 + Math.random() * (h.w - 56),
          oy: 34 + Math.random() * (h.h - 58),
          kind: h.wasteSpots.length % 2 === 0 ? "mud" : "litter"
        });
      }
    }
  }

  function updateAnimals(dt) {
    for (const a of game.animals) {
      if (a.health <= 0) {
        a.health = 0;
        continue;
      }
      const hab = getHabitat(a.habitatId);
      a.bobPhase += dt * 4.5;
      if (a.recentlyFedTimer > 0) a.recentlyFedTimer = Math.max(0, a.recentlyFedTimer - dt);

      // Wander inside habitat bounds
      a.wanderTimer -= dt;
      if (a.wanderTimer <= 0) {
        a.wanderTimer = 1.6 + Math.random() * 2.4;
        const angle = Math.random() * Math.PI * 2;
        const spd = 18 + Math.random() * 18;
        a.vx = Math.cos(angle) * spd;
        a.vy = Math.sin(angle) * spd;
      }
      a.x += a.vx * dt;
      a.y += a.vy * dt;
      if (Math.abs(a.vx) > 2) a.dir = a.vx >= 0 ? 1 : -1;

      const pad = 28;
      if (a.x < hab.x + pad) { a.x = hab.x + pad; a.vx = Math.abs(a.vx); }
      if (a.x > hab.x + hab.w - pad) { a.x = hab.x + hab.w - pad; a.vx = -Math.abs(a.vx); }
      if (a.y < hab.y + 34) { a.y = hab.y + 34; a.vy = Math.abs(a.vy); }
      if (a.y > hab.y + hab.h - 24) { a.y = hab.y + hab.h - 24; a.vy = -Math.abs(a.vy); }

      // Dynamic hunger, health & happiness
      a.hunger = clamp(a.hunger + game.level.hungerRate * dt, 0, 100);

      let healthDelta = 0;
      if (a.hunger >= 75) healthDelta -= 2.8;
      else if (a.hunger >= 55) healthDelta -= 0.7;
      else if (a.hunger < 40 && hab.cleanliness >= 55 && hab.safety >= 65) healthDelta += 1.2;

      if (hab.cleanliness < 35) healthDelta -= 1.8;
      if (hab.safety < 50) healthDelta -= 2.2;

      a.health = clamp(a.health + healthDelta * dt, 0, 100);

      const targetHappy = clamp(
        100 - a.hunger * 0.55 - (100 - hab.cleanliness) * 0.3 - (100 - hab.safety) * 0.25 - (100 - game.visitorSatisfaction) * 0.1,
        0, 100
      );
      a.happiness += (targetHappy - a.happiness) * Math.min(1, dt * 1.4);

      // Feeding status & color indicator
      if (a.recentlyFedTimer > 0 && a.hunger < 40) a.feedingStatus = "Recently Fed";
      else if (a.hunger >= 85) a.feedingStatus = "Starving!";
      else if (a.hunger >= 60) a.feedingStatus = "Hungry";
      else if (a.hunger >= 35) a.feedingStatus = "Needs Food";
      else a.feedingStatus = "Satisfied";

      if (a.health < 28 || a.hunger >= 90 || hab.emergency) a.statusColor = "red";
      else if (a.health < 52 || a.hunger >= 72 || hab.cleanliness < 35) a.statusColor = "orange";
      else if (a.health < 75 || a.hunger >= 52 || hab.cleanliness < 60) a.statusColor = "yellow";
      else a.statusColor = "green";
    }
  }

  function updateVisitors(dt) {
    game.visitorSpawnTimer -= dt;
    if (game.visitorSpawnTimer <= 0 && game.visitors.length < game.level.maxVisitors) {
      game.visitorSpawnTimer = game.level.visitorSpawnRate;
      spawnVisitor(false);
    }

    for (let i = game.visitors.length - 1; i >= 0; i--) {
      const v = game.visitors[i];
      v.life += dt;
      if (v.boostTimer > 0) v.boostTimer = Math.max(0, v.boostTimer - dt);

      const target = getNode(v.targetNode);
      if (!target) {
        game.visitors.splice(i, 1);
        continue;
      }

      // Check if blocked by a moving obstacle near visitor's forward path
      let blocked = false;
      for (const b of game.blockers) {
        if (dist(v.x, v.y, b.x, b.y) < b.r + 22) {
          blocked = true;
          break;
        }
      }

      if (blocked && v.boostTimer <= 0) {
        v.stalledTimer += dt;
      } else {
        v.stalledTimer = Math.max(0, v.stalledTimer - dt * 2);
        const dx = target.x - v.x;
        const dy = target.y - v.y;
        const d = Math.hypot(dx, dy);
        const spd = v.boostTimer > 0 ? v.speed * 1.85 : v.speed;
        if (d <= 8) {
          if (target.type === "exit" && v.life > 10) {
            game.visitors.splice(i, 1);
            continue;
          }
          const next = pickNextNode(target.id, v.prevNode);
          v.prevNode = target.id;
          v.targetNode = next || target.id;
        } else {
          v.x += (dx / d) * spd * dt;
          v.y += (dy / d) * spd * dt;
        }
      }
    }

    // Crowd congestion detection at pathway nodes
    const congested = new Set();
    let maxCluster = 0;
    for (const n of game.network.nodes) {
      const count = countVisitorsNearNode(n.id);
      if (count > maxCluster) maxCluster = count;
      if (count >= game.level.crowdCongestionThreshold) {
        congested.add(n.id);
      }
    }
    game.congestedNodes = congested;

    if (congested.size > 0 || game.visitors.length > game.level.maxCrowdAllowed) {
      game.overcrowdingMeter = clamp(game.overcrowdingMeter + (congested.size * 5.2 + 2.5) * dt, 0, 100);
    } else {
      game.overcrowdingMeter = clamp(game.overcrowdingMeter - 4.5 * dt, 0, 100);
    }

    // Visitor satisfaction reflects animal happiness, habitat cleanliness, and crowd flow
    const avgHappy = game.animals.reduce((s, a) => s + a.happiness, 0) / Math.max(1, game.animals.length);
    const avgClean = game.habitats.reduce((s, h) => s + h.cleanliness, 0) / Math.max(1, game.habitats.length);
    const targetSat = clamp(avgHappy * 0.5 + avgClean * 0.35 + (100 - game.overcrowdingMeter) * 0.25, 0, 100);
    game.visitorSatisfaction += (targetSat - game.visitorSatisfaction) * Math.min(1, dt * 0.9);
  }

  function updateStaffWorkers(dt) {
    Object.keys(game.staff.cooldowns).forEach((k) => {
      if (game.staff.cooldowns[k] > 0) game.staff.cooldowns[k] = Math.max(0, game.staff.cooldowns[k] - dt);
    });

    for (let i = game.staff.activeWorkers.length - 1; i >= 0; i--) {
      const w = game.staff.activeWorkers[i];
      const dx = w.tx - w.x;
      const dy = w.ty - w.y;
      const d = Math.hypot(dx, dy);
      if (d < 14) {
        // Perform staff job
        if (w.role === "feeder") {
          const a = game.animals.find((an) => an.id === w.targetId);
          if (a) {
            a.hunger = Math.max(0, a.hunger - 55);
            a.health = Math.min(100, a.health + 15);
            a.happiness = Math.min(100, a.happiness + 20);
            a.recentlyFedTimer = 8;
            game.stats.feedsDone += 1;
            game.score += 90;
            SoundFX.feed();
            spawnParticles(a.x, a.y, "#fde047", 10);
            spawnFloatingText(a.x, a.y - 24, `Staff fed ${a.name}!`, "#fde047");
          }
        } else if (w.role === "cleaner") {
          const h = getHabitat(w.targetId);
          if (h) {
            if (h.emergency) {
              h.emergency = null;
              h.safety = 100;
              game.stats.emergenciesFixed += 1;
            }
            h.cleanliness = Math.min(100, h.cleanliness + 45);
            h.wasteSpots = generateWasteSpots(h, h.cleanliness);
            game.stats.cleansDone += 1;
            game.score += 80;
            SoundFX.clean();
            spawnParticles(w.tx, w.ty, "#38bdf8", 10);
            spawnFloatingText(w.tx, w.ty - 20, `Staff cleaned ${h.name}!`, "#38bdf8");
          }
        } else if (w.role === "guide") {
          game.overcrowdingMeter = Math.max(0, game.overcrowdingMeter - 45);
          game.visitorSatisfaction = Math.min(100, game.visitorSatisfaction + 12);
          game.visitors.forEach((v) => { v.boostTimer = 5.5; v.stalledTimer = 0; });
          game.stats.guidesDone += 1;
          game.score += 75;
          SoundFX.guide();
          spawnParticles(w.tx, w.ty, "#4ade80", 12);
          spawnFloatingText(w.tx, w.ty - 22, "Crowds Cleared!", "#4ade80");
        }
        game.staff.activeWorkers.splice(i, 1);
      } else {
        w.x += (dx / d) * w.speed * dt;
        w.y += (dy / d) * w.speed * dt;
      }
    }
  }

  function updateParticles(dt) {
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const pt = game.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
      if (pt.life <= 0) game.particles.splice(i, 1);
    }
    for (let i = game.floatingTexts.length - 1; i >= 0; i--) {
      const ft = game.floatingTexts[i];
      ft.y -= 28 * dt;
      ft.life -= dt;
      if (ft.life <= 0) game.floatingTexts.splice(i, 1);
    }
  }

  function spawnParticles(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 30 + Math.random() * 75;
      game.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        color,
        life: 0.45 + Math.random() * 0.35
      });
    }
  }

  function spawnFloatingText(x, y, text, color = "#fff") {
    game.floatingTexts.push({ x, y, text, color, life: 1.5 });
  }

  // ==================== WIN & LOSE EVALUATION ====================
  function checkFoodExhaustion() {
    if (!game || game.level.foodReplenish) return false;
    const tasksLeft = Math.max(0, game.level.requiredFeeds - game.stats.feedsDone);
    if (tasksLeft <= 0) return false;

    // Total usable food remaining across all species present
    let totalAvailable = 0;
    for (const fs of game.foodStations) {
      totalAvailable += fs.stock + (game.player.backpack[fs.foodId] || 0);
    }
    if (totalAvailable < tasksLeft) {
      triggerGameOver("Food resources exhausted before essential feeding tasks could be completed!");
      return true;
    }
    return false;
  }

  function checkLoseConditions() {
    // 1. Critical animal health
    const deadAnimal = game.animals.find((a) => a.health <= 0);
    if (deadAnimal) {
      triggerGameOver(`${deadAnimal.name} the ${SPECIES[deadAnimal.species].label} suffered critical health failure!`);
      return true;
    }

    // 2. Severe habitat deterioration
    const ruinedHab = game.habitats.find((h) => (h.cleanliness + h.safety) / 2 <= 10 || h.cleanliness <= 2);
    if (ruinedHab) {
      triggerGameOver(`Severe habitat deterioration in ${ruinedHab.name}!`);
      return true;
    }

    // 3. Visitor overcrowding beyond allowed limit
    if (game.overcrowdingMeter >= 100) {
      triggerGameOver("Visitor overcrowding exceeded the zoo's allowed safety limit!");
      return true;
    }

    // 4. Food exhausted before essential feeding tasks
    if (checkFoodExhaustion()) return true;

    return false;
  }

  function checkWinCondition() {
    const tasks = getActiveTasks();
    if (!tasks.every((t) => t.cur >= t.req)) return;

    const avgHealth = game.animals.reduce((s, a) => s + a.health, 0) / game.animals.length;
    const avgHab = game.habitats.reduce((s, h) => s + (h.cleanliness + h.safety) / 2, 0) / game.habitats.length;

    if (
      avgHealth >= game.level.minHealthAvg &&
      avgHab >= game.level.minHabitatAvg &&
      game.visitorSatisfaction >= game.level.minSatisfaction
    ) {
      triggerLevelWin(avgHealth, avgHab);
    }
  }

  function triggerLevelWin(avgHealth, avgHab) {
    game.state = "won";
    SoundFX.win();

    const timeBonus = game.timeLeft ? Math.round(game.timeLeft * 6) : 200;
    const effBonus = Math.max(0, 150 - game.stats.wrongFeeds * 50);
    const finalScore = game.score + timeBonus + effBonus;
    game.score = finalScore;

    // Persist unlock & best score
    saveData.completedLevels[game.level.id] = true;
    const prevBest = saveData.bestScores[game.level.id] || 0;
    if (finalScore > prevBest) saveData.bestScores[game.level.id] = finalScore;
    if (game.level.id < 4 && saveData.unlockedLevel < game.level.id + 1) {
      saveData.unlockedLevel = game.level.id + 1;
    }
    writeSave(saveData);

    if (game.level.id === 4) {
      // Final Victory Screen after completing all 4 levels!
      const totalAll = [1, 2, 3, 4].reduce((s, id) => s + (saveData.bestScores[id] || 0), 0);
      const grade = totalAll >= 6500 ? "S (Legendary)" : totalAll >= 4800 ? "A (Master)" : "B (Certified)";
      $("victory-stats").innerHTML = `
        <div class="stat-tile"><span>Level 4 Score</span><strong>${finalScore}</strong></div>
        <div class="stat-tile"><span>Total Zoo Score</span><strong>${totalAll}</strong></div>
        <div class="stat-tile"><span>Overall Rating</span><strong>${grade}</strong></div>
        <div class="stat-tile"><span>Visitor Satisfaction</span><strong>${Math.round(game.visitorSatisfaction)}%</strong></div>
      `;
      modals.victory.classList.remove("hidden");
      return;
    }

    $("lc-title").textContent = `Level ${game.level.id}: ${game.level.name} Cleared!`;
    $("lc-message").textContent = `All animals cared for, habitats clean, and visitor flow smooth! Level ${game.level.id + 1} is now unlocked.`;
    $("lc-stats").innerHTML = `
      <div class="stat-tile"><span>Final Score</span><strong>${finalScore}</strong></div>
      <div class="stat-tile"><span>Time + Efficiency Bonus</span><strong>+${timeBonus + effBonus}</strong></div>
      <div class="stat-tile"><span>Avg Animal Health</span><strong>${Math.round(avgHealth)}%</strong></div>
      <div class="stat-tile"><span>Habitat Condition</span><strong>${Math.round(avgHab)}%</strong></div>
      <div class="stat-tile"><span>Visitor Satisfaction</span><strong>${Math.round(game.visitorSatisfaction)}%</strong></div>
      <div class="stat-tile"><span>Best Score</span><strong>${saveData.bestScores[game.level.id]}</strong></div>
    `;
    modals.levelComplete.classList.remove("hidden");
  }

  function triggerGameOver(reason) {
    game.state = "lost";
    SoundFX.lose();

    const avgHealth = Math.round(game.animals.reduce((s, a) => s + a.health, 0) / game.animals.length);
    const avgHab = Math.round(game.habitats.reduce((s, h) => s + (h.cleanliness + h.safety) / 2, 0) / game.habitats.length);

    $("go-reason").textContent = reason;
    $("go-stats").innerHTML = `
      <div class="stat-tile"><span>Final Score</span><strong>${game.score}</strong></div>
      <div class="stat-tile"><span>Avg Animal Health</span><strong>${avgHealth}%</strong></div>
      <div class="stat-tile"><span>Habitat Condition</span><strong>${avgHab}%</strong></div>
      <div class="stat-tile"><span>Visitor Satisfaction</span><strong>${Math.round(game.visitorSatisfaction)}%</strong></div>
    `;
    modals.gameOver.classList.remove("hidden");
  }

  // ==================== CANVAS RENDERER (CARTOON 2D) ====================
  function render() {
    if (!game) return;
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    drawBackgroundGrass();
    drawPathways();
    drawDecorations();
    drawStations();
    drawHabitats();
    drawPathwayGates();
    drawVisitors();
    drawAnimals();
    drawBlockers();
    drawStaffWorkers();
    drawPlayer();
    drawParticlesAndTexts();
  }

  function drawBackgroundGrass() {
    const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
    grad.addColorStop(0, "#4ea854");
    grad.addColorStop(1, "#358541");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Subtle mowed turf stripes & flower patches
    ctx.fillStyle = "rgba(255,255,255,0.04)";
    for (let x = 0; x < CANVAS_W; x += 80) {
      ctx.fillRect(x, 0, 40, CANVAS_H);
    }

    // Perimeter wooden zoo border
    ctx.strokeStyle = "#5c3a21";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, CANVAS_W - 10, CANVAS_H - 10);

    // Decorative flowers
    const flowerPts = [[60, 40], [160, 35], [560, 28], [970, 35], [1065, 625], [150, 640]];
    flowerPts.forEach(([fx, fy], idx) => {
      ctx.fillStyle = idx % 2 === 0 ? "#fde047" : "#f472b6";
      ctx.beginPath(); ctx.arc(fx, fy, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(fx + 10, fy + 5, 3.5, 0, Math.PI * 2); ctx.fill();
    });
  }

  function drawPathways() {
    // Draw cobblestone roads along edges
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Outer border of path
    ctx.strokeStyle = "#927651";
    ctx.lineWidth = 44;
    ctx.beginPath();
    game.network.edges.forEach(([aId, bId]) => {
      const a = getNode(aId), b = getNode(bId);
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    });
    ctx.stroke();

    // Inner stone surface
    ctx.strokeStyle = "#e7d7b9";
    ctx.lineWidth = 34;
    ctx.beginPath();
    game.network.edges.forEach(([aId, bId]) => {
      const a = getNode(aId), b = getNode(bId);
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    });
    ctx.stroke();

    // Dashed centerline
    ctx.save();
    ctx.setLineDash([10, 12]);
    ctx.strokeStyle = "rgba(120, 90, 50, 0.3)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    game.network.edges.forEach(([aId, bId]) => {
      const a = getNode(aId), b = getNode(bId);
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    });
    ctx.stroke();
    ctx.restore();

    // Draw Entrance & Exit arches
    game.network.nodes.forEach((n) => {
      if (n.type === "entrance" || n.type === "exit") {
        const isEnt = n.type === "entrance";
        ctx.fillStyle = isEnt ? "#15803d" : "#b45309";
        roundRect(ctx, n.x - 26, n.y - 22, 52, 44, 8, true, true, "#fef08a", 2);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(isEnt ? "ENTRY" : "EXIT", n.x, n.y + 4);
      }
    });
  }

  function drawPathwayGates() {
    game.network.nodes.forEach((n) => {
      if (game.congestedNodes.has(n.id)) {
        const pulse = 36 + Math.sin(game.elapsed * 8) * 6;
        ctx.fillStyle = "rgba(239, 68, 68, 0.28)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ef4444";
        ctx.font = "bold 11px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("CROWDED!", n.x, n.y - 28);
      }

      if (n.type === "gate") {
        ctx.fillStyle = n.altMode === 0 ? "#0284c7" : "#ca8a04";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#fff";
        ctx.stroke();

        ctx.fillStyle = "#fff";
        ctx.font = "bold 13px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(n.altMode === 0 ? "↱" : "↴", n.x, n.y + 4);

        ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
        roundRect(ctx, n.x - 42, n.y + 18, 84, 15, 5, true, false);
        ctx.fillStyle = "#fef08a";
        ctx.font = "bold 9px sans-serif";
        ctx.fillText(n.options[n.altMode], n.x, n.y + 29);
      }
    });
  }

  function drawDecorations() {
    for (const d of game.decorations) {
      if (d.type === "pond") {
        ctx.fillStyle = "#78716c";
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, d.rx + 5, d.ry + 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, d.rx, d.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(d.x - 10, d.y - 6, d.rx * 0.45, d.ry * 0.35, 0, 0, Math.PI);
        ctx.stroke();
      } else if (d.type === "tree") {
        ctx.fillStyle = "rgba(0,0,0,0.18)";
        ctx.beginPath(); ctx.ellipse(d.x + 4, d.y + 16, 20, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#78350f";
        ctx.fillRect(d.x - 5, d.y, 10, 18);
        ctx.fillStyle = "#15803d";
        ctx.beginPath(); ctx.arc(d.x, d.y - 8, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#22c55e";
        ctx.beginPath(); ctx.arc(d.x - 6, d.y - 13, 14, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  function drawStations() {
    // Food Storage Backdrop Label
    if (game.foodStations.length) {
      const minX = Math.min(...game.foodStations.map((s) => s.x)) - 34;
      const minY = Math.min(...game.foodStations.map((s) => s.y)) - 38;
      const maxX = Math.max(...game.foodStations.map((s) => s.x)) + 34;
      const maxY = Math.max(...game.foodStations.map((s) => s.y)) + 36;
      roundRect(ctx, minX, minY, maxX - minX, maxY - minY, 14, true, true, "#fde047", 2, "rgba(120, 53, 15, 0.72)");
      ctx.fillStyle = "#fef08a";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("FOOD STORAGE", (minX + maxX) / 2, minY + 14);
    }

    for (const s of game.foodStations) {
      const f = FOODS[s.foodId];
      ctx.fillStyle = s.stock > 0 ? "#fef3c7" : "#475569";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = f.color;
      ctx.stroke();

      ctx.font = "18px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(f.emoji, s.x, s.y - 2);

      // Stock pill
      ctx.fillStyle = s.stock > 0 ? "#0f172a" : "#991b1b";
      roundRect(ctx, s.x - 22, s.y + 13, 44, 15, 6, true, false);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 10px sans-serif";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(`${f.name.slice(0, 4)}:${s.stock}`, s.x, s.y + 24);
    }

    // Cleaning Supply Shed
    const cs = game.cleaningStation;
    roundRect(ctx, cs.x - 32, cs.y - 28, 64, 56, 12, true, true, "#38bdf8", 2.5, "#0c4a6e");
    ctx.font = "20px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🧹", cs.x, cs.y - 2);
    ctx.fillStyle = "#e0f2fe";
    ctx.font = "bold 9.5px sans-serif";
    ctx.fillText(`SUPPLIES (${cs.refillsLeft > 10 ? "∞" : cs.refillsLeft})`, cs.x, cs.y + 19);
  }

  function drawHabitats() {
    for (const h of game.habitats) {
      const sp = SPECIES[h.species];
      const isSelected = game.selection && game.selection.type === "habitat" && game.selection.id === h.id;

      // Ground
      roundRect(ctx, h.x, h.y, h.w, h.h, 16, true, true, isSelected ? "#facc15" : "#78350f", isSelected ? 4 : 5, sp.theme);

      // Penguin icy water or regular water pond inside habitat
      ctx.fillStyle = h.species === "penguin" ? "#38bdf8" : "#60a5fa";
      ctx.beginPath();
      ctx.ellipse(h.x + h.w - 42, h.y + h.h - 32, 26, 16, 0, 0, Math.PI * 2);
      ctx.fill();

      // Feeding Trough
      roundRect(ctx, h.x + 14, h.y + h.h - 34, 42, 16, 5, true, true, "#78350f", 2, "#b45309");

      // Waste spots
      h.wasteSpots.forEach((w) => {
        ctx.fillStyle = w.kind === "mud" ? "#713f12" : "#cbd5e1";
        ctx.beginPath();
        ctx.ellipse(h.x + w.ox, h.y + w.oy, 9, 6, 0.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Header bar on habitat
      roundRect(ctx, h.x + 10, h.y - 12, h.w - 20, 22, 8, true, true, "#1e293b", 1.5, "#0f172a");
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(h.name, h.x + 18, h.y + 3);

      // Cleanliness badge
      const cleanColor = h.cleanliness >= 65 ? "#4ade80" : h.cleanliness >= 40 ? "#facc15" : "#ef4444";
      ctx.fillStyle = cleanColor;
      ctx.textAlign = "right";
      ctx.fillText(`🧹${Math.round(h.cleanliness)}%`, h.x + h.w - 18, h.y + 3);

      // Emergency flashing banner
      if (h.emergency) {
        const alpha = 0.45 + 0.35 * Math.sin(game.elapsed * 9);
        ctx.strokeStyle = `rgba(239, 68, 68, ${alpha + 0.2})`;
        ctx.lineWidth = 4;
        ctx.strokeRect(h.x - 3, h.y - 3, h.w + 6, h.h + 6);

        roundRect(ctx, h.x + h.w / 2 - 70, h.y + h.h / 2 - 14, 140, 26, 8, true, false, null, 0, "#dc2626");
        ctx.fillStyle = "#fff";
        ctx.font = "bold 11px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`⚠ ${h.emergency.label}`, h.x + h.w / 2, h.y + h.h / 2 + 3);
      }
    }
  }

  function drawAnimals() {
    for (const a of game.animals) {
      const sp = SPECIES[a.species];
      const bob = Math.sin(a.bobPhase) * 2.2;
      const isSelected = game.selection && game.selection.type === "animal" && game.selection.id === a.id;

      ctx.save();
      ctx.translate(a.x, a.y + bob);

      // Selection ring
      if (isSelected) {
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, sp.size + 8, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Shadow
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.beginPath();
      ctx.ellipse(0, sp.size * 0.72, sp.size * 0.8, sp.size * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw expressive cartoon sprite per species
      drawSpeciesSprite(a.species, sp, a.dir);
      ctx.restore();

      // Status Color Dot + Mini Health/Hunger Bar above animal
      const statusHex = { green: "#22c55e", yellow: "#eab308", orange: "#f97316", red: "#ef4444" }[a.statusColor];
      roundRect(ctx, a.x - 30, a.y - sp.size - 24, 60, 16, 6, true, true, statusHex, 2, "rgba(15, 23, 42, 0.88)");
      ctx.fillStyle = statusHex;
      ctx.beginPath(); ctx.arc(a.x - 20, a.y - sp.size - 16, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = "bold 9.5px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(a.name, a.x - 13, a.y - sp.size - 13);

      // Hunger thought bubble when hungry!
      if (a.hunger >= 35) {
        roundRect(ctx, a.x + sp.size - 4, a.y - sp.size - 18, 24, 22, 8, true, true, statusHex, 1.5, "#fff");
        ctx.font = "13px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(FOODS[a.foodPreference].emoji, a.x + sp.size + 8, a.y - sp.size - 3);
      }
    }
  }

  function drawSpeciesSprite(species, sp, dir) {
    ctx.save();
    ctx.scale(dir, 1);
    const r = sp.size;

    if (species === "lion") {
      // Mane
      ctx.fillStyle = sp.accent;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      // Face
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath(); ctx.arc(2, 1, r * 0.68, 0, Math.PI * 2); ctx.fill();
      // Ears
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.arc(-9, -12, 5, 0, Math.PI * 2); ctx.arc(11, -12, 5, 0, Math.PI * 2); ctx.fill();
    } else if (species === "elephant") {
      ctx.fillStyle = sp.accent;
      ctx.beginPath(); ctx.ellipse(-15, -2, 9, 14, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(15, -2, 9, 14, 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = sp.body;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2); ctx.fill();
      // Trunk
      ctx.strokeStyle = sp.body;
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(4, 6); ctx.quadraticCurveTo(14, 15, 8, 22); ctx.stroke();
    } else if (species === "zebra") {
      ctx.fillStyle = sp.body;
      ctx.beginPath(); ctx.ellipse(0, 2, r * 0.9, r * 0.72, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = sp.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-10, -8); ctx.lineTo(-6, 8);
      ctx.moveTo(-2, -10); ctx.lineTo(1, 9);
      ctx.moveTo(6, -8); ctx.lineTo(9, 8);
      ctx.stroke();
    } else if (species === "giraffe") {
      // Long neck & spotted head
      ctx.fillStyle = sp.body;
      roundRect(ctx, -7, -22, 14, 28, 6, true, false);
      ctx.beginPath(); ctx.arc(2, -16, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = sp.accent;
      ctx.beginPath(); ctx.arc(-2, -4, 3.5, 0, Math.PI * 2); ctx.arc(4, 5, 3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = sp.accent; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-2, -26); ctx.lineTo(-4, -33); ctx.moveTo(5, -26); ctx.lineTo(7, -33); ctx.stroke();
    } else if (species === "monkey") {
      ctx.fillStyle = "#d97706";
      ctx.beginPath(); ctx.arc(-14, -2, 6, 0, Math.PI * 2); ctx.arc(14, -2, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = sp.body;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = sp.accent;
      ctx.beginPath(); ctx.ellipse(0, 4, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
    } else if (species === "deer") {
      ctx.strokeStyle = "#78350f"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-5, -13); ctx.lineTo(-10, -24); ctx.moveTo(5, -13); ctx.lineTo(10, -24); ctx.stroke();
      ctx.fillStyle = sp.body;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = sp.accent;
      ctx.beginPath(); ctx.arc(5, 5, 6, 0, Math.PI * 2); ctx.fill();
    } else if (species === "bear") {
      ctx.fillStyle = sp.body;
      ctx.beginPath(); ctx.arc(-13, -13, 6, 0, Math.PI * 2); ctx.arc(13, -13, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = sp.accent;
      ctx.beginPath(); ctx.ellipse(2, 5, 9, 7, 0, 0, Math.PI * 2); ctx.fill();
    } else if (species === "penguin") {
      ctx.fillStyle = sp.body;
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.82, r, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = sp.accent;
      ctx.beginPath(); ctx.ellipse(2, 3, r * 0.52, r * 0.68, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f97316";
      ctx.beginPath(); ctx.moveTo(4, -2); ctx.lineTo(14, 1); ctx.lineTo(4, 4); ctx.closePath(); ctx.fill();
    }

    // Cute eyes (shared)
    const eyeY = species === "giraffe" ? -18 : -4;
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(0, eyeY, 2.2, 0, Math.PI * 2);
    ctx.arc(7, eyeY, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawVisitors() {
    for (const v of game.visitors) {
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.beginPath(); ctx.ellipse(v.x, v.y + 10, 8, 4, 0, 0, Math.PI * 2); ctx.fill();

      // Body
      ctx.fillStyle = v.shirt;
      ctx.beginPath(); ctx.arc(v.x, v.y + 2, 8, 0, Math.PI * 2); ctx.fill();
      // Head
      ctx.fillStyle = "#fde68a";
      ctx.beginPath(); ctx.arc(v.x, v.y - 7, 5.5, 0, Math.PI * 2); ctx.fill();

      if (v.stalledTimer > 1.2) {
        ctx.fillStyle = "#ef4444";
        ctx.font = "bold 11px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("!", v.x, v.y - 15);
      }
    }
  }

  function drawBlockers() {
    for (const b of game.blockers) {
      ctx.save();
      ctx.translate(b.x, b.y);
      roundRect(ctx, -20, -14, 40, 28, 8, true, true, "#fff", 2, b.color);
      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.arc(-11, 14, 5, 0, Math.PI * 2); ctx.arc(11, 14, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("CART", 0, 4);
      ctx.restore();
    }
  }

  function drawStaffWorkers() {
    for (const w of game.staff.activeWorkers) {
      ctx.fillStyle = w.color;
      ctx.beginPath(); ctx.arc(w.x, w.y, 12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 9px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(w.label, w.x, w.y - 16);
    }
  }

  function drawPlayer() {
    const p = game.player;

    // Click-to-move destination indicator
    if (p.moveTarget) {
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.moveTarget.x, p.moveTarget.y, 10 + Math.sin(game.elapsed * 8) * 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(p.x, p.y);
    if (p.stunTimer > 0 && Math.floor(game.elapsed * 14) % 2 === 0) {
      ctx.globalAlpha = 0.55;
    }

    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath(); ctx.ellipse(0, 14, 14, 6, 0, 0, Math.PI * 2); ctx.fill();

    // Keeper uniform
    ctx.fillStyle = "#16a34a";
    ctx.beginPath(); ctx.arc(0, 2, 14, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#fef08a";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Head + Safari Hat
    ctx.fillStyle = "#fed7aa";
    ctx.beginPath(); ctx.arc(0, -6, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#d97706";
    ctx.beginPath(); ctx.ellipse(0, -11, 13, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -13, 7, Math.PI, 0); ctx.fill();

    // Held food badge
    if (p.activeFood && (p.backpack[p.activeFood] || 0) > 0) {
      ctx.font = "14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(FOODS[p.activeFood].emoji, 14, -10);
    }
    ctx.restore();
  }

  function drawParticlesAndTexts() {
    for (const pt of game.particles) {
      ctx.globalAlpha = clamp(pt.life * 2, 0, 1);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (const ft of game.floatingTexts) {
      ctx.globalAlpha = clamp(ft.life, 0, 1);
      ctx.font = "bold 13px sans-serif";
      ctx.textAlign = "center";
      ctx.strokeStyle = "rgba(0,0,0,0.8)";
      ctx.lineWidth = 3;
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;
  }

  function roundRect(c, x, y, w, h, r, fill, stroke, strokeColor = "#000", lineW = 1, fillColor = null) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    if (fill) {
      if (fillColor) c.fillStyle = fillColor;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = strokeColor;
      c.lineWidth = lineW;
      c.stroke();
    }
  }

  // ==================== HUD & INSPECTOR UPDATER ====================
  function barColorClass(val, invert = false) {
    const v = invert ? 100 - val : val;
    if (v >= 70) return "green";
    if (v >= 45) return "yellow";
    if (v >= 25) return "orange";
    return "red";
  }

  function updateAllHUD() {
    if (!game) return;
    const l = game.level;
    $("hud-level-badge").textContent = `LVL ${l.id}`;
    $("hud-level-name").textContent = l.name;
    $("hud-difficulty").textContent = l.difficulty;
    $("hud-score").textContent = game.score;

    const timerBox = $("hud-timer-box");
    if (game.timeLeft === null) {
      $("hud-timer").textContent = "No Limit";
      timerBox.classList.remove("timer-danger");
    } else {
      const s = Math.ceil(game.timeLeft);
      const mm = Math.floor(s / 60);
      const ss = String(s % 60).padStart(2, "0");
      $("hud-timer").textContent = `${mm}:${ss}`;
      timerBox.classList.toggle("timer-danger", s <= 25);
    }

    const avgHealth = Math.round(game.animals.reduce((s, a) => s + a.health, 0) / game.animals.length);
    const avgHunger = Math.round(game.animals.reduce((s, a) => s + a.hunger, 0) / game.animals.length);
    const avgClean = Math.round(game.habitats.reduce((s, h) => s + h.cleanliness, 0) / game.habitats.length);
    const sat = Math.round(game.visitorSatisfaction);

    $("hud-health-val").textContent = `${avgHealth}%`;
    $("hud-health-bar").style.width = `${avgHealth}%`;
    $("hud-health-bar").className = `bar-fill ${barColorClass(avgHealth)}`;

    $("hud-hunger-val").textContent = `${avgHunger}%`;
    $("hud-hunger-bar").style.width = `${avgHunger}%`;
    $("hud-hunger-bar").className = `bar-fill ${barColorClass(avgHunger, true)}`;

    $("hud-clean-val").textContent = `${avgClean}%`;
    $("hud-clean-bar").style.width = `${avgClean}%`;
    $("hud-clean-bar").className = `bar-fill ${barColorClass(avgClean)}`;

    $("hud-sat-val").textContent = `${sat}%`;
    $("hud-visitors-count").textContent = game.visitors.length;
    $("hud-sat-bar").style.width = `${sat}%`;
    $("hud-sat-bar").className = `bar-fill ${barColorClass(sat)}`;

    const tasks = getActiveTasks();
    const totalReq = tasks.reduce((s, t) => s + t.req, 0);
    const totalCur = tasks.reduce((s, t) => s + t.cur, 0);
    const pct = Math.round((totalCur / Math.max(1, totalReq)) * 100);
    $("hud-progress-val").textContent = `${pct}%`;
    $("hud-progress-bar").style.width = `${pct}%`;

    // Tutorial banner
    const tutBanner = $("tutorial-banner");
    if (game.level.id === 1 && game.tutorialStep >= 0) {
      tutBanner.classList.remove("hidden");
      $("tutorial-text").textContent = TUTORIAL_STEPS[game.tutorialStep];
    } else {
      tutBanner.classList.add("hidden");
    }

    updateSidePanel(tasks);
  }

  function updateSidePanel(tasksArg = null) {
    if (!game) return;

    // Backpack slots
    const grid = $("backpack-slots");
    const carried = totalCarried();
    $("carry-count-label").textContent = `${carried} / ${game.player.carryCapacity}`;

    const foodKeys = Object.keys(game.player.backpack);
    grid.innerHTML = foodKeys.map((fid) => {
      const f = FOODS[fid];
      const qty = game.player.backpack[fid] || 0;
      const active = game.player.activeFood === fid ? "active" : "";
      const empty = qty === 0 ? "empty" : "";
      return `<button class="food-slot ${active} ${empty}" data-food="${fid}">
        <span class="f-emoji">${f.emoji}</span>
        <span class="f-name">${f.name}</span>
        <span class="f-qty">×${qty}</span>
      </button>`;
    }).join("");

    grid.querySelectorAll(".food-slot").forEach((btn) => {
      btn.addEventListener("click", () => selectFoodSlot(btn.dataset.food));
    });

    $("hud-cleaning-supplies").textContent = game.player.cleaningSupplies;
    $("hud-staff-charges").textContent = game.staff.charges;

    // Staff buttons
    const staffDisabled = game.level.staffCharges <= 0 || game.staff.charges <= 0;
    $("btn-staff-feeder").disabled = staffDisabled || game.staff.cooldowns.feeder > 0;
    $("btn-staff-cleaner").disabled = staffDisabled || game.staff.cooldowns.cleaner > 0;
    $("btn-staff-guide").disabled = staffDisabled || game.staff.cooldowns.guide > 0;
    $("staff-status-label").textContent = game.level.staffCharges <= 0
      ? "Unlocks Lvl 2"
      : `${game.staff.charges} left`;

    // Inspector
    const body = $("inspector-body");
    const badge = $("inspector-status-badge");
    if (game.selection?.type === "animal") {
      const a = game.animals.find((an) => an.id === game.selection.id);
      if (a) {
        const hab = getHabitat(a.habitatId);
        const f = FOODS[a.foodPreference];
        badge.textContent = a.feedingStatus;
        badge.className = `status-pill ${a.statusColor}`;
        body.innerHTML = `
          <div class="insp-row"><strong>${a.name} (${SPECIES[a.species].label})</strong><span>Eats: <b>${f.emoji} ${f.name}</b></span></div>
          <div class="insp-bars">
            <div>❤️ Health: <b>${Math.round(a.health)}%</b></div>
            <div>🍖 Hunger: <b>${Math.round(a.hunger)}%</b></div>
            <div>😊 Happy: <b>${Math.round(a.happiness)}%</b></div>
            <div>🏡 Habitat: <b>${Math.round(hab.cleanliness)}%</b></div>
          </div>
          <div class="insp-actions">
            <button class="btn-sm amber" id="insp-btn-feed">Feed (F)</button>
            <button class="btn-sm blue" id="insp-btn-clean">Clean (C)</button>
          </div>
        `;
        $("insp-btn-feed").onclick = () => walkAndAct(a.x, a.y, () => feedAnimal(a));
        $("insp-btn-clean").onclick = () => walkAndAct(hab.x + hab.w / 2, hab.y + hab.h / 2, () => cleanOrRepairHabitat(hab));
      }
    } else if (game.selection?.type === "habitat") {
      const h = getHabitat(game.selection.id);
      if (h) {
        badge.textContent = h.emergency ? "EMERGENCY" : `${Math.round(h.cleanliness)}% Clean`;
        badge.className = `status-pill ${h.emergency ? "red" : barColorClass(h.cleanliness)}`;
        body.innerHTML = `
          <div class="insp-row"><strong>${h.name}</strong><span>Cap: ${h.count}/${h.capacity}</span></div>
          <div class="insp-bars">
            <div>🧹 Clean: <b>${Math.round(h.cleanliness)}%</b></div>
            <div>🛡 Safety: <b>${Math.round(h.safety)}%</b></div>
            <div>🌿 Comfort: <b>${h.comfort}%</b></div>
            <div>🥣 Food: <b>${Math.round(h.foodAvailability)}%</b></div>
          </div>
          <div class="insp-actions">
            <button class="btn-sm blue" id="insp-btn-clean">${h.emergency ? "Repair Hazard" : "Clean Habitat (C)"}</button>
          </div>
        `;
        $("insp-btn-clean").onclick = () => walkAndAct(h.x + h.w / 2, h.y + h.h / 2, () => cleanOrRepairHabitat(h));
      }
    }

    // Active tasks
    const tasks = tasksArg || getActiveTasks();
    const doneCount = tasks.filter((t) => t.cur >= t.req).length;
    $("tasks-done-pill").textContent = `${doneCount}/${tasks.length}`;
    $("tasks-list").innerHTML = tasks.map((t) => `
      <li class="${t.cur >= t.req ? "done" : ""}">
        <span>${t.cur >= t.req ? "✔" : "•"} ${t.label}</span>
        <strong>${t.cur}/${t.req}</strong>
      </li>
    `).join("");
  }

  function walkAndAct(tx, ty, callback) {
    if (!game || game.state !== "playing") return;
    if (dist(game.player.x, game.player.y, tx, ty) < 88) {
      callback();
    } else {
      game.player.moveTarget = { x: tx, y: ty, onArrive: callback };
    }
  }

  function showToast(msg, type = "info") {
    const el = $("game-toast");
    el.textContent = msg;
    el.className = type === "danger" ? "danger" : type === "warn" ? "warn" : "";
    el.classList.remove("hidden");
    if (game) game.toastTimer = 3.2;
  }

  // ==================== MOUSE & CANVAS CLICK ====================
  canvas.addEventListener("click", (e) => {
    if (!game || game.state !== "playing") return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const scaleY = CANVAS_H / rect.height;
    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;

    // 1. Check pathway gates
    for (const n of game.network.nodes) {
      if (n.type === "gate" && dist(mx, my, n.x, n.y) <= 24) {
        togglePathwayGate(n);
        return;
      }
    }

    // 2. Check food stations
    for (const s of game.foodStations) {
      if (dist(mx, my, s.x, s.y) <= s.r + 8) {
        game.player.activeFood = s.foodId;
        updateSidePanel();
        if (dist(game.player.x, game.player.y, s.x, s.y) <= 68) collectFromStation(s);
        else game.player.moveTarget = { x: s.x, y: s.y, onArrive: () => collectFromStation(s) };
        return;
      }
    }

    // 3. Check cleaning supply shed
    const cs = game.cleaningStation;
    if (dist(mx, my, cs.x, cs.y) <= cs.r + 12) {
      if (dist(game.player.x, game.player.y, cs.x, cs.y) <= 68) refillCleaningSupplies();
      else game.player.moveTarget = { x: cs.x, y: cs.y, onArrive: () => refillCleaningSupplies() };
      return;
    }

    // 4. Check animals (inspect immediately!)
    for (const a of game.animals) {
      if (dist(mx, my, a.x, a.y) <= SPECIES[a.species].size + 14) {
        inspectAnimal(a);
        return;
      }
    }

    // 5. Check habitats (inspect & walk to clean/repair)
    for (const h of game.habitats) {
      if (mx >= h.x && mx <= h.x + h.w && my >= h.y && my <= h.y + h.h) {
        game.selection = { type: "habitat", id: h.id };
        updateSidePanel();
        if (h.emergency || h.cleanliness < 94) {
          if (distToRect(game.player.x, game.player.y, h) <= 65) cleanOrRepairHabitat(h);
          else {
            const edgeX = clamp(mx, h.x - 16, h.x + h.w + 16);
            const edgeY = my < h.y + h.h / 2 ? h.y - 20 : h.y + h.h + 20;
            game.player.moveTarget = { x: edgeX, y: edgeY, onArrive: () => cleanOrRepairHabitat(h) };
          }
        }
        return;
      }
    }

    // 6. Click congested crowd cluster to disperse & guide!
    for (const v of game.visitors) {
      if (dist(mx, my, v.x, v.y) <= 28) {
        game.visitors.forEach((vis) => {
          if (dist(mx, my, vis.x, vis.y) < 95) { vis.boostTimer = 4; vis.stalledTimer = 0; }
        });
        game.overcrowdingMeter = Math.max(0, game.overcrowdingMeter - 8);
        game.stats.guidesDone += 1;
        game.score += 25;
        SoundFX.guide();
        spawnParticles(mx, my, "#4ade80", 8);
        spawnFloatingText(mx, my - 16, "Crowd Guided!", "#4ade80");
        checkTutorialAdvance("guide");
        updateAllHUD();
        return;
      }
    }

    // 7. Otherwise walk player to clicked point
    game.player.moveTarget = { x: mx, y: my, onArrive: null };
  });

  // ==================== KEYBOARD & TOUCH INPUT ====================
  window.addEventListener("keydown", (e) => {
    keysDown.add(e.code);

    if (e.code === "Escape") {
      if (game && (game.state === "playing" || game.state === "paused")) {
        togglePause();
      }
      return;
    }

    if (!game || screens.gameplay.classList.contains("active") === false) return;

    if (e.code === "KeyR") {
      startLevel(game.level.id);
      return;
    }

    if (game.state !== "playing") return;

    if (e.code === "KeyE") handleActionKey("inspect");
    else if (e.code === "KeyF") handleActionKey("feed");
    else if (e.code === "KeyC") handleActionKey("clean");
    else if (e.code === "Space") {
      e.preventDefault();
      handleActionKey("space");
    } else if (e.code.startsWith("Digit")) {
      const idx = Number(e.code.replace("Digit", "")) - 1;
      const keys = Object.keys(game.player.backpack);
      if (idx >= 0 && idx < keys.length) selectFoodSlot(keys[idx]);
    }
  });

  window.addEventListener("keyup", (e) => {
    keysDown.delete(e.code);
  });

  function togglePause() {
    if (!game) return;
    if (game.state === "playing") {
      game.state = "paused";
      modals.pause.classList.remove("hidden");
    } else if (game.state === "paused") {
      game.state = "playing";
      modals.pause.classList.add("hidden");
    }
  }

  // Mobile on-screen controls binding
  document.querySelectorAll(".dpad-btn").forEach((btn) => {
    const dir = btn.dataset.dir;
    const set = (val) => (ev) => { ev.preventDefault(); touchDir[dir] = val; };
    btn.addEventListener("pointerdown", set(true));
    btn.addEventListener("pointerup", set(false));
    btn.addEventListener("pointerleave", set(false));
    btn.addEventListener("pointercancel", set(false));
  });

  document.querySelectorAll(".act-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleActionKey(btn.dataset.action));
  });

  if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
    $("touch-controls").classList.remove("hidden");
  }

  // ==================== MENUS & BUTTON WIRING ====================
  function renderMenuStats() {
    const completed = Object.keys(saveData.completedLevels).length;
    const totalScore = [1, 2, 3, 4].reduce((s, id) => s + (saveData.bestScores[id] || 0), 0);
    $("menu-progress-summary").innerHTML = `
      <div>Unlocked: <strong>${saveData.unlockedLevel} / 4</strong></div>
      <div>Cleared: <strong>${completed} / 4</strong></div>
      <div>Total Best: <strong>${totalScore}</strong></div>
    `;
  }

  function renderLevelSelect() {
    const grid = $("level-cards-grid");
    grid.innerHTML = LEVELS.map((lvl) => {
      const unlocked = lvl.id <= saveData.unlockedLevel;
      const best = saveData.bestScores[lvl.id] || 0;
      const cleared = !!saveData.completedLevels[lvl.id];
      return `
        <div class="level-card ${unlocked ? "unlocked" : "locked"}">
          <div>
            <div class="lvl-header">
              <span class="lvl-num">LEVEL ${lvl.id}</span>
              <span class="diff-pill ${lvl.diffClass}">${lvl.difficulty}</span>
            </div>
            <h3>${lvl.name}</h3>
            <p>${lvl.description}</p>
          </div>
          <div>
            <div class="lvl-meta">
              <span>${unlocked ? (cleared ? "✅ Cleared" : "🔓 Unlocked") : "🔒 Locked"}</span>
              <strong>Best: ${best}</strong>
            </div>
            <button class="btn ${unlocked ? "btn-primary" : "btn-outline"} start-lvl-btn"
              data-lvl="${lvl.id}" ${unlocked ? "" : "disabled"} style="width:100%;margin-top:8px;">
              ${unlocked ? (cleared ? "↻ Replay Level" : "▶ Play Level") : "🔒 Complete Prev Level"}
            </button>
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".start-lvl-btn").forEach((btn) => {
      btn.addEventListener("click", () => startLevel(Number(btn.dataset.lvl)));
    });
  }

  $("btn-play-now").addEventListener("click", () => startLevel(saveData.unlockedLevel));
  $("btn-level-select").addEventListener("click", () => { renderLevelSelect(); showScreen("levelSelect"); });
  $("btn-instructions").addEventListener("click", () => showScreen("instructions"));
  $("btn-inst-back").addEventListener("click", () => { renderMenuStats(); showScreen("menu"); });
  $("btn-ls-back").addEventListener("click", () => { renderMenuStats(); showScreen("menu"); });

  $("btn-toggle-touch").addEventListener("click", () => $("touch-controls").classList.toggle("hidden"));
  $("btn-toggle-sound").addEventListener("click", () => {
    const on = SoundFX.toggle();
    $("btn-toggle-sound").textContent = on ? "🔊" : "🔇";
  });
  $("btn-pause-hud").addEventListener("click", togglePause);
  $("btn-restart-hud").addEventListener("click", () => { if (game) startLevel(game.level.id); });

  $("btn-staff-feeder").addEventListener("click", () => dispatchStaff("feeder"));
  $("btn-staff-cleaner").addEventListener("click", () => dispatchStaff("cleaner"));
  $("btn-staff-guide").addEventListener("click", () => dispatchStaff("guide"));

  $("btn-resume").addEventListener("click", togglePause);
  $("btn-pause-restart").addEventListener("click", () => { if (game) startLevel(game.level.id); });
  $("btn-pause-menu").addEventListener("click", () => { game = null; renderMenuStats(); showScreen("menu"); });

  $("btn-next-level").addEventListener("click", () => {
    if (game && game.level.id < 4) startLevel(game.level.id + 1);
  });
  $("btn-lc-replay").addEventListener("click", () => { if (game) startLevel(game.level.id); });
  $("btn-lc-menu").addEventListener("click", () => { game = null; renderMenuStats(); showScreen("menu"); });

  $("btn-retry-level").addEventListener("click", () => { if (game) startLevel(game.level.id); });
  $("btn-go-levels").addEventListener("click", () => { game = null; renderLevelSelect(); showScreen("levelSelect"); });
  $("btn-go-menu").addEventListener("click", () => { game = null; renderMenuStats(); showScreen("menu"); });

  $("btn-vic-levels").addEventListener("click", () => { game = null; renderLevelSelect(); showScreen("levelSelect"); });
  $("btn-vic-menu").addEventListener("click", () => { game = null; renderMenuStats(); showScreen("menu"); });

  // ==================== MAIN ANIMATION LOOP ====================
  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    update(dt);
    render();
    rafId = requestAnimationFrame(loop);
  }

  // Expose minimal debug/test hook safely for automated verification if needed
  window.__ZOO_DEBUG__ = {
    getState: () => game,
    startLevel,
    LEVELS
  };

  renderMenuStats();
  rafId = requestAnimationFrame(loop);
})();
