import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Story missions, street events, and the 3D/2D marker feed that connects them.
// ---------------------------------------------------------------------------

const T = {
  bank: { x: -315, z: -17.8, r: 6.4, name: '市中心 · 港湾第一银行' },
};

// 《暴君》主线：三幕银行劫案。
// 第一幕是本金，第二幕是利息，第三幕是整座城的清算。
// 每一幕的「heist」步骤都由 BankHeist 完成后通过 onHeistComplete() 推进。
export const STORY = [
  {
    id: 'principal', chapter: '第一章 · 本金', title: '本金', en: 'PRINCIPAL', caller: '洛拉', reward: 500, heistTier: 1,
    briefing: [
      '洛拉：里科，三年了。他们把你从账本上划掉，连一块墓碑都懒得给你立。',
      '洛拉：港湾第一银行的金库里，锁着他们的第一批黑钱。去，把它搬出来。',
      '洛拉：记住——你不是回来讨生活的。你是回来讨债的。',
    ],
    steps: [
      { type: 'reach', target: T.bank, label: '去市中心 · 港湾第一银行', detail: '金色菱形指向市中心。走进港湾第一银行——那扇门后面，是这座城市欠你的第一笔账。' },
      { type: 'heist', label: '洗劫港湾第一银行的金库', detail: '按 E 开始：控制大堂 → 撬开金库 → 带着钱袋送回 CASA RICO。',
        onEnter: (g) => g.say('洛拉', '大堂里三把枪，金库里是他们的全部本金。按 E——让暴君城听见你的名字。', 4.8) },
    ],
    onComplete: (g) => {
      g.say('洛拉', '本金到手。从今晚起，暴君城的每一盏灯，都会为你的名字发抖。', 4.5);
      g.say('洛拉', '可他们刚把利息也存进去了。想拿，就再回去一次——这一次，他们知道你会来。', 4.8);
      g.ui.banner('主线推进 · 第一章完成', '本金到手', 'PRINCIPAL SECURED — 下一笔：利息', 'gold', 4200);
    },
  },
  {
    id: 'interest', chapter: '第二章 · 利息', title: '利息', en: 'INTEREST', caller: '洛拉', reward: 800, heistTier: 2,
    briefing: [
      '洛拉：银行加了双岗，金库换了新锁。他们以为你会怕。',
      '洛拉：利息翻了一倍。回去，把他们的底气也一起搬走。',
    ],
    steps: [
      { type: 'reach', target: T.bank, label: '回到市中心 · 港湾第一银行', detail: '还是那扇门。这一次，全城都知道你会来。' },
      { type: 'heist', label: '再洗劫一次 · 连本带利拿走', detail: '重装保安增援、警备升级。控制大堂 → 撬开金库 → 把钱袋送回 CASA RICO。',
        onEnter: (g) => g.say('洛拉', '重装保安在等你。别死在金库门前——你的账，还没收完。', 4.8) },
    ],
    onComplete: (g) => {
      g.say('洛拉', '连本带利。听见了吗？整座城都在关门。', 4.3);
      g.say('洛拉', '他们最后的钱、最后的枪、最后的底牌，都锁进了港湾第一银行。', 4.5);
      g.say('洛拉', '去吧，里科。让这场雨，洗干净你的王座。', 4.5);
      g.ui.banner('主线推进 · 第二章完成', '利息到手', 'INTEREST PAID — 下一笔：最终清算', 'gold', 4200);
    },
  },
  {
    id: 'reckoning', chapter: '终章 · 清算', title: '清算', en: 'THE RECKONING', caller: '洛拉', reward: 1500, heistTier: 3,
    briefing: [
      '洛拉：最后一笔。整座城的黑金、养老金、买命钱，全在港湾第一银行的金库里。',
      '洛拉：踏进那扇门，全城的警笛都会为你响起。',
      '洛拉：去拿回你的名字，里科。让暴君城知道——它的王，回来了。',
    ],
    steps: [
      { type: 'reach', target: T.bank, label: '重返市中心 · 港湾第一银行', detail: '去港湾第一银行。今晚，那里没有退路。' },
      { type: 'heist', label: '洗劫最后的金库 · 让全城听见你的名字', detail: '重装保安、全城通缉——拿下最后一道金库门，带着钱袋回 CASA RICO。',
        onEnter: (g) => g.say('洛拉', '把最后一道金库门打开。让暴君城听听，谁才是这里的主人。', 5.0) },
    ],
    onComplete: (g) => {
      g.say('洛拉', '听见了吗？全城的警笛，都在为你鸣钟。', 4.6);
      g.say('洛拉', '从今晚起，暴君城的每一本账上，只有两个字——暴君。', 5.0);
      g.say('里科', '把王座擦干净。我回来了。', 5.2);
      g.ui.banner('终章 · 暴君登基', '这座城市归你了', 'ALL HAIL THE TYRANT · 自由漫游已解锁', 'gold', 5200);
    },
  },
];

