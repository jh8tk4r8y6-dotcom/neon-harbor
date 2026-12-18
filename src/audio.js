// Procedural 1980s-flavoured radio + sound effects, synthesized live with Web Audio.
// No audio files to download, no uncleared music.

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.engineGain = null;
    this.sirenGain = null;
    this.noiseBuf = null;
    this.started = false;
    this.muted = false;
    this.timer = null;
    this.step = 0;
    this.nextTime = 0;
    this.station = 0;
    this.engineOsc = null;
    this.sirenOsc = null;
    this.inCar = false;
    this.stations = [
      { name: 'NEON FM 98.6', tag: 'SYNTHWAVE · 全天候热浪', bpm: 102, root: 45, mode: 'minor', wave: 'sawtooth', lead: 0 },
      { name: 'WAVE 106.2', tag: 'COASTAL CHILL · 海岸电波', bpm: 88, root: 42, mode: 'major', wave: 'triangle', lead: 1 },
      { name: 'KRAKEN 88.1', tag: 'DRIVE ROCK · 夜行电台', bpm: 118, root: 40, mode: 'minor', wave: 'square', lead: 2 },
    ];
  }

  start() {
    if (this.started) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = 0.82; this.master.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain(); this.musicGain.gain.value = 0.2; this.musicGain.connect(this.master);
      this.sfxGain = this.ctx.createGain(); this.sfxGain.gain.value = 0.52; this.sfxGain.connect(this.master);
      // white-noise buffer
      const len = this.ctx.sampleRate * 1.2;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this._initEngine();
      this._initSiren();
      this._initAmbience();
      this.started = true;
      this.nextTime = this.ctx.currentTime + 0.1;
      this.timer = setInterval(() => this._schedule(), 70);
    } catch (e) { console.warn('Audio unavailable', e); }
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.82, this.ctx.currentTime, 0.04);
  }
  getStation() { return this.stations[this.station]; }
  nextStation() {
    this.station = (this.station + 1) % this.stations.length;
    this.step = 0; this.nextTime = this.ctx ? this.ctx.currentTime + 0.12 : 0;
    this.beep(660, 0.07, 'sine', 0.18);
    return this.stations[this.station];
  }

  _initEngine() {
    const ctx = this.ctx;
    this.engineGain = ctx.createGain(); this.engineGain.gain.value = 0;
    const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 380; filter.Q.value = 1.2;
    const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 55;
    const o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = 27.5;
    const g2 = ctx.createGain(); g2.gain.value = 0.35;
    o1.connect(filter); o2.connect(g2); g2.connect(filter); filter.connect(this.engineGain); this.engineGain.connect(this.master);
    o1.start(); o2.start(); this.engineOsc = o1; this.engineOsc2 = o2; this.engineFilter = filter;
  }
  setEngine(on, speed = 0, throttle = 0) {
    if (!this.started) return;
    this.inCar = on;
    const t = this.ctx.currentTime;
    this.engineGain.gain.setTargetAtTime(on ? 0.045 + throttle * 0.035 : 0, t, 0.08);
    if (on) {
      const f = 44 + speed * 2.25 + throttle * 16;
      this.engineOsc.frequency.setTargetAtTime(f, t, 0.06);
      this.engineOsc2.frequency.setTargetAtTime(f * 0.5, t, 0.06);
      this.engineFilter.frequency.setTargetAtTime(280 + speed * 16 + throttle * 260, t, 0.08);
    }
  }
  _initSiren() {
    const ctx = this.ctx;
    this.sirenGain = ctx.createGain(); this.sirenGain.gain.value = 0;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 0.7;
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = 650;
    o.connect(f); f.connect(this.sirenGain); this.sirenGain.connect(this.sfxGain);
    o.start(); this.sirenOsc = o;
  }
  // 雨声、远处的低频轰鸣和压城的低音 —— 整座城市的底噪。
  _initAmbience() {
    const c = this.ctx;
    const rain = c.createBufferSource(); rain.buffer = this.noiseBuf; rain.loop = true;
    const rf = c.createBiquadFilter(); rf.type = 'bandpass'; rf.frequency.value = 1150; rf.Q.value = 0.35;
    const rg = c.createGain(); rg.gain.value = 0.045;
    rain.connect(rf); rf.connect(rg); rg.connect(this.master); rain.start();
    const low = c.createBufferSource(); low.buffer = this.noiseBuf; low.loop = true; low.playbackRate.value = 0.42;
    const lf = c.createBiquadFilter(); lf.type = 'lowpass'; lf.frequency.value = 230;
    const lg = c.createGain(); lg.gain.value = 0.085;
    low.connect(lf); lf.connect(lg); lg.connect(this.master); low.start();
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = 38;
    const og = c.createGain(); og.gain.value = 0.02;
    o.connect(og); og.connect(this.master); o.start();
    this.rainGain = rg; this.droneGain = og; this.ambienceOsc = o;
  }
  setSiren(level) {
    if (!this.started) return;
    const t = this.ctx.currentTime;
    this.sirenGain.gain.setTargetAtTime(Math.min(0.11, level), t, 0.2);
    if (level > 0.005) this.sirenOsc.frequency.setValueAtTime(0.5 + (Math.floor(t * 1.8) % 2) * 0.5 > 0.75 ? 880 : 640, t);
  }
  // Siren oscillator is smoothly pitched in update() from the game loop.
  updateSiren(on, level) {
    if (!this.started) return;
    const t = this.ctx.currentTime;
    this.sirenGain.gain.setTargetAtTime(on ? Math.min(0.1, level) : 0, t, 0.14);
    if (on) this.sirenOsc.frequency.setTargetAtTime(680 + Math.sin(t * 7.5) * 210, t, 0.04);
  }

  _schedule() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const st = this.stations[this.station];
    const stepDur = 60 / st.bpm / 4;
    while (this.nextTime < this.ctx.currentTime + 0.16) {
      this._playStep(this.step, this.nextTime, stepDur, st);
      this.nextTime += stepDur;
      this.step = (this.step + 1) % 256;
    }
  }

  _midi(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  _note(freq, t, dur, type, vol, dest, cutoff = 0, attack = 0.008) {
    const c = this.ctx;
    const o = c.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let last = o;
    if (cutoff) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cutoff; f.Q.value = 1.1; o.connect(f); last = f; }
    last.connect(g); g.connect(dest || this.musicGain); o.start(t); o.stop(t + dur + 0.03);
  }
  _noise(t, dur, vol, hp, dest) {
    const c = this.ctx;
    const s = c.createBufferSource(); s.buffer = this.noiseBuf;
    const f = c.createBiquadFilter(); f.type = hp ? 'highpass' : 'lowpass'; f.frequency.value = hp || 1800;
    const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest || this.musicGain); s.start(t, Math.random() * 0.6); s.stop(t + dur + 0.02);
  }

  _playStep(step, t, sd, st) {
    const bar = Math.floor(step / 16) % 4, b = step % 16;
    // chord progression per station
    const progs = st.mode === 'minor'
      ? [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [5, 8, 12]]
      : [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]];
    const chord = progs[bar % progs.length];
    const root = st.root + chord[0] - 12 + (bar === 3 ? 0 : 0);
    // kick
    if (b === 0 || b === 8 || (st.lead === 2 && b === 10) || (b === 6 && bar === 3)) {
      const c = this.ctx; const o = c.createOscillator(); const g = c.createGain();
      o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(43, t + 0.12);
      g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      o.connect(g); g.connect(this.musicGain); o.start(t); o.stop(t + 0.26);
    }
    // snare / clap
    if (b === 4 || b === 12) { this._noise(t, 0.16, 0.17, 1400); }
    // hats
    if (b % 2 === 0) this._noise(t, b % 4 === 2 ? 0.045 : 0.028, b % 4 === 2 ? 0.075 : 0.045, 6500);
    if (b === 14 && st.lead !== 1) this._noise(t, 0.05, 0.045, 7200);
    // bass
    const bassHits = st.lead === 2 ? [0, 2, 3, 4, 6, 8, 10, 11, 12, 14] : [0, 3, 6, 8, 11, 14];
    if (bassHits.includes(b)) {
      const note = root + (b === 6 || b === 14 ? 7 : b === 11 ? 12 : 0);
      this._note(this._midi(note), t, sd * 1.8, st.wave, 0.14, this.musicGain, 420 + (st.lead === 2 ? 360 : 0), 0.012);
    }
    // pad changes per bar
    if (b === 0) {
      chord.forEach((n, i) => this._note(this._midi(st.root + n + (st.mode === 'major' ? 12 : 12)), t, sd * 15.5, i === 0 ? 'triangle' : 'sawtooth', 0.028, this.musicGain, 760 + i * 160, 0.22));
    }
    // arpeggio lead
    const arpPatterns = [
      [0, 2, 4, 7, 4, 2, 0, 2, 4, 8, 7, 4, 2, 4, 7, 2],
      [0, -1, 4, -1, 7, -1, 4, -1, 0, -1, 9, -1, 7, -1, 4, -1],
      [12, 7, 4, 7, 12, 15, 12, 7, 12, 7, 4, 7, 10, 7, 4, 2],
    ];
    const pat = arpPatterns[st.lead];
    const iv = pat[b];
    if (iv >= 0 && (st.lead !== 1 || b % 2 === 0)) {
      const note = st.root + 12 + chord[iv % 3] + (iv >= 9 ? 12 : iv >= 7 ? 12 : 0) + (iv === 15 ? 12 : 0);
      this._note(this._midi(note), t, sd * (st.lead === 1 ? 3.2 : 1.7), st.lead === 2 ? 'square' : 'triangle', st.lead === 1 ? 0.035 : 0.05, this.musicGain, 1700 + Math.sin(step * 0.1) * 300, 0.006);
      if (st.lead === 1 && b % 4 === 0) this._note(this._midi(note + 12), t + sd * 0.5, sd * 2.4, 'sine', 0.018, this.musicGain, 0, 0.02);
    }
    // shimmering top-note in bar 4
    if (bar === 3 && b === 14 && st.lead === 1) this._note(this._midi(st.root + 24), t, sd * 7, 'sine', 0.03, this.musicGain, 0, 0.03);
  }

  beep(freq = 660, dur = 0.08, type = 'sine', vol = 0.15, slideTo = 0) {
    if (!this.started) return;
    const t = this.ctx.currentTime; const o = this.ctx.createOscillator(); const g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.sfxGain); o.start(t); o.stop(t + dur + 0.02);
  }
  ui() { this.beep(540, 0.06, 'sine', 0.11, 760); }
  enterCar() { this.beep(190, 0.12, 'sawtooth', 0.1, 110); this._noise(this.ctx.currentTime, 0.12, 0.12, 0); }
  carjack() {
    if (!this.started) return; const t = this.ctx.currentTime;
    this._noise(t, 0.2, 0.22, 450); this.beep(150, 0.25, 'sawtooth', 0.14, 70);
    setTimeout(() => this.beep(880, 0.08, 'square', 0.08, 1180), 90);
  }
  horn() { if (!this.started) return; const t = this.ctx.currentTime; this._note(360, t, 0.32, 'square', 0.16, this.sfxGain, 1300); this._note(452, t, 0.32, 'square', 0.1, this.sfxGain, 1300); }
  shoot() {
    if (!this.started) return; const t = this.ctx.currentTime;
    this._noise(t, 0.11, 0.44, 700); this.beep(170, 0.1, 'sawtooth', 0.24, 48);
  }
  punch() { if (!this.started) return; this._noise(this.ctx.currentTime, 0.09, 0.25, 260); this.beep(100, 0.08, 'sine', 0.2, 50); }
  crash(intensity = 1) {
    if (!this.started) return; const t = this.ctx.currentTime;
    this._noise(t, 0.24, Math.min(0.5, 0.2 + intensity * 0.2), 300); this.beep(85, 0.2, 'sawtooth', Math.min(0.28, 0.1 + intensity * 0.1), 40);
  }
  hurt() { if (!this.started) return; this.beep(180, 0.16, 'sawtooth', 0.2, 80); }
  cash() { if (!this.started) return; const t = this.ctx.currentTime; [880, 1175, 1480].forEach((f, i) => this._note(f, t + i * 0.07, 0.16, 'sine', 0.12, this.sfxGain, 0, 0.005)); }
  success() { if (!this.started) return; const t = this.ctx.currentTime; [392, 523.25, 659.25, 783.99].forEach((f, i) => this._note(f, t + i * 0.11, i === 3 ? 0.7 : 0.24, 'triangle', 0.16, this.sfxGain, 2200, 0.01)); }
  fail() { if (!this.started) return; const t = this.ctx.currentTime; [311, 277, 233, 185].forEach((f, i) => this._note(f, t + i * 0.14, 0.3, 'sawtooth', 0.1, this.sfxGain, 900, 0.01)); }
  bankAlarm() {
    if (!this.started) return; const t = this.ctx.currentTime;
    for (let i = 0; i < 6; i++) { this._note(i % 2 ? 560 : 760, t + i * 0.17, 0.16, 'square', 0.07, this.sfxGain, 1800, 0.005); this._note(i % 2 ? 280 : 380, t + i * 0.17, 0.16, 'sawtooth', 0.035, this.sfxGain, 900, 0.005); }
  }
  vaultOpen() { if (!this.started) return; const t = this.ctx.currentTime; this._noise(t, 0.5, 0.34, 180); this._noise(t + 0.35, 0.7, 0.3, 110); this.beep(70, 0.45, 'sawtooth', 0.22, 42); }
  phone() { if (!this.started) return; const t = this.ctx.currentTime; for (let i = 0; i < 2; i++) { this._note(880, t + i * 0.4, 0.12, 'sine', 0.12, this.sfxGain); this._note(1100, t + 0.15 + i * 0.4, 0.12, 'sine', 0.1, this.sfxGain); } }
  whoosh() { if (!this.started) return; const t = this.ctx.currentTime; const s = this.ctx.createBufferSource(); s.buffer = this.noiseBuf; const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(2200, t + 0.35); const g = this.ctx.createGain(); g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4); s.connect(f); f.connect(g); g.connect(this.sfxGain); s.start(t); s.stop(t + 0.42); }
}
