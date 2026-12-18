import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
mkdirSync('docs', { recursive: true });
const url = process.argv[2] || 'http://127.0.0.1:5174/';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errs = [];
page.on('pageerror', (e) => errs.push(e.message));
async function ev(fn, arg) { return page.evaluate(fn, arg); }
async function shot(name, clean = false) {
  await ev((clean) => { const g = window.__NEON__.game; window.__of = g.frame; g.frame = () => {}; if (clean) { document.getElementById('toasts').innerHTML = ''; document.getElementById('banner').classList.remove('show'); } }, clean);
  await page.waitForTimeout(120);
  await page.screenshot({ path: `docs/${name}.png`, timeout: 30000 });
  await ev(() => { const g = window.__NEON__.game; if (window.__of) g.frame = window.__of; }); console.log('saved', name);
}
async function quiet() { await ev(() => { const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.missions.offerDelay = 999; g.player.invulnerable = 999; }); }
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 60000 });
await page.waitForTimeout(2300);
await shot('preview-title');
await page.click('#start-btn'); await page.waitForTimeout(1000); await quiet();
await page.waitForTimeout(600); await shot('preview-street');
// --- scenic third-person driving on a downtown street ---
await ev(() => { const g = window.__NEON__.game; const v = g.vehicles.parked.find(q => q.name === 'COPPERHEAD V8'); g.player.x = v.pos.x - 2.6; g.player.z = v.pos.z; g.player.vx = 0; g.player.vz = 0; g.camSnap = true; });
await page.waitForTimeout(250); await page.keyboard.press('KeyF'); await page.waitForTimeout(350);
await ev(() => { const g = window.__NEON__.game, v = g.vehicles.current; g.camYaw = Math.PI; for (const o of g.vehicles.vehicles.slice()) if (o !== v) g.vehicles.remove(o); g.vehicles.targetTraffic = 0; g.vehicles.traffic.length = 0; g.vehicles.parked.length = 0; g.peds.targetCiv = 0; for (const p of g.peds.peds) if (p.active && p.style === 'civ' && !p.reserved) g.peds.deactivate(p); v.pos.set(-480, 0.03, 70); v.heading = 0; v.vel.set(0, 0, 0); v.speed = 0; g.camSnap = true; });
await page.waitForTimeout(200); await page.keyboard.down('KeyW'); await page.waitForTimeout(1250); await page.keyboard.up('KeyW'); await page.waitForTimeout(60);
await shot('preview-driving');
await page.keyboard.press('KeyV'); await page.waitForTimeout(240); await page.keyboard.down('KeyW'); await page.waitForTimeout(450); await page.keyboard.up('KeyW'); await page.waitForTimeout(80);
await shot('preview-fp-driving');
await page.keyboard.press('KeyV'); await page.waitForTimeout(220);
await ev(() => { const v = window.__NEON__.game.vehicles.current; if (v) { v.speed = 0; v.vel.set(0, 0, 0); } });
await page.keyboard.down('Space'); await page.waitForTimeout(650); await page.keyboard.up('Space'); await page.waitForTimeout(250);
await page.keyboard.press('KeyF'); await page.waitForTimeout(450);
// --- bank: first person, idle lobby ---
await ev(() => { const g = window.__NEON__.game; g.player.x = -315; g.player.z = -16.5; g.player.vx = 0; g.player.vz = 0; g.player.heading = 0; g.camYaw = Math.PI; g.camPitch = 0.035; g.camSnap = true; g.player.invulnerable = 999; if (!g.firstPerson) { g.firstPerson = true; g.fpGunKick = 0; g.ui.lastPromptSig = ''; } });
await page.waitForTimeout(480); await ev(() => { document.getElementById('toasts').innerHTML = ''; }); await page.waitForTimeout(120);
await shot('preview-bank-lobby');
await page.keyboard.press('KeyE'); await page.waitForTimeout(720);
await shot('preview-heist');
// --- vault stage, clean HUD ---
await ev(() => { const g = window.__NEON__.game; for (const p of g.heist.guards) if (p.active && p.state !== 'dead') g.peds.damagePed(p, 999, { byPlayer: true }); });
await page.waitForTimeout(650);
await ev(() => { const g = window.__NEON__.game; g.player.x = -294; g.player.z = 28.7; g.player.vx = 0; g.player.vz = 0; g.player.heading = 0; g.camYaw = Math.PI; g.camPitch = 0.045; g.camSnap = true; for (const el of g.ui.el.toasts.children) el.remove(); document.getElementById('banner').classList.remove('show'); g.ui.lastPromptSig = ''; });
await page.waitForTimeout(500);
await shot('preview-vault');
await page.keyboard.down('KeyE'); await page.waitForTimeout(1600);
await shot('preview-vault-cracking');
await page.waitForTimeout(2700); await page.keyboard.up('KeyE'); await page.waitForTimeout(600);
await ev(() => { const t = document.getElementById('toasts'); while (t.children.length > 1) t.firstElementChild.remove(); document.getElementById('banner').classList.remove('show'); });
await page.waitForTimeout(120); await shot('preview-vault-open');
// --- deliver duffel and show the heist complete card ---
await ev(() => { const g = window.__NEON__.game; g.player.x = -460; g.player.z = 224; g.player.vx = 0; g.player.vz = 0; g.camYaw = -Math.PI * 0.7; g.camSnap = true; });
await page.waitForTimeout(800); await ev(() => document.getElementById('toasts').innerHTML = '');
await page.waitForTimeout(350);
await page.waitForTimeout(150); await shot('preview-heist-complete');
// --- a street mural in first person ---
const mural = await ev(() => { const g = window.__NEON__.game; g.ui.missionCompleteHide(); const m = g.city.murals.slice().sort((a, b) => b.width - a.width)[0]; if (!m) return null; g.player.x = m.x + m.nx * 13.4; g.player.z = m.z + m.nz * 13.4; g.player.vx = 0; g.player.vz = 0; g.player.heading = Math.atan2(-m.nx, -m.nz); g.camYaw = Math.atan2(m.nx, m.nz); g.camPitch = -0.36; g.camSnap = true; g.firstPerson = false; g.ui.resetDistrict(); return { ...m }; });
console.log('mural', JSON.stringify(mural));
await page.waitForTimeout(250); await ev(() => document.getElementById('toasts').innerHTML = '');
await page.waitForTimeout(250);
await page.keyboard.press('KeyV'); await page.waitForTimeout(520);
await ev(() => document.getElementById('toasts').innerHTML = ''); await page.waitForTimeout(100);
await shot('preview-mural', true);
// --- clean faces close-up on a fresh page ---
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 60000 });
await page.click('#start-btn'); await page.waitForTimeout(1000); await quiet();
await ev(() => { const g = window.__NEON__.game; g.player.x = -462; g.player.z = 216.5; g.player.vx = 0; g.player.vz = 0; g.player.heading = Math.PI / 2; g.camYaw = -Math.PI / 2; g.camPitch = 0; g.camSnap = true; for (const p of g.peds.peds) if (p.active && p.style === 'civ' && !p.reserved) g.peds.deactivate(p); g.peds.targetCiv = 0; const a = g.peds.spawnAt({ x: -460.8, z: 215.82, heading: -Math.PI / 2, state: 'idle', idleTimer: 30, style: 'civ', colors: { skin: 0xf1c6a4, hair: 0x2a1c1f, shirt: 0xff6b9b, pants: 0x293b5d } }); const b = g.peds.spawnAt({ x: -460.8, z: 217.18, heading: -Math.PI / 2, state: 'idle', idleTimer: 30, style: 'civ', colors: { skin: 0x9d6747, hair: 0x191417, shirt: 0x36c8c2, pants: 0xe9e1d7 } }); for (const p of [a, b]) if (p) { p.edge = g.city.edges[0]; p.dir = 1; p.side = 1; p.along = 0; } });
await page.waitForTimeout(250); await page.keyboard.press('KeyV'); await page.waitForTimeout(500);
await shot('preview-faces', true);
console.log(errs.length ? 'ERRORS: ' + errs.join(' | ') : 'NO RUNTIME ERRORS');
await browser.close();
