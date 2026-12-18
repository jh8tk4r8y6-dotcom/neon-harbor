import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
const url = process.argv[2] || 'https://jh8tk4r8y6-dotcom.github.io/neon-harbor/';
const outDir = process.argv[3] || 'snapshots/online';
mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [], failedReq = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 600)); });
page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message.slice(0, 600)));
page.on('requestfailed', (r) => failedReq.push(r.url() + ' :: ' + r.failure()?.errorText));
page.on('response', (r) => { if (r.status() >= 400) failedReq.push(r.status() + ' ' + r.url()); });
async function ev(fn, arg) { return page.evaluate(fn, arg); }
async function shot(name) {
  await ev(() => { const g = window.__NEON__.game; window.__of = g.frame; g.frame = () => {}; }); await page.waitForTimeout(80);
  await page.screenshot({ path: `${outDir}/${name}.png`, timeout: 30000 });
  await ev(() => { const g = window.__NEON__.game; if (window.__of) g.frame = window.__of; });
  console.log('shot', name);
}
const t0 = Date.now();
await page.goto(url, { waitUntil: 'commit', timeout: 150000 });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 150000 });
console.log('readyMs', Date.now() - t0);
const assetInfo = await ev(() => ({ protocol: location.protocol, origin: location.origin, href: location.href, scripts: [...document.scripts].map(s => s.src), fonts: [...document.fonts].map(f => f.family + ':' + f.status), title: document.title }));
console.log('ASSETS', JSON.stringify(assetInfo));
await page.waitForTimeout(1600);
await shot('online-title');
await page.click('#start-btn');
await page.waitForTimeout(1400);
let s = await ev(() => { const g = window.__NEON__.game; return { state: g.state, peds: g.peds.peds.filter(p => p.active).length, traffic: g.vehicles.traffic.length, vehicles: g.vehicles.vehicles.length, calls: g.renderer.info.render.calls, pointerLocked: g.pointerLocked, audio: g.audio.started, canvas: [g.renderer.domElement.width, g.renderer.domElement.height] }; });
console.log('STARTED', JSON.stringify(s));
await shot('online-start');
// enter hero car and wait for phone, accept mission
await ev(() => { const g = window.__NEON__.game; g.player.x = -455; g.player.z = 221; g.player.vx = 0; g.player.vz = 0; g.camSnap = true; });
await page.waitForTimeout(300); await page.keyboard.press('KeyF'); await page.waitForTimeout(400);
console.log('ENTER', await ev(() => ({ car: window.__NEON__.game.vehicles.current?.name, onFoot: window.__NEON__.game.player.onFoot })));
await page.waitForFunction(() => window.__NEON__.game.missions.offering, null, { timeout: 10000 });
await page.keyboard.press('KeyT'); await page.waitForTimeout(500);
console.log('MISSION', await ev(() => ({ active: window.__NEON__.game.missions.active?.def.title, step: window.__NEON__.game.missions.active?.step })));
// drive W briefly and capture online driving
await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current; v.pos.set(-483.5, 0.03, 96); v.heading = 0; v.vel.set(0, 0, 0); v.speed = 0; v.hp = 100; g.camSnap = true; g.player.invulnerable = 60; g.events.reset(); g.events.cooldown = 999; });
await page.waitForTimeout(300); await page.keyboard.down('KeyW'); await page.waitForTimeout(1000);
await shot('online-driving'); await page.keyboard.up('KeyW');
console.log('DRIVE', await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current; return { speedKmh: Math.round(Math.abs(v.speed) * 3.6), x: +v.pos.x.toFixed(1), z: +v.pos.z.toFixed(1), wanted: g.wantedLevel }; }));
console.log('FAILED_REQUESTS', failedReq.length, failedReq.slice(0, 6).join('\n'));
console.log('ERRORS', errors.length, errors.slice(0, 8).join('\n'));
console.log((errors.length === 0 && failedReq.length === 0 && s.state === 'playing') ? 'ONLINE VERIFICATION PASSED' : 'ONLINE VERIFICATION HAD ISSUES');
await browser.close();
