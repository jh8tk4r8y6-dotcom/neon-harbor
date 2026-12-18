import './styles.css';
import * as THREE from 'three';
import { UIController } from './ui.js';
import { AudioEngine } from './audio.js';
import { Game, readSave } from './game.js';

const ui = new UIController();
const audio = new AudioEngine();
let game = null;

async function loadFonts() {
  try {
    await Promise.all([
      document.fonts.load('400 80px "Bebas Neue"', 'NEON HARBOR'),
      document.fonts.load('italic 400 80px "Bebas Neue"', 'AFTERGLOW'),
      document.fonts.load('600 16px "MiSans"', '霓虹港'),
    ]);
    await document.fonts.ready;
  } catch (e) { /* fallback fonts still work */ }
}

async function boot() {
  await loadFonts();
  try {
    game = new Game(ui, audio);
  } catch (err) {
    console.error('Neon Harbor failed to start', err);
    ui.startBtnLabel.textContent = '启动失败 —— 请刷新或更换 Chrome / Edge 浏览器';
    const detail = document.createElement('div');
    detail.style.cssText = 'margin-top:10px;color:#ffb1bc;font-size:12px;max-width:420px;line-height:1.6;';
    detail.textContent = '需要支持 WebGL 2 的桌面浏览器。错误信息：' + (err?.message || err);
    ui.startBtn.parentElement.appendChild(detail);
    return;
  }
  window.__NEON__ = { game, ui, audio, THREE };
  ui.showStart(!!readSave());
  ui.setReady(!!readSave());
  ui.setMuteLabel(false);

  const enter = (load) => { if (!game) return; audio.ui(); game.startGame(load); };
  ui.startBtn.addEventListener('click', () => enter(false));
  ui.continueBtn.addEventListener('click', () => enter(true));
  document.getElementById('title-mute-btn').addEventListener('click', (e) => {
    e.stopPropagation(); audio.start();
    audio.setMuted(!audio.muted); ui.setMuteLabel(audio.muted);
  });
  document.getElementById('resume-btn').addEventListener('click', () => { audio.ui(); game.resume(); });
  document.getElementById('pause-mute-btn').addEventListener('click', () => { audio.start(); audio.setMuted(!audio.muted); ui.setMuteLabel(audio.muted); });
  let restartArmed = false, restartTimer = null;
  document.getElementById('restart-btn').addEventListener('click', (e) => {
    const btn = e.currentTarget, main = btn.querySelector('.btn-main');
    if (!restartArmed) {
      restartArmed = true; main.textContent = '再点一次 · 确认清除存档';
      restartTimer = setTimeout(() => { restartArmed = false; main.textContent = '清除存档并重新开始'; }, 3200);
    } else { clearTimeout(restartTimer); game.restart(); }
  });

  window.addEventListener('keydown', (e) => {
    if (ui.startScreen.style.display === 'none' || ui.startScreen.classList.contains('leaving')) return;
    if ((e.code === 'Enter' || e.code === 'NumpadEnter') && !ui.startBtn.disabled) { e.preventDefault(); enter(false); }
  });
  // Pause menu should not receive keyboard focus unexpectedly; pointer lock returns on resume.
  document.getElementById('viewport').addEventListener('click', () => {
    if (game.state === 'playing' && !game.pointerLockFailed && !game.pointerLocked) game.requestLock();
  });

  let last = performance.now(), epoch = performance.now();
  function tick(now) {
    requestAnimationFrame(tick);
    let dt = (now - last) / 1000; last = now;
    if (dt <= 0) dt = 0.016;
    if (dt > 0.06) dt = 0.06;
    const elapsed = (now - epoch) / 1000;
    attempt(() => game.frame(dt, elapsed));
    if (game.state !== 'paused') attempt(() => ui.update(dt));
  }
  let lastErrorAt = 0;
  function attempt(fn) {
    try { fn(); } catch (err) {
      const now = performance.now();
      if (now - lastErrorAt > 1400) { lastErrorAt = now; console.error('[NEON HARBOR] runtime error', err); }
    }
  }
  requestAnimationFrame(tick);
  window.__neon = { start: (load = false) => enter(load), game: () => game };
}

boot();
