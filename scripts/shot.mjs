import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const url = process.argv[2] || 'http://127.0.0.1:4173/';
const mode = process.argv[3] || 'title';
const out = process.argv[4] || `snapshots/${mode}.png`;
mkdirSync('snapshots', { recursive: true });
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const logs = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logs.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}\n${e.stack?.split('\n').slice(0, 4).join('\n')}`));
const t0 = Date.now();
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
try { await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 45000 }); } catch (e) { logs.push('[wait] timeout waiting for game ready'); }
console.log('ready in ms', Date.now() - t0);
if (mode === 'title') {
  await page.waitForTimeout(1700);
  await page.evaluate(() => { if (window.__NEON__?.game) window.__NEON__.game.frame = () => {}; });
  await page.waitForTimeout(150);
  await page.screenshot({ path: out });
} else if (mode === 'start') {
  await page.click('#start-btn');
  await page.waitForTimeout(2500);
  await page.evaluate(() => { if (window.__NEON__?.game) window.__NEON__.game.frame = () => {}; });
  await page.waitForTimeout(150);
  await page.screenshot({ path: out });
}
const info = await page.evaluate(() => {
  const n = window.__NEON__; if (!n) return null;
  const g = n.game;
  return {
    state: g.state, money: g.money, wanted: g.wantedLevel, peds: g.peds.peds.filter(p => p.active).length, traffic: g.vehicles.traffic.length,
    vehicles: g.vehicles.vehicles.length, pos: g.getPlayerPos(), calls: g.renderer.info.render.calls, tris: g.renderer.info.render.triangles,
    geoms: g.renderer.info.memory.geometries, textures: g.renderer.info.memory.textures,
    qualityLevel: g.qualityLevel, pointerLocked: g.pointerLocked, pointerLockFailed: g.pointerLockFailed,
    player: { x: g.player.x, z: g.player.z, health: g.player.health, armor: g.player.armor, onFoot: g.player.onFoot },
    mission: g.missions.index, offer: g.missions.offering, events: g.events.active.map(ev => ev.type),
  };
});
console.log(JSON.stringify(info, null, 2));
if (logs.length) console.log('--- LOGS ---\n' + logs.slice(0, 30).join('\n'));
await browser.close();
