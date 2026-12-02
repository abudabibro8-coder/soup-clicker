const SAVE_KEY = "soupClickerSave_v1";

const CLICK_UPGRADES = [
  { id: "spoon", name: "Ложка", bonus: 1, cost: 15, growth: 1.15 },
  { id: "fork", name: "Суповая вилка", bonus: 4, cost: 200, growth: 1.15 },
  { id: "ladle", name: "Половник", bonus: 15, cost: 1500, growth: 1.15 },
  { id: "whisk", name: "Магический венчик", bonus: 60, cost: 12000, growth: 1.15 },
  { id: "mega", name: "Ложка богов", bonus: 300, cost: 100000, growth: 1.15 },
  { id: "golden-ladle", name: "Золотой половник", bonus: 1500, cost: 900000, growth: 1.15 },
  { id: "supernova", name: "Сверхновая ложка", bonus: 8000, cost: 8000000, growth: 1.15 },
  { id: "blackhole", name: "Ложка чёрной дыры", bonus: 45000, cost: 70000000, growth: 1.15 },
  { id: "neutron", name: "Нейтронная ложка", bonus: 250000, cost: 500000000, growth: 1.15 },
  { id: "quantum", name: "Квантовая ложка", bonus: 1400000, cost: 4000000000, growth: 1.15 },
  { id: "annihilator", name: "Аннигилятор", bonus: 8000000, cost: 30000000000, growth: 1.15 },
  { id: "future-spoon", name: "Ложка из будущего", bonus: 50000000, cost: 250000000000, growth: 1.15 },
];

const AUTO_UPGRADES = [
  { id: "pot", name: "Кастрюля", bonus: 1, cost: 50, growth: 1.15 },
  { id: "chef", name: "Повар", bonus: 5, cost: 600, growth: 1.15 },
  { id: "plant", name: "Суповой завод", bonus: 25, cost: 5000, growth: 1.15 },
  { id: "farm", name: "Фабрика супов", bonus: 120, cost: 40000, growth: 1.15 },
  { id: "planet", name: "Планета-суп", bonus: 700, cost: 350000, growth: 1.15 },
  { id: "orbit", name: "Суповая орбита", bonus: 4000, cost: 3000000, growth: 1.15 },
  { id: "galaxy", name: "Галактика супа", bonus: 25000, cost: 25000000, growth: 1.15 },
  { id: "universe", name: "Вселенная супа", bonus: 150000, cost: 200000000, growth: 1.15 },
  { id: "multiverse", name: "Мультивселенная", bonus: 1000000, cost: 1500000000, growth: 1.15 },
  { id: "fountain", name: "Бесконечный котёл", bonus: 6000000, cost: 12000000000, growth: 1.15 },
  { id: "wormhole", name: "Червоточина", bonus: 40000000, cost: 100000000000, growth: 1.15 },
  { id: "rift", name: "Суповой разлом", bonus: 250000000, cost: 800000000000, growth: 1.15 },
];

const BACKGROUNDS = [
  { id: "kitchen", name: "Домашняя кухня", boost: 0, cost: 0, css: "bg-kitchen" },
  { id: "village", name: "Деревенская кухня", boost: 0.1, cost: 300, css: "bg-village" },
  { id: "night", name: "Ночной город", boost: 0.25, cost: 2000, css: "bg-night" },
  { id: "space", name: "Космос", boost: 0.5, cost: 15000, css: "bg-space" },
  { id: "volcano", name: "Вулкан", boost: 1, cost: 60000, css: "bg-volcano" },
  { id: "desert", name: "Пустыня", boost: 0.8, cost: 120000, css: "bg-desert" },
  { id: "ice", name: "Ледяная пустошь", boost: 1.5, cost: 250000, css: "bg-ice" },
  { id: "cyber", name: "Кибер-город", boost: 2.5, cost: 1000000, css: "bg-cyber" },
  { id: "paradise", name: "Мир супа", boost: 4, cost: 5000000, css: "bg-paradise" },
  { id: "dragonland", name: "Драконьи горы", boost: 8, cost: 25000000, css: "bg-dragonland" },
];

