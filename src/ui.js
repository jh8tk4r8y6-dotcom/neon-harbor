import { ISLANDS, LAND_RECTS, BRIDGES, CFG, getDistrict, mulberry32 } from './world.js';

const $ = (id) => document.getElementById(id);

export class UIController {
  constructor() {
    this.game = null;
    this.subQueue = []; this.subActive = null; this.subTimer = 0; this.subGap = 0;
    this.cashShown = -1; this.wantedShown = -1; this.lastPromptSig = ''; this.lastDistrict = '';
    this.lastHp = -1; this.lastAr = -1; this.lastAmmo = -1; this.lastMissionSig = ''; this.lastEventsSig = ''; this.lastHeistSig = '';
    this.infoTimer = 0; this.radarTimer = 0; this.districtBannerCooldown = 0;
    this.bannerTimer = null; this.doneTimer = null; this.damageTimer = null; this.cashBumpTimer = null;
    this.startBtn = $('start-btn'); this.startBtnLabel = $('start-btn-label'); this.continueBtn = $('continue-btn');
    this.startScreen = $('start-screen'); this.hud = $('hud'); this.pauseScreen = $('pause-screen');
    this.radar = $('radar'); this.rctx = this.radar.getContext('2d');
    this.cashEl = $('cash'); this.starsEl = $('stars');
    this.el = {
      districtEn: $('district-en'), districtName: $('district-name'), district: $('district'),
      missionCard: $('mission-card'), mcStep: $('mc-step'), mcTitle: $('mc-title'), mcEn: $('mc-en'), mcObjective: $('mc-objective'), mcDetail: $('mc-detail'), mcProgress: $('mc-progress'), mcDistance: $('mc-distance'),
      heistCard: $('heist-card'), hcTag: $('hc-tag'), hcStage: $('hc-stage'), hcObjective: $('hc-objective'), hcDetail: $('hc-detail'), hcProgress: $('hc-progress'), hcProgressFill: $('hc-progress-fill'), hcProgressLabel: $('hc-progress-label'), hcFoot: $('hc-foot'),
      eventsPanel: $('events-panel'), phone: $('phone-call'), phoneCaller: $('phone-caller'), phoneSub: $('phone-sub'),
      toasts: $('toasts'), banner: $('banner'), bannerKicker: $('banner-kicker'), bannerTitle: $('banner-title'), bannerSub: $('banner-sub'),
      healthFill: $('health-fill'), healthNum: $('health-num'), armorFill: $('armor-fill'), armorNum: $('armor-num'), ammoNum: $('ammo-num'),
      carHud: $('car-hud'), carName: $('car-name'), speedNum: $('speed-num'), carHpFill: $('car-hp-fill'), carHpLabel: $('car-hp-label'), radioName: $('radio-name'),
      eventTracker: $('event-tracker'), prompt: $('prompt'), promptKey: $('prompt-key'), promptText: $('prompt-text'),
      subtitle: $('subtitle'), subSpeaker: $('sub-speaker'), subText: $('sub-text'),
      missionComplete: $('mission-complete'), doneKicker: $('done-kicker'), doneHeading: $('done-heading'), doneTitle: $('done-title'), doneReward: $('done-reward'), doneTime: $('done-time'), doneProgressLabel: $('done-progress-label'), doneProgress: $('done-progress'), doneNext: $('done-next'),
      wasted: $('wasted-screen'), wastedSub: $('wasted-sub'), damage: $('damage-flash'),
      pauseSub: $('pause-sub'), pauseMuteLabel: $('pause-mute-label'), dragHint: $('drag-hint'),
    };
  }

  bindGame(game) {
    this.game = game;
    this._buildRadarBackground();
  }

  setReady(hasSave) {
    this.startBtn.disabled = false;
    this.startBtnLabel.textContent = '进入暴君城';
    if (hasSave) this.continueBtn.classList.remove('hidden');
  }

