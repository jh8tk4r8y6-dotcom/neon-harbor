import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CFG, isOnLand, collideCircle, angleLerp, mulberry32 } from './world.js';

// ---------------------------------------------------------------------------
// Vehicles: deterministic arcade handling, lane-following traffic, parked cars,
// police pursuit and the all-important carjack.
// ---------------------------------------------------------------------------

export const CAR_TYPES = {
  sedan: { name: 'BISCAYNE 4D', w: 1.86, l: 4.42, h: 1.34, maxSpeed: 32, accel: 13.5, brake: 27, steer: 1.95, reverse: 9 },
  coupe: { name: 'MARLIN GT', w: 1.94, l: 4.46, h: 1.16, maxSpeed: 39, accel: 17.5, brake: 30, steer: 2.05, reverse: 10 },
  taxi: { name: 'CHECKER CAB', w: 1.88, l: 4.48, h: 1.42, maxSpeed: 34, accel: 14.5, brake: 28, steer: 1.95, reverse: 9 },
  van: { name: 'HARBOR VAN', w: 2.1, l: 5.15, h: 2.02, maxSpeed: 26, accel: 10.5, brake: 23, steer: 1.6, reverse: 8 },
  police: { name: 'NHPD CRUISER', w: 1.94, l: 4.65, h: 1.46, maxSpeed: 38, accel: 18, brake: 32, steer: 2.08, reverse: 10 },
  muscle: { name: 'COPPERHEAD V8', w: 2.0, l: 4.74, h: 1.24, maxSpeed: 42, accel: 19.5, brake: 31, steer: 1.9, reverse: 10 },
  sport: { name: 'STINGRAY R', w: 2.02, l: 4.52, h: 1.07, maxSpeed: 44, accel: 20.5, brake: 33, steer: 2.12, reverse: 10 },
};

const PAINTS = {
  sedan: [0x2ba6aa, 0xf0dfc1, 0xc94f64, 0x3c5a9f, 0x8c72c9, 0xe6a65d, 0xf1f0e8, 0x394252, 0xec7fa6],
  coupe: [0xe65572, 0x3bd1c6, 0xf4d278, 0x5155c9, 0xf2f0e5, 0x282d43, 0xee8f5a],
  taxi: [0xf4bd38],
  van: [0xe7e1d6, 0x69b7c4, 0xd47e63, 0x4d6985, 0xead29a],
  police: [0xf2f1ec],
  muscle: [0xbe3647, 0x1e2435, 0xed873b, 0x3552ad, 0xf0e4c4],
  sport: [0xf04b7a, 0x2ad4cf, 0xf7ca55, 0x7054df, 0xf3eee5, 0x1d2436],
};

const shadowMat = new THREE.MeshBasicMaterial({ color: 0x090b18, transparent: true, opacity: 0.42, depthWrite: false });
const carPaintMat = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.3, metalness: 0.45 });
const carDarkMat = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.34, metalness: 0.5 });
const carLightMat = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, toneMapped: false });
const carWheelMat = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.58, metalness: 0.4 });
const sirenBoxGeo = new THREE.BoxGeometry(0.4, 0.16, 0.26);
const CAR_GEO_CACHE = new Map();
const CAR_SHADOW_GEO = new THREE.CircleGeometry(1, 18);

function colorize(geo, hex) {
  const c = new THREE.Color(hex); const n = geo.attributes.position.count; const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}
function addBox(list, hex, w, h, d, x, y, z) {
  const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); colorize(g, hex); list.push(g);
}
function buildCarGeo(type, color) {
  const key = `${type}|${color}`;
  if (CAR_GEO_CACHE.has(key)) return CAR_GEO_CACHE.get(key);
  const c = CAR_TYPES[type], paint = [], dark = [], lights = [], wheelParts = [];
  const cabinH = Math.max(0.34, c.h - 0.86);
  const cabinLen = c.l * (type === 'van' ? 0.64 : type === 'sport' ? 0.46 : 0.47);
  // tapered glasshouse
  const cab = new THREE.BoxGeometry(c.w * 0.82, cabinH, cabinLen, 1, 1, 1);
  const cp = cab.attributes.position;
  for (let i = 0; i < cp.count; i++) {
    if (cp.getY(i) > 0) { cp.setX(i, cp.getX(i) * (type === 'van' ? 0.94 : 0.76)); cp.setZ(i, cp.getZ(i) * (type === 'van' ? 0.9 : 0.66) + cabinLen * (type === 'van' ? 0.02 : 0.04)); }
  }
  cab.computeVertexNormals(); cab.translate(0, 0.86 + cabinH / 2, -c.l * (type === 'van' ? 0.13 : 0.045)); colorize(cab, 0x172b42); dark.push(cab);
  // painted shell
  addBox(paint, color, c.w, 0.5, c.l * 0.97, 0, 0.63, 0);
  addBox(paint, color, c.w * (type === 'van' ? 0.9 : 0.62), 0.07, cabinLen * (type === 'van' ? 0.86 : 0.68), 0, 0.86 + cabinH + 0.035, -c.l * 0.045 + cabinLen * 0.04);
  addBox(dark, 0x1a1d2c, c.w * 0.92, 0.12, c.l * 0.8, 0, 0.39, 0);
  addBox(dark, 0xb3bac7, c.w * 0.95, 0.18, 0.2, 0, 0.47, c.l * 0.485);
  addBox(dark, 0xb3bac7, c.w * 0.95, 0.18, 0.2, 0, 0.47, -c.l * 0.485);
  addBox(dark, 0x111522, c.w * 0.32, 0.18, 0.07, 0, 0.69, c.l * 0.49);
  if (type === 'police') {
    addBox(dark, 0x1c2233, c.w * 0.9, 0.11, c.l * 0.534, 0, 0.67, 0);
    for (const sx of [-1, 1]) addBox(paint, 0xf3f1e8, 0.04, 0.32, 1.45, sx * (c.w / 2 + 0.015), 0.67, 0.1);
    addBox(dark, 0x1c2233, 0.94, 0.07, 0.3, 0, 0.86 + cabinH + 0.1, -c.l * 0.04);
  }
  if (type === 'taxi') {
    for (const sx of [-1, 1]) for (let k = 0; k < 6; k++) addBox(paint, k % 2 ? 0x1b1d2b : 0xf4f1e9, 0.025, 0.2, 0.3, sx * (c.w / 2 + 0.018), 0.68, -1.0 + k * 0.4);
    addBox(lights, 0xffdf78, 0.62, 0.2, 0.26, 0, 0.86 + cabinH + 0.17, -c.l * 0.02);
  }
  if (type === 'sport' || type === 'muscle' || type === 'coupe') {
    addBox(paint, type === 'sport' ? 0x24283e : 0xfff0dc, c.w * 0.235, 0.028, c.l * 0.92, 0, 0.892, 0);
    addBox(dark, 0x1b1d2b, c.w * 0.88, 0.07, 0.34, 0, 1.018, -c.l * 0.43);
  }
  // headlights / taillights
  for (const sx of [-1, 1]) {
    addBox(lights, 0xfff2c5, c.w * 0.29, 0.13, 0.07, sx * c.w * 0.31, 0.72, c.l * 0.488);
    addBox(lights, 0xff3558, c.w * 0.29, 0.13, 0.07, sx * c.w * 0.31, 0.74, -c.l * 0.489);
  }
  // all four wheels merged into one vertex-coloured mesh
  const tire = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 12); tire.rotateZ(Math.PI / 2); colorize(tire, 0x11131d);
  const rim = new THREE.CylinderGeometry(0.2, 0.2, 0.27, 10); rim.rotateZ(Math.PI / 2); colorize(rim, 0xa9b4c6);
  const oneWheel = mergeGeometries([tire, rim], false);
  const zOff = c.l * 0.302, xOff = c.w / 2 - 0.07;
  for (const [ix, iz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const w = oneWheel.clone(); w.translate(ix * xOff, 0.37, iz * zOff); wheelParts.push(w); }
  const out = {
    paint: mergeGeometries(paint, false), dark: mergeGeometries(dark, false), lights: mergeGeometries(lights, false),
    wheels: mergeGeometries(wheelParts, false), cabinH,
  };
  CAR_GEO_CACHE.set(key, out); return out;
}

