import * as THREE from 'three';

// ---------------------------------------------------------------------------
// HARBOR FIRST BANK — a fully enterable downtown bank and repeatable heist.
// Designed to be played (and to shine) in first person: hold up the lobby,
// drop the three armed guards, crack the vault with E, then carry the duffel
// past the police back to Casa Rico.
// ---------------------------------------------------------------------------

export const HEIST_DROP = { x: -460, z: 224, r: 4.8 };
const LOOT = 4500;
const ESCAPE_BONUS = 1000;
const VAULT_HOLD = 4.0;
const COOLDOWN = 42;
const TIER_LOOT = [0, 4500, 7000, 12000];
const TIER_BONUS = [0, 1000, 1500, 3000];
const TIER_GUARD_HP = [0, 72, 92, 112];

export class BankHeist {
  constructor(game) {
    this.game = game;
    this.bank = game.city.landmarks.bank;
    this.phase = 'idle';            // idle | active | cooldown
    this.stage = null;              // guards | vault | escape
    this.cooldown = 0;
    this.guards = []; this.tellers = []; this.customers = []; this.staff = [];
    this.vaultProgress = 0; this.vaultOpened = 0; this.vaultDoorAnim = 0;
    this.lootCarrying = false; this.runs = 0; this.startedAt = 0; this.holdKey = false;
    this.tier = 1; this.lootAmount = LOOT; this.escapeBonus = ESCAPE_BONUS;
    this._makeLootBag();
    this._initStaff();
  }