  hideStart() {
    this.startScreen.classList.add('leaving');
    this.hud.classList.remove('hidden');
    setTimeout(() => { this.startScreen.style.display = 'none'; }, 650);
  }
  showStart(hasSave) {
    this.startScreen.style.display = '';
    this.startScreen.classList.remove('leaving');
    this.hud.classList.add('hidden'); this.pauseScreen.classList.add('hidden'); this.el.wasted.classList.add('hidden');
    this.el.missionComplete.classList.add('hidden');
    if (hasSave) this.continueBtn.classList.remove('hidden'); else this.continueBtn.classList.add('hidden');
  }
  setPause(show, info = null) {
    this.pauseScreen.classList.toggle('hidden', !show);
    if (show && info) {
      this.el.pauseSub.textContent = `已进行到「${info.title}」· 现金 $${info.money.toLocaleString('en-US')} · ${info.detail}`;
    }
  }
  setMuteLabel(muted) {
    const l = this.el.pauseMuteLabel; if (l) l.textContent = muted ? '声音：关' : '声音：开';
    const t = $('title-mute-btn'); if (t) { t.textContent = muted ? '×' : '♪'; t.style.color = muted ? 'var(--faint)' : 'var(--gold)'; }
  }
  setDragHint(show) { this.el.dragHint.classList.toggle('hidden', !show); }

  // -------------------------------------------------------------------------
  // Calls, subtitles, toasts, banners
  // -------------------------------------------------------------------------

  phoneCall(show, caller, sub) {
    this.el.phone.classList.toggle('hidden', !show);
    if (show) { this.el.phoneCaller.textContent = caller || '洛拉'; this.el.phoneSub.textContent = sub || ''; }
  }

  say(speaker, text, duration = 4) {
    this.subQueue.push({ speaker, text, duration });
  }

