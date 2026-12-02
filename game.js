const SAVE_KEY = "soupClickerSave_v1";
const SECRET_CODE = "123ййй";

const CLICK_UPGRADES = [
  { id: "spoon", name: "Ложка", emoji: "🥄", bonus: 1, cost: 15, growth: 1.15 },
  { id: "fork", name: "Суповая вилка", emoji: "🍴", bonus: 4, cost: 200, growth: 1.15 },
  { id: "ladle", name: "Половник", emoji: "🫗", bonus: 15, cost: 1500, growth: 1.15 },
  { id: "whisk", name: "Магический венчик", emoji: "✨", bonus: 60, cost: 12000, growth: 1.15 },
  { id: "mega", name: "Ложка богов", emoji: "⚡", bonus: 300, cost: 100000, growth: 1.15 },
  { id: "golden-ladle", name: "Золотой половник", emoji: "🏆", bonus: 1500, cost: 900000, growth: 1.15 },
  { id: "supernova", name: "Сверхновая ложка", emoji: "🌟", bonus: 8000, cost: 8000000, growth: 1.15 },
  { id: "blackhole", name: "Ложка чёрной дыры", emoji: "🕳️", bonus: 45000, cost: 70000000, growth: 1.15 },
];

const AUTO_UPGRADES = [
  { id: "pot", name: "Кастрюля", emoji: "🍯", bonus: 1, cost: 50, growth: 1.15 },
  { id: "chef", name: "Повар", emoji: "👨‍🍳", bonus: 5, cost: 600, growth: 1.15 },
  { id: "plant", name: "Суповой завод", emoji: "🏭", bonus: 25, cost: 5000, growth: 1.15 },
  { id: "farm", name: "Фабрика супов", emoji: "🏢", bonus: 120, cost: 40000, growth: 1.15 },
  { id: "planet", name: "Планета-суп", emoji: "🪐", bonus: 700, cost: 350000, growth: 1.15 },
  { id: "orbit", name: "Суповая орбита", emoji: "🛰️", bonus: 4000, cost: 3000000, growth: 1.15 },
  { id: "galaxy", name: "Галактика супа", emoji: "🌌", bonus: 25000, cost: 25000000, growth: 1.15 },
  { id: "universe", name: "Вселенная супа", emoji: "🌀", bonus: 150000, cost: 200000000, growth: 1.15 },
];

const BACKGROUNDS = [
  { id: "kitchen", name: "Домашняя кухня", emoji: "🏠", boost: 0, cost: 0, css: "bg-kitchen" },
  { id: "village", name: "Деревенская кухня", emoji: "🌳", boost: 0.1, cost: 300, css: "bg-village" },
  { id: "night", name: "Ночной город", emoji: "🌃", boost: 0.25, cost: 2000, css: "bg-night" },
  { id: "space", name: "Космос", emoji: "🚀", boost: 0.5, cost: 15000, css: "bg-space" },
  { id: "volcano", name: "Вулкан", emoji: "🌋", boost: 1, cost: 60000, css: "bg-volcano" },
];

const SKINS = [
  { id: "bowl", name: "Обычная тарелка", emoji: "🥣", boost: 0, cost: 0 },
  { id: "gold", name: "Золотой суп", emoji: "🥇", boost: 0.25, cost: 500 },
  { id: "rainbow", name: "Радужный суп", emoji: "🌈", boost: 0.5, cost: 3000 },
  { id: "lava", name: "Лавовый суп", emoji: "♨️", boost: 1, cost: 12000 },
  { id: "gods", name: "Суп богов", emoji: "👑", boost: 2.5, cost: 50000 },
  { id: "cosmic", name: "Космический суп", emoji: "🚀", boost: 4, cost: 150000 },
  { id: "diamond", name: "Алмазный суп", emoji: "💎", boost: 7.5, cost: 500000 },
  { id: "omega", name: "Омега-суп", emoji: "🌟", boost: 15, cost: 2000000 },
  { id: "void", name: "Пустотный суп", emoji: "🕳️", boost: 40, cost: 10000000 },
  { id: "infinity", name: "Бесконечный суп", emoji: "♾️", boost: 100, cost: 50000000 },
];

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
    if (state.infiniteMoney) state.coins = Infinity;
    state.ownedBackgrounds = state.ownedBackgrounds.length ? state.ownedBackgrounds : ["kitchen"];
    state.ownedSkins = state.ownedSkins.length ? state.ownedSkins : ["bowl"];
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

function renderMenu() {
  const stats = document.getElementById("menu-stats");
  if (state.totalEarned > 0 || state.totalClicks > 0) {
    stats.innerHTML =
      "Всего заработано: 🪙 " + formatNumber(state.totalEarned) +
      "<br>Кликов сделано: " + formatNumber(state.totalClicks) +
      (state.infiniteMoney ? "<br>🔑 Активирован код на бесконечные деньги!" : "");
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
  renderUpgradeList("click-upgrades", CLICK_UPGRADES);
  renderUpgradeList("auto-upgrades", AUTO_UPGRADES);
}

function renderUpgradeList(containerId, defs) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  for (const def of defs) {
    const level = state.upgrades[def.id] || 0;
    const cost = upgradeCost(def);
    const item = document.createElement("div");
    item.className = "item";
    item.innerHTML =
      '<div class="item-emoji">' + def.emoji + "</div>" +
      '<div class="item-info">' +
        '<div class="item-name">' + def.name + '</div>' +
        '<div class="item-desc">+' + formatNumber(def.bonus) + (defs === AUTO_UPGRADES ? " в секунду" : " за клик") + "</div>" +
        '<div class="item-level">Уровень: ' + level + "</div>" +
      "</div>";
    const btn = document.createElement("button");
    btn.className = "buy-btn";
    btn.textContent = "🪙 " + formatNumber(cost);
    btn.disabled = !canAfford(cost);
    btn.addEventListener("click", () => buyUpgrade(def));
    item.appendChild(btn);
    container.appendChild(item);
  }
}