export function createCarMesh(type, color, siren = false) {
  const c = CAR_TYPES[type], g = buildCarGeo(type, color);
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  body.add(new THREE.Mesh(g.paint, carPaintMat));
  body.add(new THREE.Mesh(g.dark, carDarkMat));
  body.add(new THREE.Mesh(g.lights, carLightMat));
  body.add(new THREE.Mesh(g.wheels, carWheelMat));
  const sh = new THREE.Mesh(CAR_SHADOW_GEO, shadowMat); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.025; sh.scale.set(c.w * 0.68, c.l * 0.58, 1); root.add(sh);
  let sirenMats = null;
  if (type === 'police') {
    sirenMats = [new THREE.MeshBasicMaterial({ color: 0xff284d, toneMapped: false }), new THREE.MeshBasicMaterial({ color: 0x2d8cff, toneMapped: false })];
    for (let i = 0; i < 2; i++) { const m = new THREE.Mesh(sirenBoxGeo, sirenMats[i]); m.position.set((i === 0 ? -1 : 1) * 0.27, 0.86 + g.cabinH + 0.17, -c.l * 0.04); body.add(m); }
  }
  return { group: root, body, wheels: [], steer: [], tailMat: null, sirenMats, type, color };
}

export class VehicleSystem {
  constructor(game) {
    this.game = game; this.scene = game.scene; this.city = game.city;
    this.vehicles = []; this.traffic = []; this.police = []; this.parked = [];
    this.current = null;
    this.targetTraffic = 28;
    this.rnd = mulberry32(0xc0ffee);
    this.nextId = 1;
    this._lastCrashSound = 0;
    this.hornCooldown = 0;
    this.startArea = { x: -440, z: 240 };
    this.policePool = [];
    this._poolTick = 0;
  }

  init() {
    // curated hero cars
    this.spawn({ type: 'muscle', color: 0xc23b4e, x: -451, z: 220.5, heading: Math.PI / 2, ai: 'parked', driver: false });
    this.spawn({ type: 'sport', color: 0x2ad4cf, x: 614, z: 362, heading: Math.PI * 0.5, ai: 'parked', driver: false });
    this.spawn({ type: 'coupe', color: 0xf4d278, x: 211, z: -60, heading: 2.2, ai: 'parked', driver: false });
    this.spawn({ type: 'van', color: 0x69b7c4, x: 226, z: 388, heading: -Math.PI * 0.5, ai: 'parked', driver: false });
    this.spawnParked(26);
    this.fillTraffic(34, 20, 170, true);
    // Build a small pool of police cruisers up-front so the first crime does not
    // stall a frame while geometries/materials are being created.
    this._buildPolicePool(4);
  }

  _makeVehicle(type, color, m, opts) {
    const cfg = CAR_TYPES[type];
    return {
      id: this.nextId++, type, cfg, color, mesh: m.group, body: m.body, wheels: m.wheels, steerGroups: m.steer, tailMat: m.tailMat, sirenMats: m.sirenMats,
      pos: new THREE.Vector3(opts.x || 0, 0.03, opts.z || 0), heading: opts.heading || 0, vel: new THREE.Vector3(), speed: 0,
      ai: opts.ai || 'parked', driver: !!opts.driver, edge: opts.edge || null, dir: opts.dir || 1, along: opts.along || 0,
      turn: null, speedTarget: opts.speedTarget || 0, baseSpeed: 0, wheelSpin: 0, steerVis: 0, steerInput: 0, throttleInput: 0, brakeInput: 0, accelVisual: 0,
      hp: opts.hp || 100, lastHit: 0, siren: !!opts.siren, sirenPhase: 0, stuck: 0, isPolice: type === 'police',
      parked: opts.ai === 'parked', color, hornTimer: 2 + this.rnd() * 6, driverSpawned: false, goal: null, knockTime: 0, swapCooldown: 0,
      name: cfg.name, lightsOn: true, waterGuard: 0, wrecked: false, deployed: false,
    };
  }

