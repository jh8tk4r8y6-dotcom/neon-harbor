import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://127.0.0.1:5174/', { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 60000 });
const st = await page.evaluate(() => {
  const g = window.__NEON__.game, out = { instanced: [], meshByType: {}, signs: { uniqueMats: 0, total: 0 }, batches: [] };
  const tri = (geo) => (geo.index ? geo.index.count : geo.attributes.position.count) / 3;
  g.scene.traverse((o) => {
    if (o.isInstancedMesh) out.instanced.push({ tris_each: Math.round(tri(o.geometry)), count: o.count, totalTris: Math.round(tri(o.geometry) * o.count), mat: o.material.type, vc: !!o.material.vertexColors });
    else if (o.isMesh) { const k = o.geometry.type; out.meshByType[k] = (out.meshByType[k] || 0) + 1; }
  });
  out.instanced.sort((a, b) => b.totalTris - a.totalTris);
  const signMats = new Set(g.city.signMats.map(s => s.mat.uuid)); out.signs.uniqueMats = signMats.size; out.signs.total = g.city.signMats.length;
  out.peds = Object.fromEntries(Object.entries(g.peds.inst).map(([k, m]) => [k, Math.round(tri(m.geometry)) + ' tris x' + m.count]));
  out.pedsTotal = Object.values(g.peds.inst).reduce((s, m) => s + tri(m.geometry) * m.count, 0);
  out.colliders = g.city.colliders.length; out.buildings = g.city.buildings.length; out.trees = g.city.palms.length; out.lights = g.city.streetLights.length;
  // material key reuse: count visible body meshes impossible, inspect facade material cache
  const lab = g.city.lab; out.facadeMaterialCache = lab.materials.size;
  return out;
});
console.log(JSON.stringify(st, null, 1).slice(0, 6500));
await browser.close();