const SKINS = [
  {
    id: "bowl", name: "Обычная тарелка", boost: 0, cost: 0,
    art: { bowlLight: "#f5f0e8", bowlDark: "#c9bfae", brothLight: "#f2a94f", brothDark: "#d97b1f",
      garnish: [[70, 104, 4, "#5e9e44"], [125, 116, 4, "#5e9e44"], [95, 120, 3.5, "#4d8a37"], [140, 102, 3, "#6fae52"]],
      steam: "#d9d2c5" },
  },
  {
    id: "gold", name: "Золотой суп", boost: 0.25, cost: 500,
    art: { bowlLight: "#ffd769", bowlDark: "#c8971c", brothLight: "#ffe28a", brothDark: "#e8a91d",
      garnish: [[75, 106, 3.5, "#fff3c4"], [120, 118, 3.5, "#fff3c4"], [100, 100, 3, "#fffbe8"]],
      sparkles: [[60, 96, "#fffbe8"], [150, 118, "#fffbe8"], [100, 130, "#fffbe8"]],
      steam: "#ffe9a8" },
  },
  {
    id: "rainbow", name: "Радужный суп", boost: 0.5, cost: 3000,
    art: { bowlLight: "#f3eefc", bowlDark: "#b9a7d8", brothLight: "#fbe8ff", brothDark: "#d9b3f0",
      garnish: [[68, 108, 4.5, "#ff6b6b"], [90, 100, 4.5, "#ffb347"], [112, 114, 4.5, "#6bd66b"], [135, 104, 4.5, "#5b9bff"], [100, 124, 4.5, "#c86bff"]],
      steam: "#e8d5ff" },
  },
  {
    id: "lava", name: "Лавовый суп", boost: 1, cost: 12000,
    art: { bowlLight: "#4a4a4a", bowlDark: "#1c1c1c", brothLight: "#ffd180", brothDark: "#c62828",
      garnish: [[72, 108, 4, "#7f1d1d"], [118, 100, 3.5, "#7f1d1d"], [100, 122, 4.5, "#8b2a1a"], [140, 114, 3, "#6e1616"]],
      sparkles: [[88, 96, "#ffd180"], [128, 120, "#ffd180"]],
      steam: "#ffb3a1" },
  },
  {
    id: "gods", name: "Суп богов", boost: 2.5, cost: 50000,
    art: { bowlLight: "#ffffff", bowlDark: "#d4af37", brothLight: "#fff3c4", brothDark: "#f0b429",
      garnish: [[78, 106, 3.5, "#ffffff"], [124, 116, 3.5, "#ffffff"]],
      sparkles: [[56, 98, "#ffffff"], [148, 100, "#ffffff"], [100, 94, "#ffffff"], [92, 128, "#ffffff"], [134, 128, "#ffffff"]],
      steam: "#fff6d9" },
  },
  {
    id: "cosmic", name: "Космический суп", boost: 4, cost: 150000,
    art: { bowlLight: "#5a4ba8", bowlDark: "#241b56", brothLight: "#3b2a8f", brothDark: "#120a3d",
      garnish: [[66, 106, 2, "#ffffff"], [88, 118, 1.6, "#b3c7ff"], [110, 100, 2.2, "#ffffff"], [132, 112, 1.6, "#9fa8ff"], [148, 104, 1.4, "#ffffff"], [56, 118, 1.4, "#c5cae9"]],
      sparkles: [[100, 108, "#80d6ff"]],
      steam: "#9fa8ff" },
  },
  {
    id: "diamond", name: "Алмазный суп", boost: 7.5, cost: 500000,
    art: { bowlLight: "#e6f7ff", bowlDark: "#7fb8d4", brothLight: "#c9f2ff", brothDark: "#2ba7d9",
      garnish: [[70, 108, 4, "#e0fbff"], [95, 118, 5, "#b3ecff"], [122, 104, 4, "#e0fbff"], [142, 116, 3.5, "#b3ecff"]],
      sparkles: [[58, 100, "#ffffff"], [150, 98, "#ffffff"], [104, 94, "#ffffff"]],
      steam: "#d4f4ff" },
  },
  {
    id: "ice-soup", name: "Ледяной суп", boost: 30, cost: 25000000,
    art: { bowlLight: "#e1f5fe", bowlDark: "#64b5f6", brothLight: "#e3f6fd", brothDark: "#4fc3f7",
      garnish: [[70, 108, 4.5, "#ffffff"], [98, 118, 5.5, "#d4f4ff"], [124, 104, 4.5, "#ffffff"], [142, 116, 4, "#d4f4ff"]],
      sparkles: [[58, 100, "#ffffff"], [150, 98, "#ffffff"], [104, 94, "#ffffff"]],
      steam: "#d4f4ff" },
  },
  {
    id: "omega", name: "Омега-суп", boost: 15, cost: 2000000,
    art: { bowlLight: "#fff8e1", bowlDark: "#b8860b", brothLight: "#fffbe0", brothDark: "#ffb300",
      garnish: [[80, 108, 3, "#ffffff"], [120, 104, 3, "#ffffff"]],
      sparkles: [[54, 96, "#fffde7"], [100, 92, "#fffde7"], [146, 98, "#fffde7"], [66, 124, "#fffde7"], [140, 126, "#fffde7"], [100, 132, "#fffde7"]],
      steam: "#fff3b0" },
  },
  {
    id: "void", name: "Пустотный суп", boost: 40, cost: 10000000,
    art: { bowlLight: "#23233d", bowlDark: "#08080f", brothLight: "#1a1030", brothDark: "#000000",
      garnish: [[74, 110, 1.8, "#b388ff"], [126, 106, 1.8, "#7c4dff"], [100, 120, 1.5, "#9575cd"]],
      ring: "#7c4dff",
      steam: "#7c4dff" },
  },
  {
    id: "infinity", name: "Бесконечный суп", boost: 100, cost: 50000000,
    art: { bowlLight: "#80deea", bowlDark: "#7b1fa2", brothLight: "#b2ebf2", brothDark: "#8e24aa",
      garnish: [[70, 106, 4, "#ff8a80"], [95, 118, 4, "#ffe082"], [120, 102, 4, "#a5d6a7"], [142, 112, 4, "#90caf9"]],
      sparkles: [[100, 96, "#ffffff"]],
      steam: "#b2ebf2" },
  },
  {
    id: "phoenix", name: "Суп феникса", boost: 250, cost: 200000000,
    art: { bowlLight: "#ff7043", bowlDark: "#8d2a0b", brothLight: "#ffcc80", brothDark: "#e64a19",
      garnish: [[72, 108, 4.5, "#ff9100"], [100, 100, 3.5, "#ffab40"], [128, 116, 4.5, "#ff6d00"]],
      sparkles: [[58, 98, "#ffd180"], [146, 102, "#ffd180"], [102, 130, "#ffd180"]],
      steam: "#ffab91" },
  },
  {
    id: "dragon", name: "Драконий суп", boost: 600, cost: 1000000000,
    art: { bowlLight: "#2e7d5b", bowlDark: "#123c2a", brothLight: "#66bb6a", brothDark: "#1b5e20",
      garnish: [[70, 106, 4, "#a5d6a7"], [92, 118, 4, "#81c784"], [114, 104, 4, "#a5d6a7"], [136, 116, 4, "#81c784"]],
      sparkles: [[100, 96, "#dcedc8"]],
      steam: "#a5d6a7" },
  },
  {
    id: "storm", name: "Грозовой суп", boost: 1200, cost: 3000000000,
    art: { bowlLight: "#78909c", bowlDark: "#263238", brothLight: "#7986cb", brothDark: "#283593",
      garnish: [[70, 106, 4, "#455a64"], [100, 118, 4.5, "#5c6bc0"], [132, 106, 4, "#455a64"]],
      sparkles: [[84, 98, "#ffee58"], [146, 114, "#ffee58"], [110, 128, "#ffee58"]],
      steam: "#cfd8dc" },
  },
  {
    id: "singularity", name: "Сингулярность", boost: 1500, cost: 10000000000,
    art: { bowlLight: "#37474f", bowlDark: "#000000", brothLight: "#263238", brothDark: "#000000",
      garnish: [[84, 110, 1.6, "#ffffff"], [116, 104, 1.6, "#82b1ff"]],
      ring: "#ffffff",
      sparkles: [[64, 100, "#82b1ff"], [140, 120, "#82b1ff"], [100, 132, "#ffffff"]],
      steam: "#b3e5fc" },
  },
  {
    id: "celestial", name: "Небесный суп", boost: 10000, cost: 100000000000,
    art: { bowlLight: "#ffffff", bowlDark: "#b39ddb", brothLight: "#f3e8ff", brothDark: "#9575cd",
      garnish: [[72, 106, 3, "#ffd769"], [100, 118, 3, "#ffd769"], [130, 104, 3, "#ffd769"]],
      sparkles: [[54, 96, "#ffffff"], [100, 92, "#ffffff"], [146, 98, "#ffffff"], [66, 126, "#ffffff"], [140, 126, "#ffffff"], [100, 132, "#ffffff"], [80, 112, "#ffffff"], [122, 112, "#ffffff"]],
      steam: "#e8eaf6" },
  },
];

