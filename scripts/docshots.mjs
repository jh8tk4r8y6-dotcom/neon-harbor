import { chromium } from 'playwright-core';
import { mkdirSync, copyFileSync } from 'node:fs';
const url = process.argv[2] || 'http://127.0.0.1:4173/';
mkdirSync('docs', { recursive: true });
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const logs = [];
page.on('pageerror', (e) => logs.push(e.message));
async function ev(fn, arg) { return page.evaluate(fn, arg); }
async function shot(name) {
  await ev(() => { const g = window.__NEON__.game; window.__of = g.frame; g.frame = () => {}; }); await page.waitForTimeout(100);
  await page.screenshot({ path: `docs/${name}.png`, timeout: 30000 });
  await ev(() => { const g = window.__NEON__.game; if (window.__of) g.frame = window.__of; }); console.log('saved', name);
}
await page.goto(url, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 45000 });
await page.waitForTimeout(2200);
await shot('preview-title');
await page.click('#start-btn');
await page.waitForTimeout(1000);
await ev(() => { const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.missions.offerDelay = 999; g.player.invulnerable = 60; });
await shot('preview-street');
// clean driving shot
await ev(() => { const g = window.__NEON__.game; g.peds.targetCiv = 0; for (const p of g.peds.peds) if (p.active && p.style === 'civ') g.peds.deactivate(p); g.player.x = -455; g.player.z = 221; g.player.vx = 0; g.player.vz = 0; g.camSnap = true; });
await page.waitForTimeout(350); await page.keyboard.press('KeyF'); await page.waitForTimeout(450);
await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current; v.pos.set(-483.5, 0.03, 96); v.heading = 0; v.vel.set(0, 0, 0); v.speed = 0; g.camSnap = true; });
await page.waitForTimeout(300); await page.keyboard.down('KeyW'); await page.waitForTimeout(1350); await page.keyboard.up('KeyW'); await page.waitForTimeout(80);
await shot('preview-driving');
await ev(() => { window.__NEON__.ui.missionComplete({ title: '霓虹清算', en: 'LAST CALL', reward: 1500, time: 127, index: 3, total: 3 }); });
await page.waitForTimeout(550);
await shot('preview-mission');
console.log(logs.length ? 'ERRORS: ' + logs.join(' | ') : 'NO RUNTIME ERRORS');
await browser.close();
