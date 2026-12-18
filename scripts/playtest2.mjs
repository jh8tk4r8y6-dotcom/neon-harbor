import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
mkdirSync('snapshots', { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const logs = [];
page.on('console', (m) => { if (m.type() === 'error') logs.push(`[error] ${m.text().slice(0, 1500)}`); });
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}\n${e.stack?.split('\n').slice(0, 6).join('\n')}`));
let failures = 0;
function check(cond, msg) { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) failures++; }
async function ev(fn, arg) { return await page.evaluate(fn, arg); }
async function shot(name) {
  await ev(() => { const g = window.__NEON__.game; window.__of = g.frame; g.frame = () => {}; });
  await page.waitForTimeout(80);
  await page.screenshot({ path: `snapshots/${name}.png`, timeout: 30000 });
  await ev(() => { const g = window.__NEON__.game; if (window.__of) g.frame = window.__of; });
  console.log('shot', name);
}
async function summary() { return ev(() => { const g = window.__NEON__.game, p = g.player, v = g.vehicles.current; return { state: g.state, money: g.money, wanted: g.wantedLevel, ammo: g.ammo, hp: Math.round(p.health), ar: Math.round(p.armor), x: +p.x.toFixed(1), z: +p.z.toFixed(1), onFoot: p.onFoot, car: v?.name || null, sp: v ? +v.speed.toFixed(1) : 0, mi: g.missions.index, ms: g.missions.active ? g.missions.active.step : null, done: g.missions.storyDone, offering: g.missions.offering, offerDelay: +g.missions.offerDelay.toFixed(2), events: g.events.active.map(e => e.type), calls: g.renderer.info.render.calls }; }); }
async function waitOffer(ms = 9000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (await ev(() => window.__NEON__.game.missions.offering)) return true;
    await page.waitForTimeout(250);
  }
  return false;
}
async function takeOffer() {
  await page.keyboard.press('KeyT'); await page.waitForTimeout(450);
  return await ev(() => window.__NEON__.game.missions.active ? { title: window.__NEON__.game.missions.active.def.title, step: window.__NEON__.game.missions.active.step } : null);
}
async function quiet() { await ev(() => { const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.player.invulnerable = 60; }); }
await page.goto(process.env.TEST_URL || process.argv[2] || 'http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 45000 });
await page.waitForTimeout(500);
await shot('s0-title');
await page.click('#start-btn');
await page.waitForTimeout(1100);
check(await ev(() => window.__NEON__.game.state === 'playing'), 'game enters playing state after start click');
await quiet();
await shot('s1-start');
// --- Main story now lives in playtest-story.mjs; this suite covers free-roam street systems ---
await ev(() => { const g = window.__NEON__.game; g.missions.active = null; g.missions.offering = false; g.missions.storyDone = true; g.missions.offerDelay = 999; g.ui.phoneCall(false); });
await page.waitForTimeout(150);

// --- Street events (free roam) ---
await ev(() => { const g = window.__NEON__.game; g.player.x = -458; g.player.z = 240; g.player.vx = 0; g.player.vz = 0; g.camSnap = true; });
await page.waitForTimeout(200);
let s; let m0 = (await summary()).money;
let pos = await ev(() => { const g = window.__NEON__.game; const e = g.events.spawn('duffel'); return e ? { x: e.x, z: e.z, amount: e.amount } : null; });
check(!!pos, 'duffel event spawned');
if (pos) { await ev((p) => { const g = window.__NEON__.game; g.player.x = p.x; g.player.z = p.z; }, pos); await page.waitForTimeout(450); s = await summary(); check(s.money === m0 + pos.amount, `duffel pickup pays $${pos.amount} (${m0}->${s.money})`); }
pos = await ev(() => { const g = window.__NEON__.game; const e = g.events.spawn('purse'); return e ? { x: e.mugger.x, z: e.mugger.z } : null; });
check(!!pos, 'purse snatch event spawned');
m0 = (await summary()).money;
if (pos) { await ev((p) => { const g = window.__NEON__.game; g.player.x = p.x + 0.4; g.player.z = p.z; }, pos); await page.waitForTimeout(400); s = await summary(); check(s.money === m0 + 150, `purse snatch pays $150 (${m0}->${s.money})`); }
pos = await ev(() => { const g = window.__NEON__.game; const e = g.events.spawn('shakedown'); return e ? { x: e.x, z: e.z } : null; });
check(!!pos, 'shakedown event spawned');
m0 = (await summary()).money;
if (pos) {
  await ev((p) => { const g = window.__NEON__.game; g.player.x = p.x + 1; g.player.z = p.z + 1; }, pos);
  await page.waitForTimeout(550);
  const n = await ev(() => { const g = window.__NEON__.game; const e = g.events.active.find(e => e.type === 'shakedown'); return e ? { started: e.started, thugs: e.thugs.length } : null; });
  check(n && n.started && n.thugs === 3, `shakedown starts with 3 thugs (${JSON.stringify(n)})`);
  await shot('s9-shakedown');
  await ev(() => { const g = window.__NEON__.game; const e = g.events.active.find(e => e.type === 'shakedown'); if (e) for (const p of e.thugs) if (p.active) g.peds.damagePed(p, 999, { byPlayer: true }); });
  await page.waitForTimeout(450); s = await summary(); check(s.money >= m0 + 320, `shakedown pays $320 plus bounties (${m0}->${s.money})`);
}
// race
await ev(() => { const g = window.__NEON__.game; const v = g.vehicles.parked.find(q => q.ai === 'parked' && q !== g.vehicles.current); g.player.x = v.pos.x - 2.7; g.player.z = v.pos.z; g.player.vx = 0; g.player.vz = 0; g.camSnap = true; });
await page.waitForTimeout(250); await page.keyboard.press('KeyF'); await page.waitForTimeout(350);
check(await ev(() => !!window.__NEON__.game.vehicles.current), 're-enter a parked car for race');
m0 = (await summary()).money;
pos = await ev(() => { const g = window.__NEON__.game; const e = g.events.spawn('race'); return e ? { x: e.x, z: e.z, id: e.id } : null; });
check(!!pos, 'street race event spawned');
if (pos) {
  await ev((p) => { const g = window.__NEON__.game, v = g.vehicles.current; v.pos.set(p.x, 0.03, p.z); v.vel.set(0, 0, 0); v.speed = 0; g.camSnap = true; }, pos);
  await page.waitForTimeout(500);
  let r = await ev((id) => { const g = window.__NEON__.game, e = g.events.active.find(e => e.id === id); return e ? { phase: e.phase, cps: e.cps?.length, rival: !!e.rival } : null; }, pos.id);
  check(r && r.phase === 'racing' && r.cps === 3 && r.rival, `race starts with 3 checkpoints and a rival (${JSON.stringify(r)})`);
  await shot('s10-race');
  for (let i = 0; i < 3; i++) {
    await ev((id) => { const g = window.__NEON__.game, e = g.events.active.find(e => e.id === id), v = g.vehicles.current; if (!e || !v) return; const c = e.cps[e.cpIndex]; v.pos.set(c.x, 0.03, c.z); v.vel.set(0, 0, 0); v.speed = 0; g.camSnap = true; }, pos.id);
    await page.waitForTimeout(380);
  }
  s = await summary(); check(s.money === m0 + 500, `street race win pays $500 (${m0}->${s.money})`);
}
// stop car at safehouse
await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current; if (v) { v.vel.set(0, 0, 0); v.speed = 0; } });
await page.waitForTimeout(300); await page.keyboard.press('KeyF'); await page.waitForTimeout(300);
// --- carjack ---
await ev(() => { const g = window.__NEON__.game; g.setWanted(0); g.player.invulnerable = 60; const v = g.vehicles.traffic.find(q => q.ai === 'traffic'); v.speed = 0; v.baseSpeed = 0; g.player.x = v.pos.x - 2.7; g.player.z = v.pos.z; g.player.vx = 0; g.player.vz = 0; g.camSnap = true; window.__jackV = v; });
await page.waitForTimeout(300); await page.keyboard.press('KeyF'); await page.waitForTimeout(600);
s = await summary(); const jack = await ev(() => { const g = window.__NEON__.game; return { current: g.vehicles.current?.id === window.__jackV?.id, wanted: g.wantedLevel, cj: g.stats.carjacks, victim: g.peds.peds.some(p => p.active && p.title === '被抢车主') }; });
check(jack.current && jack.wanted >= 1 && jack.cj >= 1, `F carjacks occupied traffic car, wanted rises (${JSON.stringify(jack)})`);
check(jack.victim, 'carjack victim pedestrian spawned');
await shot('s11-carjack');
// --- wasted & respawn ---
await ev(() => { const g = window.__NEON__.game; g.setWanted(0); g.player.invulnerable = 0; g.player.hurtCooldown = 0; g.player.health = 20; g.player.armor = 0; window.__m0 = g.money; g.damagePlayer(100, {}); });
await page.waitForTimeout(450);
s = await summary(); check(s.state === 'respawning', 'lethal damage enters respawning state');
await shot('s12-wasted');
await page.waitForTimeout(3600);
s = await summary(); check(s.state === 'playing' && s.hp === 100 && s.onFoot, `respawn restores player at safehouse (state=${s.state}, hp=${s.hp})`);
// --- pause/resume ---
await ev(() => { const g = window.__NEON__.game; g.player.invulnerable = 60; g.events.cooldown = 999; });
await page.waitForTimeout(250);
await ev(() => document.exitPointerLock()); await page.waitForTimeout(350);
check(await ev(() => window.__NEON__.game.state === 'paused'), 'losing pointer lock pauses the game');
await shot('s13-pause');
await page.click('#resume-btn'); await page.waitForTimeout(400);
check(await ev(() => window.__NEON__.game.state === 'playing'), 'resume button continues game');
console.log('FINAL', JSON.stringify(await summary()));
console.log('SAVE', await page.evaluate(() => localStorage.getItem('neon-harbor-save-v2')));
console.log(failures === 0 ? 'ALL CHECKS PASSED' : `${failures} CHECK(S) FAILED`);
if (logs.length) console.log('LOGS\n' + logs.slice(0, 30).join('\n')); else console.log('NO RUNTIME ERRORS');
await browser.close();
