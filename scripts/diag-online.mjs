import { chromium } from 'playwright-core';
const url = process.argv[2];
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const t0 = Date.now();
page.on('response', async (r) => { const u = r.url(); if (u.length > 180) console.log('RESP', ((Date.now()-t0)/1000).toFixed(1), r.status(), r.headers()['content-type'], r.headers()['content-length'], u.slice(0, 170)); else console.log('RESP', ((Date.now()-t0)/1000).toFixed(1), r.status(), r.headers()['content-type'], r.headers()['content-length'], u); });
page.on('requestfailed', (r) => console.log('REQFAIL', ((Date.now()-t0)/1000).toFixed(1), r.url().slice(0, 150), r.failure()?.errorText));
page.on('console', (m) => console.log('CONSOLE', ((Date.now()-t0)/1000).toFixed(1), m.type(), m.text().slice(0, 400)));
page.on('pageerror', (e) => console.log('PAGEERROR', e.message.slice(0, 500)));
try {
  await page.goto(url, { waitUntil: 'commit', timeout: 40000 });
  console.log('COMMIT', ((Date.now()-t0)/1000).toFixed(1));
} catch (e) { console.log('GOTO FAIL', e.message.slice(0, 300)); }
for (let i = 0; i < 6; i++) {
  await page.waitForTimeout(4000);
  try {
    const info = await page.evaluate(() => ({ url: location.href, title: document.title, hasGame: !!window.__NEON__, btn: document.getElementById('start-btn-label')?.textContent, fonts: document.fonts?.status, scripts: [...document.scripts].map(s => s.src), ready: document.readyState }));
    console.log('STATE', ((Date.now()-t0)/1000).toFixed(1), JSON.stringify(info));
    if (info.hasGame) break;
  } catch (e) { console.log('EVAL FAIL', e.message.slice(0, 300)); }
}
await browser.close();