const MECHANICS = [
  {
    id: "cooldown", name: "Скорость клика", maxLevel: 10, baseCost: 2000, growth: 2.5,
    value(level) { return Math.max(100, 600 - level * 50); },
    unit: "мс",
    desc: "Уменьшает кулдаун между кликами",
  },
  {
    id: "hold", name: "Зажатие", maxLevel: 10, baseCost: 10000, growth: 2,
    value(level) { if (level < 1) return null; return Math.max(120, 400 - (level - 1) * 30); },
    unit: "мс",
    desc: "Уровень 1 открывает автоклик при зажатии супа, дальше ускоряет",
  },
];

const CODES = {
  "123ййй": {
    message: "Код принят! Бесконечные деньги активированы!",
    apply() {
      state.infiniteMoney = true;
      state.coins = Infinity;
    },
  },
  "1.01upd": {
    message: "Код принят! +1 000 000 монет!",
    apply() {
      if (!state.infiniteMoney) state.coins += 1000000;
      state.totalEarned += 1000000;
    },
  },
};

const ICONS = {
  "spoon": '<svg viewBox="0 0 32 32"><ellipse cx="16" cy="9" rx="7.5" ry="8.5" fill="#e8963c"/><ellipse cx="13.5" cy="7" rx="2.5" ry="3" fill="#f7c173"/><rect x="14" y="16" width="4" height="13" rx="2" fill="#b06f28"/></svg>',
  "fork": '<svg viewBox="0 0 32 32"><rect x="14" y="13" width="4" height="16" rx="2" fill="#8d99ae"/><rect x="9" y="3" width="3" height="12" rx="1.5" fill="#8d99ae"/><rect x="14.5" y="3" width="3" height="12" rx="1.5" fill="#8d99ae"/><rect x="20" y="3" width="3" height="12" rx="1.5" fill="#8d99ae"/><rect x="9" y="10" width="14" height="4" rx="2" fill="#8d99ae"/></svg>',
  "ladle": '<svg viewBox="0 0 32 32"><circle cx="14" cy="22" r="7.5" fill="#9aa5b1"/><circle cx="14" cy="22" r="4.5" fill="#e8963c"/><path d="M14 15 C14 8 24 9 26 4" stroke="#9aa5b1" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>',
  "whisk": '<svg viewBox="0 0 32 32"><rect x="14" y="2" width="4" height="8" rx="2" fill="#6d6875"/><path d="M16 10 C8 14 8 26 16 29 C24 26 24 14 16 10 Z" fill="none" stroke="#9aa5b1" stroke-width="2"/><path d="M16 10 V29 M12.5 12 C11.5 18 12.5 24 16 28 M19.5 12 C20.5 18 19.5 24 16 28" stroke="#c9cdd4" stroke-width="1.6" fill="none"/></svg>',
  "mega": '<svg viewBox="0 0 32 32"><ellipse cx="16" cy="9" rx="7.5" ry="8.5" fill="#ffd769"/><ellipse cx="13.5" cy="7" rx="2.5" ry="3" fill="#fff3c4"/><rect x="14" y="16" width="4" height="13" rx="2" fill="#c8971c"/><path d="M17 4 L13 10.5 H16 L14 15.5 L20 8.5 H16.5 Z" fill="#ffffff" stroke="#e8a91d" stroke-width="0.6"/></svg>',
  "golden-ladle": '<svg viewBox="0 0 32 32"><circle cx="14" cy="22" r="7.5" fill="#ffd769"/><circle cx="14" cy="22" r="4.5" fill="#fff3c4"/><path d="M14 15 C14 8 24 9 26 4" stroke="#c8971c" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M11 20 l1.5 1.5 M17 20 l-1.5 1.5" stroke="#e8a91d" stroke-width="1.4" stroke-linecap="round"/></svg>',
  "supernova": '<svg viewBox="0 0 32 32"><g stroke="#ff9f43" stroke-width="2.5" stroke-linecap="round"><path d="M16 2 V8"/><path d="M16 24 V30"/><path d="M2 16 H8"/><path d="M24 16 H30"/><path d="M6 6 L10 10"/><path d="M22 22 L26 26"/><path d="M26 6 L22 10"/><path d="M10 22 L6 26"/></g><circle cx="16" cy="16" r="5" fill="#ffd769"/><circle cx="16" cy="16" r="2.5" fill="#fff3c4"/></svg>',
  "blackhole": '<svg viewBox="0 0 32 32"><ellipse cx="16" cy="16" rx="13" ry="4.5" fill="none" stroke="#b388ff" stroke-width="2" transform="rotate(-20 16 16)"/><circle cx="16" cy="16" r="7" fill="#12081f"/><circle cx="16" cy="16" r="7" fill="none" stroke="#7c4dff" stroke-width="1.5"/></svg>',
  "neutron": '<svg viewBox="0 0 32 32"><g fill="none" stroke="#4dd0e1" stroke-width="1.8"><ellipse cx="16" cy="16" rx="12" ry="5"/><ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(-60 16 16)"/></g><circle cx="16" cy="16" r="3.2" fill="#ff5252"/></svg>',
  "quantum": '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="10" fill="none" stroke="#4dd0e1" stroke-width="2.5" stroke-dasharray="4 3"/><circle cx="16" cy="16" r="5" fill="#26c6da"/><circle cx="14" cy="14" r="1.6" fill="#e0fbff"/></svg>',
  "annihilator": '<svg viewBox="0 0 32 32"><g stroke="#ff5252" stroke-width="3" stroke-linecap="round"><path d="M16 3 V9"/><path d="M16 23 V29"/><path d="M3 16 H9"/><path d="M23 16 H29"/><path d="M6.5 6.5 L10.5 10.5"/><path d="M21.5 21.5 L25.5 25.5"/><path d="M25.5 6.5 L21.5 10.5"/><path d="M10.5 21.5 L6.5 25.5"/></g><circle cx="16" cy="16" r="6" fill="#ff8a65"/><circle cx="16" cy="16" r="3" fill="#ffe0b2"/></svg>',
  "future-spoon": '<svg viewBox="0 0 32 32"><ellipse cx="16" cy="9" rx="7.5" ry="8.5" fill="#4dd0e1"/><ellipse cx="13.5" cy="7" rx="2.5" ry="3" fill="#c9f2ff"/><rect x="14" y="16" width="4" height="13" rx="2" fill="#00838f"/><path d="M4 16 H8 M24 16 H28 M16 30 V28" stroke="#4dd0e1" stroke-width="1.6" stroke-dasharray="2 2"/></svg>',
  "pot": '<svg viewBox="0 0 32 32"><path d="M11 8 q2 -3 0 -6 M16 8 q2 -3 0 -6 M21 8 q2 -3 0 -6" stroke="#c9cdd4" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="1" y="13" width="4" height="3" rx="1.5" fill="#6d4420"/><rect x="27" y="13" width="4" height="3" rx="1.5" fill="#6d4420"/><path d="M5 14 H27 V19 A11 9 0 0 1 5 19 Z" fill="#8d5524"/><rect x="3" y="11.5" width="26" height="4" rx="2" fill="#6d4420"/></svg>',
  "chef": '<svg viewBox="0 0 32 32"><path d="M9 20 C4 20 3 13 8 11 C8 5 15 3 17 7 C22 3 28 7 26 12 C30 14 28 20 23 20 Z" fill="#fafafa"/><rect x="9" y="19" width="14" height="8" rx="2" fill="#e0e0e0"/><rect x="9" y="19" width="14" height="2.5" fill="#cfcfcf"/></svg>',
  "plant": '<svg viewBox="0 0 32 32"><rect x="6" y="8" width="3" height="12" fill="#b0bec5"/><circle cx="7.5" cy="6" r="2.2" fill="#cfd8dc" opacity="0.8"/><rect x="4" y="19" width="11" height="9" fill="#78909c"/><path d="M15 28 V16 L21 12 V18 L27 14 V28 Z" fill="#90a4ae"/><rect x="6" y="21" width="2.5" height="2.5" fill="#ffe082"/><rect x="10" y="21" width="2.5" height="2.5" fill="#ffe082"/><rect x="6" y="25" width="2.5" height="2.5" fill="#ffe082"/></svg>',
  "farm": '<svg viewBox="0 0 32 32"><rect x="8" y="5" width="16" height="23" rx="1.5" fill="#546e7a"/><g fill="#ffe082"><rect x="11" y="8" width="3" height="3"/><rect x="18" y="8" width="3" height="3"/><rect x="11" y="14" width="3" height="3"/><rect x="18" y="14" width="3" height="3"/><rect x="11" y="20" width="3" height="3"/><rect x="18" y="20" width="3" height="3"/></g><rect x="14.5" y="24" width="3" height="4" fill="#37474f"/></svg>',
  "planet": '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="9" fill="#ff9f43"/><circle cx="12.5" cy="12.5" r="2" fill="#e07b2a"/><circle cx="20" cy="19" r="2.6" fill="#e07b2a"/><ellipse cx="16" cy="16" rx="14" ry="4.5" fill="none" stroke="#ffd769" stroke-width="2" transform="rotate(-18 16 16)"/></svg>',
  "orbit": '<svg viewBox="0 0 32 32"><path d="M16 12 V6" stroke="#cfd8dc" stroke-width="2"/><circle cx="16" cy="5" r="1.6" fill="#ffffff"/><rect x="13" y="12" width="6" height="8" rx="1.5" fill="#b0bec5"/><rect x="3" y="13.5" width="8" height="5" rx="1" fill="#4fc3f7"/><rect x="21" y="13.5" width="8" height="5" rx="1" fill="#4fc3f7"/></svg>',
  "galaxy": '<svg viewBox="0 0 32 32"><path d="M16 16 C10 8 24 4 26 12 C28 20 12 26 8 18 C5 12 14 8 18 12" stroke="#b388ff" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="16" cy="16" r="3" fill="#ffd769"/><circle cx="7" cy="9" r="1.2" fill="#ffffff"/><circle cx="26" cy="24" r="1.2" fill="#ffffff"/><circle cx="24" cy="6" r="1" fill="#b3c7ff"/></svg>',
  "universe": '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="#1a1040"/><path d="M16 16 C12 10 22 8 22 14 C22 20 10 22 10 15" stroke="#7c4dff" stroke-width="2" fill="none"/><circle cx="9" cy="9" r="1.2" fill="#ffffff"/><circle cx="24" cy="22" r="1.2" fill="#b3c7ff"/><circle cx="22" cy="7" r="1" fill="#ffffff"/><circle cx="16" cy="16" r="2.2" fill="#ffd769"/></svg>',
  "multiverse": '<svg viewBox="0 0 32 32"><circle cx="12" cy="12" r="7.5" fill="#ff8a65" opacity="0.75"/><circle cx="20" cy="12" r="7.5" fill="#4fc3f7" opacity="0.75"/><circle cx="16" cy="20" r="7.5" fill="#aed581" opacity="0.75"/><circle cx="16" cy="15" r="2" fill="#ffffff"/></svg>',
  "fountain": '<svg viewBox="0 0 32 32"><path d="M11 8 q2 -3 0 -6 M16 8 q2 -3 0 -6 M21 8 q2 -3 0 -6" stroke="#c9cdd4" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M5 12 H27 V18 A11 9 0 0 1 5 18 Z" fill="#37474f"/><circle cx="12.5" cy="15" r="3" fill="none" stroke="#ffffff" stroke-width="1.8"/><circle cx="19.5" cy="15" r="3" fill="none" stroke="#ffffff" stroke-width="1.8"/></svg>',
  "wormhole": '<svg viewBox="0 0 32 32"><g fill="none" stroke="#b388ff" stroke-width="2"><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(-24 16 16)"/><ellipse cx="16" cy="16" rx="9" ry="3.4" transform="rotate(-24 16 16)"/></g><circle cx="16" cy="16" r="4.5" fill="#12081f"/><circle cx="16" cy="16" r="4.5" fill="none" stroke="#7c4dff" stroke-width="1.4"/></svg>',
  "rift": '<svg viewBox="0 0 32 32"><path d="M17 2 L13 11 L19 14 L13 22 L18 30" stroke="#ff8a65" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 6 L17 12 L22 16 L18 24" stroke="#ffd180" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  "cooldown": '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="none" stroke="#9aa5b1" stroke-width="3"/><path d="M16 16 V6 M16 16 L23 20" stroke="#37474f" stroke-width="2.4" stroke-linecap="round"/><circle cx="16" cy="16" r="2" fill="#ff9f43"/></svg>',
  "hold": '<svg viewBox="0 0 32 32"><path d="M12 15 V6 a2.2 2.2 0 0 1 4.4 0 V14 M16.4 14 V5 a2.2 2.2 0 0 1 4.4 0 V14 M20.8 14 V7 a2.2 2.2 0 0 1 4.4 0 V17 c0 6 -4 10 -9 10 s-8 -3 -10 -8 l-2 -5 a2 2 0 0 1 3.6 -1.8 L9.5 15" fill="none" stroke="#ffb74d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

let state = defaultState();

function defaultState() {
  return {
    coins: 0,
    totalEarned: 0,
    totalClicks: 0,
    upgrades: {},
    ownedBackgrounds: ["kitchen"],
    ownedSkins: ["bowl"],
    activeBackground: "kitchen",
    activeSkin: "bowl",
    infiniteMoney: false,
  };
}

function saveGame() {
  const data = { ...state, coins: state.infiniteMoney ? 0 : state.coins };
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
}

function loadGame() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    state = { ...defaultState(), ...data };
    if (typeof state.coins !== "number" || !isFinite(state.coins)) state.coins = state.infiniteMoney ? Infinity : 0;
    if (state.infiniteMoney) state.coins = Infinity;
    if (!state.upgrades || typeof state.upgrades !== "object") state.upgrades = {};
    for (const key of Object.keys(state.upgrades)) {
      const value = Number(state.upgrades[key]);
      if (!isFinite(value) || value < 0) delete state.upgrades[key];
      else state.upgrades[key] = Math.floor(value);
    }
    if (!BACKGROUNDS.some((b) => b.id === state.activeBackground)) state.activeBackground = "kitchen";
    if (!SKINS.some((s) => s.id === state.activeSkin)) state.activeSkin = "bowl";
    state.ownedBackgrounds = BACKGROUNDS.filter((b) => state.ownedBackgrounds.includes(b.id)).map((b) => b.id);
    state.ownedSkins = SKINS.filter((s) => state.ownedSkins.includes(s.id)).map((s) => s.id);
    if (!state.ownedBackgrounds.length) state.ownedBackgrounds = ["kitchen"];
    if (!state.ownedSkins.length) state.ownedSkins = ["bowl"];
  } catch (e) {
    state = defaultState();
  }
}