  _buildOnePolice() {
    const m = createCarMesh('police', 0xf2f1ec, true); m.group.visible = false; this.scene.add(m.group);
    const v = this._makeVehicle('police', 0xf2f1ec, m, { ai: 'pool' });
    v.mesh.visible = false; return v;
  }

  _buildPolicePool(count) {
    while (this.policePool.length < count) this.policePool.push(this._buildOnePolice());
  }

  spawn(opts) {
    const type = opts.type || 'sedan';
    const cfg = CAR_TYPES[type];
    const color = opts.color !== undefined ? opts.color : PAINTS[type][Math.floor(this.rnd() * PAINTS[type].length)];
    const m = createCarMesh(type, color, type === 'police');
    this.scene.add(m.group);
    const v = this._makeVehicle(type, color, m, opts);
    if (v.edge) {
      const p = this.city.lanePoint(v.edge, v.dir, v.along);
      v.pos.set(p.x, 0.03, p.z);
      v.heading = Math.atan2(p.dx, p.dz);
    }
    this._syncMesh(v, 0);
    this.vehicles.push(v);
    if (v.ai === 'traffic') { this.traffic.push(v); v.baseSpeed = 9.5 + this.rnd() * 5.2; v.speedTarget = v.baseSpeed; v.speed = v.baseSpeed * 0.7; }
    if (v.ai === 'parked') this.parked.push(v);
    if (v.ai === 'police') { this.police.push(v); v.siren = true; }
    return v;
  }

  remove(v) {
    this.scene.remove(v.mesh);
    const i = this.vehicles.indexOf(v); if (i >= 0) this.vehicles.splice(i, 1);
    for (const arr of [this.traffic, this.parked, this.police]) { const j = arr.indexOf(v); if (j >= 0) arr.splice(j, 1); }
  }

  spawnParked(count) {
    const edges = this.city.edges.filter(e => !e.bridge);
    const shuffled = edges.slice().sort(() => this.rnd() - 0.5);
    let made = 0;
    for (const e of shuffled) {
      if (made >= count) break;
      const fx = (e.x1 + e.x2) / 2, fz = (e.z1 + e.z2) / 2;
      // keep the safehouse courtyard and club forecourt clear of procedurally parked cars
      if (Math.hypot(fx + 458, fz - 263) < 45 || Math.hypot(fx - 578, fz - 350) < 38) continue;
      // don't park on bridge approaches
      const t = 0.2 + this.rnd() * 0.6, side = this.rnd() < 0.5 ? 1 : -1;
      const along = e.length * t;
      const lat = side * CFG.PARK_OFFSET;
      const x = e.x1 + e.dx * along - e.dz * lat, z = e.z1 + e.dz * along + e.dx * lat;
      // distance from intersections
      if (along < 14 || e.length - along < 14) continue;
      let clash = false;
      for (const v of this.vehicles) if (Math.hypot(v.pos.x - x, v.pos.z - z) < 7) { clash = true; break; }
      if (clash) continue;
      const type = this.rnd() < 0.1 ? 'taxi' : this.rnd() < 0.12 ? 'van' : this.rnd() < 0.40 ? 'coupe' : 'sedan';
      // right side of the road (positive lateral) faces the edge direction, left side faces the opposite way
      const heading = Math.atan2(e.dx * (side > 0 ? 1 : -1), e.dz * (side > 0 ? 1 : -1));
      this.spawn({ type, x, z, heading, ai: 'parked', driver: false });
      made++;
    }
  }

  fillTraffic(count = this.targetTraffic, minD = 75, maxD = 190, initial = false) {
    let guard = 0;
    while (this.traffic.length < count && guard++ < 220) {
      if (!this._spawnTrafficOne(minD, maxD, initial)) { /* try again */ }
    }
  }

  _spawnTrafficOne(minD, maxD, initial) {
    const focus = this.game.getTrafficFocus();
    const e = this.city.edges[Math.floor(this.rnd() * this.city.edges.length)];
    if (!e) return false;
    const dir = this.rnd() < 0.5 ? 1 : -1;
    const along = e.length * (0.12 + this.rnd() * 0.76);
    const p = this.city.lanePoint(e, dir, along);
    const d = Math.hypot(p.x - focus.x, p.z - focus.z);
    if (d < minD || d > maxD) return false;
    for (const v of this.vehicles) if (Math.hypot(v.pos.x - p.x, v.pos.z - p.z) < 9) return false;
    const typeRoll = this.rnd();
    const type = typeRoll < 0.1 ? 'taxi' : typeRoll < 0.2 ? 'van' : typeRoll < 0.42 ? 'coupe' : typeRoll < 0.5 ? 'muscle' : 'sedan';
    const v = this.spawn({ type, x: p.x, z: p.z, edge: e, dir, along, ai: 'traffic', driver: true });
    v.baseSpeed = (type === 'van' ? 8.2 : 10.5) + this.rnd() * 4.2;
    v.speedTarget = v.baseSpeed; v.speed = v.baseSpeed * (initial ? 0.75 : 0.9);
    v.goal = null;
    return true;
  }

