import { chromium } from 'playwright-core';
const url = process.argv[2] || 'http://127.0.0.1:5174/';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errs = [];
page.on('pageerror', (e) => errs.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 500)); });
let fails = 0; const check = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const ev = (fn, arg) => page.evaluate(fn, arg);
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__NEON__ && !document.getElementById('start-btn').disabled, null, { timeout: 60000 });
await page.waitForTimeout(1700);

const intro = await ev(() => ({
  title: document.title,
  heading: document.querySelector('.logo-main').textContent,
  eyebrow: document.querySelector('.logo-eyebrow').textContent,
  lede: document.querySelector('.start-lede').textContent,
  stamp: document.getElementById('build-stamp').textContent,
  pills: document.querySelector('.feature-pills').textContent,
}));
check(intro.title.includes('暴君 TYRANT · 1986') && intro.heading === 'TYRANT', `title screen carries the TYRANT identity (${intro.title})`);
check(intro.eyebrow.includes('THE CITY OWES YOU EVERYTHING'), `oppressive grand tagline on the title screen (${intro.eyebrow})`);
check(intro.lede.includes('账本上划掉') && intro.lede.includes('连本带利') && intro.lede.includes('港湾第一银行'), 'title prologue tells the debt / revenge story and points to the first bank');
check(intro.pills.includes('三幕银行劫案'), `title screen advertises the three-act bank heist story (${intro.pills.trim().slice(0, 90)}…)`);

let rain1 = await ev(() => { const c = window.__NEON__.game.city; return { isRain: !!c.rain?.isLineSegments, visible: c.rain?.visible, count: c.rainDrops?.length, sample: Array.from(c.rain.geometry.attributes.position.array.slice(0, 24)).map(v => +v.toFixed(2)) }; });
check(rain1.isRain && rain1.visible && rain1.count === 520, `storm rain layer exists on the title scene (${rain1.count} streaks, visible=${rain1.visible})`);
await page.waitForTimeout(300);
let rain2 = await ev(() => Array.from(window.__NEON__.game.city.rain.geometry.attributes.position.array.slice(0, 24)).map(v => +v.toFixed(2)));
check(JSON.stringify(rain1.sample) !== JSON.stringify(rain2), 'rain streaks actually fall / animate over time');

const mood = await ev(() => { const g = window.__NEON__.game, w = g.city; return { exposure: g.renderer.toneMappingExposure, fogDensity: w.scene.fog.density, fogColor: w.scene.fog.color.getHexString(), sun: w.sunLight.intensity, hemi: w.hemi.intensity, ambient: w.ambient.intensity, pink: getComputedStyle(document.documentElement).getPropertyValue('--pink').trim(), gold: getComputedStyle(document.documentElement).getPropertyValue('--gold').trim() }; });
check(mood.exposure < 1 && mood.fogDensity > 0.001, `exposure lowered (${mood.exposure}) and fog thickened (${mood.fogDensity})`);
check(mood.sun < 2.5 && mood.hemi < 1.1, `sun and ambient lighting dimmed for the overcast mood (sun=${mood.sun}, hemi=${mood.hemi}, ambient=${mood.ambient})`);
check(mood.pink !== '#ff5f9f' && mood.gold !== '#ffd36c', `UI palette moved from hot pink/gold to blood rose/tarnished gold (${mood.pink} / ${mood.gold})`);

await page.click('#start-btn'); await page.waitForTimeout(1100);
await ev(() => { const g = window.__NEON__.game; g.events.reset(); g.events.cooldown = 999; g.missions.offerDelay = 999; g.player.invulnerable = 999; });
let audio = await ev(() => { const a = window.__NEON__.game.audio; return { started: a.started, ctx: a.ctx?.state, rain: !!a.rainGain, drone: !!a.droneGain, osc: !!a.ambienceOsc }; });
check(audio.started && audio.ctx === 'running' && audio.rain && audio.drone, `procedural rain / city-drone ambience is wired into the AudioContext (${JSON.stringify(audio)})`);

await ev(() => { const g = window.__NEON__.game; g.player.x = -315; g.player.z = 4; g.player.vx = 0; g.player.vz = 0; g.camSnap = true; });
await page.waitForTimeout(350);
let inside = await ev(() => window.__NEON__.game.city.rain.visible);
check(inside === false, 'rain is suppressed inside Harbor First Bank (no leaking indoors)');
await ev(() => { const g = window.__NEON__.game; g.player.x = -460; g.player.z = 216; g.player.vx = 0; g.player.vz = 0; g.camSnap = true; });
await page.waitForTimeout(350);
let outside = await ev(() => window.__NEON__.game.city.rain.visible);
check(outside === true, 'rain resumes when back outside in the streets');

console.log(fails === 0 ? 'ATMOSPHERE TESTS PASSED' : `${fails} ATMOSPHERE CHECKS FAILED`);
if (errs.length) console.log('ERRORS\n' + errs.slice(0, 10).join('\n')); else console.log('NO ERRORS');
await browser.close();