  toast(msg, type = 'info', duration = 3600) {
    const d = document.createElement('div');
    d.className = `toast ${type}`; d.textContent = msg;
    this.el.toasts.appendChild(d);
    while (this.el.toasts.children.length > 4) this.el.toasts.firstElementChild.remove();
    setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 300); }, duration);
  }

  banner(kicker, title, sub, kind = '', duration = 3600) {
    clearTimeout(this.bannerTimer);
    const b = this.el.banner;
    b.className = kind || '';
    this.el.bannerKicker.textContent = kicker || ''; this.el.bannerTitle.textContent = title || ''; this.el.bannerSub.textContent = sub || '';
    // restart CSS transition
    void b.offsetWidth; b.classList.add('show');
    this.districtBannerCooldown = Math.max(this.districtBannerCooldown, duration / 1000);
    this.bannerTimer = setTimeout(() => b.classList.remove('show'), duration);
  }

  missionComplete(info) {
    this._showResult({
      kicker: 'MISSION PASSED', heading: '任务完成', title: info.title, reward: info.reward, time: info.time,
      progress: `${info.index} / ${info.total}`,
      next: info.index < info.total ? '洛拉稍后会再打来 · 自由探索或留意街头事件' : '主线已完结 · 暴君城现在任你驰骋', duration: 7000,
    });
  }
  heistComplete(info) {
    this._showResult({
      kicker: 'HEIST COMPLETE', heading: '抢劫成功', title: '港湾第一银行',
      reward: info.loot + info.bonus, time: info.time, progress: `${info.runs} 次得手`, progressLabel: '得手次数 · RUNS',
      next: `金库 $${info.loot.toLocaleString('en-US')} + 撤离奖金 $${info.bonus.toLocaleString('en-US')} · 银行重新布防后可以再来一次`, duration: 8500,
    });
  }
  _showResult(info) {
    clearTimeout(this.doneTimer);
    this.el.doneKicker.textContent = info.kicker; this.el.doneHeading.textContent = info.heading;
    this.el.doneTitle.textContent = info.title;
    this.el.doneReward.textContent = `+$${info.reward.toLocaleString('en-US')}`;
    const mm = String(Math.floor(info.time / 60)).padStart(2, '0'), ss = String(info.time % 60).padStart(2, '0');
    this.el.doneTime.textContent = `${mm}:${ss}`;
    this.el.doneProgress.textContent = info.progress;
    this.el.doneProgressLabel.textContent = info.progressLabel || '主线进度';
    this.el.doneNext.textContent = info.next;
    const mc = this.el.missionComplete; mc.classList.remove('hidden'); mc.style.animation = 'none'; void mc.offsetWidth; mc.style.animation = '';
    this.doneTimer = setTimeout(() => mc.classList.add('hidden'), info.duration || 7000);
  }
  missionCompleteHide() { clearTimeout(this.doneTimer); this.el.missionComplete.classList.add('hidden'); }
  showWasted(show, text) { this.el.wasted.classList.toggle('hidden', !show); if (text) this.el.wastedSub.textContent = text; }
  damageFlash() {
    const d = this.el.damage; d.classList.add('hit'); clearTimeout(this.damageTimer);
    this.damageTimer = setTimeout(() => d.classList.remove('hit'), 85);
  }
  setPrompt(key, text) {
    const sig = key + '|' + text;
    if (sig === this.lastPromptSig) return; this.lastPromptSig = sig;
    if (!key) { this.el.prompt.classList.add('hidden'); return; }
    this.el.promptKey.textContent = key; this.el.promptText.textContent = text; this.el.prompt.classList.remove('hidden');
  }
  setCrosshair(show) {
    if (this.crosshairShown === show) return; this.crosshairShown = show;
    const c = document.getElementById('crosshair'); if (c) c.classList.toggle('hidden', !show);
  }
  resetDistrict() { this.lastDistrict = ''; this.districtBannerCooldown = 0; }
  setRadio(name) { this.el.radioName.textContent = name; }
  cashBump() {
    this.cashEl.classList.add('bump'); clearTimeout(this.cashBumpTimer);
    this.cashBumpTimer = setTimeout(() => this.cashEl.classList.remove('bump'), 240);
  }

  // -------------------------------------------------------------------------
  // Frame update
  // -------------------------------------------------------------------------

  update(dt) {
    this._updateSubtitles(dt);
    if (!this.game) return;
    if (this.districtBannerCooldown > 0) this.districtBannerCooldown -= dt;
    if (this.game.state !== 'playing' && this.game.state !== 'respawning') return;
    if (this.hud.classList.contains('hidden')) return;
    this._updateHud(dt);
  }

  _updateSubtitles(dt) {
    if (this.subActive) {
      this.subTimer -= dt;
      if (this.subTimer <= 0) {
        this.subActive = null; this.el.subtitle.classList.add('hidden'); this.hud.classList.remove('sub-on'); this.subGap = 0.22;
      }
    } else if (this.subGap > 0) this.subGap -= dt;
    else if (this.subQueue.length) {
      this.subActive = this.subQueue.shift();
      this.el.subSpeaker.textContent = this.subActive.speaker;
      this.el.subText.textContent = this.subActive.text;
      this.el.subtitle.classList.remove('hidden'); this.hud.classList.add('sub-on'); this.subTimer = this.subActive.duration || 4;
    }
  }

  _updateHud(dt) {
    const g = this.game, e = this.el, p = g.player, v = g.vehicles.current;
    // district
    const d = getDistrict(p.x, p.z);
    if (d.en !== this.lastDistrict) {
      const first = !this.lastDistrict;
      this.lastDistrict = d.en;
      e.districtEn.textContent = d.en; e.districtName.textContent = d.name;
      e.district.classList.add('switching'); setTimeout(() => e.district.classList.remove('switching'), 260);
      if (first || (this.districtBannerCooldown <= 0.1)) {
        this.banner(first ? 'WELCOME TO TYRANT CITY' : 'NOW ENTERING', d.name, `${d.en} · ${d.sub}`, '', first ? 3700 : 3200);
      }
    }
    // wanted
    if (g.wantedLevel !== this.wantedShown) {
      const w = g.wantedLevel; this.wantedShown = w;
      [...this.starsEl.children].forEach((s, i) => s.classList.toggle('on', i < w));
      this.starsEl.classList.toggle('hot', w >= 3);
    }
    // cash
    if (g.money !== this.cashShown) {
      this.cashShown = g.money; this.cashEl.textContent = `$${Math.max(0, Math.round(g.money)).toLocaleString('en-US')}`;
    }
    // bars
    const hp = Math.max(0, Math.round(p.health)), ar = Math.max(0, Math.round(p.armor));
    if (hp !== this.lastHp) { this.lastHp = hp; e.healthFill.style.width = `${Math.max(0, Math.min(100, hp))}%`; e.healthNum.textContent = hp; }
    if (ar !== this.lastAr) { this.lastAr = ar; e.armorFill.style.width = `${Math.max(0, Math.min(100, ar))}%`; e.armorNum.textContent = ar; }
    if (g.ammo !== this.lastAmmo) { this.lastAmmo = g.ammo; e.ammoNum.textContent = g.ammo; }
    // vehicle
    if (v) {
      e.carHud.classList.remove('hidden');
      e.carName.textContent = v.name;
      e.speedNum.textContent = String(Math.round(Math.abs(v.speed) * 3.6));
      const chp = Math.max(0, Math.min(100, Math.round(v.hp)));
      e.carHpFill.style.width = `${chp}%`; e.carHpLabel.textContent = `车况 ${chp}%`;
      e.carHpFill.style.background = chp < 30 ? 'linear-gradient(90deg,#ff4d6d,#ffa378)' : 'linear-gradient(90deg,#59f0db,#ffd36c)';
    } else e.carHud.classList.add('hidden');

    // slower information panels (5 Hz)
    this.infoTimer -= dt;
    if (this.infoTimer <= 0) {
      this.infoTimer = 0.2;
      const mh = g.missions.getHud();
      if (!mh) {
        this.lastMissionSig = ''; e.missionCard.classList.add('hidden');
      } else {
        const sig = JSON.stringify(mh);
        if (sig !== this.lastMissionSig) {
          this.lastMissionSig = sig; e.missionCard.classList.remove('hidden');
          e.mcStep.textContent = `${String(mh.step).padStart(2, '0')} / ${String(mh.total).padStart(2, '0')}`;
          e.mcTitle.textContent = mh.title; e.mcEn.textContent = mh.en; e.mcObjective.textContent = mh.label; e.mcDetail.textContent = mh.detail;
          e.mcProgress.textContent = mh.progress ? `${mh.progress.label} ${mh.progress.current} / ${mh.progress.total}` : (mh.target ? `→ ${mh.target.name}` : '');
          e.mcDistance.textContent = mh.dist != null ? (mh.dist >= 1000 ? `${(mh.dist / 1000).toFixed(1)} KM` : `${mh.dist} M`) : '';
        }
      }
      // Harbor First Bank heist card
      const hh = g.heist ? g.heist.getHud() : null;
      if (!hh) {
        this.lastHeistSig = ''; e.heistCard.classList.add('hidden');
      } else {
        const hsig = JSON.stringify(hh);
        if (hsig !== this.lastHeistSig) {
          this.lastHeistSig = hsig; e.heistCard.classList.remove('hidden');
          e.hcTag.textContent = hh.tag; e.hcStage.textContent = `${String(hh.stage).padStart(2, '0')} / 03`;
          e.hcObjective.textContent = hh.objective; e.hcDetail.textContent = hh.detail;
          e.hcProgressLabel.textContent = hh.progressLabel || ''; e.hcFoot.textContent = hh.foot || '';
          if (hh.progressPct == null) e.hcProgress.classList.add('hidden');
          else { e.hcProgress.classList.remove('hidden'); e.hcProgressFill.style.width = `${hh.progressPct}%`; }
        }
      }
      // event chips
      const evs = g.events.active.filter(ev => !ev.done);
      let esig = '';
      for (const ev of evs) { const t = this._eventFocus(ev); esig += `${ev.id}|${ev.label}|${Math.round(Math.hypot(t.x - p.x, t.z - p.z) / 10)};`; }
      if (esig !== this.lastEventsSig) {
        this.lastEventsSig = esig;
        e.eventsPanel.innerHTML = '';
        for (const ev of evs.slice(0, 3)) {
          const t = this._eventFocus(ev); const dist = Math.max(0, Math.round(Math.hypot(t.x - p.x, t.z - p.z)));
          const chip = document.createElement('div'); chip.className = 'event-chip';
          chip.style.setProperty('--c', '#' + ev.color.toString(16).padStart(6, '0'));
          chip.innerHTML = `<span class="e-mark"></span><span class="e-name">${ev.label}</span><span class="e-tag">EVENT · ${ev.en}</span><span class="e-dist">${dist} m</span>`;
          e.eventsPanel.appendChild(chip);
        }
      }
      // event race tracker
      const ci = g.events.getCountdownInfo();
      if (ci) {
        e.eventTracker.classList.remove('hidden');
        const html = `<span>${ci.label}</span><span>对手进度 ${Math.min(3, ci.rival)}/3</span><b>${String(ci.time).padStart(2, '0')}s</b>`;
        if (e.eventTracker.dataset.html !== html) { e.eventTracker.dataset.html = html; e.eventTracker.innerHTML = html; }
      } else if (!e.eventTracker.classList.contains('hidden')) { e.eventTracker.classList.add('hidden'); e.eventTracker.dataset.html = ''; }
    }

    // radar at 15 fps
    this.radarTimer -= dt;
    if (this.radarTimer <= 0) { this.radarTimer = 1 / 15; this._drawRadar(); }
  }

  _eventFocus(ev) {
    if (ev.type === 'purse') return ev.mugger && ev.mugger.active ? { x: ev.mugger.x, z: ev.mugger.z } : { x: ev.x, z: ev.z };
    if (ev.type === 'race' && ev.phase === 'racing' && ev.cps?.length) return ev.cps[Math.min(ev.cpIndex, ev.cps.length - 1)];
    return { x: ev.x, z: ev.z };
  }

  // -------------------------------------------------------------------------
  // Radar
  // -------------------------------------------------------------------------

  _buildRadarBackground() {
    const g = this.game, city = g.city;
    const B = this.mapBounds = { xMin: -720, xMax: 890, zMin: -640, zMax: 650 };
    const s = this.bgScale = 2.2;
    const c = document.createElement('canvas'); c.width = Math.ceil((B.xMax - B.xMin) * s); c.height = Math.ceil((B.zMax - B.zMin) * s);
    const x = c.getContext('2d');
    const X = (v) => (v - B.xMin) * s, Z = (v) => (v - B.zMin) * s;
    const rect = (x0, z0, x1, z1, fill, radius = 0) => { x.fillStyle = fill; if (radius) { x.beginPath(); x.roundRect(X(x0), Z(z0), (x1 - x0) * s, (z1 - z0) * s, radius); x.fill(); } else x.fillRect(X(x0), Z(z0), (x1 - x0) * s, (z1 - z0) * s); };
    const wg = x.createLinearGradient(0, 0, c.width, c.height); wg.addColorStop(0, '#0b2b3e'); wg.addColorStop(0.5, '#0d3344'); wg.addColorStop(1, '#0a263a');
    x.fillStyle = wg; x.fillRect(0, 0, c.width, c.height);
    // faint wave streaks
    x.strokeStyle = 'rgba(117,225,222,.055)'; x.lineWidth = 2;
    for (let i = 0; i < 26; i++) { x.beginPath(); for (let k = 0; k <= c.width; k += 60) { const yy = i * 130 + 30 + Math.sin(k * 0.007 + i) * 22; if (k === 0) x.moveTo(k, yy); else x.lineTo(k, yy); } x.stroke(); }
    // islands
    for (const r of LAND_RECTS) {
      if (r.id === 'pier') { rect(r.xMin, r.zMin, r.xMax, r.zMax, '#99745f', 7); continue; }
      x.save(); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 18; x.shadowOffsetY = 7;
      x.fillStyle = '#ecd5bf'; x.beginPath(); x.roundRect(X(r.xMin), Z(r.zMin), (r.xMax - r.xMin) * s, (r.zMax - r.zMin) * s, 20); x.fill(); x.restore();
    }
    // east beach sand
    rect(636, -590, 705, 610, '#f1d3a3');
    // park blocks and special zones
    for (const [key, v] of city.specialBlocks) {
      if (v.type === 'park') {
        const b = city._blockArea(key); if (b) rect(b.sx0 + 4, b.sz0 + 4, b.sx1 - 4, b.sz1 - 4, '#65947c', 14);
      }
    }
    // buildings
    for (const b of city.buildings) {
      const col = b.district === 'oceanBeach' ? 'rgba(192,126,145,.62)' : b.district === 'littleHavana' ? 'rgba(171,126,117,.58)' : b.district === 'downtown' ? 'rgba(104,96,143,.64)' : b.district === 'starfish' || b.district === 'sunset' ? 'rgba(208,170,153,.62)' : 'rgba(139,112,137,.58)';
      rect(b.x - b.w / 2, b.z - b.d / 2, b.x + b.w / 2, b.z + b.d / 2, col, 3);
    }
    // landmark club & mansion accents (drawn as their colliders/buildings exist)
    rect(543, 364, 613, 426, 'rgba(77,56,116,.8)', 6);
    rect(-19.5, -92.5, 19.5, -67.5, 'rgba(205,152,149,.8)', 5);
    // roads
    x.lineCap = 'round';
    for (const pass of [0, 1]) {
      for (const e of city.edges) {
        x.beginPath(); x.moveTo(X(e.x1), Z(e.z1)); x.lineTo(X(e.x2), Z(e.z2));
        if (pass === 0) { x.strokeStyle = e.bridge ? 'rgba(241,224,203,.88)' : 'rgba(236,213,188,.62)'; x.lineWidth = e.bridge ? 22 * s : 17.4 * s; }
        else { x.strokeStyle = '#51455f'; x.lineWidth = 15.2 * s; if (e.bridge) x.lineWidth = 14 * s; }
        x.stroke();
      }
    }
    for (const e of city.edges) {
      x.beginPath(); x.moveTo(X(e.x1), Z(e.z1)); x.lineTo(X(e.x2), Z(e.z2));
      x.setLineDash(e.bridge ? [] : [7 * s, 8 * s]); x.strokeStyle = e.bridge ? 'rgba(121,239,223,.85)' : 'rgba(255,213,132,.36)'; x.lineWidth = 1.2 * s; x.stroke();
    }
    x.setLineDash([]);
    // subtle inner island outline
    for (const r of LAND_RECTS) { if (r.id === 'pier') continue; x.strokeStyle = 'rgba(255,244,227,.38)'; x.lineWidth = 2.5; x.strokeRect(X(r.xMin) + 2, Z(r.zMin) + 2, (r.xMax - r.xMin) * s - 4, (r.zMax - r.zMin) * s - 4); }
    this.radarBg = c;
  }

  _drawRadar() {
    const g = this.game, p = g.player, v = g.vehicles.current;
    const px = v ? v.pos.x : p.x, pz = v ? v.pos.z : p.z;
    const ctx = this.rctx, W = 440, R = 220, range = 112, bgs = this.bgScale, B = this.mapBounds;
    ctx.clearRect(0, 0, W, W); ctx.save();
    ctx.beginPath(); ctx.arc(R, R, R - 1, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#0b2a3c'; ctx.fillRect(0, 0, W, W);
    const sx = (px - range - B.xMin) * bgs, sy = (pz - range - B.zMin) * bgs, sw = range * 2 * bgs;
    ctx.drawImage(this.radarBg, sx, sy, sw, sw, 0, 0, W, W);
    // soft inner vignette for legibility
    const vg = ctx.createRadialGradient(R, R, R * 0.55, R, R, R); vg.addColorStop(0, 'rgba(6,10,27,0)'); vg.addColorStop(1, 'rgba(6,10,27,.54)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, W);
    const k = (R - 8) / range;
    const toRadar = (wx, wz) => {
      let bx = (wx - px) * k, by = (wz - pz) * k; const d = Math.hypot(bx, by); let clamped = false;
      if (d > R - 17) { bx *= (R - 17) / d; by *= (R - 17) / d; clamped = true; }
      return { x: R + bx, y: R + by, clamped };
    };
    const markers = [...g.missions.getMarkers(), ...g.events.getMarkers(), ...(g.heist ? g.heist.getMarkers() : [])];
    // police
    for (const pol of g.vehicles.police) {
      const b = toRadar(pol.pos.x, pol.pos.z); if (b.clamped) continue;
      const blink = Math.floor(performance.now() / 180) % 2;
      ctx.beginPath(); ctx.arc(b.x, b.y, 5.5, 0, Math.PI * 2); ctx.fillStyle = blink ? '#ff4d6e' : '#4fa6ff'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(8,9,25,.85)'; ctx.stroke();
    }
    // markers
    for (const m of markers) {
      const b = toRadar(m.x, m.z); const col = '#' + m.color.toString(16).padStart(6, '0');
      if (m.kind === 'enemy') {
        ctx.beginPath(); ctx.arc(b.x, b.y, 4.2, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(8,9,25,.8)'; ctx.stroke(); continue;
      }
      const size = m.primary ? 9.5 : 7;
      if (m.primary) {
        const pulse = 12 + 4 * (0.5 + 0.5 * Math.sin(performance.now() / 220));
        ctx.beginPath(); ctx.arc(b.x, b.y, pulse, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,211,108,.45)'; ctx.lineWidth = 2; ctx.stroke();
      }
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#fff4e6'; ctx.fillRect(-size - 2.2, -size - 2.2, size * 2 + 4.4, size * 2 + 4.4);
      ctx.fillStyle = col; ctx.fillRect(-size, -size, size * 2, size * 2);
      ctx.fillStyle = '#231125'; ctx.fillRect(-size + 2.5, -size + 2.5, size * 0.75, size * 0.75);
      ctx.restore();
    }
    // safehouse house
    {
      const b = toRadar(-460, 222); if (!b.clamped) {
        ctx.fillStyle = '#fff4e6'; ctx.strokeStyle = 'rgba(8,9,25,.85)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(b.x, b.y - 7); ctx.lineTo(b.x + 7, b.y); ctx.lineTo(b.x + 5, b.y + 6); ctx.lineTo(b.x - 5, b.y + 6); ctx.lineTo(b.x - 7, b.y); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }
    // player arrow
    const heading = v ? v.heading : p.heading;
    const fx = Math.sin(heading), fz = Math.cos(heading);
    const legX = Math.cos(heading), legZ = -Math.sin(heading);
    const tipX = R + fx * 16, tipY = R + fz * 16;
    const backX = R - fx * 8, backY = R - fz * 8;
    const lX = backX + legX * 8, lY = backY + legZ * 8, rX = backX - legX * 8, rY = backY - legZ * 8;
    ctx.beginPath(); ctx.moveTo(tipX, tipY); ctx.lineTo(lX, lY); ctx.lineTo(R - fx * 3, R - fz * 3); ctx.lineTo(rX, rY); ctx.closePath();
    ctx.fillStyle = '#fff5e8'; ctx.strokeStyle = '#ff4b95'; ctx.lineWidth = 3.2; ctx.lineJoin = 'round'; ctx.shadowColor = '#ff4b95'; ctx.shadowBlur = 15; ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
    // compass tick marks
    ctx.strokeStyle = 'rgba(255,244,230,.3)'; ctx.lineWidth = 2;
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; const r1 = R - 12, r2 = R - (i % 6 === 0 ? 21 : 17); ctx.beginPath(); ctx.moveTo(R + Math.cos(a) * r1, R + Math.sin(a) * r1); ctx.lineTo(R + Math.cos(a) * r2, R + Math.sin(a) * r2); ctx.stroke(); }
    ctx.restore();
  }
}
