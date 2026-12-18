import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
mkdirSync('snapshots/v2', { recursive: true });
const url = process.argv[2] || 'http://127.0.0.1:5174/';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
page.on('pageerror', (e) => errs.push(e.message + '\n' + e.stack?.split('\n').slice(0, 4).join('\n')));
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 800)); });
let fails = 0; const check = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const ev = (fn, arg) => page.evaluate(fn, arg);
async function shot(name) { await ev(() => { const g = window.__NEON__.game; window.__of = g.frame; g.frame = () => {}; }); await page.waitForTimeout(100); await page.screenshot({ path: `snapshots/v2/${name}.png`, timeout: 30000 }); await ev(() => { const g = window.__NEON__.game; g.frame = window.__of; }); console.log('shot', name); }
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 60000 });
await page.click('#start-btn'); await page.waitForTimeout(900);
await ev(() => { const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.missions.offerDelay = 999; g.player.invulnerable = 999; g.player.x = -462; g.player.z = 216.5; g.player.vx = 0; g.player.vz = 0; g.player.heading = Math.PI / 2; g.camYaw = -Math.PI / 2; g.camPitch = 0.0; g.camSnap = true; for (const p of g.peds.peds) if (p.active && p.style === 'civ' && !p.reserved) g.peds.deactivate(p); g.peds.targetCiv = 0; });
// four pedestrians right in front of the player, facing the camera
const faces = await ev(() => {
  const g = window.__NEON__.game, out = [];
  const specs = [
    { x: -460.8, z: 215.82, style: 'civ', colors: { skin: 0xf1c6a4, hair: 0x2a1c1f, shirt: 0xff6b9b, pants: 0x293b5d } },
    { x: -460.8, z: 217.18, style: 'civ', colors: { skin: 0x9d6747, hair: 0x191417, shirt: 0x36c8c2, pants: 0xe9e1d7 } },
  ];
  for (const s of specs) { const p = g.peds.spawnAt({ x: s.x, z: s.z, heading: -Math.PI / 2, state: 'idle', idleTimer: 20, style: s.style, role: 'civilian', colors: s.colors, title: '特写路人' }); if (p) { p.edge = g.city.edges[0]; p.dir = 1; p.side = 1; p.along = 0; out.push(p.idx); } }
  return out;
});
await page.keyboard.press('KeyV'); await page.waitForTimeout(200);
await page.waitForTimeout(350);
const fixture = await ev(() => ({ fp: window.__NEON__.game.firstPerson, fov: +window.__NEON__.game.camera.fov.toFixed(1), active: window.__NEON__.game.peds.peds.filter(p => p.active).length }));
const facedbg = await ev(() => { const g = window.__NEON__.game; return g.peds.peds.filter(p => p.active && p.title === '特写路人').map(p => ({ h: +p.heading.toFixed(2), st: p.state, idx: p.idx, x: +p.x.toFixed(1), z: +p.z.toFixed(1), camYaw: +g.camYaw.toFixed(2), cam: g.camera.position.toArray().map(n => +n.toFixed(1)) })); });
console.log('FACEDBG', JSON.stringify(facedbg));
check(fixture.fp, `first-person faces close-up staged (${faces.length} peds, fov ${fixture.fov})`);
await shot('20-faces-closeup');
await page.keyboard.press('KeyV'); await page.waitForTimeout(200);
// Reset face actors & move to isolated collision scene
await ev(() => { const g = window.__NEON__.game; for (const p of g.peds.peds) if (p.active && p.title === '特写路人') g.peds.deactivate(p); const v = g.vehicles.parked.find(q => q.name === 'COPPERHEAD V8'); g.player.x = v.pos.x - 2.6; g.player.z = v.pos.z; g.player.vx = 0; g.player.vz = 0; g.camSnap = true; });
await page.waitForTimeout(250); await page.keyboard.press('KeyF'); await page.waitForTimeout(350);
check(await ev(() => !!window.__NEON__.game.vehicles.current), 'entered the Copperhead for collision test');
await ev(() => {
  const g = window.__NEON__.game, v = g.vehicles.current;
  for (const o of g.vehicles.vehicles.slice()) if (o !== v) g.vehicles.remove(o);
  g.vehicles.targetTraffic = 0; g.vehicles.traffic.length = 0; g.vehicles.parked.length = 0; g.vehicles.police.length = 0;
  v.pos.set(-480, 0.03, 92); v.heading = 0; v.vel.set(0, 0, 0); v.speed = 0; g.camSnap = true;
  for (const p of g.peds.peds) if (p.active && !p.reserved) g.peds.deactivate(p); g.peds.targetCiv = 0;
  window.__testPeds = [];
  const specs = [[0, 114.2, '受害人'], [-2.1, 111, '目击A'], [2.0, 112.5, '目击B'], [-2.2, 116.5, '目击C'], [2.1, 117.6, '目击D'], [-1.8, 119.5, '目击E'], [1.9, 119.8, '目击F']];
  for (const [dx, z, name] of specs) {
    const p = g.peds.spawnAt({ x: -480 + dx, z, heading: 0, state: 'idle', idleTimer: 30, style: 'civ', role: 'civ', title: '目击测试' });
    if (p) { p.edge = g.city.edges[0]; p.dir = 1; p.side = 1; p.along = 0; p.testName = name; window.__testPeds.push(p.idx); }
  }
  window.__dts = []; let last = performance.now(); window.__rafOn = true; (function tick(t) { window.__dts.push(t - last); last = t; if (window.__rafOn) requestAnimationFrame(tick); })(last);
  g.wantedLevel = 0; g.heat = 0;
});
await page.waitForTimeout(250);
await page.keyboard.down('KeyW');
let hit = false;
for (let i = 0; i < 55; i++) {
  await page.waitForTimeout(65);
  hit = await ev(() => window.__NEON__.game.peds.peds.some(p => p.active && p.title === '目击测试' && (p.state === 'down' || p.state === 'dead')));
  if (hit) break;
}
await page.keyboard.up('KeyW');
check(hit, 'real W drive collides with the pedestrian');
const states1 = await ev(() => { const g = window.__NEON__.game; return g.peds.peds.filter(p => p.active && p.testName).map(p => ({ name: p.testName, state: p.state, hp: Math.round(p.hp), x: p.x, z: p.z })); });
await page.waitForTimeout(700);
const states2 = await ev(() => { const g = window.__NEON__.game; return g.peds.peds.filter(p => p.active && p.testName).map(p => ({ name: p.testName, state: p.state, hp: Math.round(p.hp), x: p.x, z: p.z })); });
const witnesses = states2.filter(p => p.name !== '受害人');
const moved = witnesses.map(w => { const a = states1.find(q => q.name === w.name); return a ? Math.hypot(w.x - a.x, w.z - a.z) : 0; });
const fleeCount = witnesses.filter(w => w.state === 'flee').length;
check(fleeCount >= 5, `witnesses who saw the hit are fleeing (${fleeCount}/${witnesses.length} in flee state)`);
check(moved.filter(d => d > 1.2).length >= 5, `witnesses actually run away (moved ${moved.map(d => d.toFixed(1)).join(', ')} m in 0.7s)`);
const crime = await ev(() => { const g = window.__NEON__.game; return { wanted: g.wantedLevel, police: g.vehicles.police.length, pool: g.vehicles.policePool.length, pending: g.pendingCrime, toasts: document.querySelectorAll('#toasts .toast').length, quality: g.qualityLevel }; });
check(crime.wanted >= 1 && crime.police >= 1, `crime consequences apply without blocking hit frame (${JSON.stringify(crime)})`);
await shot('21-witness-escape');
const perf = await ev(() => { const d = window.__dts.slice(2).sort((a, b) => a - b); const q = (p) => +d[Math.min(d.length - 1, Math.floor(d.length * p))].toFixed(1); window.__rafOn = false; return { frames: d.length, median: q(.5), p95: q(.95), max: q(1) }; });
console.log('PERF', JSON.stringify(perf));
check(perf.median <= 40 && perf.p95 <= 80, `collision scene keeps playable frame timing (median ${perf.median}ms, p95 ${perf.p95}ms, max ${perf.max}ms)`);
console.log(fails === 0 ? 'WITNESS/FACE TESTS PASSED' : `${fails} WITNESS/FACE CHECKS FAILED`);
if (errs.length) console.log('ERRORS\n' + errs.slice(0, 12).join('\n')); else console.log('NO ERRORS');
await browser.close();
