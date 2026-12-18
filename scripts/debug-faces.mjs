import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('pageerror', (e) => console.log('ERR', e.message));
await page.goto('http://127.0.0.1:5174/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 60000 });
await page.click('#start-btn'); await page.waitForTimeout(900);
const info = await page.evaluate(() => {
  const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.missions.offerDelay = 999; g.player.invulnerable = 60;
  for (const p of g.peds.peds) if (p.active && p.style === 'civ' && !p.reserved) g.peds.deactivate(p); g.peds.targetCiv = 0;
  g.player.x = -462; g.player.z = 216.5; g.player.vx = 0; g.player.vz = 0; g.player.heading = Math.PI / 2; g.camYaw = -Math.PI / 2; g.camPitch = 0; g.camSnap = true;
  const p = g.peds.spawnAt({ x: -460.2, z: 216.5, heading: -Math.PI / 2, state: 'idle', idleTimer: 30, style: 'civ', role: 'civilian', title: '特写路人', colors: { skin: 0xf1c6a4, hair: 0x2a1c1f, shirt: 0xff6b9b, pants: 0x293b5d } });
  p.edge = g.city.edges[0]; p.dir = 1; p.side = 1; p.along = 0; window.__p = p;
  g.firstPerson = true;
  return { idx: p.idx, heading: p.heading, pRoot: g.pRoot.visible };
});
await page.waitForTimeout(500);
const dbg = await page.evaluate(() => {
  const g = window.__NEON__.game, p = window.__p, inst = g.peds.inst; const { Matrix4, Vector3 } = { Matrix4: Object.getPrototypeOf(inst.head.matrix).constructor, Vector3: g.camera.position.constructor };
  const hm = new Matrix4(), fm = new Matrix4(); inst.head.getMatrixAt(p.idx, hm); inst.faceFront.getMatrixAt(p.idx, fm);
  const hp = new Vector3(), fp = new Vector3(); hp.setFromMatrixPosition(hm); fp.setFromMatrixPosition(fm);
  const ff = inst.faceFront; const pos = ff.geometry.attributes.position; let zmin = 9, zmax = -9; for (let i = 1; i < pos.array.length; i += 3) { zmin = Math.min(zmin, pos.array[i]); zmax = Math.max(zmax, pos.array[i]); }
  // sample geometry position x/y/z range
  return { ped: { x: p.x, z: p.z, heading: p.heading, state: p.state, idx: p.idx }, headPos: hp.toArray().map(n => +n.toFixed(3)), facePos: fp.toArray().map(n => +n.toFixed(3)), faceCount: ff.count, visible: ff.visible, matVisible: ff.material.visible, geoZ: [zmin, zmax], geoAttrs: Object.keys(pos ? ff.geometry.attributes : {}), hasColor: !!ff.geometry.attributes.color, colorItemSize: ff.geometry.attributes.color?.itemSize, index: ff.geometry.index?.count, drawRange: ff.geometry.drawRange, camera: g.camera.position.toArray().map(n => +n.toFixed(2)), camDir: g.camera.getWorldDirection(new Vector3()).toArray().map(n => +n.toFixed(2)), fp: g.firstPerson };
});
console.log(JSON.stringify(dbg, null, 1));
await page.evaluate(() => { const g = window.__NEON__.game; window.__of = g.frame; g.frame = () => {}; }); await page.waitForTimeout(100);
await page.screenshot({ path: 'snapshots/v2/debug-faces.png' });
await page.evaluate(() => { const g = window.__NEON__.game; g.frame = window.__of; g.peds.inst.faceFront.geometry.translate(0, 0, 0.08); });
await page.waitForTimeout(400);
await page.evaluate(() => { const g = window.__NEON__.game; window.__of = g.frame; g.frame = () => {}; }); await page.waitForTimeout(100);
await page.screenshot({ path: 'snapshots/v2/debug-faces-shift.png' });
await browser.close();