  nearestEnterable(x, z, maxDist = 3.1) {
    let best = null, bd = maxDist * maxDist;
    for (const v of this.vehicles) {
      if (v === this.current || v.ai === 'police' && false) continue;
      // distance to car centre, adjusted for length along its forward axis
      const dx = x - v.pos.x, dz = z - v.pos.z;
      const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
      const lx = dx * fx + dz * fz, lz = dx * fz - dz * fx; // lateral
      const along = Math.max(-v.cfg.l * 0.36, Math.min(v.cfg.l * 0.36, lx));
      const d2 = (lx - along) * (lx - along) + lz * lz;
      if (d2 < bd) { bd = d2; best = v; }
    }
    return best;
  }

  tryEnter(v) {
    if (!v) return { entered: false };
    if (this.current) this.releaseCurrent();
    const occupied = v.ai === 'traffic' || v.ai === 'police' || (v.driver && v.ai !== 'parked' && v.ai !== 'wreck');
    const carjack = v.ai === 'traffic' || v.ai === 'police';
    // detach from traffic list
    for (const arr of [this.traffic, this.parked, this.police]) { const i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); }
    if (v.turn) v.turn = null;
    v.ai = 'player'; v.driver = true; v.parked = false; v.hp = Math.max(v.hp, 60);
    this.current = v;
    return { entered: true, carjack, occupied };
  }

  releaseCurrent() {
    const v = this.current; if (!v) return null;
    v.ai = 'parked'; v.driver = false; v.vel.set(0, 0, 0); v.speed = 0; v.throttleInput = 0; v.steerInput = 0; v.steerVis = 0; v.siren = false;
    v.parked = true; v.edge = null; v.turn = null;
    if (!this.parked.includes(v)) this.parked.push(v);
    this.current = null;
    return v;
  }

  releasePolice() {
    for (const v of this.police.slice()) {
      v.ai = 'traffic'; v.isPolice = false; v.siren = false; v.driver = true; v.turn = null;
      const q = this.city.nearestEdgePoint(v.pos.x, v.pos.z);
      v.edge = q.edge; v.along = q.t * q.edge.length; v.dir = (Math.cos(v.heading - Math.atan2(q.dx, q.dz)) > 0) ? 1 : -1;
      // figure direction from endpoints
      const e = v.edge;
      const p1 = this.city.lanePoint(e, 1, v.along), p2 = this.city.lanePoint(e, -1, v.along);
      v.dir = Math.hypot(v.pos.x - p1.x, v.pos.z - p1.z) < Math.hypot(v.pos.x - p2.x, v.pos.z - p2.z) ? 1 : -1;
      v.pos.set(...(() => { const p = this.city.lanePoint(v.edge, v.dir, v.along); return [p.x, 0.03, p.z]; })());
      v.baseSpeed = 10.5; v.speedTarget = v.baseSpeed; v.speed = 8; v.stuck = 0;
      this.traffic.push(v);
    }
    this.police.length = 0;
  }

  spawnPolice(wanted) {
    const focus = this.game.getPlayerPos();
    const n = Math.min(4, Math.max(1, wanted === 1 ? 1 : wanted === 2 ? 2 : wanted === 3 ? 2 : wanted === 4 ? 3 : 4));
    while (this.police.length < n) {
      let spawned = false;
      for (let tries = 0; tries < 110 && !spawned; tries++) {
        const e = this.city.edges[Math.floor(this.rnd() * this.city.edges.length)];
        const dir = this.rnd() < 0.5 ? 1 : -1;
        const along = e.length * (0.15 + this.rnd() * 0.7);
        const p = this.city.lanePoint(e, dir, along);
        const d = Math.hypot(p.x - focus.x, p.z - focus.z);
        const minD = tries < 55 ? 80 : 42, maxD = tries < 55 ? 178 : 290;
        if (d < minD || d > maxD) continue;
        if (this.vehicles.some(v => Math.hypot(v.pos.x - p.x, v.pos.z - p.z) < 7)) continue;
        let v = this.policePool.pop();
        if (v) {
          v.ai = 'police'; v.driver = true; v.siren = true; v.isPolice = true; v.edge = e; v.dir = dir; v.along = along;
          v.pos.set(p.x, 0.03, p.z); v.heading = Math.atan2(p.dx, p.dz); v.vel.set(0, 0, 0); v.speed = 11; v.speedTarget = 26; v.stuck = 0;
          v.deployed = false; v.hp = 100; v.turn = null; v.waterGuard = 0; v.wrecked = false; v.brakeInput = 0; v.throttleInput = 0; v.steerInput = 0; v.steerVis = 0; v.knockTime = 0;
          v.body.visible = true; v.mesh.visible = true; this._syncMesh(v, 0);
          this.vehicles.push(v); this.police.push(v);
        } else {
          v = this.spawn({ type: 'police', color: 0xf2f1ec, x: p.x, z: p.z, edge: e, dir, along, ai: 'police', driver: true, siren: true });
          v.heading = Math.atan2(p.dx, p.dz); v.speed = 11; v.speedTarget = 26; v.stuck = 0;
        }
        spawned = true;
      }
      if (!spawned) break;
    }
  }

  // -------------------------------------------------------------------------
  // Driving model
  // -------------------------------------------------------------------------

  drive(v, dt, input) {
    const c = v.cfg;
    const th = input.throttle || 0, br = input.brake || 0, st = input.steer || 0, hb = !!input.handbrake;
    let fx = Math.sin(v.heading), fz = Math.cos(v.heading);
    let rx = -fz, rz = fx;
    let vlong = v.vel.x * fx + v.vel.z * fz;
    let vlat = v.vel.x * rx + v.vel.z * rz;
    // engine / braking
    if (th > 0) {
      const lim = vlong < c.maxSpeed ? 1 - Math.max(0, vlong / c.maxSpeed) * 0.62 : 0;
      vlong += th * c.accel * lim * dt;
    }
    if (br > 0) {
      if (vlong > 0.7) vlong -= br * c.brake * dt;
      else if (vlong > -c.reverse) vlong -= br * c.accel * 0.72 * dt;
    }
    if (hb) {
      const dec = 15 * dt;
      vlong -= Math.sign(vlong) * Math.min(Math.abs(vlong), dec);
    }
    // rolling drag & engine braking
    const drag = th > 0 ? 0.22 : 0.82;
    vlong *= Math.exp(-drag * dt);
    if (th === 0 && br === 0 && Math.abs(vlong) < 0.18) vlong = 0;
    // speed limits
    vlong = Math.max(-c.reverse, Math.min(c.maxSpeed, vlong));
    // steering
    const speedFactor = Math.min(1, Math.abs(vlong) / 5.5);
    const steerRate = c.steer * (1 - 0.42 * Math.min(1, Math.abs(vlong) / c.maxSpeed));
    if (Math.abs(vlong) > 0.15) {
      v.heading += st * steerRate * speedFactor * Math.sign(vlong) * dt * (hb ? 1.28 : 1);
    }
    // lateral grip (handbrake breaks traction for arcade drifts)
    const grip = hb ? 1.45 : 8.8;
    vlat *= Math.exp(-grip * dt);
    fx = Math.sin(v.heading); fz = Math.cos(v.heading); rx = -fz; rz = fx;
    v.vel.x = fx * vlong + rx * vlat;
    v.vel.z = fz * vlong + rz * vlat;
    v.pos.x += v.vel.x * dt; v.pos.z += v.vel.z * dt;
    v.speed = vlong;
    v.steerInput = st; v.throttleInput = th; v.brakeInput = br;
    v.accelVisual = th * c.accel * 0.012;
    v.wheelSpin += (vlong / 0.36) * dt;
    v.steerVis = angleLerp(v.steerVis, st * 0.42, 1 - Math.exp(-10 * dt));
  }

  collideVehicle(v, dt, isPlayer = false) {
    let maxImpact = 0;
    const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
    for (const off of [1.15, -1.15]) {
      const sample = { x: v.pos.x + fx * off, z: v.pos.z + fz * off };
      const ox = sample.x, oz = sample.z;
      const hit = collideCircle(this.city.colliders, sample, 0.96);
      if (hit) {
        const px = sample.x - ox, pz = sample.z - oz;
        v.pos.x += px; v.pos.z += pz;
        const pl = Math.hypot(px, pz);
        if (pl > 0.0001) {
          const nx = px / pl, nz = pz / pl;
          const vn = v.vel.x * nx + v.vel.z * nz;
          if (vn < 0) {
            v.vel.x -= nx * vn * 1.18; v.vel.z -= nz * vn * 1.18;
            maxImpact = Math.max(maxImpact, -vn);
            // friction
            v.vel.x *= 0.93; v.vel.z *= 0.93;
          }
        }
      }
    }
    if (maxImpact > 2.2) {
      v.hp -= Math.floor(maxImpact * 0.8);
      const now = performance.now();
      if (now - this._lastCrashSound > 280) { this._lastCrashSound = now; this.game.audio.crash(Math.min(2, maxImpact / 8)); }
      if (isPlayer) this.game.onPlayerCarCrash(v, maxImpact);
    }
    v.speed = v.vel.x * fx + v.vel.z * fz;
    return maxImpact;
  }

  // AI-controlled four-wheeled actors (police, rivals)
  aiDrive(v, dt, target, opts = {}) {
    const dx = target.x - v.pos.x, dz = target.z - v.pos.z;
    const dist = Math.hypot(dx, dz);
    const want = Math.atan2(dx, dz);
    let diff = ((want - v.heading + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    const maxSp = opts.maxSpeed || 29;
    const input = { throttle: 0, brake: 0, steer: Math.max(-1, Math.min(1, diff * 1.85)), handbrake: false };
    if (dist > 10) {
      if (Math.abs(diff) < 1.1) input.throttle = 1; else input.throttle = 0.45;
      if (Math.abs(diff) > 1.9) input.throttle = 0.2;
    } else if (dist > 5) input.throttle = 0.32;
    // if target is nearly directly behind, slow and turn sharply
    if (Math.abs(diff) > 2.25) { input.throttle = 0; input.brake = 1; input.steer = diff > 0 ? 1 : -1; }
    // simple speed governor
    if (v.speed > maxSp) input.throttle = 0;
    this.drive(v, dt, input);
    this.collideVehicle(v, dt, false);
    if (Math.abs(v.speed) < 1.3 && input.throttle > 0.3) v.stuck += dt; else v.stuck = Math.max(0, v.stuck - dt * 0.6);
    if (v.stuck > 2.2) {
      // three-point nudge out or respawn near the player on a fresh road edge
      if (v.stuck > 4.2) {
        const q = this.city.nearestEdgePoint(this.game.getPlayerPos().x + (Math.random() - .5) * 90, this.game.getPlayerPos().z + (Math.random() - .5) * 90);
        if (q && Math.hypot(q.x - this.game.getPlayerPos().x, q.z - this.game.getPlayerPos().z) > 35) {
          const pp = this.city.lanePoint(q.edge, 1, q.t * q.edge.length);
          v.pos.set(pp.x, 0.03, pp.z); v.heading = Math.atan2(pp.dx, pp.dz); v.vel.set(0, 0, 0); v.stuck = 0;
        }
      }
    }
  }

  // Smooth transition across an intersection via a quadratic Bezier through the node centre.
  _chooseNext(v) {
    const e = v.edge;
    const endNodeId = v.dir > 0 ? e.b : e.a;
    const endNode = this.city.nodeOf(endNodeId);
    const curDx = e.dx * v.dir, curDz = e.dz * v.dir;
    const opts = [];
    for (const e2 of this.city.adj.get(endNodeId)) {
      const dir2 = e2.a === endNodeId ? 1 : -1;
      const dx = e2.dx * dir2, dz = e2.dz * dir2;
      const dot = dx * curDx + dz * curDz;
      if (dot < -0.85) continue; // no immediate U-turn
      let weight = dot > 0.7 ? 3.2 : 1.35;
      if (e2.bridge) weight *= 0.82;
      opts.push({ e2, dir2, dot, weight, dx, dz });
    }
    if (!opts.length) return null;
    const total = opts.reduce((s, o) => s + o.weight, 0);
    let r = this.rnd() * total, chosen = opts[0];
    for (const o of opts) { r -= o.weight; if (r <= 0) { chosen = o; break; } }
    const p0 = { x: v.pos.x, z: v.pos.z };
    const p1 = { x: endNode.x, z: endNode.z };
    const p2 = this.city.lanePoint(chosen.e2, chosen.dir2, 0);
    return { edge: chosen.e2, dir: chosen.dir2, p0, p1, p2, t: 0, dur: 0.85 + (chosen.dot < 0.7 ? 0.35 : 0) + Math.min(0.4, e.length / 95) };
  }

  _updateTraffic(v, dt) {
    if (!v.edge) return;
    // choose a new speed target from basic car-following
    let target = v.baseSpeed;
    const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
    // slow into sharp turns and while cornering
    if (v.turn) target = Math.min(target, 5.4);
    // lookahead for vehicles & the player in front
    const checkObstacle = (ox, oz, radius) => {
      const dx = ox - v.pos.x, dz = oz - v.pos.z;
      const ahead = dx * fx + dz * fz, lat = Math.abs(dx * fz - dz * fx);
      if (ahead > 0.5 && ahead < 15 && lat < radius) {
        target = Math.min(target, Math.max(0, (ahead - 4.0) * 1.55));
        if (ahead < 5.5) v.hornTimer -= dt;
      }
    };
    for (const o of this.vehicles) {
      if (o === v) continue;
      const dd = Math.hypot(o.pos.x - v.pos.x, o.pos.z - v.pos.z);
      if (dd < 18) checkObstacle(o.pos.x, o.pos.z, 2.25 + (o.cfg.w - 1.9) * 0.5);
    }
    // brake gently for pedestrians directly in front
    const peds = this.game.peds;
    if (peds && peds.peds) {
      for (const p of peds.peds) {
        if (!p.active) continue;
        const dd = Math.hypot(p.x - v.pos.x, p.z - v.pos.z);
        if (dd < 10) checkObstacle(p.x, p.z, 1.7);
      }
    }
    const pl = this.game.getPlayerPos();
    if (pl && !this.current) { const dd = Math.hypot(pl.x - v.pos.x, pl.z - v.pos.z); if (dd < 13) checkObstacle(pl.x, pl.z, 1.55); }
    v.speedTarget = target;
    const acc = v.speed < target ? (v.type === 'van' ? 4.5 : 6.5) : 17;
    v.speed += Math.max(-acc * dt, Math.min(acc * dt, target - v.speed));
    if (v.speed < 0) v.speed = 0;
    // harmless horn if blocked by player for a while
    if (v.hornTimer < 0) {
      v.hornTimer = 3 + this.rnd() * 6;
      if (v.speed < 1 && this.hornCooldown <= 0 && Math.hypot(v.pos.x - pl.x, v.pos.z - pl.z) < 17) { this.game.audio.horn(); this.hornCooldown = 2.2; }
    } else v.hornTimer -= dt;

    if (v.turn) {
      const t = v.turn;
      t.t += Math.max(0.22, v.speed) * dt / Math.max(5, Math.hypot(t.p2.x - t.p0.x, t.p2.z - t.p0.z) * 1.25);
      const k = Math.min(1, t.t);
      const u = 1 - k;
      const x = u * u * t.p0.x + 2 * u * k * t.p1.x + k * k * t.p2.x;
      const z = u * u * t.p0.z + 2 * u * k * t.p1.z + k * k * t.p2.z;
      const dx = 2 * u * (t.p1.x - t.p0.x) + 2 * k * (t.p2.x - t.p1.x);
      const dz = 2 * u * (t.p1.z - t.p0.z) + 2 * k * (t.p2.z - t.p1.z);
      v.pos.set(x, 0.03, z);
      if (Math.abs(dx) + Math.abs(dz) > 0.001) v.heading = angleLerp(v.heading, Math.atan2(dx, dz), 1 - Math.exp(-11 * dt));
      v.wheelSpin += v.speed / 0.36 * dt;
      if (t.t >= 1) {
        v.edge = t.edge; v.dir = t.dir; v.along = 0; v.turn = null;
      }
      v.steerVis = angleLerp(v.steerVis, 0, 1 - Math.exp(-5 * dt));
      return;
    }
    v.along += v.speed * dt;
    if (v.along >= v.edge.length - 0.05) {
      v.along = v.edge.length;
      const p = this.city.lanePoint(v.edge, v.dir, v.along);
      v.pos.set(p.x, 0.03, p.z);
      const turn = this._chooseNext(v);
      if (turn) { turn.p0 = { x: v.pos.x, z: v.pos.z }; v.turn = turn; }
      else { v.dir *= -1; v.along = 0; }
      return;
    }
    const p = this.city.lanePoint(v.edge, v.dir, v.along);
    v.pos.set(p.x, 0.03, p.z);
    v.heading = angleLerp(v.heading, Math.atan2(p.dx, p.dz), 1 - Math.exp(-10 * dt));
    v.wheelSpin += v.speed / 0.36 * dt;
    v.steerVis = angleLerp(v.steerVis, v.turn ? 0.25 : 0, 1 - Math.exp(-4 * dt));
  }

  _syncMesh(v, dt) {
    v.mesh.position.copy(v.pos);
    v.mesh.rotation.y = v.heading;
    // subtle body lean & pitch
    const targetRoll = -v.steerInput * Math.min(1, Math.abs(v.speed) / 26) * 0.055;
    const targetPitch = -v.accelVisual * 0.08 + (v.brakeInput || 0) * Math.min(1, Math.abs(v.speed) / 25) * 0.045;
    v.body.rotation.z = angleLerp(v.body.rotation.z, targetRoll, 1 - Math.exp(-7 * (dt || 0.016)));
    v.body.rotation.x = angleLerp(v.body.rotation.x, targetPitch, 1 - Math.exp(-7 * (dt || 0.016)));
    v.body.position.y = Math.sin(performance.now() * 0.012 + v.id) * 0.006 * Math.min(1, Math.abs(v.speed) / 12);
    for (const w of v.wheels) w.rotation.x = v.wheelSpin;
    for (const s of v.steerGroups) s.rotation.y = v.steerVis;
    if (v.tailMat) v.tailMat.color.setHex(v.brakeInput > 0 ? 0xff8a7b : 0xd52f4d);
    if (v.sirenMats) {
      if (v.siren) {
        const phase = Math.floor(performance.now() * 0.006 + v.id) % 2;
        v.sirenMats[0].color.setHex(phase === 0 ? 0xff284d : 0x3b0a19);
        v.sirenMats[1].color.setHex(phase === 1 ? 0x2d8cff : 0x0a1b3b);
      } else { v.sirenMats[0].color.setHex(0x3b0a19); v.sirenMats[1].color.setHex(0x0a1b3b); }
    }
  }

  // -------------------------------------------------------------------------
  // Per-frame update
  // -------------------------------------------------------------------------

  update(dt, elapsed, input, playerInCar) {
    this.hornCooldown = Math.max(0, this.hornCooldown - dt);
    const focus = this.game.getTrafficFocus();
    // player-controlled car
    if (this.current) {
      const v = this.current;
      const inp = playerInCar ? input : null;
      if (inp) this.drive(v, dt, inp);
      this.collideVehicle(v, dt, true);
      this._vehicleContacts(v, dt, true);
      if (!isOnLand(v.pos.x, v.pos.z)) { this.game.onVehicleWater(v); }
      this.speedKmh = Math.abs(v.speed) * 3.6;
      this._syncMesh(v, dt);
    } else this.speedKmh = 0;
    // traffic
    for (const v of this.traffic.slice()) {
      if (v.ai !== 'traffic') continue;
      if (v.swapCooldown > 0) { v.swapCooldown -= dt; }
      this._updateTraffic(v, dt);
      const d = Math.hypot(v.pos.x - focus.x, v.pos.z - focus.z);
      if (d > 255) { this.remove(v); continue; }
    }
    // knocked cars coast to a halt
    for (const v of this.vehicles.slice()) {
      if (v.ai === 'knocked') {
        v.knockTime -= dt;
        this.drive(v, dt, { throttle: 0, brake: v.knockTime < 0.5 ? 0.6 : 0, steer: 0, handbrake: false });
        this.collideVehicle(v, dt, false);
        if (v.knockTime <= 0 || Math.hypot(v.vel.x, v.vel.z) < 0.5) { v.ai = 'wreck'; v.vel.set(0, 0, 0); v.knockTime = 0; }
      }
      if (v.ai === 'wreck' || v.ai === 'parked') {
        v.steerInput = 0; v.steerVis = 0; v.brakeInput = 0; v.throttleInput = 0;
        // player contact with parked/wrecked cars should still feel solid (handled in _vehicleContacts for current)
      }
    }
    // police pursuit
    const ppos = this.game.getPlayerPos();
    for (const v of this.police.slice()) {
      if (v.ai !== 'police') continue;
      const target = this.game.getPoliceTargetFor(v);
      this.aiDrive(v, dt, target, { maxSpeed: 25 + Math.min(7, this.game.wantedLevel * 1.4) });
      this._vehicleContacts(v, dt, false);
    }
    // any other AI vehicles (rival racer, scripted drivers) handled by missions via aiDrive externally
    for (const v of this.vehicles) {
      if (v === this.current) continue;
      if (v.brakeInput === undefined) v.brakeInput = 0;
      // decay stale inputs
      if (v.ai !== 'police' && v.ai !== 'player' && v.ai !== 'rival') { v.accelVisual *= Math.exp(-4 * dt); }
      // keep knocked/building-collided cars upright & update visible transform
      this._syncMesh(v, dt);
      if (!isOnLand(v.pos.x, v.pos.z) && v.ai !== 'parked') {
        // simple recovery: put car back on nearest lane if it somehow entered the water
        this._recoverVehicle(v);
      }
    }
    // refill traffic gradually
    if (this.traffic.length < this.targetTraffic) this.fillTraffic(Math.min(this.targetTraffic, this.traffic.length + 2), 85, 195);
    // player contact with parked cars for pushing/stopping
    if (this.current) this._playerVsStaticVehicles(this.current, dt);
    // Quietly rebuild reserve police cruisers a few frames apart (never on a crime frame).
    this._poolTick++;
    if (this.policePool.length < 4 && this._poolTick % 24 === 0) this.policePool.push(this._buildOnePolice());
  }

  _recoverVehicle(v) {
    const q = this.city.nearestEdgePoint(v.pos.x, v.pos.z);
    const e = q.edge;
    const p1 = this.city.lanePoint(e, 1, q.t * e.length), p2 = this.city.lanePoint(e, -1, q.t * e.length);
    const dir = Math.hypot(v.pos.x - p1.x, v.pos.z - p1.z) < Math.hypot(v.pos.x - p2.x, v.pos.z - p2.z) ? 1 : -1;
    const p = this.city.lanePoint(e, dir, q.t * e.length);
    v.pos.set(p.x, 0.03, p.z); v.heading = Math.atan2(p.dx, p.dz); v.vel.set(0, 0, 0); v.speed = 0; v.steerVis = 0;
    if (v.ai === 'police') { v.speed = 6; v.stuck = 0; }
    else if (v.ai === 'traffic') { v.edge = e; v.dir = dir; v.along = q.t * e.length; v.turn = null; }
    else if (v.ai === 'player') { v.pos.set(q.x, 0.03, q.z); this.game.onVehicleWater(v, true); }
  }

  _vehicleContacts(v, dt, isPlayer) {
    // resolve circle collisions with other vehicles. Traffic AI mostly avoids these, player & police do not.
    const fxv = Math.sin(v.heading), fzv = Math.cos(v.heading);
    for (const o of this.vehicles) {
      if (o === v) continue;
      const dx = o.pos.x - v.pos.x, dz = o.pos.z - v.pos.z;
      const dd = Math.hypot(dx, dz);
      const minD = 1.75 + (v.cfg.l + o.cfg.l) * 0.105 + (o.type === 'van' ? 0.35 : 0);
      if (dd > minD || dd < 0.001) continue;
      // determine if they're roughly alongside rather than colliding (elongated cars)
      const fx2 = Math.sin(o.heading), fz2 = Math.cos(o.heading);
      const along = Math.abs(dx * fxv + dz * fzv), lat = Math.abs(dx * fzv - dz * fxv);
      const oAlong = Math.abs(dx * fx2 + dz * fz2), oLat = Math.abs(dx * fz2 - dz * fx2);
      const overlap = (along < (v.cfg.l + o.cfg.l) * 0.47 && lat < 2.0) || (oAlong < (v.cfg.l + o.cfg.l) * 0.47 && oLat < 2.0);
      if (!overlap && dd > 2.4) continue;
      const nx = dx / dd, nz = dz / dd;
      const rel = (v.vel.x - (o.ai === 'parked' || o.ai === 'wreck' ? 0 : o.vel.x)) * nx + (v.vel.z - (o.ai === 'parked' || o.ai === 'wreck' ? 0 : o.vel.z)) * nz;
      if (rel <= 0.3) continue; // separating
      const push = Math.min(1.8, (minD - dd) * 0.5 + 0.03);
      if (o.ai === 'parked' || o.ai === 'wreck') {
        v.pos.x -= nx * Math.min(2.2, (minD - dd) * 0.9 + 0.04); v.pos.z -= nz * Math.min(2.2, (minD - dd) * 0.9 + 0.04);
      } else {
        v.pos.x -= nx * push; v.pos.z -= nz * push;
        o.pos.x += nx * push; o.pos.z += nz * push;
      }
      // exchange impulse
      if (o.ai === 'traffic') {
        // knock the civilian car aside, its driver bails out
        o.ai = 'knocked'; o.knockTime = 2.3; if (o.turn) o.turn = null;
        const idx = this.traffic.indexOf(o); if (idx >= 0) this.traffic.splice(idx, 1);
        o.vel.set(-nx * rdamp(rel, 7, 3) - nz * (Math.random() - .5) * 3, 0, -nz * rdamp(rel, 7, 3) + nx * (Math.random() - .5) * 3);
        if (isPlayer || o.driver) { o.driver = false; this.game.peds.spawnCarJackVictim(o); }
        if (isPlayer) { this.game.onPlayerHitVehicle(o, rel); }
      } else if (o.ai !== 'parked' && o.ai !== 'wreck') {
        const k = 0.55; const ovx = o.vel.x, ovz = o.vel.z;
        o.vel.x = ovx * 0.5 + nx * rel * k * 0.45; o.vel.z = ovz * 0.5 + nz * rel * k * 0.45;
      }
      v.vel.x -= nx * rel * 0.72; v.vel.z -= nz * rel * 0.72;
      if (isPlayer && rel > 3) {
        v.hp -= rel * 0.55;
        const now = performance.now();
        if (now - this._lastCrashSound > 260) { this._lastCrashSound = now; this.game.audio.crash(Math.min(2, rel / 8)); }
        this.game.onPlayerCarCrash(v, rel);
      }
    }
  }

  _playerVsStaticVehicles(v, dt) {
    // extra positional separation for parked / wrecked cars so the player can't push through them
    for (const o of this.vehicles) {
      if (o === v || !(o.ai === 'parked' || o.ai === 'wreck')) continue;
      const dx = v.pos.x - o.pos.x, dz = v.pos.z - o.pos.z;
      if (Math.abs(dx) > 6 || Math.abs(dz) > 6) continue;
      const dd = Math.hypot(dx, dz);
      if (dd > 3.3 || dd < 0.001) continue;
      const fx = Math.sin(o.heading), fz = Math.cos(o.heading);
      const along = dx * fx + dz * fz, lat = dx * fz - dz * fx;
      const halfL = (v.cfg.l + o.cfg.l) * 0.48, halfW = 2.05;
      if (Math.abs(along) < halfL && Math.abs(lat) < halfW) {
        const pAlong = halfL - Math.abs(along), pLat = halfW - Math.abs(lat);
        if (pLat < pAlong) {
          const s = Math.sign(lat) || 1; v.pos.x += s * fz * pLat; v.pos.z -= s * fx * pLat;
          const vn = v.vel.x * (s * fz) + v.vel.z * (-s * fx); if (vn < 0) { v.vel.x -= s * fz * vn * 1.15; v.vel.z += s * fx * vn * 1.15; }
        } else {
          const s = Math.sign(along) || 1; v.pos.x += s * fx * pAlong; v.pos.z += s * fz * pAlong;
          const vn = v.vel.x * (s * fx) + v.vel.z * (s * fz); if (vn < 0) { v.vel.x -= s * fx * vn * 1.15; v.vel.z -= s * fz * vn * 1.15; }
        }
      }
    }
  }

  repairPlayerCar() { if (this.current) { this.current.hp = 100; this.current.vel.set(0, 0, 0); this.current.speed = 0; } }
  getPlayerSpeed() { return this.current ? Math.abs(this.current.speed) : 0; }
}

function rdamp(rel, a, b) { return Math.min(9, Math.max(2, rel * 0.62)); }
