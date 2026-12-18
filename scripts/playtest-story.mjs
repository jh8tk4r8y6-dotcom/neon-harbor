import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
mkdirSync('snapshots/v3', { recursive: true });
const url = process.argv[2] || 'http://127.0.0.1:5174/';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errs = [];
page.on('pageerror', (e) => errs.push(e.message + '\n' + e.stack?.split('\n').slice(0, 5).join('\n')));
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 900)); });
let fails = 0; const check = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const ev = (fn, arg) => page.evaluate(fn, arg);
async function shot(name) {
  await ev(() => { const g = window.__NEON__.game; window.__of = g.frame; g.frame = () => {}; });
  await page.waitForTimeout(120);
  await page.screenshot({ path: `snapshots/v3/${name}.png`, timeout: 30000 });
  await ev(() => { const g = window.__NEON__.game; g.frame = window.__of; });
  console.log('shot', name);
}
async function state() {
  return ev(() => {
    const g = window.__NEON__.game, h = g.heist, m = g.missions, p = g.player;
    return {
      state: g.state, money: g.money, wanted: g.wantedLevel, fp: g.firstPerson, onFoot: p.onFoot,
      mi: m.index, done: m.storyDone, active: !!m.active, title: m.active?.def.title || null,
      step: m.active ? m.active.step : null, offering: m.offering, offerDelay: +m.offerDelay.toFixed(2),
      tier: h.tier, phase: h.phase, stage: h.stage, guards: h.guards.filter(q => q.active && q.state !== 'dead' && q.hp > 0).length,
      totalGuards: h.guards.length, staff: h.staff.filter(q => q.active).length,
      lootAmount: h.lootAmount, escapeBonus: h.escapeBonus, heists: g.stats.heists || 0,
      doneCard: document.getElementById('done-title').textContent,
      doneKicker: document.getElementById('done-kicker').textContent,
      bannerTitle: document.getElementById('banner-title').textContent,
      bannerKicker: document.getElementById('banner-kicker').textContent,
      mcTitle: document.getElementById('mc-title').textContent,
    };
  });
}
async function waitOffer(ms = 9000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (await ev(() => window.__NEON__.game.missions.offering)) return true;
    await page.waitForTimeout(200);
  }
  return false;
}
async function takeOffer() {
  await page.keyboard.press('KeyT'); await page.waitForTimeout(500);
  return state();
}

await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 60000 });
await page.click('#start-btn'); await page.waitForTimeout(1100);
await ev(() => { const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.player.invulnerable = 999; });
let s = await state();
check(s.state === 'playing' && s.mi === 0 && !s.done, `new game starts at chapter 1 / 3 (index=${s.mi})`);

const chapters = [
  { title: '本金', en: 'PRINCIPAL', tier: 1, guards: 3, loot: 4500, bonus: 1000, reward: 500 },
  { title: '利息', en: 'INTEREST', tier: 2, guards: 5, loot: 7000, bonus: 1500, reward: 800 },
  { title: '清算', en: 'THE RECKONING', tier: 3, guards: 6, loot: 12000, bonus: 3000, reward: 1500 },
];

