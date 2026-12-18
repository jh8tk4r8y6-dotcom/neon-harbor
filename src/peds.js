import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CFG, isOnLand, collideCircle, angleLerp, mulberry32, landRectAt } from './world.js';

// ---------------------------------------------------------------------------
// Pedestrians — 100+ stylised 3D citizens, thugs and cops rendered with only a
// handful of GPU instanced meshes (one per body part), with sidewalk AI,
// panic/flee behaviour, gun combat and drive-by knock-downs.
// ---------------------------------------------------------------------------

const MAX_PEDS = 132;
const SIDEWALK_LAT = 9.15;

const SKIN = [0xf1c6a4, 0xddab81, 0xc38a62, 0x9d6747, 0x734936, 0xf6d4b8, 0xe6b895];
const HAIR = [0x20191c, 0x3b2823, 0x644733, 0xc49a59, 0xd8b773, 0x8a4f34, 0x4b3d5e, 0xb8b8c4, 0xe363a1, 0x414a9b];
const SHIRTS = [0xff6b9b, 0x36c8c2, 0xf3dfb8, 0xf4ce64, 0x9e7ad8, 0xf28f55, 0x72b7e2, 0xf4f0e4, 0xcb4b5f, 0x7ed5ad, 0x23283e, 0xff9dbb, 0x5d6ccf, 0xecdc92, 0xfc8a5d];
const PANTS = [0x293b5d, 0x354666, 0xd6c5ab, 0xe9e1d7, 0x3b3342, 0x5c7287, 0xc58a75, 0x2c2f45, 0x7d8ca0, 0xf0e6da];

function rndPick(arr, rnd = Math.random) { return arr[Math.floor(rnd() * arr.length)]; }
function wrapAngle(a) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }

// Painted solid pieces merged into one vertex-coloured InstancedMesh: eye whites,
// pupils, eyebrows, nose and lips give every single pedestrian a readable 3D face.
function makeFaceGeometry() {
  const parts = [];
  const add = (geo, hex) => {
    const c = new THREE.Color(hex); const n = geo.attributes.position.count; const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(arr, 3)); parts.push(geo);
  };
  for (const sx of [-1, 1]) {
    const white = new THREE.CircleGeometry(0.03, 8); white.scale(1.08, 0.76, 1); white.translate(sx * 0.055, 0.03, 0.164); add(white, 0xf7f0e7);
    const pupil = new THREE.CircleGeometry(0.0145, 6); pupil.scale(1, 1.25, 1); pupil.translate(sx * 0.055, 0.03, 0.168); add(pupil, 0x1d171c);
    const brow = new THREE.BoxGeometry(0.074, 0.014, 0.022); brow.rotateZ(sx * -0.14); brow.translate(sx * 0.055, 0.074, 0.169); add(brow, 0x2a2025);
  }
  const nose = new THREE.ConeGeometry(0.034, 0.075, 4); nose.rotateX(Math.PI / 2); nose.scale(0.95, 0.85, 1); nose.translate(0, -0.006, 0.157); add(nose, 0xc58f73);
  const mouth = new THREE.BoxGeometry(0.068, 0.015, 0.02); mouth.translate(0, -0.066, 0.163); add(mouth, 0x9d4d53);
  const lip = new THREE.BoxGeometry(0.046, 0.009, 0.018); lip.translate(0, -0.078, 0.16); add(lip, 0xb76868);
  return mergeGeometries(parts, false);
}

const _rootM = new THREE.Matrix4(), _localM = new THREE.Matrix4(), _outM = new THREE.Matrix4();
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _e = new THREE.Euler();
const _col = new THREE.Color();
const ZERO_M = new THREE.Matrix4().makeScale(0, 0, 0);

export class PedSystem {
  constructor(game) {
    this.game = game; this.scene = game.scene; this.city = game.city;
    this.rnd = mulberry32(0xbeef1986);
    this.peds = [];
    this.targetCiv = 76;
    this.spawnTimer = 0;
    this.tracers = [];
    this.losColliders = this.city.colliders.filter(c => c.kind === 'building');
    this._makeInstances();
    this._makeTracers();
  }