function resetGame() {
  localStorage.removeItem(SAVE_KEY);
  state = defaultState();
  renderMenu();
  showScreen("menu-screen");
}

function mechanicLevel(id) {
  return Math.min(state.upgrades[id] || 0, MECHANICS.find((m) => m.id === id).maxLevel);
}

function mechanicCost(def) {
  const level = mechanicLevel(def.id);
  if (level >= def.maxLevel) return null;
  return Math.floor(def.baseCost * Math.pow(def.growth, level));
}

function clickCooldown() {
  return MECHANICS.find((m) => m.id === "cooldown").value(mechanicLevel("cooldown"));
}

function holdInterval() {
  return MECHANICS.find((m) => m.id === "hold").value(mechanicLevel("hold"));
}

function upgradeCost(def) {
  const level = state.upgrades[def.id] || 0;
  return Math.floor(def.cost * Math.pow(def.growth, level));
}

function getActiveBackground() {
  return BACKGROUNDS.find((b) => b.id === state.activeBackground) || BACKGROUNDS[0];
}

function getActiveSkin() {
  return SKINS.find((s) => s.id === state.activeSkin) || SKINS[0];
}

function backgroundMult() {
  return 1 + getActiveBackground().boost;
}

function skinMult() {
  return 1 + getActiveSkin().boost;
}

