"use strict";

const BEST_KEY = "towerDefenseBest_v1";
const W = 960, H = 540;
const ROAD_HALF = 26;
const START_MONEY = 280;
const START_LIVES = 20;

const PATH = [
  [-30, 110], [190, 110], [190, 300], [400, 300], [400, 140],
  [620, 140], [620, 400], [830, 400], [830, 230], [990, 230],
];

const TOWERS = [
  {
    id: "ru", name: "Россия", weapon: "РСЗО «Град»", desc: "Урон по площади",
    cost: 110, range: 145, rate: 1.1, damage: 15, splash: 52,
    flagCss: "linear-gradient(180deg,#fff 33%,#0039a6 33% 66%,#d52b1e 66%)",
    kind: "shell",
  },
  {
    id: "us", name: "США", weapon: "Крылатая ракета", desc: "Мощный удар вдаль",
    cost: 175, range: 230, rate: 0.45, damage: 80, splash: 34,
    flagCss: "linear-gradient(180deg,#b22234 33%,#fff 33% 66%,#3c3b6e 66%)",
    kind: "missile",
  },
  {
    id: "de", name: "Германия", weapon: "«Леопард-2»", desc: "Скорострельная пушка",
    cost: 90, range: 115, rate: 3, damage: 7,
    flagCss: "linear-gradient(180deg,#000 33%,#dd0000 33% 66%,#ffce00 66%)",
    kind: "bullet",
  },
  {
    id: "fr", name: "Франция", weapon: "Слезоточивый газ", desc: "Замедляет врагов",
    cost: 105, range: 140, rate: 1, damage: 6, slow: 0.45, slowTime: 1.8,
    flagCss: "linear-gradient(90deg,#0055a4 33%,#fff 33% 66%,#ef4135 66%)",
    kind: "gas",
  },
  {
    id: "gb", name: "Британия", weapon: "Отряд SAS", desc: "Яд: урон со временем",
    cost: 140, range: 155, rate: 0.9, damage: 8, poison: 7, poisonTime: 3,
    flagCss: "linear-gradient(180deg,#012169 30%,#fff 30% 40%,#c8102e 40% 60%,#fff 60% 70%,#012169 70%)",
    kind: "bullet",
  },
  {
    id: "jp", name: "Япония", weapon: "Дроны-камикадзе", desc: "Дальний бой, 25% крит x3",
    cost: 130, range: 195, rate: 1.5, damage: 12, crit: 0.25,
    flagCss: "radial-gradient(circle 9px at 50% 50%,#bc002d 98%,transparent),#fff",
    kind: "bullet",
  },
  {
    id: "cn", name: "Китай", weapon: "Тесла «Стена»", desc: "Цепной разряд по 3 целям",
    cost: 195, range: 160, rate: 0.85, damage: 20, chain: 3,
    flagCss: "#de2910",
    kind: "chain",
  },
];

const ENEMY_TYPES = {
  tank:  { hp: 34, speed: 55, reward: 8,  r: 12, armor: 0, color: "#8a9a5b", leak: 1 },
  bike:  { hp: 20, speed: 105, reward: 6, r: 9,  armor: 0, color: "#c9a227", leak: 1 },
  heavy: { hp: 80, speed: 38, reward: 15, r: 14, armor: 3, color: "#5b6770", leak: 2 },
  boss:  { hp: 340, speed: 30, reward: 110, r: 20, armor: 6, color: "#7c241a", leak: 5 },
};

const state = {
  screen: "menu",
  money: START_MONEY,
  lives: START_LIVES,
  wave: 0,
  speed: 1,
  towers: [],
  enemies: [],
  shots: [],
  effects: [],
  spawnQueue: [],
  spawnTimer: 0,
  waveActive: false,
  pendingWave: false,
  selectedDef: null,
  selectedTower: null,
  placing: false,
  ghost: null,
  over: false,
  time: 0,
};

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const $ = (id) => document.getElementById(id);

