import * as THREE from 'three';
import { City, CFG, isOnLand, collideCircle, angleLerp, getDistrict, mulberry32 } from './world.js';
import { VehicleSystem } from './vehicles.js';
import { PedSystem } from './peds.js';
import { MissionSystem, StreetEvents, STORY } from './missions.js';
import { BankHeist } from './heist.js';

export const SAVE_KEY = 'neon-harbor-save-v2';
export function readSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY); if (!raw) return null;
    const s = JSON.parse(raw); if (!s || s.version !== 2) return null;
    return s;
  } catch { return null; }
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ZERO_INPUT = { throttle: 0, brake: 0, steer: 0, handbrake: false };

function makeMat(color, rough = 0.7, metal = 0.04, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...opts });
}

export class Game {
  constructor(ui, audio) {
    this.ui = ui; this.audio = audio;
    this.container = document.getElementById('viewport');
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.domElement.tabIndex = 0;
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 3800);
    this.scene.add(this.camera);
    this.firstPerson = false; this.fpGunKick = 0; this.fpMuzzleTimer = 0; this.fpWeapon = null; this.fpMuzzle = null; this.fpCarKit = null;
    this.state = 'title'; this.gameStarted = false; this.elapsed = 0;
    this.titleFocus = { x: 625, z: -90 };
    this.camera.position.set(630, 6.8, -172); this.camera.lookAt(609, 4.6, -85);
    this.camYaw = -Math.PI / 2 + 0.18; this.camPitch = 0.22; this.aiming = false;
    this.shake = 0; this.keys = new Set();
    this.input = { fire: false, aim: false };
    this.dragging = false; this.pointerLocked = false; this.hadPointer = false; this.pointerLockFailed = false;
    this.money = 500; this.ammo = 72; this.wantedLevel = 0; this.heat = 0; this.heatTimer = 0; this.lastWantedChange = 0; this.lastPoliceSpawn = 0;
    this.stats = { missionsDone: 0, kills: 0, carjacks: 0, earned: 0, eventsDone: 0, timePlayed: 0 };
    this.saveTimer = 0; this.noAmmoTimer = 0; this.shootCooldown = 0; this.intimidateTimer = 0;
    this.pendingCrime = 0; this.pendingCrimeReasons = []; this.saveDirty = false; this.saveDelay = 0;
    this.lastPlayerGunCrime = -99; this.lastTrafficCrime = -99;
    this.respawnTimer = 0; this.fpsAccum = 0; this.fpsFrames = 0; this.qualityLevel = 1; this.lastDistrictCheck = 0;
    this.player = {
      x: -462, z: 216, heading: Math.PI / 2, vx: 0, vz: 0, speed: 0, health: 100, armor: 50, alive: true, onFoot: true,
      jumpY: 0, vy: 0, onGround: true, animPhase: 0, hurtCooldown: 0, invulnerable: 0, alertTimer: 0, moveSpeed: 0, deadAt: 0,
    };