function clickIncome() {
  let base = 1;
  for (const def of CLICK_UPGRADES) base += (state.upgrades[def.id] || 0) * def.bonus;
  return base;
}

function autoIncome() {
  let base = 0;
  for (const def of AUTO_UPGRADES) base += (state.upgrades[def.id] || 0) * def.bonus;
  return base;
}

function clickValue() {
  return clickIncome() * backgroundMult() * skinMult();
}

function autoValue() {
  return autoIncome() * backgroundMult();
}

function canAfford(cost) {
  return state.infiniteMoney || state.coins >= cost;
}

function spend(cost) {
  if (state.infiniteMoney) return;
  state.coins -= cost;
}

function formatNumber(n) {
  if (!isFinite(n)) return "∞";
  if (n >= 1e9) return (n / 1e9).toFixed(2) + " млрд";
  if (n >= 1e6) return (n / 1e6).toFixed(2) + " млн";
  if (n >= 10000) return Math.floor(n).toLocaleString("ru-RU");
  return Math.floor(n).toString();
}

function showScreen(id) {
  document.getElementById("menu-screen").classList.toggle("hidden", id !== "menu-screen");
  document.getElementById("game-screen").classList.toggle("hidden", id !== "game-screen");
}

function applyBackground() {
  document.body.className = getActiveBackground().css;
}