const pathCache = (() => {
  const pts = [];
  let total = 0;
  for (let i = 0; i < PATH.length - 1; i++) {
    const [x1, y1] = PATH[i], [x2, y2] = PATH[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    pts.push({ x1, y1, x2, y2, len, start: total });
    total += len;
  }
  return { segs: pts, total };
})();

function posAt(dist) {
  const segs = pathCache.segs;
  if (dist <= 0) {
    const s = segs[0];
    return { x: s.x1, y: s.y1, angle: Math.atan2(s.y2 - s.y1, s.x2 - s.x1) };
  }
  for (const s of segs) {
    if (dist <= s.start + s.len) {
      const t = (dist - s.start) / s.len;
      return {
        x: s.x1 + (s.x2 - s.x1) * t,
        y: s.y1 + (s.y2 - s.y1) * t,
        angle: Math.atan2(s.y2 - s.y1, s.x2 - s.x1),
      };
    }
  }
  const last = segs[segs.length - 1];
  return { x: last.x2, y: last.y2, angle: Math.atan2(last.y2 - last.y1, last.x2 - last.x1) };
}

function distToPath(x, y) {
  let best = Infinity;
  for (const s of pathCache.segs) {
    const dx = s.x2 - s.x1, dy = s.y2 - s.y1;
    const t = Math.max(0, Math.min(1, ((x - s.x1) * dx + (y - s.y1) * dy) / (s.len * s.len)));
    best = Math.min(best, Math.hypot(x - (s.x1 + dx * t), y - (s.y1 + dy * t)));
  }
  return best;
}

function towerStats(def, level) {
  const k = level - 1;
  return {
    damage: Math.round(def.damage * Math.pow(1.65, k)),
    range: Math.round(def.range * (1 + 0.09 * k)),
    rate: def.rate * (1 + 0.15 * k),
    splash: def.splash ? Math.round(def.splash * (1 + 0.12 * k)) : 0,
    poison: def.poison ? Math.round(def.poison * (1 + 0.6 * k)) : 0,
    chain: def.chain ? def.chain + k : 0,
    slow: def.slow ? Math.max(0.2, def.slow - 0.06 * k) : 0,
  };
}

function upgradeCost(def, level) {
  return Math.round(def.cost * (level === 1 ? 0.85 : 1.45));
}

function invested(tower) {
  let sum = tower.def.cost;
  for (let l = 1; l < tower.level; l++) sum += upgradeCost(tower.def, l);
  return sum;
}

function buildWave(n) {
  const hpMul = 1 + 0.38 * (n - 1) + 0.028 * n * n;
  const spdMul = 1 + 0.012 * n;
  const list = [];
  const push = (type, count, gap) => {
    for (let i = 0; i < count; i++) list.push({ type, gap });
  };
  if (n % 5 === 0) {
    push("bike", 4 + n, 0.45);
    push("boss", Math.floor(n / 10) + 1, 2.2);
    push("heavy", 3 + Math.floor(n / 2), 0.9);
  } else if (n % 3 === 0) {
    push("bike", 4 + n, 0.35);
    push("heavy", 2 + Math.floor(n / 2), 0.8);
    push("tank", 2 + n, 0.6);
  } else {
    push("tank", 5 + n, 0.55);
    if (n >= 3) push("bike", Math.floor(n / 2) + 2, 0.35);
    if (n >= 6) push("heavy", Math.floor(n / 4) + 1, 0.9);
  }
  return { list, hpMul, spdMul, rewardMul: 1 + 0.05 * n };
}

function startWave(early) {
  if (state.over) return;
  if (state.waveActive) {
    const bonus = 25 + state.wave * 2;
    state.money += bonus;
    addEffect({ type: "text", text: "+" + bonus + " 🪙 за смелость!", x: W / 2, y: 90, color: "#ffd769" });
    state.pendingWave = true;
    updateHud();
    return;
  }
  state.wave++;
  const w = buildWave(state.wave);
  state.spawnQueue = w.list.map((e, i) => ({ ...e, delay: i === 0 ? 0.3 : e.gap }));
  state.spawnTimer = 0;
  state.waveActive = true;
  state.waveMod = w;
  showBanner(state.wave % 5 === 0 ? "ВОЛНА " + state.wave + " — БОСС!" : "ВОЛНА " + state.wave);
  $("btn-wave").disabled = true;
  updateHud();
}

function endWave() {
  state.waveActive = false;
  const bonus = 30 + state.wave * 7;
  state.money += bonus;
  addEffect({ type: "text", text: "Волна " + state.wave + " зачищена! +" + bonus + " 🪙", x: W / 2, y: 90, color: "#9fe08a" });
  saveBest();
  if (state.pendingWave) {
    state.pendingWave = false;
    setTimeout(() => startWave(false), 400);
  }
  updateHud();
}

function spawnEnemy(type, hpMul, spdMul, rewardMul) {
  const t = ENEMY_TYPES[type];
  state.enemies.push({
    type, dist: 0,
    hp: Math.round(t.hp * hpMul),
    maxHp: Math.round(t.hp * hpMul),
    speed: t.speed * spdMul,
    reward: Math.round(t.reward * rewardMul),
    r: t.r, armor: t.armor, leak: t.leak, color: t.color,
    slowFactor: 1, slowLeft: 0, poisonDps: 0, poisonLeft: 0, poisonTick: 0,
    x: PATH[0][0], y: PATH[0][1],
  });
}

function addEffect(e) {
  e.life = e.life || 0.5;
  e.maxLife = e.life;
  state.effects.push(e);
}

function findTarget(tower, range) {
  let best = null, bestDist = -1;
  for (const e of state.enemies) {
    if (e.hp <= 0) continue;
    if (Math.hypot(e.x - tower.x, e.y - tower.y) > range + e.r) continue;
    if (e.dist > bestDist) { bestDist = e.dist; best = e; }
  }
  return best;
}

function damageEnemy(e, dmg, opts = {}) {
  if (e.hp <= 0) return;
  const real = Math.max(1, dmg - (opts.pierce ? 0 : e.armor));
  e.hp -= real;
  if (opts.slow) { e.slowFactor = Math.min(e.slowFactor, opts.slow); e.slowLeft = Math.max(e.slowLeft, opts.slowTime); }
  if (opts.poison) { e.poisonDps = Math.max(e.poisonDps, opts.poison); e.poisonLeft = Math.max(e.poisonLeft, opts.poisonTime); }
  if (e.hp <= 0) {
    state.money += e.reward;
    addEffect({ type: "text", text: "+" + e.reward, x: e.x, y: e.y - 14, color: "#ffd769", life: 0.8 });
    addEffect({ type: "boom", x: e.x, y: e.y, r: e.r * 1.4, color: "#6a6a4a" });
  }
}

function towerFire(tower, target) {
  const s = tower.stats;
  const def = tower.def;
  const angle = Math.atan2(target.y - tower.y, target.x - tower.x);
  tower.angle = angle;
  tower.cooldown = 1 / s.rate;
  addEffect({ type: "muzzle", x: tower.x + Math.cos(angle) * 18, y: tower.y + Math.sin(angle) * 18, life: 0.1 });

  if (def.kind === "shell" || def.kind === "missile") {
    state.shots.push({
      x: tower.x, y: tower.y, target, speed: def.kind === "missile" ? 320 : 260,
      damage: s.damage, splash: s.splash, tower, color: def.kind === "missile" ? "#d9e3ea" : "#c8d6b0",
      kind: def.kind,
    });
  } else if (def.kind === "bullet") {
    const crit = def.crit && Math.random() < def.crit;
    state.shots.push({
      x: tower.x, y: tower.y, target, speed: 480, damage: crit ? s.damage * 3 : s.damage,
      splash: 0, tower, color: crit ? "#ff9f43" : "#f4e6c0", kind: "bullet",
      poison: s.poison, poisonTime: def.poisonTime,
    });
    if (crit) addEffect({ type: "text", text: "КРИТ!", x: target.x, y: target.y - 20, color: "#ff9f43", life: 0.6 });
  } else if (def.kind === "gas") {
    addEffect({ type: "gas", x: target.x, y: target.y, life: 0.7 });
    damageEnemy(target, s.damage, { slow: s.slow, slowTime: def.slowTime });
  } else if (def.kind === "chain") {
    let current = target, dmg = s.damage;
    const hit = new Set();
    for (let i = 0; i < s.chain && current; i++) {
      hit.add(current);
      addEffect({ type: "zap", x1: i === 0 ? tower.x : current.x, y1: i === 0 ? tower.y : current.y, x2: current.x, y2: current.y, life: 0.2 });
      damageEnemy(current, dmg);
      dmg = Math.round(dmg * 0.65);
      let next = null, nd = 130;
      for (const e of state.enemies) {
        if (e.hp <= 0 || hit.has(e)) continue;
        const d = Math.hypot(e.x - current.x, e.y - current.y);
        if (d < nd) { nd = d; next = e; }
      }
      current = next;
    }
  }
}

function update(dt) {
  state.time += dt;

  if (state.waveActive) {
    state.spawnTimer += dt;
    while (state.spawnQueue.length && state.spawnQueue[0].delay <= state.spawnTimer) {
      const item = state.spawnQueue.shift();
      spawnEnemy(item.type, state.waveMod.hpMul, state.waveMod.spdMul, state.waveMod.rewardMul);
    }
  }

  for (const e of state.enemies) {
    if (e.hp <= 0) continue;
    if (e.slowLeft > 0) { e.slowLeft -= dt; if (e.slowLeft <= 0) e.slowFactor = 1; }
    if (e.poisonLeft > 0) {
      e.poisonLeft -= dt;
      e.poisonTick += dt;
      while (e.poisonTick >= 0.5) {
        e.poisonTick -= 0.5;
        damageEnemy(e, e.poisonDps * 0.5, { pierce: true });
        if (e.hp <= 0) break;
      }
    }
    if (e.hp <= 0) continue;
    e.dist += e.speed * e.slowFactor * dt;
    const p = posAt(e.dist);
    e.x = p.x; e.y = p.y; e.angle = p.angle;
    if (e.dist >= pathCache.total) {
      e.hp = 0;
      state.lives -= e.leak;
      addEffect({ type: "text", text: "-" + e.leak + " ❤️", x: W - 60, y: p.y, color: "#ff6b6b", life: 0.9 });
      if (state.lives <= 0 && !state.over) gameOver();
    }
  }

  for (const t of state.towers) {
    t.cooldown -= dt;
    if (t.cooldown <= 0) {
      const target = findTarget(t, t.stats.range);
      if (target) towerFire(t, target);
      else t.cooldown = Math.min(t.cooldown + dt, 0.05);
    }
  }

  for (const s of state.shots) {
    if (!s.target || s.target.hp <= 0) {
      if (s.splash > 0) explodeShot(s);
      s.dead = true;
      continue;
    }
    const dx = s.target.x - s.x, dy = s.target.y - s.y;
    const d = Math.hypot(dx, dy);
    const step = s.speed * dt;
    if (d <= step + s.target.r) {
      if (s.splash > 0) {
        s.x = s.target.x; s.y = s.target.y;
        explodeShot(s);
      } else {
        damageEnemy(s.target, s.damage, { poison: s.poison, poisonTime: s.poisonTime });
      }
      s.dead = true;
      continue;
    }
    s.x += (dx / d) * step;
    s.y += (dy / d) * step;
  }
  state.shots = state.shots.filter((s) => !s.dead);

  state.enemies = state.enemies.filter((e) => e.hp > 0);
  state.effects = state.effects.filter((e) => {
    e.life -= dt;
    return e.life > 0;
  });

  if (state.waveActive && state.spawnQueue.length === 0 && state.enemies.length === 0) endWave();
}

function explodeShot(s) {
  addEffect({ type: "boom", x: s.x, y: s.y, r: s.splash, color: s.kind === "missile" ? "#ffb347" : "#e8e0c8", life: 0.4 });
  for (const e of state.enemies) {
    if (e.hp <= 0) continue;
    const d = Math.hypot(e.x - s.x, e.y - s.y);
    if (d <= s.splash + e.r) {
      const falloff = Math.max(0.4, 1 - d / (s.splash + e.r));
      damageEnemy(e, s.damage * falloff);
    }
  }
}

function gameOver() {
  state.over = true;
  saveBest();
  $("go-text").textContent = "Ты продержался " + state.wave + " " + plural(state.wave) + ". Лучший результат: " + bestWave() + ".";
  $("gameover-modal").classList.remove("hidden");
}

function plural(n) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "волну";
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return "волны";
  return "волн";
}

