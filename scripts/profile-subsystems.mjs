import { chromium } from 'playwright-core';
const url = process.argv[2] || 'http://127.0.0.1:5174/';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('pageerror', (e) => console.log('PAGEERR', e.message));
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 60000 });
await page.click('#start-btn'); await page.waitForTimeout(1000);
await page.evaluate(() => {
  const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.missions.offerDelay = 999; g.player.invulnerable = 60;
  window.__prof = { frames: 0, calls: 0, tris: 0 };
  const wrap = (obj, key, label) => { const orig = obj[key].bind(obj); g._profAcc = g._profAcc || {}; g._profN = g._profN || {}; g._profAcc[label] = 0; g._profN[label] = 0; obj[key] = (...args) => { const a = performance.now(); const r = orig(...args); g._profAcc[label] += performance.now() - a; g._profN[label]++; return r; }; };
  wrap(g.peds, 'update', 'peds'); wrap(g.vehicles, 'update', 'vehicles'); wrap(g.city, 'update', 'city'); wrap(g.ui, 'update', 'ui'); wrap(g.renderer, 'render', 'render'); wrap(g.events, 'update', 'events'); wrap(g.heist, 'update', 'heist'); wrap(g, '_updateCamera', 'camera'); wrap(g, '_updatePlayerVisual', 'pvisual');
  const orig = g.frame.bind(g); g.frame = (dt, el) => { const a = performance.now(); orig(dt, el); g._profAcc.frame = (g._profAcc.frame || 0) + performance.now() - a; g._profN.frame = (g._profN.frame || 0) + 1; };
  g._profAcc = {}; g._profN = {}; // reset after wrappers created
});
await page.waitForTimeout(3000);
let out = await page.evaluate(() => { const g = window.__NEON__.game; const r = {}; for (const k of Object.keys(g._profAcc)) r[k] = +(g._profAcc[k] / Math.max(1, g._profN[k])).toFixed(2); return { avgMs: r, frames: g._profN.frame, calls: g.renderer.info.render.calls, tris: g.renderer.info.render.triangles, pedsActive: g.peds.peds.filter(p => p.active).length, colliders: g.city.colliders.length, geoms: g.renderer.info.memory.geometries }; });
console.log('BASELINE', JSON.stringify(out));
// reset accumulators, instrument rAF for hit scene
await page.evaluate(() => { const g = window.__NEON__.game; g._profAcc = {}; g._profN = {}; for (const k of ['peds','vehicles','city','ui','render','events','heist','camera','pvisual','frame']) { g._profAcc[k] = 0; g._profN[k] = 0; } window.__dts = []; let last = performance.now(); window.__rafOn = true; (function tick(t) { window.__dts.push(t - last); last = t; if (window.__rafOn) requestAnimationFrame(tick); })(last);
  const v = g.vehicles.parked.find(q => q.name === 'COPPERHEAD V8'); g.player.x = v.pos.x - 2.6; g.player.z = v.pos.z; g.player.vx = 0; g.player.vz = 0; });
await page.waitForTimeout(220); await page.keyboard.press('KeyF'); await page.waitForTimeout(320);
await page.evaluate(() => { const g = window.__NEON__.game, v = g.vehicles.current; for (const other of g.vehicles.vehicles.slice()) if (other !== v) g.vehicles.remove(other); g.vehicles.targetTraffic = 0; g.vehicles.traffic.length = 0; g.vehicles.parked.length = 0; g.vehicles.police.length = 0; v.pos.set(-480, 0.03, 92); v.heading = 0; v.vel.set(0, 0, 0); v.speed = 0; g.camSnap = true; for (const p of g.peds.peds) if (p.active && !p.reserved) g.peds.deactivate(p); g.peds.targetCiv = 0; for (let i = 0; i < 7; i++) { const p = g.peds.spawnAt({ x: -480 + (i - 3) * 1.2, z: 114 + (i % 3) * 1.8, heading: 0, state: 'idle', idleTimer: 20, style: 'civ', role: 'civ', title: '测试路人' }); if (p) { p.edge = g.city.edges[0]; p.dir = 1; p.side = 1; p.along = 0; } } window.__dts.length = 0; for (const k of ['peds','vehicles','city','ui','render','events','heist','camera','pvisual','frame']) { g._profAcc[k] = 0; g._profN[k] = 0; } });
await page.waitForTimeout(250); await page.keyboard.down('KeyW'); await page.waitForTimeout(1800); await page.keyboard.up('KeyW'); await page.waitForTimeout(900);
out = await page.evaluate(() => { const g = window.__NEON__.game; const r = {}; for (const k of Object.keys(g._profAcc)) r[k] = +(g._profAcc[k] / Math.max(1, g._profN[k])).toFixed(2); const dts = window.__dts.slice(2).sort((a,b)=>a-b); return { avgMs: r, frames: g._profN.frame, calls: g.renderer.info.render.calls, tris: g.renderer.info.render.triangles, rAF: { med: +dts[Math.floor(dts.length*.5)].toFixed(1), p95: +dts[Math.floor(dts.length*.95)].toFixed(1), max: +dts[dts.length-1].toFixed(1) }, wanted: g.wantedLevel, police: g.vehicles.police.length, pedsActive: g.peds.peds.filter(p => p.active).length, fleeing: g.peds.peds.filter(p => p.active && p.state === 'flee').length, geoms: g.renderer.info.memory.geometries }; });
console.log('HIT_SCENE', JSON.stringify(out));
await browser.close();