function sparklesSVG(list) {
  return (list || []).map((s) =>
    '<path d="M' + s[0] + " " + (s[1] - 4) +
    " L" + (s[0] + 1.2) + " " + (s[1] - 1.2) +
    " L" + (s[0] + 4) + " " + s[1] +
    " L" + (s[0] + 1.2) + " " + (s[1] + 1.2) +
    " L" + s[0] + " " + (s[1] + 4) +
    " L" + (s[0] - 1.2) + " " + (s[1] + 1.2) +
    " L" + (s[0] - 4) + " " + s[1] +
    " L" + (s[0] - 1.2) + " " + (s[1] - 1.2) + ' Z" fill="' + s[2] + '" opacity="0.9"/>'
  ).join("");
}

function soupSVG(skin) {
  const a = skin.art;
  const uid = "g-" + skin.id;
  const garnish = (a.garnish || []).map((g) =>
    '<circle cx="' + g[0] + '" cy="' + g[1] + '" r="' + g[2] + '" fill="' + g[3] + '" opacity="0.95"/>'
  ).join("");
  const ring = a.ring
    ? '<ellipse cx="100" cy="110" rx="58" ry="15" fill="none" stroke="' + a.ring + '" stroke-width="2.5" opacity="0.8"/>'
    : "";
  const steamColor = a.steam || "#d9d2c5";
  return (
    '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">' +
    "<defs>" +
    '<radialGradient id="' + uid + '-broth" cx="50%" cy="42%" r="65%">' +
    '<stop offset="0%" stop-color="' + a.brothLight + '"/>' +
    '<stop offset="100%" stop-color="' + a.brothDark + '"/>' +
    "</radialGradient>" +
    '<linearGradient id="' + uid + '-bowl" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0%" stop-color="' + a.bowlLight + '"/>' +
    '<stop offset="100%" stop-color="' + a.bowlDark + '"/>' +
    "</linearGradient>" +
    "</defs>" +
    '<g class="steam-layer">' +
    '<path class="steam s1" d="M78 62 q7 -11 0 -22 q-7 -11 0 -20" stroke="' + steamColor + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
    '<path class="steam s2" d="M102 58 q7 -12 0 -23 q-7 -11 0 -20" stroke="' + steamColor + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
    '<path class="steam s3" d="M126 62 q7 -11 0 -22 q-7 -11 0 -20" stroke="' + steamColor + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
    "</g>" +
    '<path d="M20 110 C20 150 52 174 100 174 C148 174 180 150 180 110 Z" fill="url(#' + uid + '-bowl)"/>' +
    '<ellipse cx="100" cy="176" rx="30" ry="6" fill="' + a.bowlDark + '"/>' +
    '<ellipse cx="100" cy="110" rx="80" ry="27" fill="' + a.bowlDark + '"/>' +
    '<ellipse cx="100" cy="110" rx="73" ry="23" fill="url(#' + uid + '-broth)"/>' +
    ring +
    garnish +
    sparklesSVG(a.sparkles) +
    '<path d="M38 122 C40 140 55 156 72 162" stroke="' + a.bowlLight + '" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.55"/>' +
    "</svg>"
  );
}

function iconSVG(id) {
  return ICONS[id] || ICONS["spoon"];
}

function renderMenu() {
  document.getElementById("menu-logo").innerHTML = soupSVG(getActiveSkin());
  const stats = document.getElementById("menu-stats");
  if (state.totalEarned > 0 || state.totalClicks > 0) {
    stats.innerHTML =
      "Всего заработано: " + formatNumber(state.totalEarned) + " монет" +
      "<br>Кликов сделано: " + formatNumber(state.totalClicks) +
      (state.infiniteMoney ? "<br>Код на бесконечные деньги активирован!" : "");
  } else {
    stats.innerHTML = "";
  }
}

function renderCoins() {
  document.getElementById("coins").textContent = formatNumber(state.coins);
  document.getElementById("click-value").textContent = "+" + formatNumber(clickValue()) + " за клик";
  document.getElementById("auto-value").textContent = formatNumber(autoValue()) + " в секунду";
}

function renderUpgrades() {
  renderUpgradeList("click-upgrades", CLICK_UPGRADES, "click");
  renderUpgradeList("auto-upgrades", AUTO_UPGRADES, "auto");
}

function renderUpgradeList(containerId, defs, kind) {
  const container = document.getElementById(containerId);
  let html = "";
  for (const def of defs) {
    const level = state.upgrades[def.id] || 0;
    const cost = upgradeCost(def);
    html +=
      '<div class="item">' +
      '<div class="item-icon ' + kind + '">' + iconSVG(def.id) + "</div>" +
      '<div class="item-info">' +
        '<div class="item-name">' + def.name + '</div>' +
        '<div class="item-desc">+' + formatNumber(def.bonus) + (kind === "auto" ? " в секунду" : " за клик") + "</div>" +
        '<div class="item-level">Уровень: ' + level + "</div>" +
      "</div>" +
      '<button type="button" class="buy-btn" data-kind="' + kind + '" data-id="' + def.id + '" data-cost="' + cost + '"' + (canAfford(cost) ? "" : " disabled") + ">" + formatNumber(cost) + " монет</button>" +
      "</div>";
  }
  container.innerHTML = html;
}

