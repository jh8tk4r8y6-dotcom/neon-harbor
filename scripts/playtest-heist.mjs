import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
mkdirSync('snapshots/v2', { recursive: true });
const url = process.argv[2] || 'http://127.0.0.1:5174/';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
page.on('pageerror', (e) => errs.push(e.message + '\n' + e.stack?.split('\n').slice(0, 5).join('\n')));
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 900)); });
let fails = 0; const check = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const ev = (fn, arg) => page.evaluate(fn, arg);
async function shot(name) { await ev(() => { const g = window.__NEON__.game; window.__of = g.frame; g.frame = () => {}; }); await page.waitForTimeout(120); await page.screenshot({ path: `snapshots/v2/${name}.png`, timeout: 30000 }); await ev(() => { const g = window.__NEON__.game; g.frame = window.__of; }); console.log('shot', name); }
const S = () => ev(() => { const g = window.__NEON__.game, h = g.heist, p = g.player; return { phase: h.phase, stage: h.stage, cd: +h.cooldown.toFixed(1), money: g.money, wanted: g.wantedLevel, fp: g.firstPerson, x: +p.x.toFixed(1), z: +p.z.toFixed(1), inside: h.isInsideLobby(p.x, p.z), vault: +h.vaultProgress.toFixed(2), doorX: +h.bank.vaultDoor.position.x.toFixed(2), loot: h.lootCarrying, staff: h.staff.filter(q => q.active).length, guards: h.guards.filter(q => q.active && q.state !== 'dead').length, prompt: document.getElementById('prompt').classList.contains('hidden') ? '' : document.getElementById('prompt-text').textContent, card: !document.getElementById('heist-card').classList.contains('hidden') ? document.getElementById('hc-objective').textContent : '' }; });
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 60000 });
await page.click('#start-btn'); await page.waitForTimeout(900);
await ev(() => { const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.missions.offerDelay = 999; g.player.invulnerable = 999; });
let s = await S();
check(s.phase === 'idle' && s.staff === 10, `bank staff initialised (${s.staff} active staff)`);
const info = await ev(() => { const g = window.__NEON__.game, h = g.heist, b = h.bank; return { markers: h.getMarkers().map(m => m.label), landmark: { x: b.x, z: b.z }, guards: h.guards.map(p => p.style + ':' + p.title), tellers: h.tellers.length, customers: h.customers.length, maxPeds: g.peds.peds.length, bankColliders: g.city.colliders.filter(c => c.minX < -280 && c.maxX > -350 && c.minZ < 56 && c.maxZ > -30).length }; });
check(info.tellers === 4 && info.customers === 3 && info.guards.length === 3, `bank has guards/tellers/customers (${JSON.stringify(info.guards)})`);
check(info.markers.some(m => m.includes('可抢劫')), 'idle heist marker exposed');
// walk into the bank through the actual doorway with real W input
await ev(() => { const g = window.__NEON__.game; g.player.x = -315; g.player.z = -26.4; g.player.vx = 0; g.player.vz = 0; g.player.heading = 0; g.camYaw = Math.PI; g.camPitch = 0.12; g.camSnap = true; });
await page.waitForTimeout(300);
await page.keyboard.down('KeyW'); await page.waitForTimeout(1700); await page.keyboard.up('KeyW'); await page.waitForTimeout(200);
s = await S(); check(s.inside, `player can walk through the bank doorway with real W input (x=${s.x}, z=${s.z})`);
check(s.prompt.includes('开始抢劫'), `inside lobby prompt offers bank robbery (${s.prompt})`);
await shot('10-bank-exterior-or-lobby');
await page.keyboard.press('KeyE'); await page.waitForTimeout(500);
s = await S(); check(s.phase === 'active' && s.stage === 'guards' && s.fp, `E starts heist, auto first-person (${JSON.stringify({ phase: s.phase, stage: s.stage, fp: s.fp, wanted: s.wanted, card: s.card })})`);
check(s.wanted >= 2 && s.guards === 3 && s.card.includes('保安'), `heist HUD + guards hostile + wanted (${s.card})`);
const staffStates = await ev(() => { const h = window.__NEON__.game.heist; return { guards: h.guards.map(p => p.style + '/' + p.state), civs: [...h.tellers, ...h.customers].map(p => p.state) }; });
check(staffStates.civs.every(st => st === 'flee' || st === 'down'), `tellers/customers panic and flee (${JSON.stringify(staffStates.civs)})`);
await shot('11-heist-first-person-lobby');
// real aim + shoot a guard in FP
const aim = await ev(() => { const g = window.__NEON__.game, h = g.heist; const t = h.guards.find(p => p.active && p.state !== 'dead'); if (!t) return null; const px = t.x, pz = t.z - 6.5; g.player.x = px; g.player.z = pz; g.player.vx = 0; g.player.vz = 0; g.camYaw = Math.atan2(-(t.x - px), -(t.z - pz)); g.camPitch = 0.02; g.camSnap = true; g.shootCooldown = 0; return { idx: t.idx, hp: t.hp, x: +t.x.toFixed(1), z: +t.z.toFixed(1) }; });
check(!!aim, 'aim point at a bank guard');
await page.waitForTimeout(250);
const ammo0 = await ev(() => window.__NEON__.game.ammo);
await page.mouse.down({ button: 'right' }); await page.waitForTimeout(120); await page.mouse.down({ button: 'left' }); await page.waitForTimeout(650); await page.mouse.up({ button: 'left' }); await page.mouse.up({ button: 'right' }); await page.waitForTimeout(180);
const shotRes = await ev((a) => { const g = window.__NEON__.game, p = g.peds.peds[a.idx]; return { hp: p.hp, state: p.state, ammo: g.ammo, alive: g.player.alive }; }, aim);
check(shotRes.ammo < ammo0 && (shotRes.hp < aim.hp || shotRes.state === 'dead'), `real RMB aim + LMB fire hurts guard in first person (ammo ${ammo0}->${shotRes.ammo}, guard hp ${aim.hp}->${shotRes.hp}, playerAlive=${shotRes.alive})`);
await shot('12-heist-shooting');
// finish guards
await ev(() => { const g = window.__NEON__.game; for (const p of g.heist.guards) if (p.active && p.state !== 'dead') g.peds.damagePed(p, 999, { byPlayer: true }); });
await page.waitForTimeout(600);
s = await S(); check(s.stage === 'vault' && s.guards === 0, `all guards down -> vault stage (stage=${s.stage}, card=${s.card})`);
// go to the vault, look at it, hold E
await ev(() => { const g = window.__NEON__.game; g.player.x = -294; g.player.z = 28.4; g.player.vx = 0; g.player.vz = 0; g.player.heading = 0; g.camYaw = Math.PI; g.camPitch = 0.03; g.camSnap = true; });
await page.waitForTimeout(450);
s = await S(); check(s.prompt.includes('按住 E'), `vault prompt appears near the vault (${s.prompt})`);
await shot('13-vault-first-person');
const beforeVaultMoney = s.money;
await page.keyboard.down('KeyE'); await page.waitForTimeout(1600);
const mid = await S(); await page.waitForTimeout(2900); await page.keyboard.up('KeyE'); await page.waitForTimeout(300);
s = await S(); check(mid.vault > 0.5, `holding E fills vault progress (${mid.vault}s after 1.6s)`);
check(s.stage === 'escape' && s.money === beforeVaultMoney + 4500 && s.wanted >= 3 && s.doorX > -292.5 && s.loot, `vault opens with hold E: +$4500, escape stage, door slides (${JSON.stringify({ stage: s.stage, money: s.money, wanted: s.wanted, doorX: s.doorX, loot: s.loot })})`);
check(s.card.includes('CASA RICO'), `heist card switches to escape objective (${s.card})`);
await shot('14-heist-escape-vault-open');
// deliver to Casa Rico
await ev(() => { const g = window.__NEON__.game; const d = { x: -460, z: 224 }; g.player.x = d.x; g.player.z = d.z; g.player.vx = 0; g.player.vz = 0; g.camYaw = Math.PI * 0.75; g.camSnap = true; g.player.invulnerable = 999; });
await page.waitForTimeout(650);
const beforeBonusMoney = beforeVaultMoney + 4500;
s = await S(); check(s.phase === 'cooldown' && s.cd > 30 && s.money === beforeBonusMoney + 1000 && s.loot === false, `delivering duffel completes heist: +$1000 bonus, cooldown (${JSON.stringify({ phase: s.phase, cd: s.cd, money: s.money })})`);
const done = await ev(() => { const c = document.getElementById('mission-complete'); return { visible: !c.classList.contains('hidden'), kicker: document.getElementById('done-kicker').textContent, heading: document.getElementById('done-heading').textContent, title: document.getElementById('done-title').textContent, reward: document.getElementById('done-reward').textContent, next: document.getElementById('done-next').textContent, heists: window.__NEON__.game.stats.heists }; });
check(done.visible && done.kicker === 'HEIST COMPLETE' && done.heading === '抢劫成功' && done.reward === '+$5,500' && done.heists === 1, `heist complete card & stats (${JSON.stringify(done)})`);
await shot('15-heist-complete-card');
await page.waitForTimeout(350);
check(await ev(() => document.getElementById('heist-card').classList.contains('hidden')), 'heist HUD card hides after the heist completes');
// fast-forward cooldown -> bank reopens with fresh staff
await ev(() => { window.__NEON__.game.heist.cooldown = 0.1; });
await page.waitForTimeout(500);
s = await S(); check(s.phase === 'idle' && s.staff === 10 && s.doorX < -293.9, `cooldown ends -> fresh staff & closed vault (${JSON.stringify({ phase: s.phase, staff: s.staff, doorX: s.doorX })})`);
console.log(fails === 0 ? 'HEIST TESTS PASSED' : `${fails} HEIST CHECKS FAILED`);
if (errs.length) console.log('ERRORS\n' + errs.slice(0, 15).join('\n')); else console.log('NO ERRORS');
await browser.close();
