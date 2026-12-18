import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
mkdirSync('snapshots', { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const logs = [];
page.on('console', (m) => { if (m.type() === 'error') logs.push(`[error] ${m.text().slice(0, 800)}`); });
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}\n${e.stack?.split('\n').slice(0, 4).join('\n')}`));
let fails = 0; const check = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const ev = (fn, arg) => page.evaluate(fn, arg);
async function shot(name) {
  await ev(() => { const g = window.__NEON__.game; window.__of = g.frame; g.frame = () => {}; }); await page.waitForTimeout(80);
  await page.screenshot({ path: `snapshots/${name}.png`, timeout: 30000 });
  await ev(() => { const g = window.__NEON__.game; if (window.__of) g.frame = window.__of; }); console.log('shot', name);
}
await page.goto(process.env.TEST_URL || process.argv[2] || 'http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 45000 });
await ev(() => { localStorage.setItem('neon-harbor-save-v2', JSON.stringify({ version: 2, money: 2345, missionIndex: 2, storyDone: false, ammo: 90, armor: 70, stats: { carjacks: 2, kills: 3 } })); location.reload(); });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 45000 });
check(await ev(() => !document.getElementById('continue-btn').classList.contains('hidden')), 'continue button visible when a save exists');
await page.click('#continue-btn'); await page.waitForTimeout(1000);
let s = await ev(() => { const g = window.__NEON__.game; return { state: g.state, money: g.money, ammo: g.ammo, armor: g.player.armor, mi: g.missions.index, done: g.missions.storyDone, started: g.audio.started, ctx: g.audio.ctx?.state, cj: g.stats.carjacks }; });
check(s.state === 'playing' && s.money === 2345 && s.ammo === 90 && s.armor === 70 && s.mi === 2 && !s.done, `continue restores saved progress (${JSON.stringify(s)})`);
check(s.started && s.ctx === 'running', 'procedural audio context is running');
await ev(() => { const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.player.invulnerable = 60; const v = g.vehicles.parked.find(q => q.ai === 'parked'); g.player.x = v.pos.x - 2.7; g.player.z = v.pos.z; g.player.vx = 0; g.player.vz = 0; g.camSnap = true; });
await page.waitForTimeout(300); await page.keyboard.press('KeyF'); await page.waitForTimeout(350);
check(await ev(() => !!window.__NEON__.game.vehicles.current), 'enter car before driving test');
// open road southbound
await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current; v.pos.set(-483.4, 0.03, 105); v.heading = 0; v.vel.set(0, 0, 0); v.speed = 0; g.camSnap = true; });
await page.waitForTimeout(350);
let p0 = await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current, p = g.player; return { x: v.pos.x, z: v.pos.z, h: v.heading, sp: v.speed }; });
await page.keyboard.down('KeyW'); await page.waitForTimeout(1000);
let p1 = await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current, p = g.player; return { x: v.pos.x, z: v.pos.z, h: v.heading, sp: v.speed, onRoad: v.pos.x, px: p.x, pz: p.z }; });
check(Math.hypot(p1.x - p0.x, p1.z - p0.z) > 6 && p1.sp > 8, `W accelerates the car (dist=${Math.hypot(p1.x - p0.x, p1.z - p0.z).toFixed(1)}m, speed=${p1.sp.toFixed(1)}m/s)`);
await shot('d1-driving');
await page.keyboard.down('KeyA'); await page.waitForTimeout(550); await page.keyboard.up('KeyA');
let p2 = await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current; return { h: v.heading, sp: v.speed, x: v.pos.x, z: v.pos.z }; });
check(p2.h > p1.h + 0.25, `A turns left while moving (heading ${p1.h.toFixed(2)} -> ${p2.h.toFixed(2)})`);
await page.keyboard.down('Space'); await page.waitForTimeout(420); await page.keyboard.up('Space'); await page.keyboard.up('KeyW');
let p3 = await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current; return { sp: v.speed, hp: v.hp, hud: document.getElementById('speed-num').textContent }; });
check(p3.sp < p2.sp - 2, `Space handbrake slows the car (${p2.sp.toFixed(1)} -> ${p3.sp.toFixed(1)} m/s; HUD ${p3.hud})`);
await page.keyboard.down('KeyS'); await page.waitForTimeout(1900); await page.keyboard.up('KeyS');
let p4 = await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current; return { sp: v.speed }; });
check(p4.sp < -1.5, `S reverses after stopping (speed ${p4.sp.toFixed(1)} m/s)`);
// drive along actual road for a bit with steering for a scenic screenshot
await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current; v.pos.set(-483.4, 0.03, 110); v.heading = 0; v.vel.set(0, 0, 0); v.speed = 0; g.camSnap = true; });
await page.keyboard.down('KeyW'); await page.waitForTimeout(1300); await page.keyboard.up('KeyW'); await page.waitForTimeout(120);
await shot('d2-road');
// toggle mute & radio via keys
const before = await ev(() => ({ st: window.__NEON__.audio.station, muted: window.__NEON__.audio.muted }));
await page.keyboard.press('KeyR'); await page.keyboard.press('KeyM'); await page.waitForTimeout(200);
const after = await ev(() => ({ st: window.__NEON__.audio.station, muted: window.__NEON__.audio.muted, radio: document.getElementById('radio-name').textContent }));
check(after.st !== before.st && after.radio.startsWith('WAVE'), `R changes radio (${before.st} -> ${after.st}, HUD=${after.radio})`);
check(after.muted === true, 'M mutes audio');
await page.keyboard.press('KeyM');
console.log(fails === 0 ? 'ALL CHECKS PASSED' : `${fails} CHECK(S) FAILED`);
if (logs.length) console.log('LOGS\n' + logs.slice(0, 15).join('\n')); else console.log('NO RUNTIME ERRORS');
await browser.close();