function bestWave() {
  return parseInt(localStorage.getItem(BEST_KEY) || "0", 10);
}

function saveBest() {
  if (state.wave > bestWave()) localStorage.setItem(BEST_KEY, String(state.wave));
}

function showBanner(text) {
  const b = $("banner");
  b.textContent = text;
  b.classList.remove("hidden");
  void b.offsetWidth;
  b.classList.remove("banner");
  void b.offsetWidth;
  b.classList.add("banner");
  setTimeout(() => b.classList.add("hidden"), 1600);
}

function updateHud() {
  $("hud-money").textContent = state.money;
  $("hud-lives").textContent = Math.max(0, state.lives);
  $("hud-wave").textContent = state.wave;
  const btn = $("btn-wave");
  if (!state.waveActive) {
    btn.textContent = "Начать волну " + (state.wave + 1);
    btn.disabled = state.over;
  } else {
    const bonus = 25 + state.wave * 2;
    btn.textContent = "Позвать волну " + (state.wave + 1) + " раньше (+" + bonus + " 🪙)";
    btn.disabled = false;
  }
  document.querySelectorAll(".shop-card").forEach((card) => {
    const def = TOWERS.find((t) => t.id === card.dataset.id);
    card.classList.toggle("poor", state.money < def.cost);
  });
  if (state.selectedTower) fillTowerPanel(state.selectedTower);
}