export class MissionSystem {
  constructor(game) {
    this.game = game;
    this.index = 0;
    this.active = null;
    this.offering = false;
    this.offerDelay = 3.2;
    this.storyDone = false;
    this.ringTimer = 0;
    this.markers = [];
  }

  resetForNewGame() {
    this.index = 0; this.active = null; this.offering = false; this.offerDelay = 4.0; this.storyDone = false;
    this.game.ui.phoneCall(false);
  }
  startFromSave(save) {
    this.index = Math.min(STORY.length, Math.max(0, save?.missionIndex || 0));
    this.storyDone = this.index >= STORY.length;
    this.active = null; this.offering = false; this.offerDelay = this.storyDone ? 0 : 4.0;
    this.game.ui.phoneCall(false);
  }

  get def() { return this.active?.def || STORY[this.index]; }

  update(dt) {
    const g = this.game;
    if (this.storyDone || !g.player.alive) return;
    if (!this.active) {
      if (!this.offering) {
        this.offerDelay -= dt;
        if (this.offerDelay <= 0) {
          this.offering = true; this.ringTimer = 0;
          g.ui.phoneCall(true, this.def.caller, `${this.def.title} · ${this.def.en}`);
        }
      } else {
        this.ringTimer -= dt;
        if (this.ringTimer <= 0) { this.ringTimer = 5.5; g.audio.phone(); }
      }
      return;
    }
    const a = this.active, def = a.def, step = def.steps[a.step];
    if (!step) return;
    let done = false;
    const pp = g.getPlayerPos();
    if (step.type === 'enterCar') {
      done = !!g.vehicles.current;
    } else if (step.type === 'reach') {
      const t = step.target;
      done = Math.hypot(pp.x - t.x, pp.z - t.z) <= t.r;
    } else if (step.type === 'combat') {
      done = a.thugs.length > 0 && a.thugs.every(p => !p.active || p.state === 'dead' || p.hp <= 0);
      if (done) g.audio.success();
    }
    if (done) this._advance();
  }

  acceptOffer() {
    if (!this.offering || this.active || this.storyDone) return false;
    const g = this.game;
    this.offering = false; g.ui.phoneCall(false);
    const def = STORY[this.index];
    this.active = { def, step: 0, thugs: [], startedAt: performance.now() / 1000, damageTaken: 0 };
    if (g.heist?.onStoryAccepted) g.heist.onStoryAccepted(def);
    g.audio.ui();
    for (const ln of def.briefing) { const i = ln.indexOf('：'); g.say(i >= 0 ? ln.slice(0, i) : def.caller, i >= 0 ? ln.slice(i + 1) : ln, 4.2); }
    g.ui.banner(def.chapter || '主线任务', def.title, `${def.en} · 赏金 $${def.reward.toLocaleString('en-US')}`, 'gold', 3200);
    this._enterStep();
    return true;
  }

  _enterStep() {
    const a = this.active; if (!a) return;
    const step = a.def.steps[a.step];
    if (!step) return;
    this.game.audio.beep(620, 0.08, 'sine', 0.1, 820);
    if (step.onEnter) step.onEnter(this.game, this);
    this.game.ui.hudDirty = true;
  }

  _advance() {
    const g = this.game, a = this.active; if (!a) return;
    a.step++;
    if (a.step >= a.def.steps.length) { this._complete(); return; }
    this._enterStep();
  }