function renderBackgrounds() {
  const container = document.getElementById("backgrounds-list");
  container.innerHTML = "";
  for (const def of BACKGROUNDS) {
    const owned = state.ownedBackgrounds.includes(def.id);
    const active = state.activeBackground === def.id;
    const item = document.createElement("div");
    item.className = "item";
    item.innerHTML =
      '<div class="item-emoji">' + def.emoji + "</div>" +
      '<div class="item-info">' +
        '<div class="item-name">' + def.name + "</div>" +
        '<div class="item-desc">' + (def.boost > 0 ? "+" + Math.round(def.boost * 100) + "% к доходу" : "Без буста") + "</div>" +
      "</div>";
    const btn = document.createElement("button");
    btn.className = "buy-btn";
    if (active) {
      btn.classList.add("active");
      btn.textContent = "Выбрано";
      btn.disabled = true;
    } else if (owned) {
      btn.classList.add("owned");
      btn.textContent = "Выбрать";
      btn.addEventListener("click", () => {
        state.activeBackground = def.id;
        applyBackground();
        renderGame();
      });
    } else {
      btn.textContent = "🪙 " + formatNumber(def.cost);
      btn.disabled = !canAfford(def.cost);
      btn.addEventListener("click", () => buyBackground(def));
    }
    item.appendChild(btn);
    container.appendChild(item);
  }
}

function renderSkins() {
  const container = document.getElementById("skins-list");
  container.innerHTML = "";
  for (const def of SKINS) {
    const owned = state.ownedSkins.includes(def.id);
    const active = state.activeSkin === def.id;
    const item = document.createElement("div");
    item.className = "item";
    item.innerHTML =
      '<div class="item-emoji">' + def.emoji + "</div>" +
      '<div class="item-info">' +
        '<div class="item-name">' + def.name + "</div>" +
        '<div class="item-desc">' + (def.boost > 0 ? "+" + Math.round(def.boost * 100) + "% к клику" : "Без буста") + "</div>" +
      "</div>";
    const btn = document.createElement("button");
    btn.className = "buy-btn";
    if (active) {
      btn.classList.add("active");
      btn.textContent = "Выбрано";
      btn.disabled = true;
    } else if (owned) {
      btn.classList.add("owned");
      btn.textContent = "Выбрать";
      btn.addEventListener("click", () => {
        state.activeSkin = def.id;
        renderGame();
      });
    } else {
      btn.textContent = "🪙 " + formatNumber(def.cost);
      btn.disabled = !canAfford(def.cost);
      btn.addEventListener("click", () => buySkin(def));
    }
    item.appendChild(btn);
    container.appendChild(item);
  }
}

function renderGame() {
  renderCoins();
  renderUpgrades();
  renderBackgrounds();
  renderSkins();
  const soup = document.getElementById("soup");
  const skin = getActiveSkin();
  soup.textContent = skin.emoji;
}

function buyUpgrade(def) {
  const cost = upgradeCost(def);
  if (!canAfford(cost)) return;
  spend(cost);
  state.upgrades[def.id] = (state.upgrades[def.id] || 0) + 1;
  renderGame();
  saveGame();
}

function buyBackground(def) {
  if (!canAfford(def.cost)) return;
  spend(def.cost);
  state.ownedBackgrounds.push(def.id);
  state.activeBackground = def.id;
  applyBackground();
  renderGame();
  saveGame();
}

function buySkin(def) {
  if (!canAfford(def.cost)) return;
  spend(def.cost);
  state.ownedSkins.push(def.id);
  state.activeSkin = def.id;
  renderGame();
  saveGame();
}

function spawnFloatText(x, y, text) {
  const el = document.createElement("div");
  el.className = "float-text";
  el.textContent = text;
  el.style.left = x - 20 + "px";
  el.style.top = y - 30 + "px";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);
}

function onSoupClick(event) {
  const value = clickValue();
  if (!state.infiniteMoney) state.coins += value;
  state.totalEarned += value;
  state.totalClicks++;
  spawnFloatText(event.clientX, event.clientY, "+" + formatNumber(value));
  renderCoins();
  const soup = document.getElementById("soup");
  soup.classList.remove("pulse");
  void soup.offsetWidth;
  soup.classList.add("pulse");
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
  if (code === SECRET_CODE.toLowerCase()) {
    state.infiniteMoney = true;
    state.coins = Infinity;
    saveGame();
    message.textContent = "✅ Код принят! Бесконечные деньги активированы!";
    message.className = "code-message success";
    renderMenu();
    setTimeout(closeCodeModal, 1200);
  } else {
    message.textContent = "❌ Неверный код!";
    message.className = "code-message error";
  }
}

function init() {
  loadGame();
  applyBackground();
  renderMenu();

  document.getElementById("btn-play").addEventListener("click", () => {
    lastAutoTick = Date.now();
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

  document.getElementById("soup").addEventListener("click", onSoupClick);

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("tab-" + tab.dataset.tab).classList.add("active");
    });
  });

  setInterval(gameLoop, 1000);
  window.addEventListener("beforeunload", saveGame);
}

init();
