import { chromium } from 'playwright-core';
const url = process.argv[2] || 'http://127.0.0.1:5174/';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
page.on('pageerror', (e) => errs.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 400)); });
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 60000 });
await page.click('#start-btn'); await page.waitForTimeout(900);
await page.evaluate(() => {
  const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.missions.offerDelay = 999; g.player.invulnerable = 60;
  // instrument rAF intervals and game.frame CPU time
  window.__dts = []; let last = performance.now(); window.__rafOn = true;
  (function tick(t) { window.__dts.push(t - last); last = t; if (window.__rafOn) requestAnimationFrame(tick); })(last);
  const orig = g.frame.bind(g); g._perf = { cpu: [], dt: [] };
  g.frame = (dt, el) => { const a = performance.now(); orig(dt, el); g._perf.cpu.push(performance.now() - a); g._perf.dt.push(dt); };
  // enter hero car
  const v = g.vehicles.parked.find(q => q.name === 'COPPERHEAD V8');
  g.player.x = v.pos.x - 2.6; g.player.z = v.pos.z; g.player.vx = 0; g.player.vz = 0;
  window.__carV = v;
});
await page.waitForTimeout(250); await page.keyboard.press('KeyF'); await page.waitForTimeout(350);
const setup = await page.evaluate(() => {
  const g = window.__NEON__.game, v = g.vehicles.current;
  for (const other of g.vehicles.vehicles.slice()) if (other !== v) g.vehicles.remove(other);
  g.vehicles.targetTraffic = 0; g.vehicles.traffic.length = 0; g.vehicles.parked.length = 0; g.vehicles.police.length = 0;
  v.pos.set(-480, 0.03, 92); v.heading = 0; v.vel.set(0, 0, 0); v.speed = 0; g.camSnap = true;
  // clear other ambient peds, then place 7 test witnesses in front of the car
  for (const p of g.peds.peds) if (p.active && p.style === 'civ') g.peds.deactivate(p);
  g.peds.targetCiv = 0;
  const out = [];
  for (let i = 0; i < 7; i++) {
    const p = g.peds.spawnAt({ x: -480 + (i - 3) * 1.2, z: 114 + (i % 3) * 1.8, heading: 0, state: 'idle', idleTimer: 20, style: 'civ', role: 'civ', title: '测试路人' });
    if (p) { p.edge = g.city.edges[0]; p.dir = 1; p.side = 1; p.along = 0; out.push(p.idx); }
  }
  g.vehicles.targetTraffic = 8; for (const tv of g.vehicles.traffic.slice(8)) g.vehicles.remove(tv);
  window.__dts.length = 0; g._perf.cpu.length = 0; g._perf.dt.length = 0;
  return { peds: out, car: v.name };
});
await page.waitForTimeout(400);
await page.evaluate(() => { window.__dts.length = 0; window.__NEON__.game._perf.cpu.length = 0; window.__NEON__.game._perf.dt.length = 0; });
await page.keyboard.down('KeyW');
await page.waitForTimeout(1800);
await page.keyboard.up('KeyW');
await page.waitForTimeout(1200);
const res = await page.evaluate(() => {
  const g = window.__NEON__.game, v = g.vehicles.current;
  const dts = window.__dts.slice(2); const cpu = g._perf.cpu;
  const sorted = dts.slice().sort((a, b) => a - b); const sc = cpu.slice().sort((a, b) => a - b);
  const q = (a, p) => a.length ? +a[Math.min(a.length - 1, Math.floor(a.length * p))].toFixed(1) : null;
  const states = g.peds.peds.filter(p => p.active).map(p => ({ title: p.title, state: p.state, hp: p.hp }));
  return {
    frames: dts.length, rAF_ms: { median: q(sorted, .5), p95: q(sorted, .95), max: q(sorted, 1) }, cpu_ms: { median: q(sc, .5), p95: q(sc, .95), max: q(sc, 1) },
    topSpikes: dts.map((d, i) => ({ i, rAF: +d.toFixed(1), cpu: cpu[i] != null ? +cpu[i].toFixed(1) : null })).sort((a, b) => b.rAF - a.rAF).slice(0, 8),
    topCpu: cpu.map((d, i) => ({ i, cpu: +d.toFixed(1), rAF: dts[i] != null ? +dts[i].toFixed(1) : null })).sort((a, b) => b.cpu - a.cpu).slice(0, 8),
    car: { z: +v.pos.z.toFixed(1), speed: +v.speed.toFixed(1), hp: v.hp }, wanted: g.wantedLevel, police: g.vehicles.police.length, toasts: document.querySelectorAll('#toasts .toast').length,
    peds: states, quality: g.qualityLevel, traffic: g.vehicles.traffic.length, targetTraffic: g.vehicles.targetTraffic, calls: g.renderer.info.render.calls,
    crimes: g.wantedLevel, timePlayed: +g.stats.timePlayed.toFixed(1),
  };
});
console.log(JSON.stringify(res, null, 1));
if (errs.length) console.log('ERRORS', errs.slice(0, 10)); else console.log('NO ERRORS');
await browser.close();