function renderBackgrounds() {
  const container = document.getElementById("backgrounds-list");
  let html = "";
  for (const def of BACKGROUNDS) {
    const owned = state.ownedBackgrounds.includes(def.id);
    const active = state.activeBackground === def.id;
    let btn;
    if (active) {
      btn = '<button type="button" class="buy-btn active" disabled>Выбрано</button>';
    } else if (owned) {
      btn = '<button type="button" class="buy-btn owned" data-kind="bg-select" data-id="' + def.id + '">Выбрать</button>';
    } else {
      btn = '<button type="button" class="buy-btn" data-kind="bg-buy" data-id="' + def.id + '" data-cost="' + def.cost + '"' + (canAfford(def.cost) ? "" : " disabled") + ">" + formatNumber(def.cost) + " монет</button>";
    }
    html +=
      '<div class="item">' +
      '<div class="bg-preview ' + def.css + '"></div>' +
      '<div class="item-info">' +
        '<div class="item-name">' + def.name + "</div>" +
        '<div class="item-desc">' + (def.boost > 0 ? "+" + Math.round(def.boost * 100) + "% к доходу" : "Без буста") + "</div>" +
      "</div>" +
      btn +
      "</div>";
  }
  container.innerHTML = html;
}

function renderSkins() {
  const container = document.getElementById("skins-list");
  let html = "";
  for (const def of SKINS) {
    const owned = state.ownedSkins.includes(def.id);
    const active = state.activeSkin === def.id;
    let btn;
    if (active) {
      btn = '<button type="button" class="buy-btn active" disabled>Выбрано</button>';
    } else if (owned) {
      btn = '<button type="button" class="buy-btn owned" data-kind="skin-select" data-id="' + def.id + '">Выбрать</button>';
    } else {
      btn = '<button type="button" class="buy-btn" data-kind="skin-buy" data-id="' + def.id + '" data-cost="' + def.cost + '"' + (canAfford(def.cost) ? "" : " disabled") + ">" + formatNumber(def.cost) + " монет</button>";
    }
    html +=
      '<div class="item">' +
      '<div class="skin-preview">' + soupSVG(def) + "</div>" +
      '<div class="item-info">' +
        '<div class="item-name">' + def.name + "</div>" +
        '<div class="item-desc">' + (def.boost > 0 ? "+" + Math.round(def.boost * 100) + "% к клику" : "Без буста") + "</div>" +
      "</div>" +
      btn +
      "</div>";
  }
  container.innerHTML = html;
}

function renderMechanics() {
  const container = document.getElementById("mechanics-list");
  let html = "";
  for (const def of MECHANICS) {
    const level = mechanicLevel(def.id);
    const value = def.value(level);
    const valueText = value === null ? "Не куплено" : value + " " + def.unit;
    const cost = mechanicCost(def);
    const maxed = level >= def.maxLevel;
    let btn;
    if (maxed) {
      btn = '<button type="button" class="buy-btn owned" disabled>Максимум</button>';
    } else {
      const label = level === 0 ? "Купить" : "Улучшить";
      btn = '<button type="button" class="buy-btn" data-kind="mech-buy" data-id="' + def.id + '" data-cost="' + cost + '"' + (canAfford(cost) ? "" : " disabled") + ">" + label + " · " + formatNumber(cost) + " монет</button>";
    }
    html +=
      '<div class="item">' +
      '<div class="item-icon mech">' + iconSVG(def.id) + "</div>" +
      '<div class="item-info">' +
        '<div class="item-name">' + def.name + "</div>" +
        '<div class="item-desc">' + def.desc + "</div>" +
        '<div class="item-level">Сейчас: ' + valueText + (maxed ? " · максимум" : " · уровень " + level + "/" + def.maxLevel) + "</div>" +
      "</div>" +
      btn +
      "</div>";
  }
  container.innerHTML = html;
}

function renderGame() {
  safeRender(renderCoins);
  safeRender(renderUpgrades);
  safeRender(renderBackgrounds);
  safeRender(renderSkins);
  safeRender(renderMechanics);
  safeRender(() => {
    document.getElementById("soup").innerHTML = soupSVG(getActiveSkin());
  });
}

function safeRender(fn) {
  try {
    fn();
  } catch (e) {
    showErrorToast("Ошибка отрисовки: " + (e && e.message ? e.message : e));
    if (typeof console !== "undefined") console.error(e);
  }
}

function showErrorToast(text) {
  let toast = document.getElementById("error-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "error-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add("visible");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("visible"), 5000);
}

function buyUpgrade(id) {
  const def = CLICK_UPGRADES.find((d) => d.id === id) || AUTO_UPGRADES.find((d) => d.id === id);
  if (!def) return;
  const cost = upgradeCost(def);
  if (!canAfford(cost)) return;
  spend(cost);
  state.upgrades[def.id] = (state.upgrades[def.id] || 0) + 1;
  renderCoins();
  renderUpgrades();
  saveGame();
}

function buyBackground(id) {
  const def = BACKGROUNDS.find((d) => d.id === id);
  if (!def || state.ownedBackgrounds.includes(id)) return;
  if (!canAfford(def.cost)) return;
  spend(def.cost);
  state.ownedBackgrounds.push(id);
  state.activeBackground = id;
  applyBackground();
  renderCoins();
  renderBackgrounds();
  saveGame();
}

function buySkin(id) {
  const def = SKINS.find((d) => d.id === id);
  if (!def || state.ownedSkins.includes(id)) return;
  if (!canAfford(def.cost)) return;
  spend(def.cost);
  state.ownedSkins.push(id);
  state.activeSkin = id;
  renderCoins();
  renderSkins();
  document.getElementById("soup").innerHTML = soupSVG(getActiveSkin());
  saveGame();
}

function selectBackground(id) {
  if (!state.ownedBackgrounds.includes(id)) return;
  state.activeBackground = id;
  applyBackground();
  renderBackgrounds();
  renderCoins();
  saveGame();
}

function selectSkin(id) {
  if (!state.ownedSkins.includes(id)) return;
  state.activeSkin = id;
  renderSkins();
  document.getElementById("soup").innerHTML = soupSVG(getActiveSkin());
  saveGame();
}