  _complete() {
    const g = this.game, a = this.active, def = a.def;
    const time = Math.max(0, Math.round(performance.now() / 1000 - a.startedAt));
    a.thugs.forEach(p => { if (p && p.active) p.reserved = false; });
    this.active = null;
    this.index = Math.min(STORY.length, this.index + 1);
    this.storyDone = this.index >= STORY.length;
    this.offerDelay = 4.2;
    g.giveMoney(def.reward, true);
    g.addAmmo(24);
    g.restorePlayer(35, 30);
    g.stats.missionsDone++;
    g.audio.success();
    g.ui.missionComplete({ title: def.title, en: def.en, reward: def.reward, time, index: this.index, total: STORY.length });
    if (def.onComplete) def.onComplete(g);
    g.saveGame();
  }

  fail(reason) {
    const g = this.game, a = this.active; if (!a) return;
    a.thugs.forEach(p => { if (p && p.active && p.isEnemy && p.reserved) g.peds.deactivate(p); });
    this.active = null; this.offering = false; this.offerDelay = 4.5; this.ringTimer = 0;
    g.ui.toast(`任务失败 · ${reason} —— 稍后按 T 重新接听洛拉的电话`, 'bad');
    g.ui.missionCompleteHide?.();
    g.saveGame();
  }

  // BankHeist 在完成一次完整劫案（钱袋送达 CASA RICO）后调用。
  // 只有当前主线步骤是 heist 时，才推进剧情。
  onHeistComplete() {
    if (!this.active) return false;
    const step = this.active.def.steps[this.active.step];
    if (step && step.type === 'heist') { this._advance(); return true; }
    return false;
  }

  onPlayerRespawn() {
    if (this.active) { this.fail('你被击倒了'); return; }
    if (!this.storyDone) { this.offerDelay = Math.min(this.offerDelay, 3.0); this.offering = false; this.game.ui.phoneCall(false); }
  }

  _startClubFight() {
    const g = this.game, a = this.active; if (!a || a.thugs.length) return;
    const spots = [[-13, -8], [13, -8], [1, -16], [17, 2], [-8, 5]];
    const arr = [];
    for (const [dx, dz] of spots.slice(0, 4)) {
      const p = g.peds.spawnEnemy(578 + dx, 355 + dz, { style: 'thug', reserved: true, hp: 58, hasGun: true });
      if (p) arr.push(p);
    }
    a.thugs = arr;
    g.audio.phone();
    g.ui.toast('Afterglow 的打手冲了出来！左键开火', 'bad');
  }

  getHud() {
    if (!this.active) return null;
    const a = this.active, step = a.def.steps[a.step], pp = this.game.getPlayerPos();
    let progress = null, target = this._stepTarget();
    if (step.type === 'combat') progress = { current: a.thugs.filter(p => p.active && p.state !== 'dead' && p.hp > 0).length, total: a.thugs.length || 4, label: '剩余打手' };
    let dist = null;
    if (target) dist = Math.round(Math.hypot(pp.x - target.x, pp.z - target.z));
    return {
      title: a.def.title, en: a.def.en, caller: a.def.caller, label: step.label, detail: step.detail,
      step: a.step + 1, total: a.def.steps.length, progress, dist, target,
      offer: false,
    };
  }

  _stepTarget() {
    if (!this.active) return null;
    const step = this.active.def.steps[this.active.step];
    if (step.type === 'reach') return step.target;
    if (step.type === 'enterCar') {
      const p = this.game.getPlayerPos();
      const v = this.game.vehicles.nearestEnterable(p.x, p.z, 46);
      if (v) return { x: v.pos.x, z: v.pos.z, r: 3.2, name: '找一辆车' };
    }
    return null;
  }

  getMarkers() {
    const out = [];
    if (!this.active) return out;
    const step = this.active.def.steps[this.active.step];
    const t = this._stepTarget();
    if (t) out.push({ id: 'mission', x: t.x, z: t.z, r: Math.min(8, t.r ?? 4), color: 0xffd166, kind: 'mission', label: t.name || step.label, primary: true, beam: 24 });
    if (step.type === 'combat') {
      for (const p of this.active.thugs) if (p.active && p.state !== 'dead' && p.hp > 0) out.push({ id: 'enemy' + p.idx, x: p.x, z: p.z, r: 1.4, color: 0xff4f6e, kind: 'enemy', label: '打手', no3d: true });
    }
    return out;
  }
}