  _makeInstances() {
    const mat = () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0.02 });
    const mk = (geo, count = MAX_PEDS, material = null) => {
      const m = new THREE.InstancedMesh(geo, material || mat(), count);
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false;
      m.matrixAutoUpdate = false;
      for (let i = 0; i < count; i++) m.setMatrixAt(i, ZERO_M);
      m.instanceMatrix.needsUpdate = true;
      this.scene.add(m); return m;
    };
    const torso = new THREE.CapsuleGeometry(0.215, 0.34, 3, 7);
    const head = new THREE.SphereGeometry(0.155, 9, 6);
    const hair = new THREE.SphereGeometry(0.166, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const arm = new THREE.CapsuleGeometry(0.073, 0.4, 2, 5); arm.translate(0, -0.27, 0);
    const leg = new THREE.CapsuleGeometry(0.094, 0.5, 2, 5); leg.translate(0, -0.35, 0);
    this.inst = {
      torso: mk(torso), head: mk(head), hair: mk(hair), armL: mk(arm), armR: mk(arm), legL: mk(leg), legR: mk(leg),
      faceFront: mk(makeFaceGeometry(), MAX_PEDS, new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.62, metalness: 0.02 })),
    };
    const shGeo = new THREE.CircleGeometry(0.34, 10); shGeo.rotateX(-Math.PI / 2);
    const shadow = new THREE.InstancedMesh(shGeo, new THREE.MeshBasicMaterial({ color: 0x070815, transparent: true, opacity: 0.3, depthWrite: false }), MAX_PEDS);
    shadow.instanceMatrix.setUsage(THREE.DynamicDrawUsage); shadow.frustumCulled = false; shadow.matrixAutoUpdate = false;
    for (let i = 0; i < MAX_PEDS; i++) shadow.setMatrixAt(i, ZERO_M);
    shadow.instanceMatrix.needsUpdate = true; this.scene.add(shadow); this.shadowMesh = shadow;
    for (let i = 0; i < MAX_PEDS; i++) {
      this.peds.push({
        idx: i, active: false, x: 0, z: 0, heading: 0, speed: 0, phase: this.rnd() * 6.28, scale: 1, build: 1,
        colors: { skin: 0xffffff, hair: 0x111111, shirt: 0xffffff, pants: 0x111111 }, style: 'civ', role: 'civ', state: 'walk',
        edge: null, dir: 1, side: 1, along: 0, turn: null, idleTimer: 0, fleeTimer: 0, fleeAngle: 0, threat: { x: 0, z: 0 }, fleeThreat: 'player',
        hp: 40, maxHp: 40, timer: 0, shootTimer: 1 + this.rnd(), deadTimer: 0, downTilt: 0, age: 0, lifetime: 0,
        hasGun: false, title: '路人', runSpeed: 4.2, walkSpeed: 1.2, strafe: 0, strafeTimer: 0, lastCarHit: -10,
        contactCooldown: 0, hitFlash: 0, isMugger: false, isEnemy: false, bounty: 0, reserved: false,
      });
    }
  }

  _makeTracers() {
    const geo = new THREE.BoxGeometry(0.035, 0.035, 1);
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffe5a2, transparent: true, opacity: 0.9, depthWrite: false, toneMapped: false }));
      m.visible = false; m.frustumCulled = false; this.scene.add(m); this.tracers.push({ mesh: m, life: 0 });
    }
  }

  tracer(from, to, color = 0xffe5a2) {
    const tr = this.tracers.find(t => t.life <= 0) || this.tracers[0];
    const a = new THREE.Vector3(from.x, from.y ?? 1.25, from.z), b = new THREE.Vector3(to.x, to.y ?? 1.15, to.z);
    const dir = b.clone().sub(a); const len = dir.length(); if (len < 0.01) return;
    tr.mesh.position.copy(a).addScaledVector(dir, 0.5);
    tr.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize());
    tr.mesh.scale.set(1, 1, len); tr.mesh.material.color.setHex(color); tr.mesh.material.opacity = 0.9; tr.mesh.visible = true; tr.life = 0.065;
  }

  // -------------------------------------------------------------------------
  // Creating citizens & actors
  // -------------------------------------------------------------------------

  _randomColors(style = 'civ') {
    const r = this.rnd;
    if (style === 'cop') return { skin: rndPick(SKIN, r), hair: 0x1c2946, shirt: 0x23395f, pants: 0x18243d };
    if (style === 'thug') return { skin: rndPick(SKIN, r), hair: rndPick([0x18181d, 0x262229, 0x7c1f2f, 0x32386c], r), shirt: rndPick([0x1e2230, 0x2e2033, 0x262b3d, 0x402534], r), pants: rndPick([0x171920, 0x242130, 0x252a37], r) };
    if (style === 'mugger') return { skin: rndPick(SKIN, r), hair: 0x17171e, shirt: 0x25263a, pants: 0x191c27 };
    if (style === 'guard') return { skin: rndPick(SKIN, r), hair: rndPick([0x1d1b21, 0x3a2b2b, 0x7b7b85], r), shirt: 0x1e2b44, pants: 0x151e30 };
    if (style === 'teller') return { skin: rndPick(SKIN, r), hair: rndPick([0x2d2222, 0x725238, 0xc5a06a], r), shirt: 0x1d9293, pants: 0x26314d };
    const shirt = rndPick(SHIRTS, r), pants = rndPick(PANTS, r);
    return { skin: rndPick(SKIN, r), hair: rndPick(HAIR, r), shirt, pants };
  }

  _initPartColors(p) {
    const c = p.colors;
    const set = (mesh, hex) => { mesh.setColorAt(p.idx, _col.setHex(hex)); };
    set(this.inst.torso, c.shirt); set(this.inst.head, c.skin); set(this.inst.hair, c.hair);
    set(this.inst.armL, c.shirt); set(this.inst.armR, c.shirt); set(this.inst.legL, c.pants); set(this.inst.legR, c.pants);
    for (const k of Object.keys(this.inst)) { const mesh = this.inst[k]; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; }
  }

  _alloc() {
    for (const p of this.peds) if (!p.active) return p;
    return null;
  }

  _hide(p) {
    for (const k in this.inst) this.inst[k].setMatrixAt(p.idx, ZERO_M);
    this.shadowMesh.setMatrixAt(p.idx, ZERO_M);
    for (const k in this.inst) this.inst[k].instanceMatrix.needsUpdate = true;
    this.shadowMesh.instanceMatrix.needsUpdate = true;
  }

  deactivate(p) {
    if (!p.active) return;
    p.active = false; p.edge = null; p.turn = null; p.reserved = false; p.isMugger = false;
    this._hide(p);
  }

  spawnAt(opts) {
    const p = this._alloc();
    if (!p) return null;
    const r = this.rnd;
    p.active = true; p.age = 0; p.title = opts.title || '路人'; p.style = opts.style || 'civ'; p.role = opts.role || p.style;
    p.colors = opts.colors || this._randomColors(p.style);
    p.scale = opts.scale || (0.92 + r() * 0.13); p.build = 0.9 + r() * 0.25;
    p.x = opts.x; p.z = opts.z; p.heading = opts.heading ?? r() * Math.PI * 2; p.speed = 0; p.phase = r() * 6.28;
    p.edge = opts.edge || null; p.dir = opts.dir || 1; p.side = opts.side || 1; p.along = opts.along || 0; p.turn = null;
    p.state = opts.state || 'walk'; p.idleTimer = opts.idleTimer || 0; p.fleeTimer = 0; p.fleeAngle = p.heading; p.fleeThreat = 'player';
    p.threat = { x: opts.threatX ?? 0, z: opts.threatZ ?? 0 };
    p.hp = opts.hp ?? (p.style === 'thug' ? 58 : p.style === 'cop' ? 72 : 38); p.maxHp = p.hp;
    p.hasGun = opts.hasGun ?? (p.style === 'thug' || p.style === 'cop'); p.isEnemy = p.style === 'thug' || p.style === 'cop';
    p.walkSpeed = opts.walkSpeed || (0.95 + r() * 0.52); p.runSpeed = opts.runSpeed || (3.8 + r() * 0.65); p.timer = opts.timer || 0;
    p.shootTimer = 0.8 + r() * 1.0; p.deadTimer = 0; p.downTilt = 0; p.lifetime = opts.lifetime || 0; p.strafe = 0; p.strafeTimer = 0;
    p.lastCarHit = -10; p.isMugger = !!opts.isMugger; p.bounty = opts.bounty || 0; p.reserved = !!opts.reserved;
    p.dead = false; p.killedByPlayer = false; p.hitFlash = 0; p.knockAngle = opts.knockAngle || p.heading;
    p.speed = p.state === 'walk' ? p.walkSpeed : p.state === 'flee' ? p.runSpeed : 0;
    this._initPartColors(p);
    return p;
  }

  spawnCivNear(cx, cz, minD = 18, maxD = 98, opts = {}) {
    for (let tries = 0; tries < 4; tries++) {
      const pt = this.city.randomSidewalkPoint(cx, cz, minD, maxD, this.rnd, e => !e.bridge);
      if (!pt) continue;
      const dir = this.rnd() < 0.5 ? 1 : -1;
      const side = pt.side * dir;
      const along = dir > 0 ? pt.t * pt.edge.length : (1 - pt.t) * pt.edge.length;
      const x = pt.x, z = pt.z;
      // avoid spawning right on top of an existing actor
      let clash = false; for (const q of this.peds) if (q.active && Math.hypot(q.x - x, q.z - z) < 2.2) { clash = true; break; }
      if (clash) continue;
      const idle = !opts.noIdle && this.rnd() < 0.12;
      const lp = this.city.lanePoint(pt.edge, dir, along, side * SIDEWALK_LAT);
      return this.spawnAt({ x: lp.x, z: lp.z, edge: pt.edge, dir, side, along, heading: Math.atan2(lp.dx, lp.dz), state: idle ? 'idle' : 'walk', idleTimer: idle ? 2 + this.rnd() * 5 : 0, ...opts });
    }
    return null;
  }

  spawnCarJackVictim(vehicle) {
    const side = vehicle.pos.x > this.game.getPlayerPos().x ? 1 : -1;
    const rx = Math.cos(vehicle.heading), rz = -Math.sin(vehicle.heading); // right vector for forward (sin,cos) = (-cos? see below)
    const dx = -Math.cos(vehicle.heading), dz = Math.sin(vehicle.heading);
    const x = vehicle.pos.x + dx * side * (vehicle.cfg.w / 2 + 0.85);
    const z = vehicle.pos.z + dz * side * (vehicle.cfg.w / 2 + 0.85);
    const p = this.spawnAt({ x, z, heading: Math.atan2(-dx * side, -dz * side), state: 'flee', style: 'civ', role: 'civ', lifetime: 10, title: '被抢车主' });
    if (p) { p.fleeTimer = 5.5 + this.rnd() * 2.5; p.fleeAngle = Math.atan2(x - vehicle.pos.x, z - vehicle.pos.z); p.speed = p.runSpeed; p.fleeThreat = 'player'; }
    return p;
  }

  spawnEnemy(x, z, opts = {}) {
    const style = opts.style || 'thug';
    const p = this.spawnAt({ x, z, state: 'combat', style, role: style, hasGun: opts.hasGun ?? true, hp: opts.hp ?? (style === 'cop' ? 74 : 58), title: opts.title || (style === 'cop' ? '巡警' : '帮派打手'), bounty: opts.bounty ?? 0, ...opts });
    if (p) {
      const c = collideCircle(this.city.colliders, p, 0.38);
      if (c) { /* push applied */ }
      p.shootTimer = 1.0 + this.rnd() * 0.8; p.heading = Math.atan2((opts.faceX ?? this.game.player.x) - p.x, (opts.faceZ ?? this.game.player.z) - p.z);
    }
    return p;
  }

  spawnMugger(x, z, opts = {}) {
    const p = this.spawnAt({ x, z, state: 'flee', style: 'mugger', role: 'civ', isMugger: true, hp: 44, title: '抢包贼', ...opts });
    if (p) { p.fleeThreat = 'player'; p.speed = p.runSpeed + 0.3; p.fleeAngle = p.heading; p.fleeTimer = 16; p.color = 0xff5aa5; }
    return p;
  }

  // -------------------------------------------------------------------------
  // Queries & combat API
  // -------------------------------------------------------------------------

  countAmbientCivs() { let n = 0; for (const p of this.peds) if (p.active && p.style === 'civ' && !p.isMugger && !p.role.includes('event')) n++; return n; }
  aliveEnemies(style = null) { return this.peds.filter(p => p.active && p.isEnemy && p.state !== 'dead' && p.hp > 0 && (!style || p.style === style)); }
  allActive() { return this.peds.filter(p => p.active); }

  nearest(x, z, pred, maxDist = 999) {
    let best = null, bd = maxDist * maxDist;
    for (const p of this.peds) {
      if (!p.active || p.state === 'dead' || !pred(p)) continue;
      const d = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }

  // Closest pedestrian in a horizontal cone/ray from the player.
  raycast(origin, dirX, dirZ, maxDist = 48, minDot = 0.985) {
    let best = null, bestAlong = maxDist;
    dirX = dirX; dirZ = dirZ;
    for (const p of this.peds) {
      if (!p.active || p.state === 'dead') continue;
      const dx = p.x - origin.x, dz = p.z - origin.z;
      const along = dx * dirX + dz * dirZ;
      if (along < 0.8 || along > bestAlong) continue;
      const lateral = Math.abs(dx * dirZ - dz * dirX);
      const tolerance = 0.46 + along * 0.018; // gentle aim assist
      if (lateral < tolerance) {
        // make sure a building doesn't block the shot
        if (this._blocked(origin.x, origin.z, p.x, p.z)) continue;
        best = p; bestAlong = along;
      }
    }
    return best ? { ped: best, dist: bestAlong } : null;
  }

  hitCone(origin, dirX, dirZ, range = 2.4) {
    const hits = [];
    for (const p of this.peds) {
      if (!p.active || p.state === 'dead') continue;
      const dx = p.x - origin.x, dz = p.z - origin.z; const d = Math.hypot(dx, dz);
      if (d > range) continue;
      const dot = d < 0.01 ? 1 : (dx * dirX + dz * dirZ) / d;
      if (dot > 0.15) hits.push(p);
    }
    return hits;
  }

  _blocked(x1, z1, x2, z2) {
    const dx = x2 - x1, dz = z2 - z1, len2 = dx * dx + dz * dz;
    if (len2 < 0.001) return false;
    for (const c of this.losColliders) {
      let tmin = 0, tmax = 1;
      if (Math.abs(dx) < 1e-7) { if (x1 < c.minX || x1 > c.maxX) continue; }
      else { let t1 = (c.minX - x1) / dx, t2 = (c.maxX - x1) / dx; if (t1 > t2) [t1, t2] = [t2, t1]; tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2); if (tmin > tmax) continue; }
      if (Math.abs(dz) < 1e-7) { if (z1 < c.minZ || z1 > c.maxZ) continue; }
      else { let t1 = (c.minZ - z1) / dz, t2 = (c.maxZ - z1) / dz; if (t1 > t2) [t1, t2] = [t2, t1]; tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2); if (tmin > tmax) continue; }
      if (tmin <= tmax) return true;
    }
    return false;
  }

  hasLineOfSight(p, target) { return !this._blocked(p.x, p.z, target.x, target.z); }

  damagePed(p, amount, opts = {}) {
    if (!p || !p.active || p.state === 'dead') return false;
    p.hp -= amount; p.hitFlash = 0.25;
    const byPlayer = opts.byPlayer !== false;
    if (p.hp <= 0) {
      p.hp = 0; p.state = 'dead'; p.dead = true; p.deadTimer = 9; p.speed = 0; p.knockAngle = opts.angle ?? p.heading; p.killedByPlayer = byPlayer;
      if (this.game.onPedKilled) this.game.onPedKilled(p, opts);
      return true;
    }
    if (p.isEnemy) {
      if (!p.aggro) p.aggro = true;
      p.shootTimer = Math.min(p.shootTimer, 0.5);
    } else {
      p.state = 'flee'; p.fleeTimer = 5 + Math.random() * 3; p.fleeAngle = opts.angle ?? p.heading; p.speed = p.runSpeed; p.fleeThreat = 'player';
    }
    return false;
  }

  knockDown(p, fromX, fromZ, force = 1, byPlayer = true) {
    if (!p || !p.active || p.state === 'dead') return;
    // Everyone who sees a body get hit panics and runs — they do not stand around.
    this.panic(p.x, p.z, 30, 'player');
    p.hp -= Math.max(12, force * 9);
    p.knockAngle = Math.atan2(p.x - fromX, p.z - fromZ);
    p.downTilt = 0;
    if (p.hp <= 0) {
      p.hp = 0; p.state = 'dead'; p.dead = true; p.deadTimer = 9; p.speed = 0; p.killedByPlayer = byPlayer;
      if (this.game.onPedKilled) this.game.onPedKilled(p, { byPlayer, byCar: true, angle: p.knockAngle });
    } else {
      p.state = 'down'; p.timer = 2.3 + Math.random(); p.fleeAngle = p.knockAngle; p.speed = 0;
    }
  }

  panic(x, z, radius = 18, threat = 'player') {
    for (const p of this.peds) {
      if (!p.active || p.state === 'dead' || p.state === 'down' || p.isEnemy || p.isMugger) continue;
      const d = Math.hypot(p.x - x, p.z - z);
      if (d > radius) continue;
      if (p.state === 'flee') { p.fleeTimer = Math.max(p.fleeTimer, 3.5 + this.rnd() * 2); continue; }
      p.state = 'flee'; p.fleeTimer = 4.5 + this.rnd() * 3; p.fleeAngle = Math.atan2(p.x - x, p.z - z) + (this.rnd() - .5) * 0.8; p.speed = p.runSpeed; p.fleeThreat = threat;
    }
  }

  intimidateCone(origin, dirX, dirZ, range = 14) {
    for (const p of this.peds) {
      if (!p.active || p.state === 'dead' || p.state === 'down' || p.isEnemy || p.isMugger || p.state === 'flee') continue;
      const dx = p.x - origin.x, dz = p.z - origin.z, d = Math.hypot(dx, dz);
      if (d > range || d < 0.01) continue;
      if ((dx * dirX + dz * dirZ) / d > 0.45) {
        p.state = 'flee'; p.fleeTimer = 3 + this.rnd() * 2; p.fleeAngle = Math.atan2(dx, dz) + (this.rnd() - .5) * .9; p.speed = p.runSpeed; p.fleeThreat = 'player';
      }
    }
  }

  checkVehicleHits(vehicle, cb) {
    const fx = Math.sin(vehicle.heading), fz = Math.cos(vehicle.heading);
    const speed = Math.abs(vehicle.speed);
    if (speed < 2.2) return;
    for (const p of this.peds) {
      if (!p.active || p.state === 'dead' || performance.now() / 1000 - p.lastCarHit < 1.2) continue;
      const dx = p.x - vehicle.pos.x, dz = p.z - vehicle.pos.z;
      const along = dx * fx + dz * fz, lat = Math.abs(dx * fz - dz * fx);
      if (Math.abs(along) < vehicle.cfg.l * 0.5 + 0.35 && lat < vehicle.cfg.w * 0.5 + 0.33) {
        p.lastCarHit = performance.now() / 1000;
        this.knockDown(p, vehicle.pos.x - fx * 2, vehicle.pos.z - fz * 2, speed * 0.16, true);
        if (cb) cb(p, speed);
      }
    }
  }

  // -------------------------------------------------------------------------
  // Sidewalk movement
  // -------------------------------------------------------------------------

  _chooseNextEdge(endNodeId, fromEdge, curDx, curDz) {
    const opts = [];
    for (const e2 of this.city.adj.get(endNodeId)) {
      if (e2.bridge) continue;
      const dir2 = e2.a === endNodeId ? 1 : -1;
      const dx = e2.dx * dir2, dz = e2.dz * dir2;
      const dot = dx * curDx + dz * curDz;
      if (dot < -0.85) continue;
      opts.push({ e2, dir2, dot, weight: dot > 0.7 ? 2.6 : 1.25 });
    }
    if (!opts.length) {
      // dead-end fallback: reverse
      const dir2 = fromEdge.a === endNodeId ? 1 : -1;
      return { e2: fromEdge, dir2 };
    }
    const total = opts.reduce((s, o) => s + o.weight, 0); let r = this.rnd() * total;
    for (const o of opts) { r -= o.weight; if (r <= 0) return o; }
    return opts[0];
  }

  _resumeSidewalk(p) {
    const q = this.city.nearestEdgePoint(p.x, p.z, e => !e.bridge);
    if (!q) { this.deactivate(p); return; }
    let best = null, bd = Infinity;
    for (const dir of [1, -1]) {
      for (const side of [1, -1]) {
        const lat = side * SIDEWALK_LAT;
        // closest allowed along coordinate value
        let t = q.t; // position of projection along edge (0..1)
        const along = dir > 0 ? t * q.edge.length : (1 - t) * q.edge.length;
        const lp = this.city.lanePoint(q.edge, dir, along, lat);
        const d = (lp.x - p.x) ** 2 + (lp.z - p.z) ** 2;
        if (d < bd) { bd = d; best = { dir, side, along, x: lp.x, z: lp.z, edge: q.edge }; }
      }
    }
    p.edge = best.edge; p.dir = best.dir; p.side = best.side; p.along = best.along; p.x = best.x; p.z = best.z; p.turn = null;
    p.state = 'walk'; p.speed = p.walkSpeed; p.idleTimer = 0;
    const lp = this.city.lanePoint(p.edge, p.dir, p.along, p.side * SIDEWALK_LAT);
    p.heading = Math.atan2(lp.dx * p.dir, lp.dz * p.dir);
  }

  _moveSidewalk(p, dt) {
    if (p.state === 'idle') {
      p.idleTimer -= dt;
      if (p.idleTimer <= 0) { p.state = 'walk'; p.speed = p.walkSpeed; }
      return;
    }
    const e = p.edge; if (!e) { this._resumeSidewalk(p); return; }
    const lat = p.side * SIDEWALK_LAT;
    if (p.turn) {
      const t = p.turn, k = Math.min(1, t.t);
      const u = 1 - k;
      p.x = u * u * t.p0.x + 2 * u * k * t.p1.x + k * k * t.p2.x;
      p.z = u * u * t.p0.z + 2 * u * k * t.p1.z + k * k * t.p2.z;
      const dx = 2 * u * (t.p1.x - t.p0.x) + 2 * k * (t.p2.x - t.p1.x);
      const dz = 2 * u * (t.p1.z - t.p0.z) + 2 * k * (t.p2.z - t.p1.z);
      if (Math.abs(dx) + Math.abs(dz) > .001) p.heading = angleLerp(p.heading, Math.atan2(dx, dz), 1 - Math.exp(-9 * dt));
      p.phase += dt * p.speed * 2.4;
      t.t += p.speed * dt / Math.max(0.5, t.speedDist);
      if (t.t >= 1) {
        p.edge = t.edge; p.dir = t.dir2; p.along = t.dir2 > 0 ? 0 : t.edge.length; p.turn = null;
      }
      return;
    }
    p.along += p.dir * p.speed * dt;
    const endReached = (p.dir > 0 && p.along >= e.length) || (p.dir < 0 && p.along <= 0);
    if (endReached) {
      const endNodeId = p.dir > 0 ? e.b : e.a;
      const node = this.city.nodeOf(endNodeId);
      const curDx = e.dx * p.dir, curDz = e.dz * p.dir;
      const chosen = this._chooseNextEdge(endNodeId, e, curDx, curDz);
      const e2 = chosen.e2, dir2 = chosen.dir2;
      const n1x = -curDz, n1z = curDx, n2x = -e2.dz * dir2, n2z = e2.dx * dir2;
      const p0 = { x: p.x, z: p.z };
      const p1 = { x: node.x + (n1x + n2x) * lat, z: node.z + (n1z + n2z) * lat };
      const start2 = this.city.lanePoint(e2, dir2, dir2 > 0 ? 0 : e2.length, lat);
      const p2 = { x: start2.x, z: start2.z };
      const dist = Math.hypot(p1.x - p0.x, p1.z - p0.z) + Math.hypot(p2.x - p1.x, p2.z - p1.z) + 0.01;
      p.turn = { edge: e2, dir2, p0, p1, p2, t: 0, speedDist: dist };
      return;
    }
    const lp = this.city.lanePoint(e, p.dir, p.along, lat);
    p.x = lp.x; p.z = lp.z;
    p.heading = angleLerp(p.heading, Math.atan2(lp.dx * p.dir, lp.dz * p.dir), 1 - Math.exp(-8 * dt));
    p.phase += dt * p.speed * 2.4;
  }

  // -------------------------------------------------------------------------
  // Per-frame simulation
  // -------------------------------------------------------------------------

  update(dt, elapsed, player) {
    const focus = this.game.getTrafficFocus();
    const ppos = player.pos || { x: player.x, z: player.z };
    // ambient population
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnTimer = 0.18;
      let ambient = 0, active = 0;
      for (const p of this.peds) if (p.active) { active++; if (p.style === 'civ' && !p.isMugger && !p.reserved) ambient++; }
      if (ambient < this.targetCiv && active < MAX_PEDS - 12) {
        const want = Math.min(5, this.targetCiv - ambient);
        for (let k = 0; k < want; k++) this.spawnCivNear(focus.x, focus.z, 16, 96);
      }
      // retire far-away ambient walkers
      for (const p of this.peds) {
        if (!p.active || p.style !== 'civ' || p.isMugger || p.reserved) continue;
        if (p.state === 'flee' || p.state === 'combat' || p.state === 'down' || p.state === 'dead') continue;
        if (p.age > 4 && Math.hypot(p.x - focus.x, p.z - focus.z) > 150) this.deactivate(p);
      }
    }

    for (const p of this.peds) {
      if (!p.active) continue;
      p.age += dt;
      if (p.hitFlash > 0) p.hitFlash -= dt;
      if (p.state === 'walk' || p.state === 'idle') {
        if (!p.edge || p.turn === null && p.edge === null) this._attachToNearest(p);
        this._moveSidewalk(p, dt);
        if (p.state === 'idle' && p.idleTimer <= 0) { p.state = 'walk'; p.speed = p.walkSpeed; }
      } else if (p.state === 'flee') {
        p.fleeTimer -= dt;
        if (p.lifetime > 0) { p.lifetime -= dt; if (p.lifetime <= 0) { this.deactivate(p); continue; } }
        const threat = p.fleeThreat === 'player' ? { x: ppos.x, z: ppos.z } : p.threat;
        const ax = p.x - threat.x, az = p.z - threat.z, ad = Math.hypot(ax, az) || 1;
        let desired = Math.atan2(ax, az) + Math.sin(elapsed * 0.8 + p.phase) * 0.3;
        p.fleeAngle += wrapAngle(desired - p.fleeAngle) * (1 - Math.exp(-2.7 * dt));
        // obstacle avoidance by probing ahead and fanning around corners
        for (let k = 0; k < 5; k++) {
          const tx = p.x + Math.sin(p.fleeAngle) * 1.25, tz = p.z + Math.cos(p.fleeAngle) * 1.25;
          const probe = { x: tx, z: tz };
          const blocked = collideCircle(this.city.colliders, probe, 0.36) || !isOnLand(tx, tz);
          if (!blocked) break;
          p.fleeAngle += (p.idx % 2 ? 1 : -1) * 0.72;
        }
        const sp = p.speed || p.runSpeed;
        p.x += Math.sin(p.fleeAngle) * sp * dt; p.z += Math.cos(p.fleeAngle) * sp * dt;
        const pos = { x: p.x, z: p.z };
        if (collideCircle(this.city.colliders, pos, 0.34)) { p.x = pos.x; p.z = pos.z; }
        if (!isOnLand(p.x, p.z)) { p.x -= Math.sin(p.fleeAngle) * sp * dt; p.z -= Math.cos(p.fleeAngle) * sp * dt; p.fleeAngle += 1.2; }
        p.heading = angleLerp(p.heading, p.fleeAngle, 1 - Math.exp(-9 * dt));
        p.phase += dt * sp * 2.35;
        if (p.fleeTimer <= 0 && !p.isMugger) {
          if (p.role === 'event') { this.deactivate(p); continue; }
          this._resumeSidewalk(p);
        }
      } else if (p.state === 'combat') {
        this._updateCombat(p, dt, elapsed, ppos, player);
      } else if (p.state === 'down') {
        p.timer -= dt; p.downTilt = Math.min(1, p.downTilt + dt * 4.2); p.speed = 0;
        if (p.timer <= 0) {
          if (p.hp <= 0) { p.state = 'dead'; p.dead = true; p.deadTimer = 9; }
          else if (p.isEnemy) { p.state = 'combat'; }
          else { p.state = 'flee'; p.fleeTimer = 4 + this.rnd() * 2; p.speed = p.runSpeed; p.fleeAngle = p.heading; p.fleeThreat = 'player'; }
        }
      } else if (p.state === 'dead') {
        p.deadTimer -= dt; p.downTilt = Math.min(1, p.downTilt + dt * 4.5);
        if (p.deadTimer <= 0) { this.deactivate(p); continue; }
      }
    }

    // tracers
    for (const tr of this.tracers) {
      if (tr.life > 0) { tr.life -= dt; tr.mesh.material.opacity = Math.max(0, tr.life / 0.065) * 0.9; if (tr.life <= 0) tr.mesh.visible = false; }
    }
    // sync GPU instances
    this._syncInstances(elapsed);
  }

  _attachToNearest(p) {
    const q = this.city.nearestEdgePoint(p.x, p.z, e => !e.bridge);
    if (!q) { this.deactivate(p); return; }
    const edge = q.edge;
    let best = null, bd = Infinity;
    for (const dir of [1, -1]) for (const side of [1, -1]) {
      const along = dir > 0 ? q.t * edge.length : (1 - q.t) * edge.length;
      const lp = this.city.lanePoint(edge, dir, along, side * SIDEWALK_LAT);
      const d = (lp.x - p.x) ** 2 + (lp.z - p.z) ** 2;
      if (d < bd) { bd = d; best = { dir, side, along }; }
    }
    p.edge = edge; p.dir = best.dir; p.side = best.side; p.along = best.along; p.turn = null;
    p.x = this.city.lanePoint(edge, p.dir, p.along, p.side * SIDEWALK_LAT).x;
    p.z = this.city.lanePoint(edge, p.dir, p.along, p.side * SIDEWALK_LAT).z;
  }

  _updateCombat(p, dt, elapsed, ppos, player) {
    const dx = ppos.x - p.x, dz = ppos.z - p.z, dist = Math.hypot(dx, dz) || 1;
    if (p.style === 'cop' && this.game.wantedLevel === 0) {
      // heat's off: officers disengage
      p.state = 'flee'; p.fleeTimer = 3; p.fleeAngle = Math.atan2(-dx, -dz); p.speed = p.runSpeed; p.fleeThreat = 'player'; p.isEnemy = false; p.role = 'civ'; p.style = 'civ';
      p.colors = this._randomColors('civ'); this._initPartColors(p); return;
    }
    const wantHeading = Math.atan2(dx, dz);
    p.heading = angleLerp(p.heading, wantHeading, 1 - Math.exp(-9 * dt));
    const roleDist = p.aggro ? 10 : 15;
    const targetDist = p.style === 'cop' ? 12 : 13;
    if (dist > targetDist) {
      if (p.strafeTimer > 0) {
        p.strafeTimer -= dt;
        const a = wantHeading + Math.PI / 2 * (p.strafe || 1);
        p.x += Math.sin(a) * 2.6 * dt; p.z += Math.cos(a) * 2.6 * dt;
      } else {
        p.x += Math.sin(wantHeading) * p.runSpeed * 0.82 * dt; p.z += Math.cos(wantHeading) * p.runSpeed * 0.82 * dt;
      }
    } else if (dist < 6 && p.style !== 'cop') {
      p.x -= Math.sin(wantHeading) * 1.5 * dt; p.z -= Math.cos(wantHeading) * 1.5 * dt;
    }
    const pos = { x: p.x, z: p.z };
    const hit = collideCircle(this.city.colliders, pos, 0.36);
    if (hit) {
      p.x = pos.x; p.z = pos.z;
      p.stuckTimer = (p.stuckTimer || 0) + dt;
      if (p.stuckTimer > 0.25) { p.strafe = p.strafe ? -p.strafe : (this.rnd() < .5 ? 1 : -1); p.strafeTimer = 1.0 + this.rnd() * 0.8; p.stuckTimer = 0; }
    } else p.stuckTimer = Math.max(0, (p.stuckTimer || 0) - dt);
    if (!isOnLand(p.x, p.z)) { p.x = ppos.x + Math.sin(wantHeading) * -0; /* safety */ p.x -= Math.sin(wantHeading) * 2; p.z -= Math.cos(wantHeading) * 2; }
    p.phase += dt * (p.strafeTimer > 0 ? 7.5 : 5.8);
    p.speed = 3.2;
    // shooting
    if (p.hasGun && player.alive) {
      p.shootTimer -= dt;
      if (p.shootTimer <= 0) {
        p.shootTimer = (p.style === 'cop' ? 1.18 : 1.05) + this.rnd() * 0.65;
        if (dist < 30 && this.hasLineOfSight(p, ppos)) {
          const from = { x: p.x, y: 1.32, z: p.z };
          const to = this.game.getPlayerAimPoint();
          this.game.audio.shoot();
          this.game.player.alertTimer = 1.4;
          // accuracy drops with range and when the player is driving fast
          let chance = dist < 9 ? 0.62 : dist < 17 ? 0.46 : dist < 25 ? 0.3 : 0.17;
          const pv = this.game.vehicles.current;
          if (pv && Math.abs(pv.speed) > 12) chance *= 0.6;
          if (this.rnd() < chance) {
            const dmg = p.style === 'cop' ? 6 + this.rnd() * 4 : 7 + this.rnd() * 5;
            this.game.damagePlayer(dmg, p);
            this.tracer(from, { x: ppos.x + (this.rnd() - .5) * .5, y: to.y, z: ppos.z + (this.rnd() - .5) * .5 }, 0xff8b7d);
          } else {
            const missX = ppos.x + (this.rnd() - .5) * 3.2, missZ = ppos.z + (this.rnd() - .5) * 3.2;
            this.tracer(from, { x: missX, y: 1.0, z: missZ }, 0xffc079);
            this.game.onEnemyMiss(p);
          }
          if (p.style === 'thug' || p.style === 'cop') this.game.onGunfire(p.x, p.z);
        }
      }
    }
    // despawn idle thugs if the player fled far away
    if (p.style === 'thug' && dist > 80) p.farTimer = (p.farTimer || 0) + dt; else p.farTimer = 0;
    if ((p.farTimer || 0) > 12 && !p.reserved) this.deactivate(p);
  }

  _syncInstances(elapsed) {
    const I = this.inst;
    let anyColorDirty = false;
    for (const p of this.peds) {
      if (!p.active) continue;
      const s = p.scale;
      const dead = p.state === 'dead' || p.state === 'down';
      const tilt = dead ? (p.state === 'dead' ? Math.max(0.92, p.downTilt) : p.downTilt) : 0;
      const running = p.state === 'flee' || p.state === 'combat';
      const walking = p.state === 'walk';
      const swingAmp = walking ? 0.56 : 0;
      const swing = Math.sin(p.phase) * swingAmp;
      const bob = walking ? Math.abs(Math.sin(p.phase)) * 0.022 : (p.state === 'idle' ? Math.sin(elapsed * 1.6 + p.idx) * 0.008 : 0);
      const runSwing = running ? Math.sin(p.phase) * 0.82 : 0;
      // root transform
      _e.set(-tilt * Math.PI * 0.5, p.heading, 0, 'YXZ'); _q.setFromEuler(_e);
      _p.set(p.x, dead ? 0.1 + 0.22 * tilt : 0.07 + (running ? Math.abs(Math.sin(p.phase)) * 0.045 : 0), p.z);
      _s.set(s, s, s); _rootM.compose(_p, _q, _s);
      // helper: set part
      const setPart = (mesh, px, py, pz, rx, ry, rz, sx = 1, sy = 1, sz = 1) => {
        _e.set(rx, ry, rz, 'XYZ'); _q2.setFromEuler(_e); _p.set(px, py, pz); _s.set(sx, sy, sz);
        _localM.compose(_p, _q2, _s); _outM.multiplyMatrices(_rootM, _localM); mesh.setMatrixAt(p.idx, _outM);
      };
      const lean = running ? 0.13 : (p.state === 'sneak' ? 0.2 : 0.02);
      setPart(I.torso, 0, 1.06 + bob - (tilt ? 0.0 : 0), 0, lean, 0, 0, p.build, 1, 0.95);
      setPart(I.head, 0, 1.59 + bob, running ? 0.035 : 0.01, running ? -0.08 : 0, 0, 0, 1, 1, 0.95);
      const hairShow = p.style === 'cop' ? 0.86 : 1;
      setPart(I.hair, 0, 1.637 + bob, running ? 0.02 : -0.005, -0.06, 0, 0, hairShow, hairShow * 0.88, hairShow * 0.98);
      setPart(I.faceFront, 0, 1.59 + bob, running ? 0.035 : 0.01, running ? -0.08 : 0, 0, 0);
      // legs
      const legL = dead ? 0.1 : (walking ? swing : runSwing);
      const legR = dead ? -0.1 : (walking ? -swing : -runSwing);
      setPart(I.legL, -0.112 * p.build, 0.79, 0, legL, 0, 0.045, 1, 1, 1);
      setPart(I.legR, 0.112 * p.build, 0.79, 0, legR, 0, -0.045, 1, 1, 1);
      // arms
      if (dead) {
        setPart(I.armL, -0.29 * p.build, 1.34, 0, 0.15, 0, 0.55);
        setPart(I.armR, 0.29 * p.build, 1.34, 0, 0.15, 0, -0.55);
      } else if (p.state === 'combat' && p.hasGun) {
        // both arms raised, pointing a pistol at the player
        setPart(I.armL, -0.27 * p.build, 1.36, 0.02, -1.32, 0.02, -0.12);
        setPart(I.armR, 0.27 * p.build, 1.37, 0.05, -1.42, -0.02, 0.12);
      } else if (running) {
        setPart(I.armL, -0.295 * p.build, 1.35, 0, -runSwing * 1.05, 0, 0.09);
        setPart(I.armR, 0.295 * p.build, 1.35, 0, runSwing * 1.05, 0, -0.09);
      } else {
        const armAmp = walking ? swing * 0.7 : 0;
        setPart(I.armL, -0.295 * p.build, 1.35, 0, -armAmp + (p.state === 'idle' ? Math.sin(elapsed * 1.5 + p.idx) * 0.03 : 0), 0, 0.075);
        setPart(I.armR, 0.295 * p.build, 1.35, 0, armAmp, 0, -0.075);
      }
      // contact shadow
      if (p.state === 'dead' || p.state === 'down') this.shadowMesh.setMatrixAt(p.idx, ZERO_M);
      else {
        _e.set(0, 0, 0, 'XYZ'); _q2.setFromEuler(_e); _p.set(p.x, 0.084, p.z); _s.set(s * 1.05, 1, s * 1.05);
        _localM.compose(_p, _q2, _s); this.shadowMesh.setMatrixAt(p.idx, _localM);
      }
    }
    for (const k in I) I[k].instanceMatrix.needsUpdate = true;
    this.shadowMesh.instanceMatrix.needsUpdate = true;
  }
}