function drawFlag(id, x, y, w, h) {
  const hw = w / 2, hh = h / 2;
  ctx.save();
  ctx.translate(x, y);
  if (id === "jp") {
    ctx.fillStyle = "#fff"; ctx.fillRect(-hw, -hh, w, h);
    ctx.fillStyle = "#bc002d"; ctx.beginPath(); ctx.arc(0, 0, h * 0.3, 0, Math.PI * 2); ctx.fill();
  } else if (id === "us") {
    ctx.fillStyle = "#b22234"; ctx.fillRect(-hw, -hh, w, h);
    ctx.fillStyle = "#fff";
    for (let i = 0; i < 3; i++) ctx.fillRect(-hw, -hh + h * (0.14 + i * 0.28), w, h * 0.13);
    ctx.fillStyle = "#3c3b6e"; ctx.fillRect(-hw, -hh, w * 0.45, h * 0.5);
  } else if (id === "gb") {
    ctx.fillStyle = "#012169"; ctx.fillRect(-hw, -hh, w, h);
    ctx.strokeStyle = "#fff"; ctx.lineWidth = h * 0.22;
    ctx.beginPath(); ctx.moveTo(-hw, -hh); ctx.lineTo(hw, hh); ctx.moveTo(hw, -hh); ctx.lineTo(-hw, hh); ctx.stroke();
    ctx.strokeStyle = "#c8102e"; ctx.lineWidth = h * 0.12;
    ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.lineTo(hw, 0); ctx.moveTo(0, -hh); ctx.lineTo(0, hh); ctx.stroke();
  } else if (id === "cn") {
    ctx.fillStyle = "#de2910"; ctx.fillRect(-hw, -hh, w, h);
    ctx.fillStyle = "#ffde00";
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * (Math.PI * 4 / 5);
      const px = Math.cos(a) * h * 0.16, py = Math.sin(a) * h * 0.16;
      i === 0 ? ctx.moveTo(px - hw + h * 0.28, py) : ctx.lineTo(px - hw + h * 0.28, py);
    }
    ctx.closePath(); ctx.fill();
  } else if (id === "fr") {
    ctx.fillStyle = "#0055a4"; ctx.fillRect(-hw, -hh, hw, h);
    ctx.fillStyle = "#fff"; ctx.fillRect(-hw + hw, -hh, hw, h);
    ctx.fillStyle = "#ef4135"; ctx.fillRect(0, -hh, hw, h);
  } else if (id === "de") {
    ctx.fillStyle = "#000"; ctx.fillRect(-hw, -hh, w, h / 3);
    ctx.fillStyle = "#dd0000"; ctx.fillRect(-hw, -hh + h / 3, w, h / 3);
    ctx.fillStyle = "#ffce00"; ctx.fillRect(-hw, -hh + (2 * h) / 3, w, h / 3);
  } else {
    ctx.fillStyle = "#fff"; ctx.fillRect(-hw, -hh, w, h / 3);
    ctx.fillStyle = "#0039a6"; ctx.fillRect(-hw, -hh + h / 3, w, h / 3);
    ctx.fillStyle = "#d52b1e"; ctx.fillRect(-hw, -hh + (2 * h) / 3, w, h / 3);
  }
  ctx.restore();
}