// ---------------------------------------------------------------------------
// Dynamic street events
// ---------------------------------------------------------------------------

const EVENT_DEFS = {
  purse: { label: '飞包夺回', en: 'PURSE SNATCH', color: 0xff7b9d, icon: 'purse' },
  duffel: { label: '无主手提箱', en: 'STRAY DUFFEL', color: 0x66f1df, icon: 'cash' },
  shakedown: { label: '街头勒索', en: 'SHAKEDOWN', color: 0xffb35e, icon: 'fist' },
  race: { label: '午夜街头赛', en: 'STREET RACE', color: 0x9b8cff, icon: 'flag' },
};

export class StreetEvents {
  constructor(game) {
    this.game = game;
    this.active = [];
    this.cooldown = 13;
    this.nextId = 1;
    this.history = [];
    this.markerCache = [];
    this._buildDuffelMesh();
  }

  _buildDuffelMesh() {
    const g = new THREE.Group();
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.38, 0.38), new THREE.MeshStandardMaterial({ color: 0x3a2b3c, roughness: 0.62, metalness: 0.1 }));
    bag.position.y = 0.33; g.add(bag);
    const strapMat = new THREE.MeshBasicMaterial({ color: 0xffd46a, toneMapped: false });
    for (const zz of [-0.19, 0.19]) { const s = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.035, 6, 12, Math.PI), strapMat); s.position.set(0, 0.36, zz); s.rotation.y = Math.PI / 2; s.rotation.z = -Math.PI / 2; g.add(s); }
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 0.4), strapMat); band.position.y = 0.33; g.add(band);
    const ringGeo = new THREE.RingGeometry(1.25, 1.55, 36); ringGeo.rotateX(-Math.PI / 2);
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x62f3db, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
    ring.position.y = 0.11; g.add(ring);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.2, 16, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0x62f3db, transparent: true, opacity: 0.11, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    beam.position.y = 8; g.add(beam);
    g.visible = false; this.game.scene.add(g); this.duffelMesh = g; this.duffelRing = ring; this.duffelBag = bag;
  }

  reset() {
    for (const ev of this.active.slice()) this._cleanup(ev);
    this.active.length = 0; this.cooldown = 15; this.history.length = 0;
    if (this.duffelMesh) this.duffelMesh.visible = false;
  }

  _cleanup(ev) {
    if (ev.type === 'purse') {
      if (ev.mugger && ev.mugger.active) this.game.peds.deactivate(ev.mugger);
      if (ev.victim && ev.victim.active) { ev.victim.reserved = false; ev.victim.role = 'civ'; if (ev.victim.state === 'idle') { ev.victim.state = 'walk'; ev.victim.idleTimer = 0; ev.victim.speed = ev.victim.walkSpeed; } }
    } else if (ev.type === 'shakedown') {
      for (const p of ev.thugs || []) if (p.active && p.isEnemy && p.reserved) this.game.peds.deactivate(p);
      if (ev.victim && ev.victim.active) { ev.victim.reserved = false; ev.victim.role = 'civ'; }
    } else if (ev.type === 'race') {
      if (ev.rival && ev.rival.ai === 'rival') { ev.rival.ai = 'parked'; ev.rival.driver = false; ev.rival.vel.set(0, 0, 0); ev.rival.speed = 0; ev.rival.isRival = false; }
      if (ev.rival && !this.game.vehicles.parked.includes(ev.rival)) this.game.vehicles.parked.push(ev.rival);
    } else if (ev.type === 'duffel') {
      if (this.duffelMesh) this.duffelMesh.visible = false;
    }
  }

  _finish(ev, success, text) {
    if (ev.done) return;
    ev.done = true; ev.success = success;
    this._cleanup(ev);
    const ui = this.game.ui;
    if (success) { ui.toast(text, 'event-ok'); this.game.audio.cash(); }
    else if (text) { ui.toast(text, 'event-fail'); this.game.audio.fail(); }
    this.cooldown = 26 + Math.random() * 14;
  }

  spawn(type = null) {
    if (!type) {
      const pool = ['purse', 'duffel', 'shakedown', 'race'].filter(t => !this.history.slice(-2).includes(t));
      if (this.game.wantedLevel > 0) { const i = pool.indexOf('race'); if (i >= 0) pool.splice(i, 1); }
      if (this.game.missions.active) { const i = pool.indexOf('race'); if (i >= 0 && Math.random() < 0.6) pool.splice(i, 1); }
      type = pool[Math.floor(Math.random() * pool.length)] || 'duffel';
    }
    this.history.push(type); if (this.history.length > 8) this.history.shift();
    const p = this.game.getPlayerPos();
    if (type === 'duffel') return this._spawnDuffel(p);
    if (type === 'purse') return this._spawnPurse(p);
    if (type === 'shakedown') return this._spawnShakedown(p);
    if (type === 'race') return this._spawnRace(p);
  }

  _base(type, p, minD, maxD) {
    const pt = this.game.city.randomSidewalkPoint(p.x, p.z, minD, maxD, Math.random, e => !e.bridge);
    if (!pt) return null;
    const def = EVENT_DEFS[type];
    const ev = { id: this.nextId++, type, x: pt.x, z: pt.z, pt, label: def.label, en: def.en, color: def.color, icon: def.icon, age: 0, timeout: 45, started: false, done: false };
    return ev;
  }

  _spawnDuffel(p) {
    const ev = this._base('duffel', p, 24, 62); if (!ev) return null;
    ev.amount = 120 + Math.floor(Math.random() * 9) * 20; ev.timeout = 50;
    this.duffelMesh.position.set(ev.x, 0.08, ev.z); this.duffelMesh.visible = true;
    this.active.push(ev);
    this.game.ui.toast(`街头事件 · ${ev.label}：路边有一只没人要的手提箱（$${ev.amount}）`, 'event');
    return ev;
  }

  _spawnPurse(p) {
    const ev = this._base('purse', p, 26, 60); if (!ev) return null;
    ev.timeout = 24; ev.amount = 150;
    const e = ev.pt.edge, dir = Math.random() < .5 ? 1 : -1, side = ev.pt.side * dir;
    const along = dir > 0 ? ev.pt.t * e.length : (1 - ev.pt.t) * e.length;
    const lp = this.game.city.lanePoint(e, dir, along, side * 9.15);
    const victim = this.game.peds.spawnAt({ x: lp.x, z: lp.z, edge: e, dir, side, along, heading: Math.atan2(lp.dx, lp.dz) + Math.PI * 0.5, state: 'idle', idleTimer: 20, style: 'civ', role: 'event', reserved: true, title: '被抢路人', hp: 44 });
    if (!victim) return null;
    victim.reserved = true; victim.role = 'event';
    const ang = Math.random() * Math.PI * 2;
    const mx = lp.x + Math.cos(ang) * 1.5, mz = lp.z + Math.sin(ang) * 1.5;
    const mugger = this.game.peds.spawnMugger(mx, mz, { heading: ang, fleeAngle: ang, fleeTimer: 18 });
    if (!mugger) { this.game.peds.deactivate(victim); return null; }
    ev.victim = victim; ev.mugger = mugger; ev.x = mugger.x; ev.z = mugger.z;
    this.active.push(ev);
    this.game.ui.toast('街头事件 · 飞包夺回：抢包贼抢了路人的手袋！追上他 +$150', 'event');
    return ev;
  }

  _spawnShakedown(p) {
    for (let tries = 0; tries < 3; tries++) {
      const ev = this._base('shakedown', p, 28, 58); if (!ev) continue;
      ev.timeout = 62; ev.thugs = []; ev.reward = 320; ev.tried = false;
      const victim = this.game.peds.spawnCivNear(ev.x, ev.z, 0, 13, { reserved: true, noIdle: true, role: 'event' });
      ev.victim = victim;
      this.active.push(ev);
      this.game.ui.toast('街头事件 · 街头勒索：有人在街角收“保护费”，去教训他们 +$320', 'event');
      return ev;
    }
    return null;
  }

  _spawnRace(p) {
    if (!this.game.city) return null;
    const ev = this._base('race', p, 30, 62); if (!ev) return null;
    ev.timeout = 55; ev.reward = 500; ev.cps = []; ev.cpIndex = 0; ev.rivalIndex = 0; ev.raceTime = 0; ev.startedRace = false;
    ev.hintCooldown = 0; ev.phase = 'waiting';
    this.active.push(ev);
    this.game.ui.toast('街头事件 · 午夜街头赛：开车到起点，和一辆银色 STINGRAY R 一决高下 +$500', 'event');
    return ev;
  }

  _startRace(ev) {
    const g = this.game, veh = g.vehicles.current;
    // 3 checkpoints jumping across the city
    const nodes = Array.from(g.city.nodes.values()).filter(n => Math.hypot(n.x - 400, n.z + 20) > 50);
    let from = { x: veh.pos.x, z: veh.pos.z }; const cps = [];
    for (let k = 0; k < 3; k++) {
      let chosen = null;
      for (let tries = 0; tries < 45; tries++) {
        const n = nodes[Math.floor(Math.random() * nodes.length)];
        const d = Math.hypot(n.x - from.x, n.z - from.z);
        const okDist = k === 0 ? d >= 140 && d <= 300 : d >= 130 && d <= 300;
        if (okDist && !cps.some(c => c.x === n.x && c.z === n.z) && (k < 2 ? Math.hypot(n.x - 0, n.z - (-40)) > 30 : true)) { chosen = n; break; }
      }
      if (!chosen) chosen = nodes[Math.floor(Math.random() * nodes.length)];
      cps.push({ x: chosen.x, z: chosen.z, r: 13 }); from = chosen;
    }
    ev.cps = cps; ev.cpIndex = 0; ev.rivalIndex = 0; ev.phase = 'racing'; ev.startedRace = true; ev.raceTime = performance.now() / 1000;
    ev.timeout = 80; ev.age = 0;
    // spawn rival behind the player on the road
    const q = g.city.nearestEdgePoint(veh.pos.x, veh.pos.z);
    let dir = 1, along = Math.max(4, q.t * q.edge.length - 17);
    let p1 = g.city.lanePoint(q.edge, dir, along);
    if (Math.hypot(p1.x - veh.pos.x, p1.z - veh.pos.z) < 11) { dir = -1; along = (1 - q.t) * q.edge.length - 17; if (along < 4) along = q.edge.length - 16; p1 = g.city.lanePoint(q.edge, dir, along); }
    // ensure spawn doesn't collide with the player's car
    if (Math.hypot(p1.x - veh.pos.x, p1.z - veh.pos.z) < 8) { p1 = g.city.lanePoint(q.edge, dir, Math.min(q.edge.length - 8, along + 26)); }
    const rival = g.vehicles.spawn({ type: 'sport', color: 0xd7dde8, edge: q.edge, dir, along, x: p1.x, z: p1.z, ai: 'rival', driver: true });
    rival.isRival = true; rival.rivalMax = 22 + Math.random() * 2.2; rival.raceV = { edge: q.edge, dir, along }; rival.turn = null;
    ev.rival = rival;
    g.ui.toast('绿灯亮！穿过 3 个检查点，别让那辆银色 STINGRAY R 抢先 +$500', 'event-ok');
    g.audio.whoosh(); g.audio.beep(520, 0.1, 'square', 0.12, 1040);
  }

  _rivalTarget(ev) {
    const rival = ev.rival; if (!rival) return null;
    const cp = ev.cps[Math.min(ev.cpIndex, ev.cps.length - 1)];
    return cp;
  }

  update(dt, elapsed) {
    const g = this.game, pp = g.getPlayerPos();
    if (g.heist && g.heist.phase === 'active') this.cooldown = Math.max(this.cooldown, 14);
    // spawn new events
    this.cooldown -= dt;
    if (this.cooldown <= 0 && this.active.length < 2) {
      // avoid events dropping on top of an existing one
      const ev = this.spawn();
      if (!ev) this.cooldown = 2.5; else if (this.cooldown < 26) this.cooldown = 26 + Math.random() * 12;
    }
    // duffel visual
    if (this.active.some(e => e.type === 'duffel' && !e.done)) {
      this.duffelRing.rotation.y = elapsed * 1.8; this.duffelBag.rotation.y = Math.sin(elapsed * 2) * 0.05;
      this.duffelMesh.position.y = 0.08 + Math.sin(elapsed * 2.2) * 0.03;
    }
    for (const ev of this.active.slice()) {
      if (ev.done) continue;
      ev.age += dt;
      if (ev.type === 'duffel') {
        if (Math.hypot(pp.x - ev.x, pp.z - ev.z) < 2.4) {
          g.giveMoney(ev.amount, true);
          this._finish(ev, true, `手提箱到手 +$${ev.amount}`);
        } else if (ev.age > ev.timeout) this._finish(ev, false, '手提箱被清洁工收走了……');
      } else if (ev.type === 'purse') {
        const m = ev.mugger;
        if (!m || !m.active || m.state === 'dead' || m.hp < 44) { g.giveMoney(ev.amount, true); this._finish(ev, true, `手袋夺回 +$${ev.amount}`); }
        else {
          ev.x = m.x; ev.z = m.z;
          const d = Math.hypot(pp.x - m.x, pp.z - m.z);
          const bodyHit = !g.vehicles.current && g.player.onFoot && d < 1.9;
          const carHit = !!g.vehicles.current && Math.hypot(g.vehicles.current.pos.x - m.x, g.vehicles.current.pos.z - m.z) < 3.0 && Math.abs(g.vehicles.current.speed) > 2;
          if (bodyHit || carHit) {
            if (carHit) g.peds.knockDown(m, g.vehicles.current.pos.x - Math.sin(g.vehicles.current.heading) * 2, g.vehicles.current.pos.z - Math.cos(g.vehicles.current.heading) * 2, 2.2, false);
            g.giveMoney(ev.amount, true); this._finish(ev, true, `手袋夺回 +$${ev.amount}`);
          } else if (d > 92 || ev.age > ev.timeout) this._finish(ev, false, '抢包贼钻进了小巷，不见了踪影');
        }
      } else if (ev.type === 'shakedown') {
        if (!ev.started) {
          if (Math.hypot(pp.x - ev.x, pp.z - ev.z) < 8) {
            ev.started = true;
            const offsets = [[-2.2, -1.5], [2.3, -1.8], [0.3, 2.6]];
            ev.thugs = [];
            for (const [ox, oz] of offsets) {
              const thug = g.peds.spawnEnemy(ev.x + ox, ev.z + oz, { style: 'thug', reserved: true, hp: 50, hasGun: true });
              if (thug) ev.thugs.push(thug);
            }
            if (ev.victim && ev.victim.active) g.peds.panic(ev.victim.x, ev.victim.z, 9, 'player');
            g.ui.toast('收保护费的打手围了上来！解决他们 +$320', 'event');
            g.audio.phone();
          } else if (ev.age > ev.timeout) this._finish(ev, false, '收保护费的家伙离开了街区');
        } else {
          const alive = ev.thugs.filter(p => p.active && p.state !== 'dead' && p.hp > 0).length;
          if (alive === 0) {
            g.giveMoney(ev.reward, true); g.addAmmo(18);
            this._finish(ev, true, `勒索团伙被摆平 +$${ev.reward} · 弹药 +18`);
          } else if (Math.hypot(pp.x - ev.x, pp.z - ev.z) > 130 && ev.age > 20) this._finish(ev, false, '你离开了街区，勒索团伙溜了');
        }
      } else if (ev.type === 'race') {
        if (ev.phase === 'waiting') {
          ev.hintCooldown -= dt;
          const d = Math.hypot(pp.x - ev.x, pp.z - ev.z);
          if (d < 9) {
            if (g.vehicles.current) this._startRace(ev);
            else if (ev.hintCooldown <= 0) { ev.hintCooldown = 4; g.ui.toast('街头赛车需要驾驶一辆车到起点', 'event'); }
          } else if (ev.age > ev.timeout) this._finish(ev, false, '挑战者等得不耐烦，开车走了');
        } else {
          const playerCar = g.vehicles.current;
          if (!playerCar) {
            if (ev.age > ev.timeout) this._finish(ev, false, '你离开了赛车，对手冲过了终点');
          } else {
            // player's checkpoint progression
            let cp = ev.cps[ev.cpIndex];
            if (cp && Math.hypot(playerCar.pos.x - cp.x, playerCar.pos.z - cp.z) < cp.r) {
              ev.cpIndex++;
              if (ev.cpIndex >= ev.cps.length) {
                g.giveMoney(ev.reward, true); g.addAmmo(12);
                this._finish(ev, true, `午夜街头赛胜利！+$${ev.reward} · 弹药 +12`);
                continue;
              }
              g.audio.beep(740, 0.09, 'sine', 0.13, 980);
              g.ui.toast(`检查点 ${ev.cpIndex}/${ev.cps.length} 通过`, 'event');
            }
            // rival simulation (same checkpoint list, own progress)
            if (ev.rival) {
              const rc = ev.cps[Math.min(ev.rivalIndex, ev.cps.length - 1)];
              if (rc) {
                if (Math.hypot(ev.rival.pos.x - rc.x, ev.rival.pos.z - rc.z) < 15) {
                  ev.rivalIndex++;
                  if (ev.rivalIndex >= ev.cps.length) { this._finish(ev, false, '银色 STINGRAY R 抢先冲过了终点……'); continue; }
                } else {
                  g.vehicles.aiDrive(ev.rival, dt, rc, { maxSpeed: ev.rival.rivalMax || 23 });
                }
              }
              ev.rival.along = ev.rival.along; // no-op
            }
            if (ev.age > ev.timeout) this._finish(ev, false, '时间到！银色 STINGRAY R 赢得了这次街头赛');
          }
        }
      }
    }
    // remove finished
    for (let i = this.active.length - 1; i >= 0; i--) if (this.active[i].done) this.active.splice(i, 1);
  }

  getMarkers() {
    const out = [];
    for (const ev of this.active) {
      if (ev.done) continue;
      if (ev.type === 'race' && ev.phase === 'racing') {
        const cp = ev.cps[Math.min(ev.cpIndex, ev.cps.length - 1)];
        if (cp) out.push({ id: 'ev' + ev.id, x: cp.x, z: cp.z, r: 8, color: 0x7ff5db, kind: 'event', label: `检查点 ${Math.min(ev.cpIndex + 1, ev.cps.length)}/${ev.cps.length}`, beam: 24, primary: false });
      } else if (ev.type === 'purse') {
        if (ev.mugger && ev.mugger.active) out.push({ id: 'ev' + ev.id, x: ev.mugger.x, z: ev.mugger.z, r: 2.2, color: ev.color, kind: 'event', label: '追上抢包贼', beam: 14 });
      } else if (ev.type === 'shakedown' || ev.type === 'race' || ev.type === 'duffel') {
        out.push({ id: 'ev' + ev.id, x: ev.x, z: ev.z, r: ev.type === 'duffel' ? 2.3 : 6, color: ev.color, kind: 'event', label: ev.label, beam: 16 });
        if (ev.type === 'shakedown' && ev.started) for (const p of ev.thugs) if (p.active && p.state !== 'dead' && p.hp > 0) out.push({ id: 'ev' + ev.id + 't' + p.idx, x: p.x, z: p.z, r: 1.3, color: 0xff4f6e, kind: 'enemy', label: '打手', no3d: true });
      }
    }
    return out;
  }

  getCountdownInfo() {
    for (const ev of this.active) {
      if (ev.type === 'race' && ev.phase === 'racing') {
        const cp = ev.cps[Math.min(ev.cpIndex, ev.cps.length - 1)];
        return { label: `街头赛 · 检查点 ${Math.min(ev.cpIndex + 1, ev.cps.length)}/${ev.cps.length}`, time: Math.max(0, Math.ceil(ev.timeout - ev.age)), rival: ev.rivalIndex };
      }
    }
    return null;
  }
}