    this._initInput();
    // The city and its living population
    this.city = new City(this.scene);
    this.vehicles = new VehicleSystem(this);
    this.peds = new PedSystem(this);
    this.missions = new MissionSystem(this);
    this.events = new StreetEvents(this);
    ui.bindGame(this);
    this._buildPlayerMesh();
    this._buildFirstPersonModels();
    this.heist = new BankHeist(this);
    this._buildMarkers();
    this.effects = [];
    this.vehicles.init();
    this._warmupPoliceShaders();
    for (let i = 0; i < 64; i++) this.peds.spawnCivNear(this.titleFocus.x, this.titleFocus.z, 10, 102);
    window.addEventListener('resize', () => this._resize());
  }

  // -------------------------------------------------------------------------
  // Input
  // -------------------------------------------------------------------------

  _initInput() {
    const el = this.renderer.domElement;
    window.addEventListener('keydown', (e) => this._onKeyDown(e));
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    el.addEventListener('mousedown', (e) => this._onMouseDown(e));
    window.addEventListener('mouseup', (e) => this._onMouseUp(e));
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('mousemove', (e) => this._onMouseMove(e));
    document.addEventListener('pointerlockchange', () => {
      const locked = document.pointerLockElement === el;
      this.pointerLocked = locked;
      if (locked) { this.hadPointer = true; this.pointerLockFailed = false; this.ui.setDragHint(false); }
      else if (this.state === 'playing' && this.hadPointer) { this.pause(); }
    });
    document.addEventListener('pointerlockerror', () => {
      this.pointerLockFailed = true; this.hadPointer = false; this.pointerLocked = false;
      if (this.state === 'playing') this.ui.setDragHint(true);
    });
    window.addEventListener('blur', () => this._clearHeldInput());
    window.addEventListener('beforeunload', () => { if (this.gameStarted) this.saveGame(); });
  }
  _clearHeldInput() { this.keys.clear(); this.input.fire = false; this.input.aim = false; this.dragging = false; }

  requestLock() {
    const el = this.renderer.domElement;
    if (!el.requestPointerLock) { this.pointerLockFailed = true; this.ui.setDragHint(true); return; }
    try {
      const p = el.requestPointerLock();
      if (p && typeof p.catch === 'function') p.catch(() => { this.pointerLockFailed = true; this.hadPointer = false; this.pointerLocked = false; if (this.state === 'playing') this.ui.setDragHint(true); });
    } catch (err) { this.pointerLockFailed = true; this.ui.setDragHint(true); }
  }

  _onKeyDown(e) {
    if (e.code === 'Escape') {
      if (this.state === 'playing' && !this.pointerLocked) { this.pause(); e.preventDefault(); }
      return;
    }
    if (e.code === 'KeyP') {
      if (this.state === 'playing') { this.pause(); e.preventDefault(); }
      else if (this.state === 'paused') { this.resume(); e.preventDefault(); }
      return;
    }
    if (this.state !== 'playing') return;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    this.keys.add(e.code);
    if (e.repeat) return;
    switch (e.code) {
      case 'KeyF': this.onInteract(); break;
      case 'KeyT': this.onPhoneKey(); break;
      case 'KeyR': this.cycleRadio(); break;
      case 'KeyH': this.horn(); break;
      case 'KeyG': this.rescueVehicle(); break;
      case 'KeyM': this.toggleMute(); break;
      case 'KeyV': this.toggleView(); break;
      case 'KeyE': if (this.heist) this.heist.interactKey(); break;
      case 'Space':
        if (!this.vehicles.current && this.player.alive && this.player.onGround) {
          this.player.vy = 6.25; this.player.onGround = false; this.audio.beep(160, 0.06, 'sine', 0.05, 220);
        }
        break;
    }
  }

  _onMouseDown(e) {
    if (this.state !== 'playing') return;
    const locked = document.pointerLockElement === this.renderer.domElement;
    if (e.button === 0) { this.input.fire = true; if (!locked && this.pointerLockFailed) this.ui.setDragHint(true); }
    if (e.button === 2) { this.input.aim = true; if (!locked) this.dragging = true; }
  }
  _onMouseUp(e) {
    if (e.button === 0) this.input.fire = false;
    if (e.button === 2) { this.input.aim = false; this.dragging = false; }
  }
  _onMouseMove(e) {
    if (this.state !== 'playing' || !this.player.alive) return;
    if (this.vehicles.current) return;
    const locked = document.pointerLockElement === this.renderer.domElement || this.pointerLocked;
    if (locked || this.dragging) {
      const mx = e.movementX || 0, my = e.movementY || 0;
      this.camYaw -= mx * 0.00225;
      this.camPitch = clamp(this.camPitch + my * 0.0019, -0.32, 0.95);
    }
  }

  // -------------------------------------------------------------------------
  // Player avatar
  // -------------------------------------------------------------------------

  _buildPlayerMesh() {
    const M = (c, r = 0.7, m = 0.03, o = {}) => makeMat(c, r, m, o);
    const jacket = M(0xf0e5d6, 0.74), shirt = M(0x1eafb0, 0.75), pants = M(0x1c2944, 0.78), shoes = M(0xf3eee7, 0.6), skin = M(0xd7a37e, 0.74), hair = M(0x1b171d, 0.82), glasses = M(0x0e1422, 0.22, 0.45), gold = M(0xf0c96a, 0.28, 0.72), gun = M(0x222735, 0.32, 0.72);
    const root = new THREE.Group(), body = new THREE.Group(), torso = new THREE.Group(); root.add(body); body.add(torso);
    const add = (geo, mat, x, y, z, parent = body) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
    const tm = add(new THREE.CapsuleGeometry(0.225, 0.36, 5, 10), jacket, 0, 1.09, 0, torso); tm.scale.set(1.06, 1, 0.86);
    // shirt opening + lapels
    add(new THREE.BoxGeometry(0.2, 0.42, 0.045), shirt, 0, 1.12, 0.205, torso);
    for (const sx of [-1, 1]) { const lap = add(new THREE.BoxGeometry(0.085, 0.39, 0.04), jacket, sx * 0.135, 1.14, 0.22, torso); lap.rotation.z = sx * -0.2; }
    add(new THREE.TorusGeometry(0.115, 0.013, 6, 16), gold, 0, 1.4, 0.185, torso).rotation.x = 1.15;
    const head = add(new THREE.SphereGeometry(0.157, 14, 11), skin, 0, 1.61, 0.01, torso); head.scale.set(1, 1.07, 0.96);
    add(new THREE.SphereGeometry(0.165, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.56), hair, 0, 1.635, -0.005, torso);
    add(new THREE.BoxGeometry(0.27, 0.075, 0.06), glasses, 0, 1.64, 0.135, torso);
    add(new THREE.BoxGeometry(0.05, 0.02, 0.025), glasses, 0, 1.635, 0.168, torso);
    // legs
    const mkLeg = (sx) => {
      const g = new THREE.Group(); g.position.set(sx * 0.115, 0.81, 0); body.add(g);
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.103, 0.5, 4, 8), pants); leg.position.y = -0.36; g.add(leg);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.185, 0.13, 0.34), shoes); shoe.position.set(0, -0.755, 0.07); g.add(shoe);
      return g;
    };
    const legL = mkLeg(-1), legR = mkLeg(1);
    const mkArm = (sx) => {
      const g = new THREE.Group(); g.position.set(sx * 0.305, 1.365, 0); torso.add(g);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.083, 0.41, 4, 8), jacket); arm.position.y = -0.28; g.add(arm);
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.08, 8), shirt); cuff.position.y = -0.49; g.add(cuff);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.082, 8, 7), skin); hand.position.y = -0.565; g.add(hand);
      return g;
    };
    const armL = mkArm(-1), armR = mkArm(1);
    const gunGroup = new THREE.Group(); gunGroup.position.set(0, -0.59, 0.03); gunGroup.rotation.x = Math.PI / 2; armR.add(gunGroup);
    const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.085, 0.28), gun); barrel.position.set(0, 0.02, 0.14); gunGroup.add(barrel);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.17, 0.07), gun); grip.position.set(0, -0.09, -0.02); grip.rotation.x = -0.24; gunGroup.add(grip);
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffe6a6, toneMapped: false })); muzzle.position.set(0, 0.02, 0.29); gunGroup.add(muzzle);
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.42, 16), new THREE.MeshBasicMaterial({ color: 0x080916, transparent: true, opacity: 0.32, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.025; root.add(shadow);
    this.scene.add(root);
    this.pRoot = root; this.pBody = body; this.pTorso = torso; this.pLegL = legL; this.pLegR = legR; this.pArmL = armL; this.pArmR = armR; this.pGun = gunGroup; this.pShadow = shadow;
    this.pRoot.position.set(this.player.x, 0.07, this.player.z);
  }

  _buildFirstPersonModels() {
    // First-person pistol + forearm, rendered as children of the camera.
    const gunMetal = makeMat(0x252b3a, 0.28, 0.78), slideMat = makeMat(0x727d92, 0.22, 0.86), gloveSkin = makeMat(0xd7a37e, 0.72);
    const sleeveMat = makeMat(0xf0e5d6, 0.76), cuffMat = makeMat(0x1eafb0, 0.75), gripMat = makeMat(0x141824, 0.62, 0.18);
    const g = new THREE.Group();
    const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = g) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); parent.add(m); return m; };
    add(new THREE.BoxGeometry(0.05, 0.062, 0.32), gunMetal, 0, 0.018, -0.17);
    add(new THREE.BoxGeometry(0.06, 0.04, 0.3), slideMat, 0, 0.064, -0.155);
    add(new THREE.BoxGeometry(0.014, 0.018, 0.025), slideMat, 0, 0.092, -0.292);
    add(new THREE.BoxGeometry(0.058, 0.05, 0.04), gunMetal, 0, 0.018, -0.345);
    add(new THREE.BoxGeometry(0.06, 0.17, 0.09), gripMat, 0, -0.08, 0.01, -0.27);
    add(new THREE.TorusGeometry(0.045, 0.009, 6, 14), gunMetal, 0, -0.035, -0.04, 0, 0, 0).rotation.x = Math.PI / 2;
    // hand, thumb and jacket sleeve coming in from the lower right
    add(new THREE.BoxGeometry(0.086, 0.095, 0.12), gloveSkin, 0, -0.084, 0.055, -0.2);
    add(new THREE.BoxGeometry(0.04, 0.045, 0.085), gloveSkin, -0.046, -0.04, 0.045, -0.1, 0, -0.35);
    add(new THREE.BoxGeometry(0.125, 0.125, 0.46), sleeveMat, 0.04, -0.24, 0.32, 0.28, -0.04, 0.06);
    add(new THREE.BoxGeometry(0.132, 0.132, 0.065), cuffMat, 0.032, -0.165, 0.16, 0.28, -0.04, 0.06);
    const flash = new THREE.Mesh(new THREE.SphereGeometry(0.07, 7, 6), new THREE.MeshBasicMaterial({ color: 0xffe8aa, toneMapped: false, transparent: true, opacity: 0.95 }));
    flash.position.set(0, 0.02, -0.39); flash.scale.set(1.4, 1.4, 2.2); flash.visible = false; g.add(flash);
    g.position.set(0.26, -0.235, -0.54); g.visible = false;
    this.camera.add(g); this.fpWeapon = g; this.fpMuzzle = flash;

    // Simple first-person cockpit: hood, dashboard and steering wheel that follow the current car.
    const kit = new THREE.Group();
    const hoodMat = makeMat(0xffffff, 0.52, 0.22, { emissive: 0x111111, emissiveIntensity: 0.10 });
    const hood = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), hoodMat); hood.scale.set(1.65, 0.07, 1.5); hood.position.set(0, 0.92, 1.22); kit.add(hood);
    const dashMat = makeMat(0x2b3144, 0.56, 0.22, { emissive: 0x0c101b, emissiveIntensity: 0.4 });
    const dash = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), dashMat); dash.scale.set(1.56, 0.16, 0.36); dash.position.set(0, 0.94, 0.47); kit.add(dash);
    const rimMat = makeMat(0x604840, 0.48, 0.22, { emissive: 0x2a1812, emissiveIntensity: 0.45 });
    const wheel = new THREE.Group(); wheel.position.set(0.36, 0.95, 0.57); wheel.rotation.x = -0.66; wheel.scale.setScalar(0.92); kit.add(wheel);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.019, 8, 24), rimMat); wheel.add(rim);
    const spokeA = new THREE.Mesh(new THREE.BoxGeometry(0.265, 0.026, 0.022), rimMat); wheel.add(spokeA);
    const spokeB = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.26, 0.022), rimMat); wheel.add(spokeB);
    const hub = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.032), makeMat(0x76819a, 0.3, 0.7)); wheel.add(hub);
    // instrument cluster peeking over the wheel (teal rev counter + amber fuel gauge)
    const cluster = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.045), makeMat(0x0b0f19, 0.6, 0.12)); cluster.position.set(0.36, 1.005, 0.3); cluster.rotation.x = -0.33; kit.add(cluster);
    for (const [gx, gcol] of [[0.295, 0x55f0d6], [0.43, 0xffc75c]]) {
      const dial = new THREE.Mesh(new THREE.CircleGeometry(0.047, 10), new THREE.MeshBasicMaterial({ color: gcol, toneMapped: false, side: THREE.DoubleSide }));
      dial.position.set(gx, 1.008, 0.273); dial.rotation.x = -0.33; kit.add(dial);
      const needle = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.05, 0.012), new THREE.MeshBasicMaterial({ color: 0x0b0f19, toneMapped: false })); needle.position.set(gx - 0.01, 1.01, 0.265); needle.rotation.z = 0.6; kit.add(needle);
    }
    const wiperMat = makeMat(0x131722, 0.6, 0.15);
    const wiperA = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.016, 0.026), wiperMat); wiperA.position.set(-0.28, 0.975, 0.705); wiperA.rotation.z = 0.08; wiperA.rotation.y = -0.18; kit.add(wiperA);
    const wiperB = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.016, 0.026), wiperMat); wiperB.position.set(0.3, 0.975, 0.705); wiperB.rotation.z = 0.08; wiperB.rotation.y = 0.18; kit.add(wiperB);
    kit.visible = false; kit.frustumCulled = false; this.scene.add(kit);
    this.fpCarKit = { group: kit, hood, hoodMat, dash, wheel };
  }

  toggleView(force = null, silent = false) {
    if (this.state !== 'playing' || !this.player.alive) return;
    const next = typeof force === 'boolean' ? force : !this.firstPerson;
    if (next === this.firstPerson) return;
    this.firstPerson = next; this.camSnap = true; this.fpGunKick = 0; this.fpMuzzleTimer = 0;
    this.ui.lastPromptSig = '';
    this.audio.beep(next ? 640 : 460, 0.06, 'sine', 0.06, next ? 820 : 380);
    if (!silent) this.ui.toast(`视角 · ${next ? '第一人称' : '第三人称'}（V 键随时切换）`, 'info', 1500);
  }

  _restoreFirstPersonVisibility() {
    if (this.fpWeapon) this.fpWeapon.visible = false;
    if (this.fpMuzzle) this.fpMuzzle.visible = false;
    if (this.fpCarKit) this.fpCarKit.group.visible = false;
    if (this.vehicles) for (const v of this.vehicles.vehicles) v.body.visible = true;
  }

  _updateFpViewModel(dt, elapsed) {
    const p = this.player, veh = this.vehicles.current, fp = this.firstPerson && p.alive;
    this.fpMuzzleTimer = Math.max(0, (this.fpMuzzleTimer || 0) - dt);
    this.fpGunKick *= Math.exp(-13 * dt); if (this.fpGunKick < 0.006) this.fpGunKick = 0;
    const showGun = fp && !veh;
    this.fpWeapon.visible = showGun;
    if (showGun) {
      const aim = this.aiming, swayAmt = clamp(p.moveSpeed / 6, 0, 1);
      const bob = p.moveSpeed > 0.3 ? Math.sin(p.animPhase * 2) * 0.007 * swayAmt : Math.sin(elapsed * 1.5) * 0.0025;
      const swayX = p.moveSpeed > 0.3 ? Math.sin(p.animPhase) * 0.009 * swayAmt : 0;
      const bx = aim ? 0.02 : 0.25, by = aim ? -0.17 : -0.235, bz = aim ? -0.44 : -0.54;
      this.fpWeapon.position.set(bx + swayX, by + bob - this.fpGunKick * 0.02, bz + this.fpGunKick * 0.075);
      this.fpWeapon.rotation.x = 0.02 + this.fpGunKick * 0.22; this.fpWeapon.rotation.y = -0.03 + swayX * 1.2; this.fpWeapon.rotation.z = (aim ? 0.11 : 0.035) + swayX * 1.8;
      this.fpMuzzle.visible = this.fpMuzzleTimer > 0;
    } else if (this.fpMuzzle) this.fpMuzzle.visible = false;
    // Hide only the current car's shell so the cabin view has a clear windscreen.
    for (const v of this.vehicles.vehicles) { const hide = fp && veh === v; if (v.body.visible === hide) v.body.visible = !hide; }
    const kit = this.fpCarKit; kit.group.visible = fp && !!veh;
    if (fp && veh) {
      kit.group.position.set(veh.pos.x, veh.pos.y, veh.pos.z); kit.group.rotation.y = veh.heading;
      kit.hood.scale.x = veh.cfg.w * 0.87; kit.hoodMat.color.setHex(veh.color);
      kit.wheel.rotation.z = -veh.steerInput * 0.9;
    }
  }

  _updatePlayerVisual(dt, elapsed) {
    const p = this.player, veh = this.vehicles.current;
    if (veh || !p.alive || this.firstPerson) { this.pRoot.visible = false; return; }
    this.pRoot.visible = true;
    const phase = p.animPhase;
    const moving = p.moveSpeed > 0.25;
    const runAmt = clamp(p.moveSpeed / 6.0, 0, 1);
    const amp = moving ? 0.62 + runAmt * 0.22 : 0;
    const swing = Math.sin(phase) * amp;
    const aiming = this.aiming;
    if (moving) p.animPhase += dt * p.moveSpeed * (2.25 + runAmt * 0.35);
    this.pLegL.rotation.x = moving ? swing : (aiming ? -0.13 : 0);
    this.pLegR.rotation.x = moving ? -swing : (aiming ? 0.13 : 0);
    this.pLegL.rotation.z = -0.03; this.pLegR.rotation.z = 0.03;
    if (aiming) {
      this.pArmR.rotation.x = -1.52 + this.camPitch * 0.6; this.pArmR.rotation.z = -0.06;
      this.pArmL.rotation.x = -1.3 + this.camPitch * 0.45; this.pArmL.rotation.z = 0.28;
      this.pTorso.rotation.x = 0.05; this.pTorso.rotation.y = 0.16;
    } else {
      this.pArmL.rotation.x = moving ? -swing * 0.72 : Math.sin(elapsed * 1.7) * 0.025;
      this.pArmR.rotation.x = moving ? swing * 0.72 : -0.1 + Math.sin(elapsed * 1.4) * 0.025;
      this.pArmL.rotation.z = 0.07; this.pArmR.rotation.z = -0.07;
      this.pTorso.rotation.x = moving ? 0.06 + runAmt * 0.1 : 0.015;
      this.pTorso.rotation.y = moving ? Math.sin(phase) * 0.045 : 0;
    }
    const bob = moving ? Math.abs(Math.sin(phase)) * 0.028 * (0.5 + runAmt) : Math.sin(elapsed * 1.7) * 0.008;
    if (!p.onGround) { this.pLegL.rotation.x = -0.55; this.pLegR.rotation.x = 0.28; this.pArmL.rotation.x = -0.5; }
    this.pGun.visible = true;
    this.pRoot.position.set(p.x, 0.07 + bob + p.jumpY, p.z);
    this.pRoot.rotation.y = p.heading;
    this.pShadow.position.y = 0.028 - p.jumpY;
    this.pShadow.scale.setScalar(clamp(1 - p.jumpY * 0.12, 0.6, 1));
  }

  // -------------------------------------------------------------------------
  // Markers & FX
  // -------------------------------------------------------------------------

  _buildMarkers() {
    this.markerVisuals = [];
    const geoBeam = new THREE.CylinderGeometry(0.7, 1.0, 24, 20, 1, true);
    const geoRing = new THREE.TorusGeometry(1, 0.075, 6, 40); geoRing.rotateX(Math.PI / 2);
    const geoDisc = new THREE.CircleGeometry(0.95, 36); geoDisc.rotateX(-Math.PI / 2);
    const geoIcon = new THREE.OctahedronGeometry(0.44, 0);
    const geoHalo = new THREE.TorusGeometry(0.72, 0.035, 6, 28); geoHalo.rotateX(Math.PI / 2);
    for (let i = 0; i < 10; i++) {
      const grp = new THREE.Group(); grp.visible = false; this.scene.add(grp);
      const beamM = new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false });
      const ringM = new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.92, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
      const discM = new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.13, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
      const iconM = new THREE.MeshBasicMaterial({ color: 0xffd166, toneMapped: false });
      const beam = new THREE.Mesh(geoBeam, beamM); beam.position.y = 12; grp.add(beam);
      const disc = new THREE.Mesh(geoDisc, discM); disc.position.y = 0.12; grp.add(disc);
      const ring = new THREE.Mesh(geoRing, ringM); ring.position.y = 0.14; grp.add(ring);
      const icon = new THREE.Mesh(geoIcon, iconM); icon.position.y = 4; grp.add(icon);
      const halo = new THREE.Mesh(geoHalo, ringM); halo.position.y = 4; grp.add(halo);
      this.markerVisuals.push({ grp, beam, disc, ring, icon, halo, beamM, ringM, discM, iconM, color: -1 });
    }
  }

  _syncMarkers(list, elapsed) {
    let k = 0;
    for (const m of list) {
      if (m.no3d || k >= this.markerVisuals.length) continue;
      const v = this.markerVisuals[k++];
      v.grp.visible = true; v.grp.position.set(m.x, 0.09, m.z);
      if (v.color !== m.color) {
        v.color = m.color; v.beamM.color.setHex(m.color); v.ringM.color.setHex(m.color); v.discM.color.setHex(m.color); v.iconM.color.setHex(m.color);
      }
      const r = m.r || 4; const pulse = 1 + 0.045 * Math.sin(elapsed * 3.2 + k);
      v.ring.scale.setScalar(r * pulse); v.disc.scale.setScalar(r); v.beam.scale.set(r * 0.82, 1, r * 0.82);
      v.beamM.opacity = 0.105 + 0.035 * Math.sin(elapsed * 2.3 + k);
      v.icon.position.y = 4.1 + Math.sin(elapsed * 2.1 + k) * 0.35; v.icon.rotation.y = elapsed * 1.8 + k;
      v.halo.position.y = v.icon.position.y; v.halo.rotation.z = elapsed * 0.8 + k; v.halo.scale.setScalar(1 + 0.06 * Math.sin(elapsed * 3 + k));
    }
    for (let i = k; i < this.markerVisuals.length; i++) this.markerVisuals[i].grp.visible = false;
  }

  _spawnExplosion(pos) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffa64d, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat); mesh.position.set(pos.x, 1.2, pos.z); this.scene.add(mesh);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd681, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.045, 6, 36), ringMat); ring.position.set(pos.x, 0.35, pos.z); ring.rotation.x = Math.PI / 2; this.scene.add(ring);
    this.effects.push({ mesh, mat, life: 0.55, max: 0.55, ring, ringMat });
  }
  _updateEffects(dt) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i]; e.life -= dt; const t = clamp(1 - e.life / e.max, 0, 1);
      e.mesh.scale.setScalar(0.7 + t * 8.5); e.mat.opacity = (1 - t) * 0.85; e.mesh.position.y = 1.2 + t * 2.2;
      e.ring.scale.setScalar(1 + t * 13); e.ringMat.opacity = (1 - t) * 0.78;
      if (e.life <= 0) { this.scene.remove(e.mesh); this.scene.remove(e.ring); e.mesh.geometry.dispose(); e.mat.dispose(); e.ring.geometry.dispose(); e.ringMat.dispose(); this.effects.splice(i, 1); }
    }
  }

  // -------------------------------------------------------------------------
  // Core state
  // -------------------------------------------------------------------------

  isInCar() { return !!this.vehicles.current; }
  getTrafficFocus() {
    if (this.state === 'title') return this.titleFocus;
    const v = this.vehicles?.current;
    return v ? { x: v.pos.x, z: v.pos.z } : { x: this.player.x, z: this.player.z };
  }
  getPlayerPos() {
    if (this.state === 'title') return this.titleFocus;
    const v = this.vehicles?.current;
    return v ? { x: v.pos.x, z: v.pos.z } : { x: this.player.x, z: this.player.z };
  }
  getPlayerAimPoint() {
    const v = this.vehicles.current;
    if (v) return { x: v.pos.x, y: 0.85, z: v.pos.z };
    return { x: this.player.x, y: 1.15 + this.player.jumpY, z: this.player.z };
  }
  getPoliceTargetFor(v) {
    const p = this.getPlayerPos(); const pv = this.vehicles.current;
    if (pv) return { x: pv.pos.x + pv.vel.x * 0.28, z: pv.pos.z + pv.vel.z * 0.28 };
    return { x: p.x, z: p.z };
  }
  say(speaker, text, duration = 4) { this.ui.say(speaker, text, duration); }

  saveGame() {
    if (!this.gameStarted) return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        version: 2, money: Math.max(0, Math.round(this.money)), missionIndex: this.missions.index, storyDone: this.missions.storyDone,
        ammo: this.ammo, armor: Math.round(this.player.armor), stats: this.stats, savedAt: Date.now(),
      }));
    } catch (e) { /* storage unavailable: play on */ }
  }

  giveMoney(amount, silent = false) {
    this.money = Math.max(0, this.money + amount);
    if (amount > 0) this.stats.earned += amount;
    this.ui.cashBump();
    if (!silent) this.ui.toast(amount >= 0 ? `+$${amount.toLocaleString('en-US')}` : `-$${Math.abs(amount).toLocaleString('en-US')}`, amount >= 0 ? 'good' : 'bad', 2200);
    this.ui.cashShown = -1;
    this._scheduleSave();
  }
  _scheduleSave() { this.saveDirty = true; this.saveDelay = 1.4; }
  _queueCrime(stars, reason) {
    if (this.state !== 'playing' || !this.player.alive) return;
    this.pendingCrime = Math.min(6, this.pendingCrime + stars);
    if (reason && !this.pendingCrimeReasons.includes(reason)) this.pendingCrimeReasons.push(reason);
  }
  _flushCrime() {
    if (this.pendingCrime <= 0) return;
    const stars = this.pendingCrime, reasons = this.pendingCrimeReasons.splice(0);
    this.pendingCrime = 0;
    if (this.state === 'playing' && this.player.alive) this.addWanted(stars, reasons.slice(0, 2).join(' · ') || '目击犯罪');
  }
  addAmmo(n) { this.ammo = Math.min(180, this.ammo + n); this.ui.lastAmmo = -1; }
  restorePlayer(hp, ar) { this.player.health = Math.min(100, this.player.health + hp); this.player.armor = Math.min(100, this.player.armor + ar); this.ui.lastHp = -1; this.ui.lastAr = -1; }

  addWanted(n, reason = '') {
    if (this.state !== 'playing' || !this.player.alive) return;
    const before = this.wantedLevel;
    this.wantedLevel = Math.min(5, this.wantedLevel + n);
    this.heat = 0; this.lastWantedChange = performance.now() / 1000;
    this.pendingCrime = 0; this.pendingCrimeReasons.length = 0;
    if (this.wantedLevel > before) {
      this.vehicles.spawnPolice(this.wantedLevel); this.lastPoliceSpawn = performance.now() / 1000;
      this.ui.toast(`通缉等级上升 · ${reason || '目击犯罪'} · ${'★'.repeat(this.wantedLevel)}`, 'bad', 2900);
      this.audio.beep(330, 0.12, 'square', 0.11, 240);
    }
  }
  setWanted(n) {
    if (this.wantedLevel === n) return;
    this.wantedLevel = n; this.heat = 0;
    if (n === 0) this.vehicles.releasePolice(); else { this.vehicles.releasePolice(); this.vehicles.spawnPolice(n); }
  }

  _updateWanted(dt) {
    if (this.wantedLevel <= 0) return;
    const now = performance.now() / 1000, pp = this.getPlayerPos();
    let nearest = Infinity;
    for (const v of this.vehicles.police) nearest = Math.min(nearest, Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z));
    for (const p of this.peds.peds) if (p.active && p.style === 'cop' && p.state !== 'dead') nearest = Math.min(nearest, Math.hypot(p.x - pp.x, p.z - pp.z));
    const hidden = nearest > 44 || !this.player.alive;
    if (hidden) this.heat += dt; else this.heat = Math.max(0, this.heat - dt * 0.75);
    const need = 11 + this.wantedLevel * 3.3;
    if (this.heat >= need) {
      this.wantedLevel--; this.heat = 0;
      if (this.wantedLevel === 0) { this.vehicles.releasePolice(); this.ui.toast('你甩掉了警察 · 通缉解除', 'good', 2800); this.audio.beep(520, 0.14, 'sine', 0.1, 830); }
      else { this.ui.toast(`通缉等级下降 · 剩余 ${this.wantedLevel} 星`, 'info', 2400); this.vehicles.releasePolice(); this.vehicles.spawnPolice(this.wantedLevel); }
      this.lastPoliceSpawn = now;
    } else if (this.vehicles.police.length < Math.min(4, this.wantedLevel) && now - this.lastPoliceSpawn > 4.5) {
      this.vehicles.spawnPolice(this.wantedLevel); this.lastPoliceSpawn = now;
    }
  }

  _updatePoliceFoot(dt) {
    if (this.wantedLevel <= 0) return;
    const pp = this.getEnemyTargetPos();
    for (const v of this.vehicles.police) {
      if (v.deployed) continue;
      const d = Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z);
      if (d < 19 && Math.abs(v.speed) < 7.5) {
        v.deployed = true;
        const n = this.wantedLevel >= 3 ? 2 : 1;
        for (let i = 0; i < n; i++) {
          const side = i === 0 ? -1 : 1;
          const x = v.pos.x + Math.cos(v.heading) * side * (v.cfg.w / 2 + 0.85) + Math.sin(v.heading) * (i ? 1 : -1);
          const z = v.pos.z - Math.sin(v.heading) * side * (v.cfg.w / 2 + 0.85) + Math.cos(v.heading) * (i ? 1 : -1);
          this.peds.spawnEnemy(x, z, { style: 'cop', hasGun: true, title: '巡警', hp: 72 });
        }
        this.audio.beep(430, 0.08, 'square', 0.1, 620);
      }
    }
  }
  getEnemyTargetPos() {
    const v = this.vehicles.current; if (v) return { x: v.pos.x, z: v.pos.z };
    return { x: this.player.x, z: this.player.z };
  }

  // -------------------------------------------------------------------------
  // Gameplay: on foot, interaction, shooting
  // -------------------------------------------------------------------------

  _moveOnFoot(dt) {
    const p = this.player, k = this.keys;
    const fx = -Math.sin(this.camYaw), fz = -Math.cos(this.camYaw), rx = Math.cos(this.camYaw), rz = -Math.sin(this.camYaw);
    let mx = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    let mz = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    const len = Math.hypot(mx, mz); if (len > 0) { mx /= len; mz /= len; }
    let dx = fx * mz + rx * mx, dz = fz * mz + rz * mx;
    const moving = len > 0;
    const run = (k.has('ShiftLeft') || k.has('ShiftRight')) && !this.aiming;
    const maxSpeed = this.aiming ? 2.2 : run ? 6.15 : 3.65;
    const tx = moving ? dx * maxSpeed : 0, tz = moving ? dz * maxSpeed : 0;
    const kAcc = 1 - Math.exp(-(moving ? 12 : 16) * dt);
    p.vx += (tx - p.vx) * kAcc; p.vz += (tz - p.vz) * kAcc;
    p.moveSpeed = Math.hypot(p.vx, p.vz);
    if (this.aiming) {
      p.heading = angleLerp(p.heading, Math.atan2(fx, fz), 1 - Math.exp(-16 * dt));
      if (moving) { p.vx *= 0.8; p.vz *= 0.8; }
    } else if (p.moveSpeed > 0.3) {
      p.heading = angleLerp(p.heading, Math.atan2(p.vx, p.vz), 1 - Math.exp(-13 * dt));
    }
    // jump / gravity
    if (!p.onGround) {
      p.vy -= 17.5 * dt; p.jumpY += p.vy * dt;
      if (p.jumpY <= 0) { p.jumpY = 0; p.vy = 0; p.onGround = true; }
    }
    // move with static collision + land guard
    const nx = p.x + p.vx * dt, nz = p.z + p.vz * dt;
    if (isOnLand(nx, nz)) {
      const pos = { x: nx, z: nz };
      const hit = collideCircle(this.city.colliders, pos, 0.38);
      // do not collide with low props while jumping high? keep simple
      p.x = pos.x; p.z = pos.z;
      if (hit) {
        const vn = p.vx * hit.nx + p.vz * hit.nz; if (vn < 0) { p.vx -= hit.nx * vn; p.vz -= hit.nz * vn; }
      }
    } else {
      // slide along the water's edge
      const tx2 = p.x + p.vx * dt; if (isOnLand(tx2, p.z)) p.x = tx2;
      const tz2 = p.z + p.vz * dt; if (isOnLand(p.x, tz2)) p.z = tz2;
      p.vx *= 0.2; p.vz *= 0.2;
    }
    if (p.alertTimer > 0) p.alertTimer -= dt;
  }

  _updateAimShoot(dt) {
    const p = this.player, veh = this.vehicles.current;
    this.aiming = !veh && this.input.aim && p.alive;
    this.ui.setCrosshair(!veh && p.alive && (this.aiming || this.input.fire || this.firstPerson));
    this.shootCooldown -= dt; this.intimidateTimer -= dt; this.noAmmoTimer -= dt;
    const fx = -Math.sin(this.camYaw), fz = -Math.cos(this.camYaw);
    if (this.aiming && this.intimidateTimer <= 0) {
      this.intimidateTimer = 0.32; this.peds.intimidateCone({ x: p.x, z: p.z }, fx, fz, 13);
    }
    if (!veh && this.input.fire && this.shootCooldown <= 0 && p.alive) {
      if (this.ammo > 0) {
        this.ammo--; this.ui.lastAmmo = -1;
        this.shootCooldown = this.aiming ? 0.19 : 0.255;
        this._fireGun(fx, fz);
      } else if (this.noAmmoTimer <= 0) {
        this.noAmmoTimer = 1.2; this.ui.toast('弹匣空了 —— 完成任务或捡起弹药箱补充', 'bad', 2200);
        this.audio.beep(140, 0.07, 'square', 0.12);
      }
    }
  }

  _fireGun(fx, fz) {
    const p = this.player;
    const from = { x: p.x + fx * 0.55, y: 1.33 + p.jumpY, z: p.z + fz * 0.55 };
    const hit = this.peds.raycast({ x: p.x, z: p.z }, fx, fz, 56);
    let to;
    if (hit) {
      const dmg = this.aiming ? 42 : 33;
      this.peds.damagePed(hit.ped, dmg, { byPlayer: true, angle: Math.atan2(fx, fz) });
      to = { x: hit.ped.x, y: 1.27, z: hit.ped.z };
    } else {
      to = { x: p.x + fx * 50, y: 1.15, z: p.z + fz * 50 };
    }
    this.peds.tracer(from, to, 0xffefb0);
    this.audio.shoot();
    this.fpGunKick = 1; this.fpMuzzleTimer = 0.06;
    if (this.heist) this.heist.notifyGunfireInside();
    this.shake = Math.min(0.45, this.shake + (this.aiming ? 0.045 : 0.075));
    this.peds.panic(p.x, p.z, 26, 'player');
    const now = performance.now() / 1000;
    if (now - this.lastPlayerGunCrime > 6.5) { this.lastPlayerGunCrime = now; this.addWanted(1, '当街开火'); }
  }

  _vehicleInput() {
    const k = this.keys;
    return {
      throttle: (k.has('KeyW') || k.has('ArrowUp')) ? 1 : 0,
      brake: (k.has('KeyS') || k.has('ArrowDown')) ? 1 : 0,
      steer: ((k.has('KeyA') || k.has('ArrowLeft')) ? 1 : 0) - ((k.has('KeyD') || k.has('ArrowRight')) ? 1 : 0),
      handbrake: k.has('Space'),
    };
  }

  onInteract() {
    if (this.state !== 'playing' || !this.player.alive) return;
    const cur = this.vehicles.current;
    if (cur) {
      if (Math.abs(cur.speed) > 7.5) { this.ui.toast('车速太快 —— 先减速再下车', 'info', 1800); return; }
      this._exitVehicle();
      return;
    }
    const p = this.player;
    const v = this.vehicles.nearestEnterable(p.x, p.z, 3.55);
    if (!v) return;
    const carjack = v.ai === 'traffic' || v.ai === 'police' || (v.driver && v.ai !== 'parked' && v.ai !== 'wreck');
    const wasPolice = v.ai === 'police';
    const res = this.vehicles.tryEnter(v);
    if (!res.entered) return;
    this.player.x = v.pos.x; this.player.z = v.pos.z; this.player.heading = v.heading; this.player.vx = 0; this.player.vz = 0; this.player.onFoot = false; this.player.jumpY = 0; this.player.onGround = true;
    this.aiming = false; this.input.fire = false; this.input.aim = false; this.ui.setCrosshair(false);
    this.camYaw = v.heading + Math.PI; this.camPitch = 0.14;
    this.camSnap = true;
    if (carjack) {
      this.stats.carjacks++;
      this.peds.spawnCarJackVictim(v);
      this.audio.carjack();
      this.ui.toast(`抢车成功 · ${v.name}${wasPolice ? ' · 你抢了一辆警车！' : ''}`, 'good', 2600);
      this.addWanted(wasPolice ? 2 : 1, wasPolice ? '抢夺警车' : '当街抢车');
      this.peds.panic(v.pos.x, v.pos.z, 16, 'player');
      this.shake = Math.min(0.6, this.shake + 0.16);
      v.rivalCar = false;
    } else {
      this.audio.enterCar();
      this.ui.toast(`上车 · ${v.name}`, 'info', 1700);
    }
    this.ui.lastPromptSig = '';
    if (v.isRival) v.isRival = false;
  }

  _exitVehicle() {
    const v = this.vehicles.current; if (!v) return;
    const p = this.player;
    const fx = Math.sin(v.heading), fz = Math.cos(v.heading), rx = -Math.cos(v.heading), rz = Math.sin(v.heading);
    const offsets = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // left, right, back, front
    let chosen = null;
    for (const [sx, sz] of offsets) {
      const x = v.pos.x + rx * sx * (v.cfg.w / 2 + 0.85) + fx * sz * (v.cfg.l / 2 + 0.9);
      const z = v.pos.z + rz * sx * (v.cfg.w / 2 + 0.85) + fz * sz * (v.cfg.l / 2 + 0.9);
      if (!isOnLand(x, z)) continue;
      const pos = { x, z }; const hit = collideCircle(this.city.colliders, pos, 0.38);
      if (!hit) { chosen = { x: pos.x, z: pos.z }; break; }
      if (!chosen) chosen = { x: pos.x, z: pos.z };
    }
    if (!chosen) chosen = { x: v.pos.x + rx * 2.2, z: v.pos.z + rz * 2.2 };
    this.vehicles.releaseCurrent();
    p.x = chosen.x; p.z = chosen.z; p.vx = 0; p.vz = 0; p.heading = v.heading; p.onFoot = true; p.moveSpeed = 0; p.jumpY = 0; p.onGround = true;
    this.camYaw = v.heading + Math.PI; this.camPitch = 0.22; this.camSnap = true;
    this.audio.setEngine(false, 0, 0); this.input.aim = false; this.input.fire = false; this.aiming = false;
    this.ui.setCrosshair(false); this.ui.lastPromptSig = '';
    this.audio.beep(170, 0.07, 'sine', 0.06, 110);
  }

  onPhoneKey() {
    if (this.state !== 'playing') return;
    if (this.missions.offering && !this.missions.active) this.missions.acceptOffer();
  }
  cycleRadio() {
    const st = this.audio.nextStation(); this.ui.setRadio(st.name);
    this.ui.toast(`电台切换 · ${st.name} — ${st.tag}`, 'info', 2200);
  }
  horn() {
    if (!this.vehicles.current) return;
    this.audio.horn();
    const v = this.vehicles.current; this.peds.panic(v.pos.x, v.pos.z, 14, 'player');
    this.vehicles.hornCooldown = 1.2;
  }
  rescueVehicle() {
    const v = this.vehicles.current; if (!v) return;
    const q = this.city.nearestEdgePoint(v.pos.x, v.pos.z);
    if (!q) return;
    const lp = this.city.lanePoint(q.edge, 1, q.t * q.edge.length);
    v.pos.set(lp.x, 0.03, lp.z); v.heading = Math.atan2(lp.dx, lp.dz); v.vel.set(0, 0, 0); v.speed = 0; v.hp = 100; v.waterGuard = 2; v.wrecked = false;
    this.player.x = v.pos.x; this.player.z = v.pos.z; this.player.heading = v.heading; this.camYaw = v.heading + Math.PI; this.camSnap = true; this.shake = 0.2;
    this.ui.toast('拖车服务 · 车辆已拉回路面并修复（免费）', 'good', 2200);
    this.audio.enterCar();
  }
  toggleMute() {
    this.audio.setMuted(!this.audio.muted); this.ui.setMuteLabel(this.audio.muted);
    this.ui.toast(this.audio.muted ? '声音已关闭 · 按 M 恢复' : '声音已开启', 'info', 1500);
  }

  _updateFootVehicleContacts(dt) {
    const p = this.player; if (this.vehicles.current || !p.alive) return;
    p.hurtCooldown = Math.max(0, p.hurtCooldown - dt);
    for (const v of this.vehicles.vehicles) {
      if (Math.abs(v.pos.x - p.x) > 7 || Math.abs(v.pos.z - p.z) > 7) continue;
      const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
      const dx = p.x - v.pos.x, dz = p.z - v.pos.z;
      const along = dx * fx + dz * fz, lat = dx * fz - dz * fx;
      const halfL = v.cfg.l * 0.5 + 0.38, halfW = v.cfg.w * 0.5 + 0.38;
      if (Math.abs(along) < halfL && Math.abs(lat) < halfW) {
        const pAlong = halfL - Math.abs(along), pLat = halfW - Math.abs(lat);
        if (pLat < pAlong) {
          const s = Math.sign(lat) || 1; p.x += s * fz * pLat; p.z -= s * fx * pLat;
          const vn = p.vx * (s * fz) + p.vz * (-s * fx); if (vn < 0) { p.vx -= s * fz * vn; p.vz += s * fx * vn; }
        } else {
          const s = Math.sign(along) || 1; p.x += s * fx * pAlong; p.z += s * fz * pAlong;
          const vn = p.vx * (s * fx) + p.vz * (s * fz); if (vn < 0) { p.vx -= s * fx * vn; p.vz -= s * fz * vn; }
        }
        const absSp = Math.abs(v.speed);
        if (absSp > 3.5 && v.ai !== 'parked' && v.ai !== 'wreck' && p.hurtCooldown <= 0) {
          p.hurtCooldown = 0.75; this.shake = Math.min(0.7, this.shake + 0.25);
          this.audio.crash(Math.min(1.5, absSp / 12));
          if (v.isPolice) { this.addWanted(1, '袭警'); this.damagePlayer(12, v); }
          else if (v.ai === 'traffic' || v.ai === 'knocked') this.damagePlayer(8, v);
          p.vx += fx * Math.sign(v.speed || 1) * 5; p.vz += fz * Math.sign(v.speed || 1) * 5;
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // Hooks called by vehicles & peds
  // -------------------------------------------------------------------------

  damagePlayer(amount, source) {
    if (this.state !== 'playing' || !this.player.alive) return;
    const p = this.player; if (p.hurtCooldown > 0.05 || p.invulnerable > 0) return;
    p.hurtCooldown = 0.13;
    let dmg = amount;
    if (p.armor > 0) { const absorb = Math.min(p.armor, dmg * 0.68); p.armor -= absorb; dmg -= absorb; }
    p.health -= dmg;
    this.ui.lastHp = -1; this.ui.lastAr = -1;
    this.ui.damageFlash(); this.audio.hurt(); this.shake = Math.min(0.7, this.shake + 0.14);
    if (p.health <= 0) {
      p.health = 0;
      const srcStyle = source?.style;
      this.wasted(srcStyle === 'cop' ? '你被暴君城警局击倒了' : srcStyle === 'thug' ? '你被街头打手击倒了' : '你倒在了暴君城的街头');
    }
  }

  wasted(reason) {
    if (this.state !== 'playing') return;
    const p = this.player; p.alive = false; p.health = 0; p.vx = 0; p.vz = 0; p.moveSpeed = 0; p.deadAt = performance.now() / 1000;
    this.state = 'respawning'; this.respawnTimer = 3.3;
    this._clearHeldInput(); this.input.fire = false; this.input.aim = false; this.aiming = false; this.ui.setCrosshair(false); this.ui.setPrompt(null, null); this.ui.lastPromptSig = '';
    if (this.vehicles.current) { this.vehicles.releaseCurrent(); }
    this._restoreFirstPersonVisibility();
    this.audio.setEngine(false, 0, 0); this.audio.updateSiren(false, 0);
    this.missions.fail('你被击倒了'); this.events.reset();
    if (this.heist) this.heist.onPlayerWasted();
    if (this.wantedLevel > 0) { this.wantedLevel = 0; this.vehicles.releasePolice(); }
    this.heat = 0; this.lastWantedChange = performance.now() / 1000;
    this.ui.showWasted(true, `${reason} · 医疗账单 -$150`);
    this.ui.missionCompleteHide();
    this.audio.fail(); this.saveGame();
  }

  _respawn() {
    const p = this.player;
    this.money = Math.max(0, this.money - 150); this.ui.cashShown = -1;
    p.x = -462; p.z = 216; p.heading = Math.PI / 2; p.health = 100; p.armor = 50; p.alive = true; p.onFoot = true; p.onGround = true; p.jumpY = 0; p.vy = 0; p.vx = 0; p.vz = 0; p.hurtCooldown = 0; p.invulnerable = 2.2;
    this.camYaw = -Math.PI / 2 + 0.24; this.camPitch = 0.21; this.camSnap = true; this.shake = 0;
    this.wantedLevel = 0; this.heat = 0; this.vehicles.current = null;
    this.firstPerson = false; this._restoreFirstPersonVisibility();
    this.pendingCrime = 0; this.pendingCrimeReasons.length = 0;
    this.events.reset(); this.missions.onPlayerRespawn?.();
    this.ui.showWasted(false); this.ui.lastHp = -1; this.ui.lastAr = -1; this.ui.resetDistrict?.();
    this.ui.toast('你在 Casa Rico 醒来 · 医疗账单 -$150', 'info', 3600);
    this.populateAroundPlayer();
    this.state = 'playing'; this.audio.start();
    this.saveGame();
  }

  onPedKilled(p, opts = {}) {
    if (!opts.byPlayer) return;
    this.peds.panic(p.x, p.z, 34, 'player');
    this.stats.kills++;
    if (p.style === 'cop') {
      this._queueCrime(1, '袭警');
    } else if (p.style === 'thug') {
      this.giveMoney(45, true); this.ui.toast('打手被击倒 · 掉落 $45', 'good', 1900); this.audio.cash(); this.stats.eventsDone++;
    } else if (!p.isMugger) {
      this._queueCrime(2, '街头命案');
    }
  }
  onPlayerHitPed(p, speed) {
    // Witnesses see the impact and scatter — not stand around like statues.
    this.peds.panic(p.x, p.z, 34, 'player');
    if (p.style === 'cop') this._queueCrime(1, '袭警');
    else if (p.style !== 'thug' && !p.isMugger && p.state !== 'dead') this._queueCrime(1, '危险驾驶伤人');
    this.shake = Math.min(0.8, this.shake + 0.16);
  }
  onPlayerHitVehicle(o, rel) {
    const now = performance.now() / 1000;
    if (now - this.lastTrafficCrime > 0.35) {
      this.lastTrafficCrime = now; this.audio.crash(Math.min(2, rel / 8)); this.shake = Math.min(0.8, this.shake + Math.min(0.5, rel * 0.03));
    }
    this.peds.panic(o.pos.x, o.pos.z, 20, 'player');
    if (o.isPolice) this._queueCrime(1, '袭警');
  }
  onPlayerCarCrash(v, impact) {
    this.shake = Math.min(0.9, this.shake + Math.min(0.5, impact * 0.022));
    if (v.hp <= 0 && this.player.alive && this.vehicles.current === v) {
      v.hp = 0; this._spawnExplosion(v.pos); this.audio.crash(2.2); this.shake = 1;
      this.wasted('座驾在烈焰中报废了');
    }
  }
  onVehicleWater(v) {
    if (this.vehicles.current !== v) return;
    if ((v.waterGuard || 0) > 0) return;
    v.waterGuard = 2.5;
    if (this.state === 'playing') this.audio.crash(1.4);
    this.shake = Math.min(0.8, this.shake + 0.35);
    this.ui.toast('汽车冲进了海湾！拖车把你拉回岸边 · 车况 -18', 'bad', 2800);
    if (this.state === 'playing') this.money = Math.max(0, this.money - 60);
    v.hp = Math.max(5, v.hp - 18);
    const q = this.city.nearestEdgePoint(v.pos.x, v.pos.z);
    if (q) {
      const e = q.edge, t = clamp(q.t, 0.08, 0.92);
      const p1 = this.city.lanePoint(e, 1, t * e.length), p2 = this.city.lanePoint(e, -1, (1 - t) * e.length);
      const near1 = Math.hypot(v.pos.x - p1.x, v.pos.z - p1.z) < Math.hypot(v.pos.x - p2.x, v.pos.z - p2.z);
      const lp = near1 ? p1 : p2;
      v.pos.set(lp.x, 0.03, lp.z); v.heading = Math.atan2(lp.dx, lp.dz); v.vel.set(0, 0, 0); v.speed = 0; v.turn = null;
      this.player.x = v.pos.x; this.player.z = v.pos.z; this.player.heading = v.heading; this.camYaw = v.heading + Math.PI; this.camSnap = true;
    }
    this.ui.cashShown = -1; this.ui.lastHp = -1;
  }
  onGunfire(x, z) { this.peds.panic(x, z, 17, 'player'); }
  onEnemyMiss(p) { /* near miss; reserved for future whizz effects */ }

  // -------------------------------------------------------------------------
  // Camera
  // -------------------------------------------------------------------------

  _inBuilding(x, z) {
    const cs = this.city.colliders;
    for (let i = 0; i < cs.length; i++) { const c = cs[i]; if (c.kind === 'building' && x > c.minX - 0.25 && x < c.maxX + 0.25 && z > c.minZ - 0.25 && z < c.maxZ + 0.25) return true; }
    return false;
  }

  _updateCamera(dt, elapsed) {
    const p = this.player, v = this.vehicles.current;
    this.shake *= Math.exp(-5.2 * dt); if (this.shake < 0.002) this.shake = 0;
    if (this.firstPerson && p.alive) {
      if (v) {
        const speedAbs = Math.abs(v.speed), fx = Math.sin(v.heading), fz = Math.cos(v.heading);
        const lx = Math.cos(v.heading), lz = -Math.sin(v.heading); // local +X (driver's seat)
        this.camYaw = angleLerp(this.camYaw, v.heading + Math.PI, 1 - Math.exp(-4 * dt));
        const eyeY = Math.max(1.31, v.cfg.h + 0.11);
        const ex = v.pos.x + lx * 0.36 - fx * 0.04, ez = v.pos.z + lz * 0.36 - fz * 0.04;
        this.camera.position.set(ex, eyeY, ez);
        this.camera.lookAt(ex + fx * 10, eyeY - 0.26, ez + fz * 10);
        const targetFov = 72 + Math.min(14, speedAbs * 0.28);
        this.camera.fov += (targetFov - this.camera.fov) * (1 - Math.exp(-6 * dt));
        this.camSnap = false;
      } else {
        const fx = -Math.sin(this.camYaw) * Math.cos(this.camPitch), fy = -Math.sin(this.camPitch), fz = -Math.cos(this.camYaw) * Math.cos(this.camPitch);
        const bob = p.moveSpeed > 0.3 ? Math.sin(p.animPhase * 2) * 0.018 * clamp(p.moveSpeed / 5, 0, 1) : Math.sin(elapsed * 1.5) * 0.004;
        const eyeY = 0.07 + 1.62 + p.jumpY + bob;
        const hx = -Math.sin(this.camYaw), hz = -Math.cos(this.camYaw);
        const ex = p.x + hx * 0.12, ez = p.z + hz * 0.12;
        this.camera.position.set(ex, eyeY, ez);
        this.camera.lookAt(ex + fx * 10, eyeY + fy * 10, ez + fz * 10);
        const targetFov = this.aiming ? 54 : 73;
        this.camera.fov += (targetFov - this.camera.fov) * (1 - Math.exp(-10 * dt));
        this.camSnap = false;
      }
    } else if (v) {
      const speedAbs = Math.abs(v.speed), fx = Math.sin(v.heading), fz = Math.cos(v.heading);
      this.camYaw = angleLerp(this.camYaw, v.heading + Math.PI, 1 - Math.exp(-3.2 * dt));
      this.camPitch = angleLerp(this.camPitch, 0.17 + Math.min(0.05, speedAbs * 0.0015), 1 - Math.exp(-2.5 * dt));
      const d = 6.5 + Math.min(2.8, speedAbs * 0.078), cp = Math.cos(this.camPitch), sp = Math.sin(this.camPitch);
      const pivot = new THREE.Vector3(v.pos.x, 1.18, v.pos.z);
      const desired = new THREE.Vector3(pivot.x + Math.sin(this.camYaw) * cp * d, pivot.y + sp * d + 1.05, pivot.z + Math.cos(this.camYaw) * cp * d);
      if (this.camSnap) { this.camera.position.copy(desired); this.camSnap = false; }
      else this.camera.position.lerp(desired, 1 - Math.exp(-6.5 * dt));
      const look = new THREE.Vector3(v.pos.x + fx * 4.8, 1.2, v.pos.z + fz * 4.8);
      this.camera.lookAt(look);
      const targetFov = 60 + Math.min(14, speedAbs * 0.34);
      this.camera.fov += (targetFov - this.camera.fov) * (1 - Math.exp(-3.6 * dt));
    } else {
      const fx = -Math.sin(this.camYaw) * Math.cos(this.camPitch), fy = -Math.sin(this.camPitch), fz = -Math.cos(this.camYaw) * Math.cos(this.camPitch);
      const rx = Math.cos(this.camYaw), rz = -Math.sin(this.camYaw);
      const dist = this.aiming ? 4.0 : 6.6;
      const shoulder = this.aiming ? 0.72 : 0.28;
      const pivot = new THREE.Vector3(p.x + rx * shoulder, 1.45 + p.jumpY, p.z + rz * shoulder);
      // shorten camera boom if a building is behind the player
      let d = dist;
      const back = new THREE.Vector3(-fx, -fy + (this.aiming ? 0.03 : 0.085), -fz);
      while (d > 1.6) {
        const cx = pivot.x + back.x * d, cz = pivot.z + back.z * d;
        if (!this._inBuilding(cx, cz)) break; d -= 0.55;
      }
      const desired = new THREE.Vector3(pivot.x + back.x * d, pivot.y + back.y * d + (this.aiming ? 0.08 : 0.05), pivot.z + back.z * d);
      if (this.camSnap) { this.camera.position.copy(desired); this.camSnap = false; }
      else this.camera.position.lerp(desired, 1 - Math.exp(-(this.aiming ? 18 : 12) * dt));
      this.camera.lookAt(this.camera.position.x + fx, this.camera.position.y + fy, this.camera.position.z + fz);
      const targetFov = this.aiming ? 52 : 60;
      this.camera.fov += (targetFov - this.camera.fov) * (1 - Math.exp(-7 * dt));
    }
    if (this.shake > 0) {
      const s = this.shake * (v ? 0.35 : 0.24);
      this.camera.position.x += (Math.random() - 0.5) * s; this.camera.position.y += (Math.random() - 0.5) * s * 0.7; this.camera.position.z += (Math.random() - 0.5) * s;
    }
    this.camera.updateProjectionMatrix();
  }

  _updateTitleCamera(elapsed) {
    const sway = Math.sin(elapsed * 0.058);
    const z = -104 + Math.sin(elapsed * 0.05) * 19;
    const x = 675 + Math.cos(elapsed * 0.075) * 2.2;
    const y = 7.3 + Math.sin(elapsed * 0.11) * 0.4;
    this.camera.position.set(x, y, z);
    this.camera.lookAt(600 + sway * 2.2, 9.5 + Math.sin(elapsed * 0.08) * 0.35, z + 90);
    if (Math.abs(this.camera.fov - 56) > 0.1) { this.camera.fov += (56 - this.camera.fov) * 0.1; this.camera.updateProjectionMatrix(); }
    this.titleFocus.x = 622; this.titleFocus.z = z + 58;
  }

  // -------------------------------------------------------------------------
  // Prompt & sync
  // -------------------------------------------------------------------------

  _updatePrompt() {
    const v = this.vehicles.current;
    if (v) {
      if (Math.abs(v.speed) <= 7.5) this.ui.setPrompt('F', `下车 · ${v.name}`); else this.ui.setPrompt(null, null);
      return;
    }
    const p = this.player;
    if (this.heist && p.alive) {
      const hp = this.heist.getPrompt();
      if (hp) { this.ui.setPrompt(hp.key, hp.text); return; }
    }
    const near = this.vehicles.nearestEnterable(p.x, p.z, 3.55);
    if (near) {
      const occupied = near.ai === 'traffic' || near.ai === 'police' || (near.driver && near.ai !== 'parked' && near.ai !== 'wreck');
      this.ui.setPrompt('F', occupied ? `抢车 · ${near.name}` : `上车 · ${near.name}`);
    } else this.ui.setPrompt(null, null);
  }

  populateAroundPlayer() {
    const p = this.player;
    for (const v of this.vehicles.traffic.slice()) this.vehicles.remove(v);
    for (const v of this.vehicles.police.slice()) this.vehicles.remove(v); this.vehicles.police.length = 0;
    this.vehicles.fillTraffic(27, 24, 130, true);
    for (const q of this.peds.peds) if (q.active && q.style === 'civ' && !q.isMugger && !q.reserved) this.peds.deactivate(q);
    for (let i = 0; i < 68; i++) this.peds.spawnCivNear(p.x, p.z, 10, 95);
  }

  // -------------------------------------------------------------------------
  // Start / pause / resume
  // -------------------------------------------------------------------------

  startGame(loadSave = false) {
    this.audio.start();
    const save = loadSave ? readSave() : null;
    this.gameStarted = true;
    this.player.x = -462; this.player.z = 216; this.player.heading = Math.PI / 2; this.player.vx = 0; this.player.vz = 0; this.player.speed = 0;
    this.player.health = 100; this.player.alive = true; this.player.armor = 50; this.player.onFoot = true; this.player.jumpY = 0; this.player.vy = 0; this.player.onGround = true; this.player.invulnerable = 1.2; this.player.hurtCooldown = 0;
    this.wantedLevel = 0; this.heat = 0; this.shake = 0; this.camSnap = true;
    this.camYaw = -Math.PI / 2 + 0.24; this.camPitch = 0.21;
    if (save) {
      this.money = Math.max(0, Number(save.money) || 0); this.ammo = Math.max(0, Math.min(180, Number(save.ammo) || 0));
      this.player.armor = Math.max(0, Math.min(100, Number(save.armor ?? 50)));
      this.stats = { missionsDone: 0, kills: 0, carjacks: 0, earned: 0, eventsDone: 0, timePlayed: 0, ...(save.stats || {}) };
      this.missions.startFromSave(save);
    } else {
      this.money = 500; this.ammo = 72; this.player.armor = 50;
      this.stats = { missionsDone: 0, kills: 0, carjacks: 0, earned: 0, eventsDone: 0, timePlayed: 0 };
      this.missions.resetForNewGame();
      try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
    }
    this.events.reset(); this.events.cooldown = 11;
    this.vehicles.current = null; this.vehicles.releasePolice();
    this.firstPerson = false; this.fpGunKick = 0; this.fpMuzzleTimer = 0; this._restoreFirstPersonVisibility();
    this.heist.reset();
    this.ui.hideStart(); this.ui.setPause(false); this.ui.showWasted(false); this.ui.missionCompleteHide(); this.ui.phoneCall(false);
    this.ui.cashShown = -1; this.ui.wantedShown = -1; this.ui.lastHp = -1; this.ui.lastAr = -1; this.ui.lastAmmo = -1; this.ui.lastMissionSig = ''; this.ui.lastEventsSig = ''; this.ui.lastPromptSig = ''; this.ui.lastHeistSig = ''; this.ui.resetDistrict();
    this.ui.el.heistCard.classList.add('hidden'); this.ui.el.missionCard.classList.add('hidden');
    this.ui.setRadio(this.audio.getStation().name); this.ui.setCrosshair(false); this.ui.setDragHint(false);
    this.ui.setMuteLabel(this.audio.muted);
    this.state = 'playing';
    this.populateAroundPlayer();
    if (save) this.ui.toast(`继续游戏 · 第 ${Math.min(this.missions.index + 1, STORY.length)} 章 · 现金 $${this.money.toLocaleString('en-US')}`, 'mission', 3200);
    else this.ui.toast('欢迎回到暴君城 · 洛拉很快会打来', 'mission', 3000);
    this.saveGame();
    this.requestLock();
  }

  pause() {
    if (this.state !== 'playing') return;
    this._flushCrime();
    this.state = 'paused'; this._clearHeldInput(); this.aiming = false; this.ui.setCrosshair(false); this.ui.setPrompt(null, null); this.ui.lastPromptSig = '';
    this.audio.setEngine(false, 0, 0); this.audio.updateSiren(false, 0);
    if (document.pointerLockElement) { try { document.exitPointerLock(); } catch (e) { /* ignore */ } }
    this.saveGame();
    const mh = this.missions.getHud();
    this.ui.setPause(true, { title: mh ? mh.title : (this.missions.storyDone ? '自由漫游' : '自由漫游'), money: this.money, detail: this.wantedLevel > 0 ? `通缉 ${'★'.repeat(this.wantedLevel)}` : '洛拉的电话随时会响' });
    this.ui.setMuteLabel(this.audio.muted);
  }
  resume() {
    if (this.state !== 'paused') return;
    this.audio.start(); this.state = 'playing'; this.ui.setPause(false); this._clearHeldInput(); this.camSnap = false; this.requestLock();
    this.lastResumeAt = performance.now();
  }
  restart() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ } window.location.reload(); }

  _resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  // -------------------------------------------------------------------------
  // Frame updates
  // -------------------------------------------------------------------------

  frame(dt, elapsed) {
    this.elapsed = elapsed;
    if (this.state === 'title') {
      this._updateTitleCamera(elapsed);
      this.city.update(elapsed, this.camera);
      this.vehicles.update(dt, elapsed, ZERO_INPUT, false);
      this.peds.update(dt, elapsed, { pos: this.titleFocus, alive: false });
      this._syncMarkers([], elapsed);
      this._updateEffects(dt);
      this.renderer.render(this.scene, this.camera);
      return;
    }
    if (this.state === 'paused') { this.renderer.render(this.scene, this.camera); return; }
    if (this.state === 'respawning') {
      this.respawnTimer -= dt;
      this.city.update(elapsed, this.camera);
      this.vehicles.update(dt, elapsed, ZERO_INPUT, false);
      this.peds.update(dt, elapsed, { pos: { x: this.player.x, z: this.player.z }, alive: false });
      this._updateEffects(dt);
      if (this.respawnTimer <= 0) this._respawn();
      this._syncMarkers([], elapsed);
      // slow orbit around the scene of the crime
      this.camYaw += dt * 0.22;
      const back = new THREE.Vector3(Math.sin(this.camYaw) * 6.5, 3.8, Math.cos(this.camYaw) * 6.5);
      const desired = new THREE.Vector3(this.player.x + back.x, back.y + 0.6, this.player.z + back.z);
      this.camera.position.lerp(desired, 1 - Math.exp(-2 * dt)); this.camera.lookAt(this.player.x, 1.0, this.player.z);
      if (this.camera.fov !== 56) this.camera.fov += (56 - this.camera.fov) * 0.08; this.camera.updateProjectionMatrix();
      this.renderer.render(this.scene, this.camera);
      return;
    }
    if (this.state !== 'playing') return;
    this._updatePlaying(dt, elapsed);
  }

  _updatePlaying(dt, elapsed) {
    const p = this.player, veh = this.vehicles.current;
    this._flushCrime();
    if (p.invulnerable > 0) p.invulnerable -= Math.max(0, dt);
    if (p.hurtCooldown > 0) p.hurtCooldown -= Math.max(0, dt);
    if (veh) { if (veh.waterGuard > 0) veh.waterGuard -= dt; playerFollowVehicle(p, veh); }
    else this._moveOnFoot(dt);
    this._updateAimShoot(dt);
    const vin = veh ? this._vehicleInput() : ZERO_INPUT;
    this.vehicles.update(dt, elapsed, vin, !!veh);
    if (this.state !== 'playing') { this.city.update(elapsed, this.camera); this._updateEffects(dt); this.renderer.render(this.scene, this.camera); return; }
    const cur = this.vehicles.current;
    this.audio.setEngine(!!cur, cur ? Math.abs(cur.speed) : 0, cur ? (cur.throttleInput || 0) : 0);
    if (cur) {
      playerFollowVehicle(p, cur);
      this.peds.checkVehicleHits(cur, (ped, speed) => this.onPlayerHitPed(ped, speed));
    }
    this.peds.update(dt, elapsed, { pos: cur ? { x: cur.pos.x, z: cur.pos.z } : { x: p.x, z: p.z }, alive: p.alive });
    if (this.state !== 'playing') { this.city.update(elapsed, this.camera); this._updateEffects(dt); this.renderer.render(this.scene, this.camera); return; }
    this._updateFootVehicleContacts(dt);
    this._updatePoliceFoot(dt);
    this._updateWanted(dt);
    this.missions.update(dt); this.events.update(dt, elapsed); this.heist.update(dt, elapsed);
    this._updateSirenAudio(dt);
    this.stats.timePlayed += dt; this.saveTimer += dt;
    if (this.saveTimer > 25) { this.saveTimer = 0; this.saveGame(); }
    if (this.saveDirty) { this.saveDelay -= dt; if (this.saveDelay <= 0) { this.saveDirty = false; this.saveGame(); } }
    this._updatePlayerVisual(dt, elapsed);
    this._updateFpViewModel(dt, elapsed);
    this._updateCamera(dt, elapsed);
    const markers = [...this.missions.getMarkers(), ...this.events.getMarkers(), ...this.heist.getMarkers()];
    this._syncMarkers(markers, elapsed);
    this._updatePrompt();
    this.city.update(elapsed, this.camera);
    this._updateEffects(dt);
    this._adaptQuality(dt);
    this.renderer.render(this.scene, this.camera);
  }

  _updateSirenAudio(dt) {
    if (this.wantedLevel <= 0) { this.audio.updateSiren(false, 0); return; }
    const pp = this.getPlayerPos(); let nearest = 999;
    for (const v of this.vehicles.police) nearest = Math.min(nearest, Math.hypot(v.pos.x - pp.x, v.pos.z - pp.z));
    this.audio.updateSiren(nearest < 125, clamp(1 - nearest / 125, 0, 1) * 0.095);
  }

  _adaptQuality(dt) {
    if (document.hidden) return;
    this.fpsAccum += dt; this.fpsFrames++;
    if (this.fpsFrames >= 90) {
      const avg = this.fpsAccum / this.fpsFrames; this.fpsAccum = 0; this.fpsFrames = 0;
      if (avg > 0.036 && this.qualityLevel > 0) {
        this.qualityLevel = 0; this._setQuality(0.86, 20, 62);
        this.ui.toast('已自动切换至流畅模式 · 渲染分辨率 86% · 人流/车流略减', 'info', 2600);
      } else if (avg > 0.046 && this.qualityLevel === 0) {
        this.qualityLevel = -1; this._setQuality(0.72, 15, 46);
        this.ui.toast('已切换至极速模式 · 渲染分辨率 72% · 保留核心车流与路人', 'info', 2400);
      }
    }
  }
  _setQuality(scale, trafficTarget, civTarget) {
    const w = window.innerWidth, h = window.innerHeight;
    this.dpr = scale; this.renderer.setPixelRatio(scale); this.renderer.setSize(w, h);
    this.vehicles.targetTraffic = trafficTarget; this.peds.targetCiv = civTarget;
    for (const v of this.vehicles.traffic.slice(trafficTarget)) this.vehicles.remove(v);
    const civs = this.peds.peds.filter(q => q.active && q.style === 'civ' && !q.isMugger && !q.reserved);
    if (civs.length > civTarget) {
      const c = this.getPlayerPos();
      civs.sort((a, b) => Math.hypot(b.x - c.x, b.z - c.z) - Math.hypot(a.x - c.x, a.z - c.z));
      for (const q of civs.slice(0, civs.length - civTarget)) this.peds.deactivate(q);
    }
  }
  _warmupPoliceShaders() {
    // First-time shader compilation for the pooled police cruisers used to land
    // on the very frame the squad cars appeared after a hit. Compile their
    // materials up front while the title screen is still covering the scene.
    const pool = this.vehicles.policePool || [];
    if (!pool.length) return;
    try {
      for (const v of pool) v.mesh.visible = true;
      this.renderer.compile(this.scene, this.camera);
    } catch (err) { /* warm-up is best effort */ }
    for (const v of pool) v.mesh.visible = false;
  }
}

function playerFollowVehicle(p, v) {
  p.x = v.pos.x; p.z = v.pos.z; p.heading = v.heading; p.onFoot = false; p.jumpY = 0; p.moveSpeed = 0;
}