function drawMap() {
  ctx.fillStyle = "#3f6b3f";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(0,0,0,0.07)";
  for (let x = 0; x < W; x += 64) {
    for (let y = (x / 64) % 2 === 0 ? 0 : 32; y < H; y += 64) ctx.fillRect(x, y, 64, 64);
  }

  ctx.strokeStyle = "#6b4f2e";
  ctx.lineWidth = ROAD_HALF * 2 + 8;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  PATH.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();

  ctx.strokeStyle = "#8a6b42";
  ctx.lineWidth = ROAD_HALF * 2;
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 3;
  ctx.setLineDash([16, 14]);
  ctx.stroke();
  ctx.setLineDash([]);

  const end = posAt(pathCache.total);
  ctx.fillStyle = "#7c241a";
  ctx.beginPath();
  ctx.arc(Math.min(end.x, W - 30), end.y, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "22px Arial";
  ctx.textAlign = "center";
  ctx.fillText("🏰", Math.min(end.x, W - 30), end.y + 8);

  for (const t of state.towers) drawTower(t, false);
  if (state.placing && state.ghost) drawTower(state.ghost, true);
  if (state.selectedTower) {
    const s = state.selectedTower.stats;
    ctx.strokeStyle = "rgba(255,215,105,0.8)";
    ctx.fillStyle = "rgba(255,215,105,0.1)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(state.selectedTower.x, state.selectedTower.y, s.range, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  }
}

function drawTower(t, ghost) {
  const def = t.def;
  ctx.save();
  ctx.globalAlpha = ghost ? 0.55 : 1;

  ctx.beginPath();
  ctx.arc(t.x, t.y, 17, 0, Math.PI * 2);
  ctx.fillStyle = "#2c2c24";
  ctx.fill();
  ctx.strokeStyle = ghost ? (t.valid ? "#9fe08a" : "#ff6b6b") : "#14140f";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.save();
  ctx.translate(t.x, t.y);
  ctx.rotate(t.angle);
  ctx.fillStyle = "#4a4a3a";
  ctx.fillRect(6, -3.5, 20, 7);
  ctx.fillStyle = "#33332a";
  ctx.fillRect(2, -5.5, 10, 11);
  ctx.restore();

  ctx.fillStyle = "#d9d2c5";
  ctx.fillRect(t.x - 1.5, t.y - 30, 3, 18);
  drawFlag(def.id, t.x, t.y - 32, 26, 16);

  if (!ghost && t.level > 1) {
    ctx.fillStyle = "#ffd769";
    for (let i = 0; i < t.level - 1; i++) {
      ctx.beginPath();
      ctx.arc(t.x - 6 + i * 6, t.y + 13, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawEnemies() {
  for (const e of state.enemies) {
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.rotate(e.angle || 0);
    ctx.fillStyle = e.color;
    if (e.type === "bike") {
      ctx.fillRect(-8, -4, 16, 8);
      ctx.fillStyle = "#222"; ctx.beginPath(); ctx.arc(-7, 0, 4, 0, Math.PI * 2); ctx.arc(7, 0, 4, 0, Math.PI * 2); ctx.fill();
    } else if (e.type === "boss") {
      ctx.fillRect(-18, -13, 36, 26);
      ctx.fillStyle = "#4a1508"; ctx.fillRect(-22, -16, 10, 32);
      ctx.fillStyle = "#222"; ctx.fillRect(-24, -17, 8, 8); ctx.fillRect(-24, 9, 8, 8); ctx.fillRect(14, -17, 8, 8); ctx.fillRect(14, 9, 8, 8);
      ctx.fillStyle = "#ffd769"; ctx.fillRect(-6, -5, 14, 10);
    } else {
      ctx.fillRect(-12, -8, 24, 16);
      ctx.fillStyle = "#222"; ctx.fillRect(-16, -10, 7, 20); ctx.fillRect(9, -10, 7, 20);
      ctx.fillStyle = "#3a3a2c"; ctx.fillRect(2, -3, 12, 6);
    }
    ctx.restore();

    if (e.slowFactor < 1) {
      ctx.strokeStyle = "rgba(120,200,255,0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r + 3, 0, Math.PI * 2); ctx.stroke();
    }
    if (e.poisonLeft > 0) {
      ctx.fillStyle = "rgba(120,220,80,0.35)";
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r + 2, 0, Math.PI * 2); ctx.fill();
    }

    const w = e.r * 2.4, frac = Math.max(0, e.hp / e.maxHp);
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.fillRect(e.x - w / 2, e.y - e.r - 9, w, 5);
    ctx.fillStyle = frac > 0.5 ? "#7fd65a" : frac > 0.25 ? "#ffd769" : "#ff6b6b";
    ctx.fillRect(e.x - w / 2, e.y - e.r - 9, w * frac, 5);
  }
}

function drawShots() {
  for (const s of state.shots) {
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.kind === "missile" ? 5 : s.kind === "shell" ? 4 : 2.5, 0, Math.PI * 2);
    ctx.fill();
    if (s.kind === "missile") {
      ctx.strokeStyle = "rgba(255,179,71,0.6)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - (s.target ? (s.target.x - s.x) * 0.06 : 0) - 6, s.y - 6);
      ctx.stroke();
    }
  }
}

function drawEffects() {
  for (const e of state.effects) {
    const t = e.life / e.maxLife;
    if (e.type === "boom") {
      ctx.strokeStyle = e.color;
      ctx.globalAlpha = t;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (1.4 - t * 0.4), 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = t * 0.5;
      ctx.fillStyle = e.color;
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (e.type === "text") {
      ctx.globalAlpha = Math.min(1, t * 2);
      ctx.fillStyle = e.color;
      ctx.font = "bold 15px Arial";
      ctx.textAlign = "center";
      ctx.fillText(e.text, e.x, e.y - (1 - t) * 26);
      ctx.globalAlpha = 1;
    } else if (e.type === "muzzle") {
      ctx.globalAlpha = t;
      ctx.fillStyle = "#ffe9a8";
      ctx.beginPath(); ctx.arc(e.x, e.y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    } else if (e.type === "gas") {
      ctx.globalAlpha = t * 0.7;
      ctx.fillStyle = "#b8c9e8";
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(e.x + Math.cos(e.maxLife * 7 + i * 2) * 8 * (1 - t), e.y + Math.sin(e.maxLife * 9 + i) * 7, 9 - i * 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (e.type === "zap") {
      ctx.globalAlpha = t;
      ctx.strokeStyle = "#8ad9ff";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(e.x1, e.y1);
      const mx = (e.x1 + e.x2) / 2 + (Math.random() - 0.5) * 16;
      const my = (e.y1 + e.y2) / 2 + (Math.random() - 0.5) * 16;
      ctx.lineTo(mx, my);
      ctx.lineTo(e.x2, e.y2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
}

function render() {
  drawMap();
  drawEnemies();
  drawShots();
  drawEffects();
}

let last = performance.now();
function loop(now) {
  if (state.screen === "game" && !state.over) {
    let dt = Math.min(0.05, (now - last) / 1000);
    for (let i = 0; i < state.speed; i++) update(dt);
    updateHudThrottled(now);
    render();
  }
  last = now;
  requestAnimationFrame(loop);
}

let hudLast = 0;
function updateHudThrottled(now) {
  if (now - hudLast > 250) {
    hudLast = now;
    updateHud();
  }
}

function toCanvas(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * W,
    y: ((ev.clientY - rect.top) / rect.height) * H,
  };
}

function placementValid(x, y) {
  if (x < 20 || x > W - 20 || y < 20 || y > H - 20) return false;
  if (distToPath(x, y) < ROAD_HALF + 16) return false;
  for (const t of state.towers) {
    if (Math.hypot(t.x - x, t.y - y) < 36) return false;
  }
  return true;
}

canvas.addEventListener("pointermove", (ev) => {
  if (!state.placing || !state.selectedDef) return;
  const p = toCanvas(ev);
  const valid = placementValid(p.x, p.y);
  state.ghost = { x: p.x, y: p.y, def: state.selectedDef, level: 1, angle: -Math.PI / 2, stats: towerStats(state.selectedDef, 1), valid };
});

canvas.addEventListener("pointerleave", () => {
  state.ghost = null;
});

canvas.addEventListener("pointerdown", (ev) => {
  if (state.screen !== "game" || state.over) return;
  const p = toCanvas(ev);

  if (state.placing && state.selectedDef) {
    if (!placementValid(p.x, p.y)) {
      addEffect({ type: "text", text: "Здесь нельзя!", x: p.x, y: p.y, color: "#ff6b6b", life: 0.7 });
      return;
    }
    if (state.money < state.selectedDef.cost) {
      addEffect({ type: "text", text: "Не хватает монет!", x: p.x, y: p.y, color: "#ff6b6b", life: 0.7 });
      return;
    }
    state.money -= state.selectedDef.cost;
    const tower = {
      def: state.selectedDef, level: 1, x: p.x, y: p.y,
      angle: -Math.PI / 2, cooldown: 0,
      stats: towerStats(state.selectedDef, 1),
    };
    state.towers.push(tower);
    if (ev.shiftKey || state.money < state.selectedDef.cost) deselect();
    state.selectedTower = null;
    $("tower-panel").classList.add("hidden");
    updateHud();
    return;
  }

  let clicked = null;
  for (const t of state.towers) {
    if (Math.hypot(t.x - p.x, t.y - p.y) < 24) clicked = t;
  }
  state.selectedTower = clicked;
  if (clicked) {
    fillTowerPanel(clicked);
    $("tower-panel").classList.remove("hidden");
  } else {
    $("tower-panel").classList.add("hidden");
  }
});

function fillTowerPanel(tower) {
  const s = tower.stats;
  const def = tower.def;
  $("tp-flag").style.background = def.flagCss;
  $("tp-name").textContent = def.name;
  $("tp-level").textContent = "Уровень " + tower.level + " / 3";
  let stats = "Урон: " + s.damage + " · Радиус: " + s.range + " · Выстрелов/с: " + s.rate.toFixed(1);
  if (s.splash) stats += "\nВзрыв: " + s.splash + " px";
  if (s.poison) stats += "\nЯд: " + s.poison + "/с (3с)";
  if (s.chain) stats += "\nЦепь: " + s.chain + " цели";
  if (s.slow) stats += "\nЗамедление: " + Math.round((1 - s.slow) * 100) + "%";
  if (def.crit) stats += "\nКрит: " + Math.round(def.crit * 100) + "% (x3)";
  $("tp-stats").textContent = stats;
  $("tp-stats").innerText = stats;

  const up = $("tp-upgrade");
  if (tower.level >= 3) {
    up.textContent = "Макс. уровень";
    up.disabled = true;
  } else {
    const cost = upgradeCost(def, tower.level);
    up.textContent = "Улучшить (" + cost + " 🪙)";
    up.disabled = state.money < cost;
  }
  $("tp-sell").textContent = "Продать (+" + Math.round(invested(tower) * 0.6) + " 🪙)";
}

$("tp-upgrade").addEventListener("click", () => {
  const t = state.selectedTower;
  if (!t || t.level >= 3) return;
  const cost = upgradeCost(t.def, t.level);
  if (state.money < cost) return;
  state.money -= cost;
  t.level++;
  t.stats = towerStats(t.def, t.level);
  addEffect({ type: "text", text: "Уровень " + t.level + "!", x: t.x, y: t.y - 26, color: "#ffd769", life: 0.8 });
  fillTowerPanel(t);
  updateHud();
});

$("tp-sell").addEventListener("click", () => {
  const t = state.selectedTower;
  if (!t) return;
  const refund = Math.round(invested(t) * 0.6);
  state.money += refund;
  state.towers = state.towers.filter((x) => x !== t);
  state.selectedTower = null;
  $("tower-panel").classList.add("hidden");
  addEffect({ type: "text", text: "+" + refund + " 🪙", x: t.x, y: t.y, color: "#ffd769", life: 0.8 });
  updateHud();
});

$("tp-close").addEventListener("click", () => {
  state.selectedTower = null;
  $("tower-panel").classList.add("hidden");
});

function deselect() {
  state.placing = false;
  state.selectedDef = null;
  state.ghost = null;
  document.querySelectorAll(".shop-card").forEach((c) => c.classList.remove("selected"));
}

function buildShop() {
  const shop = $("shop");
  for (const def of TOWERS) {
    const card = document.createElement("div");
    card.className = "shop-card";
    card.dataset.id = def.id;
    card.innerHTML =
      '<div class="sc-flag" style="background:' + def.flagCss + '"></div>' +
      '<div class="sc-name">' + def.name + "</div>" +
      '<div class="sc-weapon">' + def.desc + "</div>" +
      '<div class="sc-cost">' + def.cost + " 🪙</div>";
    card.addEventListener("click", () => {
      const already = card.classList.contains("selected");
      deselect();
      if (already) return;
      if (state.money < def.cost) {
        addEffect({ type: "text", text: "Не хватает монет!", x: W / 2, y: H / 2, color: "#ff6b6b", life: 0.8 });
        return;
      }
      state.selectedDef = def;
      state.placing = true;
      state.selectedTower = null;
      $("tower-panel").classList.add("hidden");
      card.classList.add("selected");
    });
    shop.appendChild(card);
  }
}

$("btn-wave").addEventListener("click", () => startWave(state.waveActive));
$("btn-speed").addEventListener("click", () => {
  state.speed = state.speed === 1 ? 2 : state.speed === 2 ? 3 : 1;
  $("btn-speed").textContent = "x" + state.speed;
});
$("btn-start").addEventListener("click", () => {
  $("menu-screen").classList.add("hidden");
  $("game-screen").classList.remove("hidden");
  state.screen = "game";
  updateHud();
});
$("go-retry").addEventListener("click", () => location.reload());

buildShop();
if (bestWave() > 0) $("menu-best").textContent = "🏆 Лучший результат: волна " + bestWave();
updateHud();
requestAnimationFrame(loop);
