import { chromium } from 'playwright-core';
const args = process.argv[2] === 'gpu' ? ['--ignore-gpu-blocklist', '--no-sandbox'] : ['--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--no-sandbox', '--disable-dev-shm-usage'];
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('pageerror', (e) => console.log('PAGEERROR', e.message.slice(0, 300)));
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 45000 });
const res = await page.evaluate(async () => {
  const g = window.__NEON__.game, gl = g.renderer.getContext();
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'n/a';
  // measure frame-to-frame dt for 12 frames, limited wait
  const dts = []; let prev = performance.now();
  await new Promise((resolve) => { let n = 0; function tick(t) { dts.push(Math.round(t - prev)); prev = t; if (++n >= 8) resolve(); else requestAnimationFrame(tick); } requestAnimationFrame(tick); });
  g.renderer.info.autoReset = false; g.renderer.info.reset(); g.renderer.render(g.scene, g.camera); const calls = g.renderer.info.render.calls, tris = g.renderer.info.render.triangles; g.renderer.info.autoReset = true;
  return { renderer, dts, calls, tris, geometries: g.renderer.info.memory.geometries, textures: g.renderer.info.memory.textures, buildings: g.city.buildings.length, signs: g.city.signMats.length };
});
console.log(JSON.stringify(res, null, 2));
await browser.close();
