import { chromium } from 'playwright-core';
const url = 'http://127.0.0.1:5174/';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
async function scenario(name, patchFn) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 60000 });
  await page.click('#start-btn'); await page.waitForTimeout(900);
  await page.evaluate(patchFn);
  await page.evaluate(() => {
    const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.missions.offerDelay = 999;
    for (const p of g.peds.peds) if (p.active && p.style === 'civ' && !p.reserved) g.peds.deactivate(p); g.peds.targetCiv = 0;
    const v = g.vehicles.parked.find(q => q.name === 'COPPERHEAD V8'); g.player.x = v.pos.x - 2.6; g.player.z = v.pos.z; g.player.vx = 0; g.player.vz = 0;
  });
  await page.waitForTimeout(250); await page.keyboard.press('KeyF'); await page.waitForTimeout(300);
  await page.evaluate(() => {
    const g = window.__NEON__.game, v = g.vehicles.current;
    for (const o of g.vehicles.vehicles.slice()) if (o !== v) g.vehicles.remove(o);
    g.vehicles.targetTraffic = 0; g.vehicles.parked.length = 0; g.vehicles.police.length = 0;
    v.pos.set(-480, 0.03, 92); v.heading = 0; v.vel.set(0, 0, 0); v.speed = 0; g.camSnap = true; g.player.invulnerable = 60;
    window.__testPeds = [];
    for (const [dx, z] of [[0, 114.3], [0.1, 117.5], [-0.1, 120.5]]) { const p = g.peds.spawnAt({ x: -480 + dx, z, heading: 0, state: 'idle', idleTimer: 20, style: 'civ' }); if (p) { p.edge = g.city.edges[0]; p.dir = 1; p.side = 1; p.along = 0; window.__testPeds.push(p.idx); } }
    window.__dts = []; window.__hitAt = -1; window.__frames = 0; let last = performance.now();
    (function tick(t) { window.__dts.push(t - last); last = t; window.__frames++; if (window.__hitAt < 0 && g.peds.peds.some(p => p.active && p.title === '' && p.state === 'down' && Math.hypot(p.x + 480, p.z - 114) < 15)) window.__hitAt = window.__frames; requestAnimationFrame(tick); })(last);
    g.wantedLevel = 0; g.heat = 0;
  });
  await page.waitForTimeout(200); await page.keyboard.down('KeyW'); await page.waitForTimeout(2100); await page.keyboard.up('KeyW'); await page.waitForTimeout(1200);
  const r = await page.evaluate(() => { const d = window.__dts.slice(4); const s = [...d].sort((a,b)=>a-b); const q = p => +s[Math.min(s.length-1, Math.floor(s.length*p))].toFixed(1); const top = d.map((v,i)=>({i,v:+v.toFixed(1)})).sort((a,b)=>b.v-a.v).slice(0,4); const g=window.__NEON__.game; return { n: d.length, med:q(.5), p95:q(.95), max:q(1), top, hitAt: window.__hitAt, wanted:g.wantedLevel, toasts:document.querySelectorAll('#toasts .toast').length }; });
  console.log(name, JSON.stringify(r));
  await page.close();
}
await scenario('normal', () => {});
await scenario('no_toast', () => { window.__NEON__.game.ui.toast = () => {}; });
await scenario('no_police', () => { const g = window.__NEON__.game; g.vehicles.spawnPolice = () => {}; });
await scenario('no_toast_no_police', () => { const g = window.__NEON__.game; g.ui.toast = () => {}; g.vehicles.spawnPolice = () => {}; });
await browser.close();