function buyMechanic(id) {
  const def = MECHANICS.find((d) => d.id === id);
  if (!def) return;
  const cost = mechanicCost(def);
  if (cost === null || !canAfford(cost)) return;
  spend(cost);
  state.upgrades[id] = mechanicLevel(id) + 1;
  renderCoins();
  renderMechanics();
  saveGame();
}

function refreshButtons() {
  const buttons = document.querySelectorAll("button.buy-btn[data-cost]");
  for (let i = 0; i < buttons.length; i++) {
    const btn = buttons[i];
    const cost = Number(btn.dataset.cost);
    if (isFinite(cost)) btn.disabled = !canAfford(cost);
  }
}

function handleShopClick(event) {
  const btn = event.target.closest("button.buy-btn");
  if (!btn || btn.disabled) return;
  const id = btn.dataset.id;
  switch (btn.dataset.kind) {
    case "click":
    case "auto":
      buyUpgrade(id);
      break;
    case "bg-buy":
      buyBackground(id);
      break;
    case "bg-select":
      selectBackground(id);
      break;
    case "skin-buy":
      buySkin(id);
      break;
    case "skin-select":
      selectSkin(id);
      break;
    case "mech-buy":
      buyMechanic(id);
      break;
  }
}

function spawnFloatText(x, y, text) {
  const el = document.createElement("div");
  el.className = "float-text";
  el.textContent = text;
  el.style.left = x - 20 + (Math.random() * 30 - 15) + "px";
  el.style.top = y - 30 + "px";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);
}

let lastClickTime = 0;
let cooldownTimer = null;
let holdTimer = null;

function performClick(x, y) {
  const now = Date.now();
  if (now - lastClickTime < clickCooldown()) return false;
  lastClickTime = now;
  const value = clickValue();
  if (!state.infiniteMoney) state.coins += value;
  state.totalEarned += value;
  state.totalClicks++;
  spawnFloatText(x, y, "+" + formatNumber(value));
  renderCoins();
  const soup = document.getElementById("soup");
  soup.classList.remove("pulse");
  void soup.offsetWidth;
  soup.classList.add("pulse");
  soup.classList.add("cooling");
  if (cooldownTimer) clearTimeout(cooldownTimer);
  cooldownTimer = setTimeout(() => soup.classList.remove("cooling"), clickCooldown());
  return true;
}

function onSoupPointerDown(event) {
  event.preventDefault();
  const rect = document.getElementById("soup").getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 3;
  performClick(event.clientX || cx, event.clientY || cy);
  const interval = holdInterval();
  if (interval && !holdTimer) {
    holdTimer = setInterval(() => performClick(cx, cy), interval);
  }
}

function onSoupPointerUp() {
  if (holdTimer) {
    clearInterval(holdTimer);
    holdTimer = null;
  }
}

let lastAutoTick = Date.now();

function gameLoop() {
  const now = Date.now();
  const delta = (now - lastAutoTick) / 1000;
  lastAutoTick = now;
  const income = autoValue() * delta;
  if (income > 0 && !state.infiniteMoney) {
    state.coins += income;
    state.totalEarned += income;
    renderCoins();
  }
  refreshButtons();
  saveGame();
}

function openCodeModal() {
  document.getElementById("code-modal").classList.remove("hidden");
  document.getElementById("code-message").textContent = "";
  document.getElementById("code-message").className = "code-message";
  document.getElementById("code-input").value = "";
  document.getElementById("code-input").focus();
}

function closeCodeModal() {
  document.getElementById("code-modal").classList.add("hidden");
}

function applyCode() {
  const input = document.getElementById("code-input");
  const message = document.getElementById("code-message");
  const code = input.value.trim().toLowerCase();
  const entry = CODES[code];
  if (entry) {
    entry.apply();
    saveGame();
    message.textContent = entry.message;
    message.className = "code-message success";
    renderMenu();
    setTimeout(closeCodeModal, 1200);
  } else {
    message.textContent = "Неверный код!";
    message.className = "code-message error";
  }
}

function init() {
  window.addEventListener("error", (e) => {
    showErrorToast("Ошибка: " + (e.message || "неизвестно"));
  });
  loadGame();
  applyBackground();
  renderMenu();

  document.getElementById("btn-play").addEventListener("click", () => {
    lastAutoTick = Date.now();
    lastClickTime = 0;
    renderGame();
    showScreen("game-screen");
  });
  document.getElementById("btn-back").addEventListener("click", () => {
    saveGame();
    renderMenu();
    showScreen("menu-screen");
  });
  document.getElementById("btn-code").addEventListener("click", openCodeModal);
  document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("Точно сбросить весь прогресс?")) resetGame();
  });

  document.getElementById("code-ok").addEventListener("click", applyCode);
  document.getElementById("code-cancel").addEventListener("click", closeCodeModal);
  document.getElementById("code-modal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeCodeModal();
  });
  document.getElementById("code-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") applyCode();
  });

  const soup = document.getElementById("soup");
  soup.addEventListener("pointerdown", onSoupPointerDown);
  soup.addEventListener("pointerup", onSoupPointerUp);
  soup.addEventListener("pointercancel", onSoupPointerUp);
  soup.addEventListener("pointerleave", onSoupPointerUp);
  soup.addEventListener("contextmenu", (e) => e.preventDefault());

  document.getElementById("click-upgrades").addEventListener("click", handleShopClick);
  document.getElementById("auto-upgrades").addEventListener("click", handleShopClick);
  document.getElementById("backgrounds-list").addEventListener("click", handleShopClick);
  document.getElementById("skins-list").addEventListener("click", handleShopClick);
  document.getElementById("mechanics-list").addEventListener("click", handleShopClick);

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("tab-" + tab.dataset.tab).classList.add("active");
      const renderers = {
        upgrades: renderUpgrades,
        backgrounds: renderBackgrounds,
        skins: renderSkins,
        mechanics: renderMechanics,
      };
      if (renderers[tab.dataset.tab]) safeRender(renderers[tab.dataset.tab]);
    });
  });

  setInterval(gameLoop, 1000);
  setInterval(refreshButtons, 300);
  window.addEventListener("beforeunload", saveGame);
}

init();