for (let i = 0; i < chapters.length; i++) {
  const c = chapters[i];
  check(await waitOffer(9000), `chapter ${i + 1} offer arrives (${c.title})`);
  const ph = await ev(() => ({ sub: document.getElementById('phone-sub').textContent, caller: document.getElementById('phone-caller').textContent }));
  check(ph.sub.includes(c.title) && ph.sub.includes(c.en), `phone offer names chapter ${i + 1} (${ph.caller} · ${ph.sub})`);
  s = await takeOffer();
  check(s.active && s.title === c.title && s.step === 0 && s.mi === i, `T accepts chapter ${i + 1}: ${c.title} ${c.en}`);

  // Walk to the bank door (teleport to the doorway area to keep the test fast).
  await ev(() => { const g = window.__NEON__.game; g.player.x = -315; g.player.z = -18.5; g.player.vx = 0; g.player.vz = 0; g.player.heading = 0; g.camYaw = Math.PI; g.camPitch = 0.05; g.camSnap = true; g.player.invulnerable = 999; });
  await page.waitForTimeout(500);
  s = await state();
  check(s.step === 1 && s.mcTitle === c.title, `reaching Harbor First Bank advances to the heist step (step=${s.step}, card=${s.mcTitle})`);
  await shot(`story-${i + 1}-a-bank`);

  await page.keyboard.press('KeyE'); await page.waitForTimeout(600);
  s = await state();
  check(s.phase === 'active' && s.stage === 'guards' && s.fp && s.tier === c.tier, `chapter ${i + 1} heist starts at tier ${c.tier} in first person (phase=${s.phase}, stage=${s.stage})`);
  check(s.guards === c.guards && s.totalGuards === c.guards, `chapter ${i + 1} has ${c.guards} armed guards (${s.guards}/${s.totalGuards})`);
  check(s.lootAmount === c.loot && s.escapeBonus === c.bonus, `chapter ${i + 1} vault worth $${c.loot} + $${c.bonus} escape bonus`);
  check(s.wanted >= (c.tier >= 3 ? 3 : 2), `chapter ${i + 1} bank alarm raises wanted (${s.wanted})`);
  await shot(`story-${i + 1}-b-heist`);

  await ev(() => { const g = window.__NEON__.game; for (const p of g.heist.guards) if (p.active && p.state !== 'dead') g.peds.damagePed(p, 999, { byPlayer: true }); });
  await page.waitForTimeout(650);
  s = await state();
  const beforeVault = s.money; // includes the $45-per-guard bounty from the kills above
  check(s.stage === 'vault' && s.guards === 0, `chapter ${i + 1}: all guards down -> vault stage`);
  await ev(() => { const g = window.__NEON__.game; g.player.x = -294; g.player.z = 28.4; g.player.vx = 0; g.player.vz = 0; g.player.heading = 0; g.camYaw = Math.PI; g.camPitch = 0.03; g.camSnap = true; });
  await page.waitForTimeout(450);
  await page.keyboard.down('KeyE'); await page.waitForTimeout(4400); await page.keyboard.up('KeyE'); await page.waitForTimeout(350);
  s = await state();
  check(s.stage === 'escape' && s.lootAmount === c.loot && s.money === beforeVault + c.loot, `chapter ${i + 1}: vault opens, +$${c.loot} into the duffel (${beforeVault}->${s.money})`);
  await shot(`story-${i + 1}-c-vault-open`);

  await ev(() => { const g = window.__NEON__.game; g.player.x = -460; g.player.z = 224; g.player.vx = 0; g.player.vz = 0; g.camYaw = Math.PI * 0.75; g.camSnap = true; g.player.invulnerable = 999; });
  await page.waitForTimeout(700);
  s = await state();
  const expected = beforeVault + c.loot + c.bonus + c.reward;
  check(s.phase === 'cooldown' && s.mi === i + 1 && !s.active, `chapter ${i + 1} completes after delivering the duffel (index=${s.mi}, phase=${s.phase})`);
  check(s.money === expected, `chapter ${i + 1} pays loot + bonus + story reward exactly ($${s.money} = ${beforeVault} + ${c.loot} + ${c.bonus} + ${c.reward})`);
  check(s.doneCard === c.title && s.doneKicker === 'MISSION PASSED', `chapter ${i + 1} shows MISSION PASSED card (${s.doneCard})`);
  check(s.bannerKicker.includes(c.tier === 3 ? '暴君登基' : '章节') || i < 2, `chapter ${i + 1} sets the grand chapter banner (${s.bannerKicker} · ${s.bannerTitle})`);
  await shot(`story-${i + 1}-d-complete`);
  if (i === 2) {
    check(s.done === true && s.heists === 3, `finale marks the story complete after 3 heists (done=${s.done}, heists=${s.heists})`);
    check(s.bannerTitle === '这座城市归你了', `finale banner crowns the protagonist (${s.bannerTitle})`);
    const lines = await ev(() => window.__NEON__.ui.subQueue.map(q => q.speaker + ':' + q.text).concat(window.__NEON__.ui.subActive ? [window.__NEON__.ui.subActive.speaker + ':' + window.__NEON__.ui.subActive.text] : []));
    check(lines.some(l => l.includes('把王座擦干净')) && lines.some(l => l.includes('只有两个字')), `finale dialogue delivers the grand protagonist line (${lines.join(' | ').slice(0, 120)}…)`);
  } else {
    await ev(() => window.__NEON__.game.setWanted(0));
    await page.waitForTimeout(250);
    const empty = await ev(() => { const g = window.__NEON__.game; return { active: !!g.missions.active, done: g.missions.storyDone }; });
    check(!empty.active && !empty.done, `chapter ${i + 1} leaves room for the next act`);
  }
}

await page.waitForTimeout(900);
let off = await ev(() => { const m = window.__NEON__.game.missions; return { offering: m.offering, active: !!m.active, done: m.storyDone }; });
check(!off.offering && !off.active && off.done, 'no further offers after the finale — free roam unlocked');
const saved = await ev(() => JSON.parse(localStorage.getItem('neon-harbor-save-v2')));
check(saved && saved.missionIndex === 3 && saved.storyDone === true && saved.stats.heists === 3, `final save records the completed trilogy (${JSON.stringify({ mi: saved?.missionIndex, done: saved?.storyDone, heists: saved?.stats?.heists })})`);
console.log(fails === 0 ? 'STORY TESTS PASSED' : `${fails} STORY CHECKS FAILED`);
if (errs.length) console.log('ERRORS\n' + errs.slice(0, 15).join('\n')); else console.log('NO ERRORS');
await browser.close();