  _makeLootBag() {
    const g = new THREE.Group();
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.24), new THREE.MeshStandardMaterial({ color: 0x2d2836, roughness: 0.68, metalness: 0.08 }));
    g.add(bag);
    const strapMat = new THREE.MeshBasicMaterial({ color: 0xffcf63, toneMapped: false });
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.38, 0.255), strapMat); g.add(band);
    const band2 = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.04, 0.255), strapMat); g.add(band2);
    g.position.set(0, 1.02, -0.26); g.rotation.x = 0.12; g.visible = false;
    this.game.pRoot.add(g); this.lootBag = g;
  }

  _dummyEdge() { return this.game.city.edges[0]; }

  _makeStaffPed(x, z, h, style, title, hp, opts = {}) {
    const p = this.game.peds.spawnAt({
      x, z, heading: h, state: 'idle', idleTimer: 1e9, style, role: 'bank', reserved: true, title, hp,
      edge: this._dummyEdge(), dir: 1, side: 1, along: 0, ...opts,
    });
    if (!p) return null;
    p.edge = this._dummyEdge(); p.idleTimer = 1e9; p.state = 'idle'; p.reserved = true; p.role = 'bank'; p.bankRole = style; p.bankHome = { x, z, h };
    p.speed = 0;
    return p;
  }

  _initStaff() {
    this._clearStaff();
    const st = this.bank.staff;
    this.guards = st.guards.map(g => this._makeStaffPed(g.x, g.z, g.h, 'guard', '银行保安', 72, { hasGun: true })).filter(Boolean);
    this.tellers = st.tellers.map(t => this._makeStaffPed(t.x, t.z, t.h, 'teller', '银行出纳', 46, { hasGun: false })).filter(Boolean);
    this.customers = st.customers.map(c => this._makeStaffPed(c.x, c.z, c.h, 'civ', '银行顾客', 42, { hasGun: false })).filter(Boolean);
    this.staff = [...this.guards, ...this.tellers, ...this.customers];
    for (const p of this.guards) { p.hasGun = true; }
  }

  _clearStaff() {
    for (const p of [...(this.staff || []), ...(this.guards || []), ...(this.tellers || []), ...(this.customers || [])]) {
      if (p && p.active) this.game.peds.deactivate(p);
    }
    this.staff = []; this.guards = []; this.tellers = []; this.customers = [];
  }

  reset() {
    this.phase = 'idle'; this.stage = null; this.cooldown = 0; this.vaultProgress = 0; this.vaultOpened = 0; this.vaultDoorAnim = 0; this.lootCarrying = false; this.holdKey = false;
    if (this.lootBag) this.lootBag.visible = false;
    this._initStaff();
    this._syncVaultDoor();
  }

  isInsideLobby(x, z) {
    const b = this.bank.lobby;
    return x > b.minX + 0.25 && x < b.maxX - 0.25 && z > b.minZ + 0.15 && z < b.maxZ - 0.25;
  }
  _playerInside() { const p = this.game.player; return this.isInsideLobby(p.x, p.z); }
  _aliveGuards() { return this.guards.filter(p => p && p.active && p.state !== 'dead' && p.hp > 0).length; }

  // Called on E (tap). The vault's hold-to-crack is polled in update().
  interactKey() {
    const g = this.game, p = g.player;
    if (g.state !== 'playing' || !p.alive || g.vehicles.current) return false;
    if (this.phase === 'idle' && this.cooldown <= 0 && this._playerInside()) { this.startHeist('robbery'); return true; }
    return false;
  }

  // Firing a gun inside the idle bank is another way to start the robbery.
  notifyGunfireInside() {
    if (this.phase === 'idle' && this.cooldown <= 0 && this.game.player.alive && !this.game.vehicles.current && this._playerInside()) this.startHeist('gunfire');
  }

  // 主线三幕各有自己的「劫案等级」：守卫更硬、通缉更高、金库更肥。
  // 自由探索时按主线进度取同样的等级；尚未接任务的新档仍是第一档。
  _storyTier() {
    const m = this.game.missions;
    return Math.max(1, Math.min(3, m?.active?.def?.heistTier || Math.min(3, 1 + (m?.index || 0))));
  }

  // 主线推进到下一幕时，银行为下一场劫案重新开门（跳过普通冷却）。
  onStoryAccepted() {
    if (this.phase !== 'cooldown') return;
    this.phase = 'idle'; this.stage = null; this.cooldown = 0;
    this.vaultProgress = 0; this.vaultOpened = 0; this.lootCarrying = false; this.holdKey = false;
    this._initStaff();
    this.game.ui.lastHeistSig = ''; this.game.ui.lastPromptSig = '';
  }

  _wakeGuard(q) {
    if (!q || !q.active || q.state === 'dead' || q.hp <= 0) return;
    q.style = 'thug'; q.isEnemy = true; q.aggro = true; q.hasGun = true; q.state = 'combat'; q.role = 'bankGuard'; q.reserved = true;
    q.edge = this._dummyEdge(); q.shootTimer = 0.75 + Math.random() * 0.8; q.strafeTimer = 0; q.strafe = 0;
  }

  _spawnReinforcements(tier) {
    if (tier <= 1) return;
    const spots = tier >= 3 ? [[-330, 4], [-302, 5], [-316, 2]] : [[-327, 4], [-303, 5]];
    const hp = TIER_GUARD_HP[tier];
    for (const [x, z] of spots) {
      const q = this._makeStaffPed(x, z, 0, 'guard', tier >= 3 ? '重装保安' : '特勤保安', hp, { hasGun: true });
      if (!q) continue;
      this.guards.push(q); this.staff.push(q);
    }
  }

  startHeist(source = 'robbery') {
    if (this.phase !== 'idle' || this.cooldown > 0) return false;
    const g = this.game, p = g.player;
    if (!p.alive || g.vehicles.current) return false;
    this.tier = this._storyTier();
    this.lootAmount = TIER_LOOT[this.tier] || LOOT;
    this.escapeBonus = TIER_BONUS[this.tier] || ESCAPE_BONUS;
    this.phase = 'active'; this.stage = 'guards'; this.vaultProgress = 0; this.vaultOpened = 0; this.lootCarrying = false; this.startedAt = performance.now() / 1000; this.runs++;
    this._spawnReinforcements(this.tier);
    for (const q of this.guards) {
      if (!q || !q.active || q.state === 'dead' || q.hp <= 0) continue;
      if (this.tier > 1) { q.hp = q.maxHp = TIER_GUARD_HP[this.tier]; if (this.tier >= 3) q.title = '重装保安'; }
      this._wakeGuard(q);
    }
    // Customers and tellers scatter; guards were marked enemies first, so panic() skips them.
    g.peds.panic(-315, 10, 45, 'player');
    for (const q of [...this.tellers, ...this.customers]) {
      if (q && q.active && q.state !== 'dead' && q.state !== 'flee') { q.state = 'flee'; q.fleeTimer = 6 + Math.random() * 3; q.fleeAngle = Math.atan2(q.x - 315, q.z + 10) + (Math.random() - .5); q.speed = q.runSpeed; q.fleeThreat = 'player'; }
    }
    g.addWanted(this.tier >= 3 ? 3 : 2, '银行抢劫警报');
    g.audio.bankAlarm();
    if (!g.firstPerson) g.toggleView(true, true);
    const guardCount = this.guards.filter(q => q.active && q.state !== 'dead' && q.hp > 0).length;
    g.ui.banner('THE HEIST', '抢银行 · 港湾第一银行', '第一人称抢劫 · 按住右键瞄准，左键开火 · V 切换视角', 'gold', 3200);
    g.ui.toast(source === 'gunfire' ? '枪声惊动了大堂 · 银行抢劫开始！' : `抢劫开始 · 先击倒大堂里的 ${guardCount} 名持枪保安`, 'event', 3200);
    g.ui.lastHeistSig = ''; g.ui.lastPromptSig = '';
    g.shake = Math.min(0.5, g.shake + 0.12);
    return true;
  }

  update(dt, elapsed) {
    const g = this.game, p = g.player, bank = this.bank;
    // Vault door animation (slides right, wheel turns) toward its target.
    this.vaultDoorAnim += ((this.vaultOpened ? 1 : 0) - this.vaultDoorAnim) * (1 - Math.exp(-3.8 * dt));
    this._syncVaultDoor();
    if (this.lootBag) this.lootBag.visible = this.lootCarrying && !g.firstPerson && !g.vehicles.current;

    if (this.phase === 'cooldown') {
      this.cooldown = Math.max(0, this.cooldown - dt);
      if (this.cooldown <= 0) {
        this.phase = 'idle'; this.stage = null; this._initStaff();
        g.ui.toast('港湾第一银行重新开门 · 保安换班完毕，可以再次“光顾”', 'info', 3000);
        g.ui.lastHeistSig = ''; g.ui.lastPromptSig = '';
      }
      return;
    }
    if (this.phase !== 'active') return;

    if (this.stage === 'guards') {
      if (this._aliveGuards() === 0) {
        this.stage = 'vault'; this.vaultProgress = 0;
        g.audio.beep(680, 0.1, 'sine', 0.12, 940);
        g.ui.toast('大堂已控制！去后墙右侧的金色圆形金库大门，靠近后按住 E 撬开金库', 'event-ok', 4200);
        g.ui.lastHeistSig = ''; g.ui.lastPromptSig = '';
      }
    } else if (this.stage === 'vault') {
      const v = bank.vault.position || bank.vault;
      const d = Math.hypot(p.x - v.x, p.z - v.z);
      const holding = g.keys.has('KeyE') && !g.vehicles.current && p.onFoot && p.alive && g.state === 'playing';
      this.holdKey = holding;
      if (holding && d <= (bank.vault.r || 3.4)) {
        this.vaultProgress += dt;
        if (this.vaultProgress >= VAULT_HOLD) this._openVault();
      } else this.vaultProgress = Math.max(0, this.vaultProgress - dt * 0.35);
    } else if (this.stage === 'escape') {
      if (!g.vehicles.current && p.alive && Math.hypot(p.x - HEIST_DROP.x, p.z - HEIST_DROP.z) <= HEIST_DROP.r) this._complete();
    }
  }

  _syncVaultDoor() {
    const bank = this.bank, t = this.vaultDoorAnim;
    if (bank.vaultDoor) bank.vaultDoor.position.x = bank.vault.x + t * 3.9;
    if (bank.vaultWheel) bank.vaultWheel.rotation.z = t * 12.5;
  }

  _openVault() {
    if (this.stage !== 'vault') return;
    const g = this.game;
    this.stage = 'escape'; this.vaultOpened = 1; this.vaultProgress = VAULT_HOLD; this.lootCarrying = true;
    g.audio.vaultOpen(); g.audio.bankAlarm(); g.audio.cash();
    g.giveMoney(this.lootAmount, true);
    g.addWanted(2, '金库被洗劫');
    g.ui.toast(`金库打开！+$${this.lootAmount.toLocaleString('en-US')} 已装进钱袋 · 把钱袋送到 CASA RICO 后院，奖金 +$${this.escapeBonus.toLocaleString('en-US')}`, 'good', 5200);
    g.ui.lastHeistSig = ''; g.ui.lastPromptSig = '';
    g.shake = Math.min(0.6, g.shake + 0.18);
  }

  _complete() {
    if (this.phase !== 'active') return;
    const g = this.game;
    const time = Math.max(0, Math.round(performance.now() / 1000 - this.startedAt));
    this.phase = 'cooldown'; this.stage = null; this.cooldown = COOLDOWN; this.lootCarrying = false; this.vaultOpened = 0; this.vaultProgress = 0;
    g.giveMoney(this.escapeBonus, true);
    g.stats.heists = (g.stats.heists || 0) + 1;
    g.audio.success(); g.audio.cash();
    g.ui.heistComplete({ runs: g.stats.heists, loot: this.lootAmount, bonus: this.escapeBonus, time });
    if (g.missions?.onHeistComplete) g.missions.onHeistComplete({ tier: this.tier, time, loot: this.lootAmount, bonus: this.escapeBonus });
    g.ui.lastHeistSig = ''; g.ui.lastPromptSig = '';
    this._clearStaff();
    g.saveGame();
  }

  onPlayerWasted() {
    if (this.phase !== 'active') return;
    const g = this.game;
    this.phase = 'cooldown'; this.stage = null; this.cooldown = 24; this.lootCarrying = false; this.vaultOpened = 0; this.vaultProgress = 0;
    this._clearStaff();
    g.ui.lastHeistSig = ''; g.ui.lastPromptSig = '';
    g.ui.toast('抢银行失败 · 钱袋丢了，银行正在重新布防', 'bad', 3200);
  }

  getPrompt() {
    const g = this.game, p = g.player;
    if (g.vehicles.current || !p.alive) return null;
    const inside = this._playerInside();
    if (this.phase === 'idle' && this.cooldown <= 0 && inside) return { key: 'E', text: '开始抢劫 · 控制港湾第一银行大堂' };
    if (this.phase !== 'active') return null;
    if (this.stage === 'guards' && inside) return { key: '左键', text: '开火射击 · 右键瞄准 · 击倒大堂里的持枪保安' };
    if (this.stage === 'vault') {
      const v = this.bank.vault;
      if (Math.hypot(p.x - v.x, p.z - v.z) <= (v.r || 3.4)) {
        const pct = Math.min(100, Math.floor(this.vaultProgress / VAULT_HOLD * 100));
        return { key: 'E', text: this.holdKey ? `正在撬金库… ${pct}%` : '按住 E · 撬开金库大门' };
      }
    }
    return null;
  }

  getMarkers() {
    const out = [], bank = this.bank;
    if (this.phase === 'idle' && this.cooldown <= 0) {
      out.push({ id: 'heist-main', x: bank.entrance.x, z: bank.entrance.z, r: 3.6, color: 0xb69bff, kind: 'heist', label: '港湾第一银行 · 可抢劫', beam: 19 });
    } else if (this.phase === 'active') {
      if (this.stage === 'guards') {
        for (const q of this.guards) if (q && q.active && q.state !== 'dead' && q.hp > 0) out.push({ id: 'heist-g' + q.idx, x: q.x, z: q.z, r: 1.4, color: 0xff4f6e, kind: 'enemy', label: '银行保安', no3d: true });
        if (!this._playerInside()) out.push({ id: 'heist-main', x: bank.entrance.x, z: bank.entrance.z, r: 3.6, color: 0xb69bff, kind: 'heist', label: '港湾第一银行', beam: 19 });
      } else if (this.stage === 'vault') {
        out.push({ id: 'heist-main', x: bank.vault.x, z: bank.vault.z, r: 2.8, color: 0xffd166, kind: 'heist', label: '金库大门 · 按住 E', beam: 19 });
      } else if (this.stage === 'escape') {
        out.push({ id: 'heist-main', x: HEIST_DROP.x, z: HEIST_DROP.z, r: 4.4, color: 0x7ff5db, kind: 'heist', label: 'CASA RICO 后院 · 交赃款', beam: 23 });
      }
    }
    return out;
  }

  getHud() {
    if (this.phase !== 'active') return null;
    const tag = this.tier >= 3 ? '终章 · 最后金库' : this.tier === 2 ? '银行抢劫 · 加息' : '银行抢劫';
    if (this.stage === 'guards') {
      const alive = this._aliveGuards(), total = Math.max(1, this.guards.length);
      return {
        stage: 1, title: '港湾第一银行', en: 'HARBOR FIRST BANK', tag,
        objective: `控制大堂 · 击倒持枪保安 (${alive} / ${total})`,
        detail: '右键瞄准、左键开火。利用大理石柱和柜台作掩体；保安会还击。',
        progressPct: null, progressLabel: `剩余保安 ${alive} / ${total}`, foot: '第一人称 · V 切换视角',
      };
    }
    if (this.stage === 'vault') {
      const pct = Math.max(0, Math.min(100, Math.round(this.vaultProgress / VAULT_HOLD * 100)));
      return {
        stage: 2, title: '港湾第一银行', en: 'HARBOR FIRST BANK', tag,
        objective: '撬开金库大门', detail: '走到后墙右侧金色圆形金库门前，按住 E 撬锁。松手进度会缓慢回落。',
        progressPct: pct, progressLabel: `金库破解 ${pct}%`, foot: `赃款 $${this.lootAmount.toLocaleString('en-US')} + 撤离奖金 $${this.escapeBonus.toLocaleString('en-US')}`,
      };
    }
    if (this.stage === 'escape') {
      return {
        stage: 3, title: '港湾第一银行', en: 'HARBOR FIRST BANK', tag: `${tag} · 撤离`,
        objective: '带着钱袋突围 · 送到 CASA RICO 后院',
        detail: '通缉拉满！甩开或冲过警车，步行把钱袋送进小哈瓦那 CASA RICO 门口的金色光圈。',
        progressPct: 100, progressLabel: `钱袋已到手 · $${this.lootAmount.toLocaleString('en-US')}`, foot: `安全送达再得 $${this.escapeBonus.toLocaleString('en-US')}`,
      };
    }
    return null;
  }
}
