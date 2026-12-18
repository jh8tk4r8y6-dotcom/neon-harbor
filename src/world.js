import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// ---------------------------------------------------------------------------
// TYRANT — procedural city, inspired by the island hubs of the 3D-era
// crime sagas: two big districts, two island hideaways, four iconic bridges.
// Everything is original and generated in code (no Rockstar assets).
// ---------------------------------------------------------------------------

export const CFG = {
  ROAD_HALF: 7.6,
  LANE: 3.5,
  PARK_OFFSET: 5.75,
  SIDEWALK_OFFSET: 9.25,
  ZS: [-520, -400, -280, -160, -40, 80, 200, 320, 440, 560],
  MAIN_X: [-590, -480, -370, -260, -150],
  EAST_X: [190, 305, 420, 535, 625],
};

export const ISLANDS = [
  { id: 'main', xMin: -650, xMax: -110, zMin: -590, zMax: 610, xs: CFG.MAIN_X, zs: CFG.ZS },
  { id: 'east', xMin: 130, xMax: 705, zMin: -590, zMax: 610, xs: CFG.EAST_X, zs: CFG.ZS },
  { id: 'sunset', xMin: -92, xMax: 92, zMin: -520, zMax: -280, xs: [-48, 48], zs: [-480, -400, -320] },
  { id: 'starfish', xMin: -92, xMax: 92, zMin: -130, zMax: 90, xs: [-44, 44], zs: [-100, -40, 50] },
];

export const LAND_RECTS = [
  { xMin: -650, xMax: -110, zMin: -590, zMax: 610, id: 'main' },
  { xMin: 130, xMax: 705, zMin: -590, zMax: 610, id: 'east' },
  { xMin: -92, xMax: 92, zMin: -520, zMax: -280, id: 'sunset' },
  { xMin: -92, xMax: 92, zMin: -130, zMax: 90, id: 'starfish' },
  { xMin: 698, xMax: 850, zMin: 382, zMax: 402, id: 'pier' },
];

export const BRIDGES = [
  { x1: -150, z1: -400, x2: -48, z2: -400, name: 'SUNSET CAUSEWAY WEST' },
  { x1: 48, z1: -400, x2: 190, z2: -400, name: 'SUNSET CAUSEWAY EAST' },
  { x1: -150, z1: -40, x2: -44, z2: -40, name: 'STARFISH BRIDGE WEST' },
  { x1: 44, z1: -40, x2: 190, z2: -40, name: 'STARFISH BRIDGE EAST' },
];

export const DISTRICTS = {
  port: { name: '港务区', en: 'THE DOCKS', sub: '集装箱、夜班工人和没人问的问题' },
  downtown: { name: '市中心', en: 'DOWNTOWN', sub: '玻璃幕墙映着一整座城市的野心' },
  littleHavana: { name: '小哈瓦那', en: 'LITTLE HAVANA', sub: '音乐从每扇窗里漏出来' },
  art: { name: '艺术区', en: 'ART DISTRICT', sub: '旧仓库、新钞票、彻夜不灭的霓虹' },
  starfish: { name: '海星岛', en: 'STARFISH ISLAND', sub: '通往有钱人的桥，从来都不便宜' },
  sunset: { name: '落日岛', en: 'SUNSET KEY', sub: '游艇、鸡尾酒与体面的谎言' },
  vicePoint: { name: '霓虹角', en: 'VICE POINT', sub: '白天的度假胜地，夜晚的欲望橱窗' },
  washington: { name: '华盛顿海滩', en: 'WASHINGTON BEACH', sub: '装饰艺术酒店与永不停歇的派对' },
  oceanBeach: { name: '海洋海滩', en: 'OCEAN BEACH', sub: '沿着海风一直开，直到路灯熄灭' },
};

export function getDistrict(x, z) {
  if (x > 130) {
    if (z < -180) return DISTRICTS.vicePoint;
    if (z < 190) return DISTRICTS.washington;
    return DISTRICTS.oceanBeach;
  }
  if (x > -110 && z < -280) return DISTRICTS.sunset;
  if (x > -110) return DISTRICTS.starfish;
  if (x > -365) return DISTRICTS.downtown;
  if (z > 130) return DISTRICTS.littleHavana;
  if (z < -200) return DISTRICTS.port;
  return DISTRICTS.art;
}

export function isOnLand(x, z) {
  for (const r of LAND_RECTS) {
    if (x >= r.xMin && x <= r.xMax && z >= r.zMin && z <= r.zMax) return true;
  }
  return false;
}

export function landRectAt(x, z) {
  for (const r of LAND_RECTS) {
    if (x >= r.xMin && x <= r.xMax && z >= r.zMin && z <= r.zMax) return r;
  }
  return null;
}

export function angleLerp(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

export function dist2(ax, az, bx, bz) {
  const dx = ax - bx, dz = az - bz;
  return dx * dx + dz * dz;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rnd, arr) { return arr[Math.floor(rnd() * arr.length)]; }
function range(rnd, a, b) { return a + rnd() * (b - a); }

function paintGeometry(geo, hex) {
  const c = new THREE.Color(hex), n = geo.attributes.position.count, arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

// ---------------------------------------------------------------------------
// Canvas art helpers
// ---------------------------------------------------------------------------

function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

const FACADE_PALETTES = [
  { wall: '#f3a9c3', dark: '#b95485', trim: '#fff1e8', accent: '#20bcb6', window: '#173b4a', lit: '#ffd182' }, // flamingo
  { wall: '#f2dcb6', dark: '#b38661', trim: '#fff8e7', accent: '#20a7a5', window: '#1a3845', lit: '#ffd48c' }, // cream
  { wall: '#9edbd8', dark: '#4c9aa3', trim: '#f6f3dd', accent: '#ee668f', window: '#153443', lit: '#ffe0a0' }, // turquoise
  { wall: '#c9b0e7', dark: '#7e66aa', trim: '#fbf0ff', accent: '#5fe5d2', window: '#1b2f4b', lit: '#ffd091' }, // lilac
  { wall: '#f5bb8c', dark: '#c68258', trim: '#fff2df', accent: '#219e9d', window: '#1d3841', lit: '#ffe1a5' }, // peach
  { wall: '#ece7db', dark: '#aaa69d', trim: '#ffffff', accent: '#ea6e9a', window: '#1c3d4c', lit: '#ffdc97' }, // ivory
  { wall: '#ee8b70', dark: '#a64f47', trim: '#ffe9d5', accent: '#27bbae', window: '#1a313c', lit: '#ffd996' }, // coral
  { wall: '#88b8e6', dark: '#4d78ad', trim: '#eef6ff', accent: '#ff7ca8', window: '#172d4a', lit: '#ffe1a0' }, // ocean blue
  { wall: '#e8d17c', dark: '#ad8b3d', trim: '#fff8d8', accent: '#d95f83', window: '#213941', lit: '#ffe7a6' }, // lemon
];

function makeArtDecoTexture(pal, variant) {
  return canvasTexture(256, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, pal.wall); g.addColorStop(1, pal.wall);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // subtle plaster texture
    for (let i = 0; i < 350; i++) {
      ctx.fillStyle = `rgba(${variant % 2 ? '255,255,255' : '20,20,40'},${0.025 + Math.random() * 0.035})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 24, 1 + Math.random() * 2);
    }
    ctx.fillStyle = pal.trim; ctx.globalAlpha = 0.26;
    for (let x = 0; x < w; x += 16) ctx.fillRect(x, 0, 2, h);
    ctx.globalAlpha = 1;
    const cols = 4, rows = 6;
    const cw = w / cols, rh = h / rows;
    // floor shadow bands & bright ledges
    for (let r = 0; r < rows; r++) {
      const y = r * rh;
      ctx.fillStyle = 'rgba(40,25,55,.12)'; ctx.fillRect(0, y + rh - 7, w, 7);
      ctx.fillStyle = pal.trim; ctx.globalAlpha = 0.72; ctx.fillRect(0, y + rh - 12, w, 4); ctx.globalAlpha = 1;
      ctx.fillStyle = pal.dark; ctx.globalAlpha = 0.24; ctx.fillRect(0, y, w, 3); ctx.globalAlpha = 1;
    }
    // central streamline fin
    ctx.fillStyle = pal.trim; ctx.globalAlpha = 0.34; ctx.fillRect(w / 2 - 13, 0, 26, h); ctx.globalAlpha = 1;
    ctx.fillStyle = pal.accent; ctx.globalAlpha = 0.55; ctx.fillRect(w / 2 - 16, 0, 3, h); ctx.fillRect(w / 2 + 13, 0, 3, h); ctx.globalAlpha = 1;
    // windows
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 15, y = r * rh + 25, ww = cw - 30, hh = rh - 56;
        // frame
        ctx.fillStyle = pal.trim; ctx.fillRect(x - 4, y - 4, ww + 8, hh + 8);
        ctx.fillStyle = '#213541'; ctx.fillRect(x - 1, y - 1, ww + 2, hh + 2);
        const wg = ctx.createLinearGradient(x, y, x + ww, y + hh);
        wg.addColorStop(0, '#4b8fa3'); wg.addColorStop(0.45, '#1a3a4b'); wg.addColorStop(1, '#122738');
        ctx.fillStyle = wg; ctx.fillRect(x + 1, y + 1, ww - 2, hh - 2);
        const glow = ((r * 7 + c * 13 + variant * 5) % 11) < 3;
        if (glow) {
          const lg = ctx.createLinearGradient(x, y, x, y + hh);
          lg.addColorStop(0, pal.lit); lg.addColorStop(1, '#c77c50');
          ctx.globalAlpha = 0.88; ctx.fillStyle = lg; ctx.fillRect(x + 1, y + 1, ww - 2, hh - 2); ctx.globalAlpha = 1;
          ctx.fillStyle = 'rgba(30,25,45,.28)'; ctx.fillRect(x + ww * 0.48, y + 1, 2, hh - 2);
          ctx.fillStyle = 'rgba(30,25,45,.35)'; ctx.fillRect(x + 1, y + hh * 0.42, ww - 2, 2);
        }
        // deco eyebrow
        ctx.fillStyle = pal.dark; ctx.fillRect(x - 6, y - 9, ww + 12, 4);
        ctx.fillStyle = pal.accent; ctx.fillRect(x + ww * 0.25, y - 11, ww * 0.5, 3);
        // little balcony
        if ((r + variant) % 3 === 0) {
          ctx.fillStyle = pal.trim; ctx.fillRect(x - 7, y + hh + 4, ww + 14, 4);
          for (let bx = x - 5; bx < x + ww + 5; bx += 7) {
            ctx.fillStyle = pal.dark; ctx.globalAlpha = 0.8; ctx.fillRect(bx, y + hh - 2, 2, 14);
          }
          ctx.globalAlpha = 1;
        }
      }
    }
    // streamlined speed lines at crown
    ctx.strokeStyle = pal.trim; ctx.lineWidth = 4; ctx.globalAlpha = 0.75;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(45 + i * 16, 16 + i * 5); ctx.lineTo(w - 45 - i * 16, 16 + i * 5); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  });
}

function makeGlassTexture(pal, variant) {
  return canvasTexture(256, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#2a4e6d'); g.addColorStop(0.4, '#14273f'); g.addColorStop(1, '#3c315e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const cols = 4, rows = 8, cw = w / cols, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 4, y = r * rh + 4, ww = cw - 8, hh = rh - 8;
        const id = (r * 31 + c * 17 + variant * 23) % 17;
        const tones = ['#183854', '#214f6c', '#2e6880', '#192f50', '#3c4e7d', '#203d5e'];
        ctx.fillStyle = tones[id % tones.length];
        ctx.fillRect(x, y, ww, hh);
        ctx.fillStyle = 'rgba(255,145,166,.12)';
        ctx.beginPath(); ctx.moveTo(x, y + hh * 0.55); ctx.lineTo(x + ww, y); ctx.lineTo(x + ww, y + hh * 0.3); ctx.lineTo(x, y + hh); ctx.fill();
        if (id === 2 || id === 9) {
          ctx.fillStyle = pal.lit; ctx.globalAlpha = 0.72; ctx.fillRect(x + 2, y + 2, ww - 4, hh - 4); ctx.globalAlpha = 1;
        } else if (id === 5) {
          ctx.fillStyle = '#5ad3da'; ctx.globalAlpha = 0.36; ctx.fillRect(x + 2, y + 2, ww - 4, hh - 4); ctx.globalAlpha = 1;
        }
      }
    }
    ctx.strokeStyle = 'rgba(147,201,222,.32)'; ctx.lineWidth = 3;
    for (let c = 0; c <= cols; c++) { ctx.beginPath(); ctx.moveTo(c * cw, 0); ctx.lineTo(c * cw, h); ctx.stroke(); }
    for (let r = 0; r <= rows; r++) { ctx.beginPath(); ctx.moveTo(0, r * rh); ctx.lineTo(w, r * rh); ctx.stroke(); }
    // sunset reflected in the glass
    const sg = ctx.createLinearGradient(0, h * 0.3, w, h * 0.7);
    sg.addColorStop(0, 'rgba(255,140,125,0)'); sg.addColorStop(0.5, 'rgba(255,150,131,.24)'); sg.addColorStop(1, 'rgba(255,110,170,0)');
    ctx.fillStyle = sg; ctx.fillRect(0, 0, w, h);
  });
}

function makeStuccoTexture(pal, variant) {
  return canvasTexture(256, 512, (ctx, w, h) => {
    ctx.fillStyle = pal.wall; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 550; i++) {
      ctx.fillStyle = `rgba(${variant % 2 ? '255,255,255' : '40,20,30'},${0.025 + Math.random() * 0.04})`;
      const x = Math.random() * w, y = Math.random() * h;
      ctx.fillRect(x, y, 3 + Math.random() * 16, 2 + Math.random() * 3);
    }
    const cols = 4, rows = 4, cw = w / cols, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      ctx.fillStyle = pal.dark; ctx.globalAlpha = 0.25; ctx.fillRect(0, r * rh + rh - 10, w, 4); ctx.globalAlpha = 1;
      ctx.fillStyle = pal.trim; ctx.globalAlpha = 0.35; ctx.fillRect(0, r * rh + rh - 5, w, 2); ctx.globalAlpha = 1;
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 22, y = r * rh + 40, ww = cw - 44, hh = rh - 92;
        ctx.fillStyle = pal.trim; ctx.fillRect(x - 5, y - 5, ww + 10, hh + 10);
        ctx.fillStyle = pal.window; ctx.fillRect(x, y, ww, hh);
        ctx.fillStyle = '#42768a'; ctx.fillRect(x + 3, y + 3, ww - 6, hh * 0.36);
        if ((r + c + variant) % 5 === 0) { ctx.fillStyle = pal.lit; ctx.globalAlpha = 0.8; ctx.fillRect(x + 2, y + 2, ww - 4, hh - 4); ctx.globalAlpha = 1; }
        ctx.fillStyle = 'rgba(15,25,40,.5)'; ctx.fillRect(x + ww / 2 - 1, y, 2, hh); ctx.fillRect(x, y + hh / 2 - 1, ww, 2);
        // shutters
        ctx.fillStyle = pal.dark; ctx.fillRect(x - 14, y, 10, hh); ctx.fillRect(x + ww + 4, y, 10, hh);
        for (let sy = y + 3; sy < y + hh; sy += 6) { ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x - 13, sy, 8, 2); ctx.fillRect(x + ww + 5, sy, 8, 2); }
        // window arch cap
        ctx.fillStyle = pal.trim; ctx.beginPath(); ctx.ellipse(x + ww / 2, y - 5, ww / 2 + 6, 11, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = pal.window; ctx.beginPath(); ctx.ellipse(x + ww / 2, y - 4, ww / 2 - 1, 7, 0, Math.PI, 0); ctx.fill();
        // flower box
        ctx.fillStyle = pal.dark; ctx.fillRect(x - 7, y + hh + 4, ww + 14, 6);
        ctx.fillStyle = pal.accent; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(x + 8 + k * (ww - 12) / 3, y + hh + 1, 4, 0, Math.PI * 2); ctx.fill(); }
      }
    }
  });
}

function makeWarehouseTexture(pal, variant) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = pal.wall; ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 12) {
      ctx.fillStyle = 'rgba(15,20,35,.2)'; ctx.fillRect(x, 0, 2, h);
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(x + 2, 0, 2, h);
    }
    ctx.fillStyle = 'rgba(20,25,35,.34)'; ctx.fillRect(0, 26, w, 4); ctx.fillRect(0, h - 28, w, 4);
    // clerestory windows
    ctx.fillStyle = '#142a38'; ctx.fillRect(24, 46, w - 48, 34);
    ctx.fillStyle = pal.window; ctx.fillRect(28, 50, w - 56, 26);
    for (let x = 28; x < w - 30; x += 26) { ctx.fillStyle = 'rgba(255,214,146,.58)'; ctx.fillRect(x + 2, 52, 10, 22); ctx.fillStyle = '#0e1b29'; ctx.fillRect(x + 22, 50, 3, 26); }
    ctx.fillStyle = pal.dark; ctx.globalAlpha = 0.65; ctx.fillRect(0, 96, w, 20); ctx.globalAlpha = 1;
    ctx.fillStyle = pal.trim; ctx.font = 'bold 25px "Bebas Neue", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(variant % 2 ? 'HARBOR FREIGHT CO.' : 'ATLANTIC COLD STORAGE', w / 2, 113);
    // roller doors
    ctx.fillStyle = 'rgba(20,25,35,.3)'; ctx.fillRect(28, 146, 86, 92); ctx.fillRect(142, 146, 86, 92);
    for (let y = 150; y < 236; y += 7) { ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(30, y, 82, 2); ctx.fillRect(144, y, 82, 2); }
  });
}

function makeVillaTexture(pal, variant) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = pal.wall; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(70,45,40,${0.02 + Math.random() * 0.04})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 3 + Math.random() * 18, 2);
    }
    const cols = 3, rows = 2, cw = w / cols, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw + 34, y = r * rh + 36, ww = cw - 68, hh = rh - 64;
        ctx.fillStyle = pal.dark; ctx.fillRect(x - 5, y - 5, ww + 10, hh + 10);
        ctx.fillStyle = '#1e3640'; ctx.fillRect(x, y, ww, hh);
        ctx.fillStyle = '#4b8592'; ctx.fillRect(x + 2, y + 2, ww - 4, hh * 0.3);
        if ((r + c + variant) % 4 === 0) { ctx.fillStyle = pal.lit; ctx.globalAlpha = 0.82; ctx.fillRect(x + 2, y + 2, ww - 4, hh - 4); ctx.globalAlpha = 1; }
        ctx.fillStyle = pal.trim; ctx.fillRect(x + ww / 2 - 2, y, 4, hh); ctx.fillRect(x, y + hh / 2 - 2, ww, 4);
        ctx.fillStyle = pal.dark; ctx.fillRect(x - 15, y, 11, hh); ctx.fillRect(x + ww + 4, y, 11, hh);
      }
      ctx.fillStyle = 'rgba(40,25,35,.18)'; ctx.fillRect(0, r * rh + rh - 20, w, 4);
    }
  });
}

const TEX_STYLES = {
  artdeco: { make: makeArtDecoTexture, rowsPerTile: 6, colsPerTile: 4, h: 512, w: 256 },
  glass: { make: makeGlassTexture, rowsPerTile: 8, colsPerTile: 4, h: 512, w: 256 },
  stucco: { make: makeStuccoTexture, rowsPerTile: 4, colsPerTile: 4, h: 512, w: 256 },
  warehouse: { make: makeWarehouseTexture, rowsPerTile: 1, colsPerTile: 1, h: 256, w: 256 },
  villa: { make: makeVillaTexture, rowsPerTile: 2, colsPerTile: 3, h: 256, w: 256 },
};

const SHOP_NAMES = {
  oceanBeach: ['EL SOL', 'LA FLOR', 'CORAL', 'TROPICANA', 'NEON PALMS', 'HOTEL MIRAMAR', 'FLAMINGO', 'SEA BREEZE', 'OCEAN CLUB', 'CASA ROSA'],
  washington: ['THE WAVE', 'STARLITE', 'PELICANO', 'MOONLIGHT', 'PARADISO', 'HOTEL LUNA', 'SUNSET ARMS', 'BLUE DAISY', 'VICE MUTUAL', 'DREAMER'],
  vicePoint: ['ATLANTIS', 'THE PALMS', 'HORIZON', 'AQUAMARINE', 'HOTEL MIRAGE', 'COCONUT', 'RIVIERA', 'COPPERTONE', 'HARBOR VIEW', 'ELECTRIC AVENUE'],
  downtown: ['MERIDIAN BANK', 'HELIOS', 'ORION', 'KRAKEN COLA', 'VICE MUTUAL', 'METROPOL', 'SUNSET TOWER', 'HARBOR NEWS', 'LUCKY 7', 'NEON FM'],
  littleHavana: ['CAFÉ CUBANO', 'EL BOHIO', 'SALSA', 'LA LUNA', 'TABACO', 'MERCADO', 'CASA RICO', 'FLOR DE MAYO', 'MÚSICA', 'BARBERÍA'],
  art: ['GALLERY 86', 'HOTEL EDISON', 'THE PRINT ROOM', 'VINYL', 'STUDIO 9', 'ODDITIES', 'NIGHT OWL', 'PAPER MOON', 'ECHO', 'THE ANNEX'],
  port: ['HARBOR FREIGHT', 'OSPREY LINES', 'TIDE & IRON', 'PORT CAFE', 'SALTY DOG', 'COLD STORAGE'],
  sunset: ['VILLA DEL MAR', 'CASA SOL', 'THE YACHT CLUB', 'LAGOON', 'HOTEL CORALIA', 'MARIPOSA', 'CAPRI', 'MIRAMAR'],
  starfish: ['VILLA MIRAMAR', 'CASA DEL SOL', 'LAS PALMAS', 'THE ORCHID', 'VILLA ROSA', 'MIRADOR'],
};

const BILLBOARDS = [
  { title: 'NEON FM 98.6', sub: 'ALL NIGHT FEVER · 霓虹调频', bg: ['#271145', '#e7338f'], ink: '#fff0f6', accent: '#3af2d4' },
  { title: 'KRAKEN COLA', sub: 'TASTE THE STORM · 释放海怪', bg: ['#062e38', '#0b7d86'], ink: '#fff4d6', accent: '#ffd25a' },
  { title: 'LUCKY PALMS', sub: 'YOUR LUCK STARTS TONIGHT', bg: ['#511029', '#f57c46'], ink: '#fff3e1', accent: '#4ff2d3' },
  { title: 'VICE MUTUAL', sub: 'BORROW AGAINST TOMORROW', bg: ['#161a3b', '#384ba5'], ink: '#fff3dd', accent: '#ff7da9' },
  { title: 'WAVE 106.2', sub: 'THE SOUND OF THE COAST', bg: ['#0d354d', '#30b9be'], ink: '#fff6dd', accent: '#ffdc77' },
  { title: 'OCEAN PIER', sub: 'RIDES · FOOD · SUNSETS', bg: ['#341559', '#e94f8a'], ink: '#fff5e6', accent: '#52ebd0' },
];

class TextureLab {
  constructor() {
    this.cache = new Map();
    this.facades = new Map();
    this.materials = new Map();
    this.palettes = Object.values(FACADE_PALETTES);
    // Pre-bake facades for each style and palette (two variants).
    for (const [style, def] of Object.entries(TEX_STYLES)) {
      this.facades.set(style, []);
      for (let p = 0; p < FACADE_PALETTES.length; p++) {
        this.facades.get(style).push([def.make(FACADE_PALETTES[p], 0), def.make(FACADE_PALETTES[p], 1)]);
      }
    }
  }
  facadeMaterial(style, paletteIndex, variant, bays, floors, tint = '#ffffff') {
    const key = `${style}|${paletteIndex}|${variant}|${bays}|${floors}|${tint}`;
    if (this.materials.has(key)) return this.materials.get(key);
    const def = TEX_STYLES[style];
    const src = this.facades.get(style)[paletteIndex % FACADE_PALETTES.length][variant % 2];
    const tex = src.clone(); tex.needsUpdate = true;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    if (style === 'warehouse') { tex.repeat.set(Math.max(1, Math.round(bays / 8)), Math.max(1, Math.round(floors * 3.5 / 13))); }
    else { tex.repeat.set(Math.max(0.5, bays / def.colsPerTile), Math.max(0.5, floors / def.rowsPerTile)); }
    const mat = new THREE.MeshStandardMaterial({
      map: tex, color: tint, roughness: style === 'glass' ? 0.28 : 0.74, metalness: style === 'glass' ? 0.5 : 0.04,
      emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: style === 'glass' ? 0.36 : 0.18,
    });
    this.materials.set(key, mat);
    return mat;
  }
  neon(text, opts = {}) {
    const key = `neon|${text}|${JSON.stringify(opts)}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const vertical = !!opts.vertical;
    const w = vertical ? 160 : (opts.w || 640), h = vertical ? (opts.h || 560) : (opts.h || 160);
    const color = opts.color || '#ff65a7', glow = opts.glow || '#ff2a84', core = opts.core || '#fff3f4';
    const tex = canvasTexture(w, h, (ctx) => {
      ctx.clearRect(0, 0, w, h);
      if (opts.bg !== false) {
        ctx.fillStyle = opts.plate || 'rgba(11,10,31,.88)';
        const r = vertical ? 26 : 22;
        ctx.beginPath(); ctx.roundRect(5, 5, w - 10, h - 10, r); ctx.fill();
        ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.shadowColor = glow; ctx.shadowBlur = 14; ctx.stroke();
        ctx.strokeStyle = opts.accent || '#52ead3'; ctx.lineWidth = 2; ctx.shadowBlur = 6;
        ctx.beginPath(); ctx.roundRect(15, 15, w - 30, h - 30, r - 9); ctx.stroke();
      }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const lines = opts.lines || (vertical ? text.split(' ') : [text]);
      let fontSize = vertical ? Math.min(68, (h - 70) / Math.max(2, lines.length) * 0.82) : Math.min(112, h * 0.62);
      ctx.font = `${opts.italic === false ? '' : 'italic '}${opts.weight || 400} ${fontSize}px "Bebas Neue", "Arial Narrow", sans-serif`;
      let maxW = 0; for (const ln of lines) maxW = Math.max(maxW, ctx.measureText(ln).width);
      const fit = Math.min(1, (w - 58) / maxW); fontSize *= fit;
      ctx.font = `${opts.italic === false ? '' : 'italic '}${opts.weight || 400} ${fontSize}px "Bebas Neue", "Arial Narrow", sans-serif`;
      const lh = fontSize * 0.9;
      const startY = h / 2 - (lines.length - 1) * lh / 2 + (vertical ? 0 : 1);
      ctx.shadowColor = glow; ctx.shadowBlur = 24;
      for (const [idx, ln] of lines.entries()) {
        const yy = startY + idx * lh;
        ctx.strokeStyle = glow; ctx.lineWidth = 7; ctx.strokeText(ln, w / 2, yy);
        ctx.fillStyle = color; ctx.fillText(ln, w / 2, yy);
        ctx.shadowBlur = 5; ctx.fillStyle = core; ctx.globalAlpha = 0.47; ctx.fillText(ln, w / 2, yy - 1); ctx.globalAlpha = 1; ctx.shadowBlur = 24;
      }
    });
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    const out = { tex, mat };
    this.cache.set(key, out);
    return out;
  }
  billboard(b, idx) {
    const key = `bb|${idx}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const tex = canvasTexture(1024, 448, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, b.bg[0]); g.addColorStop(1, b.bg[1]);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = b.accent; ctx.globalAlpha = 0.16;
      for (let i = 0; i < 8; i++) { ctx.save(); ctx.translate(w * 0.82, h * 0.45); ctx.rotate(-0.42 + i * 0.07); ctx.fillRect(-500, -14 - i * 22, 1100, 8); ctx.restore(); }
      ctx.globalAlpha = 1;
      // stylised sun / palm emblem
      ctx.fillStyle = b.accent; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(w * 0.81, h * 0.46, 108, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
      for (let i = 0; i < 5; i++) { ctx.fillStyle = b.bg[0]; ctx.fillRect(w * 0.81 - 112, h * 0.46 + 16 + i * 18, 224, 5); }
      ctx.strokeStyle = b.accent; ctx.lineWidth = 5; ctx.strokeRect(22, 22, w - 44, h - 44);
      ctx.fillStyle = b.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = 'italic 400 166px "Bebas Neue", sans-serif';
      ctx.fillText(b.title, 52, h * 0.43);
      ctx.fillStyle = b.accent; ctx.font = '400 44px "Bebas Neue", "Microsoft YaHei", sans-serif';
      ctx.fillText(b.sub, 58, h * 0.77);
      ctx.fillStyle = b.ink; ctx.globalAlpha = 0.65; ctx.fillRect(58, h * 0.66, 390, 3); ctx.globalAlpha = 1;
    });
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.1, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.6 });
    const out = { tex, mat };
    this.cache.set(key, out);
    return out;
  }
}

// ---------------------------------------------------------------------------
// City
// ---------------------------------------------------------------------------

export class City {
  constructor(scene) {
    this.scene = scene;
    this.rnd = mulberry32(19860816);
    this.lab = new TextureLab();
    this.colliders = [];
    this.buildings = [];
    this.signMats = [];
    this.anim = [];
    this.nodes = new Map();
    this.edges = [];
    this.adj = new Map();
    this.landmarks = {};
    this.specialBlocks = new Map();
    this.palms = [];
    this.streetLights = [];
    this.billboardSpots = [];
    this.batches = new Map();
    this._bodyMap = new Map();
    this._signMap = new Map();
    this.pier = { xMin: 698, xMax: 850, zMin: 382, zMax: 402 };
    this._buildGraph();
    this._buildAll();
  }

  nodeId(x, z) { return `${Math.round(x)},${Math.round(z)}`; }
  addNode(x, z) {
    const id = this.nodeId(x, z);
    if (!this.nodes.has(id)) {
      const node = { id, x, z, edges: [] };
      this.nodes.set(id, node); this.adj.set(id, []);
    }
    return this.nodes.get(id);
  }
  addEdge(x1, z1, x2, z2, bridge = false) {
    const a = this.addNode(x1, z1), b = this.addNode(x2, z2);
    const edge = { id: this.edges.length, a: a.id, b: b.id, x1, z1, x2, z2, bridge, length: Math.hypot(x2 - x1, z2 - z1) };
    edge.dx = (x2 - x1) / edge.length; edge.dz = (z2 - z1) / edge.length;
    this.edges.push(edge); a.edges.push(edge); b.edges.push(edge);
    this.adj.get(a.id).push(edge); this.adj.get(b.id).push(edge);
    return edge;
  }
  _buildGraph() {
    for (const isl of ISLANDS) {
      const { xs, zs } = isl;
      for (const x of xs) for (let i = 0; i < zs.length; i++) this.addNode(x, zs[i]);
      for (const z of zs) for (const x of xs) this.addNode(x, z);
      for (const x of xs) for (let i = 0; i < zs.length - 1; i++) this.addEdge(x, zs[i], x, zs[i + 1], false);
      for (const z of zs) for (let i = 0; i < xs.length - 1; i++) this.addEdge(xs[i], z, xs[i + 1], z, false);
    }
    for (const b of BRIDGES) { b.edge = this.addEdge(b.x1, b.z1, b.x2, b.z2, true); b.edge.bridgeName = b.name; this.bridgeEdges = this.bridgeEdges || []; this.bridgeEdges.push(b.edge); }
    for (const e of this.edges) { e.isBridge = !!e.bridge; }
  }
  otherNode(edge, nodeId) { return edge.a === nodeId ? edge.b : edge.a; }
  nodeOf(id) { return this.nodes.get(id); }
  edgeDirFrom(edge, fromId) {
    const to = this.otherNode(edge, fromId);
    const a = this.nodes.get(fromId), b = this.nodes.get(to);
    return { from: fromId, to, dx: (b.x - a.x) / edge.length, dz: (b.z - a.z) / edge.length };
  }
  dirsAt(nodeId) {
    const n = this.nodes.get(nodeId);
    return this.adj.get(nodeId).map(edge => {
      const to = this.otherNode(edge, nodeId);
      const b = this.nodes.get(to);
      return { edge, to, dx: (b.x - n.x) / edge.length, dz: (b.z - n.z) / edge.length, bridge: edge.bridge };
    });
  }
  // A point on a lane. dir = +1 means edge.a -> edge.b, -1 opposite.
  lanePoint(edge, dir, along, lateral = CFG.LANE) {
    const x1 = dir > 0 ? edge.x1 : edge.x2, z1 = dir > 0 ? edge.z1 : edge.z2;
    const dx = edge.dx * dir, dz = edge.dz * dir;
    const rx = -dz, rz = dx;
    return { x: x1 + dx * along + rx * lateral, z: z1 + dz * along + rz * lateral, dx, dz };
  }
  nearestEdgePoint(x, z, filter = null) {
    let best = null, bd = Infinity;
    for (const e of this.edges) {
      if (filter && !filter(e)) continue;
      const vx = x - e.x1, vz = z - e.z1;
      let t = (vx * e.dx + vz * e.dz) / e.length;
      t = Math.max(0, Math.min(1, t));
      const qx = e.x1 + e.dx * e.length * t, qz = e.z1 + e.dz * e.length * t;
      const d = dist2(x, z, qx, qz);
      if (d < bd) { bd = d; best = { edge: e, t, x: qx, z: qz, dx: e.dx, dz: e.dz, dist: Math.sqrt(d) }; }
    }
    return best;
  }

  _buildAll() {
    this._buildSky();
    this._buildRain();
    this._buildWater();
    this._buildGround();
    this._buildRoads();
    this._registerSpecialBlocks();
    this._buildBlocks();
    this._buildSpecialPlaces();
    this._buildPierAndBeach();
    this._buildProps();
    this._buildPalms();
    this._buildStreetLights();
    this._buildCrosswalks();
    this._buildStreetFurniture();
    this._buildMurals();
    this._flushBatches();
    this._flushMerged(this._signMap);
    this._flushMerged(this._bodyMap);
  }

  _addBodyGeo(mat, geo, x, y, z) {
    geo.translate(x, y, z);
    let arr = this._bodyMap.get(mat); if (!arr) { arr = []; this._bodyMap.set(mat, arr); }
    arr.push(geo);
  }
  _addSignPlane(mat, w, h, x, y, z, rotY) {
    const g = new THREE.PlaneGeometry(w, h); g.rotateY(rotY); g.translate(x, y, z);
    let arr = this._signMap.get(mat); if (!arr) { arr = []; this._signMap.set(mat, arr); }
    arr.push(g);
  }
  _flushMerged(map) {
    for (const [mat, arr] of map) {
      const merged = mergeGeometries(arr, false); if (!merged) continue;
      const mesh = new THREE.Mesh(merged, mat); this.scene.add(mesh);
    }
    map.clear();
  }

  _buildSky() {
    const sunDir = new THREE.Vector3(-0.58, 0.18, 0.6).normalize();
    this.sunDir = sunDir;
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { uTime: { value: 0 }, uSunDir: { value: sunDir } },
      vertexShader: `
        varying vec3 vDir;
        void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: `
        precision highp float;
        varying vec3 vDir; uniform float uTime; uniform vec3 uSunDir;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y); }
        float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*noise(p); p=p*2.03+vec2(3.1,1.7); a*=.5; } return v; }
        void main(){
          vec3 d=normalize(vDir);
          float h=clamp(d.y,0.,1.);
          // 低压 · 铁灰与凝血色的天幕：太阳被厚云压成一块暗红的烙印
          vec3 zen=vec3(.012,.016,.040), mid=vec3(.085,.060,.110), hor=vec3(.40,.12,.09);
          vec3 col=mix(hor,mid,smoothstep(0.,.24,h));
          col=mix(col,zen,smoothstep(.16,.72,h));
          float sd=max(dot(d,normalize(uSunDir)),0.);
          col+=vec3(1.0,.25,.12)*pow(sd,10.)*.15;
          col+=vec3(.9,0.,.18)*pow(sd,30.)*.08;
          col+=vec3(1.0,.36,.18)*smoothstep(.9990,.99945,sd)*.88;
          col+=vec3(.85,.22,.14)*smoothstep(.997,.9992,sd)*.30;
          // 盖住天空的翻滚厚云
          vec2 uv=d.xz/(d.y+.30)*1.85;
          float n=fbm(uv*1.2+vec2(uTime*.009,1.3));
          float band=smoothstep(.005,.15,h)*smoothstep(.86,.20,h);
          float cloud=smoothstep(.30,.67,n)*band;
          vec3 cc=mix(vec3(.050,.042,.062),vec3(.34,.115,.095),pow(sd,2.5));
          col=mix(col,cc,cloud*.86);
          // 低垂的雨云拉丝
          float n2=fbm(uv*vec2(.62,2.7)+vec2(-uTime*.004,4.));
          col=mix(col,vec3(.22,.10,.11),smoothstep(.44,.78,n2)*smoothstep(.16,.32,h)*smoothstep(.72,.30,h)*.52);
          // 铁锈色的海雾压在地平线上
          col=mix(col,vec3(.34,.135,.115),pow(1.-h,10.)*.55);
          gl_FragColor=vec4(col,1.);
        }
      `,
    });
    this.skyMat = skyMat;
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(2600, 40, 24), skyMat);
    this.sky.frustumCulled = false; this.sky.renderOrder = -20;
    this.scene.add(this.sky);

    this.hemi = new THREE.HemisphereLight(0x69758f, 0x3d2c2c, 0.95);
    this.scene.add(this.hemi);
    this.ambient = new THREE.AmbientLight(0x30344b, 0.62);
    this.scene.add(this.ambient);
    const dl = new THREE.DirectionalLight(0xd38a68, 2.15);
    dl.position.copy(sunDir).multiplyScalar(500); dl.target.position.set(0, 0, 0);
    this.scene.add(dl); this.scene.add(dl.target); this.sunLight = dl;
    const fill = new THREE.DirectionalLight(0x4c6078, 0.26);
    fill.position.set(280, 150, -320); this.scene.add(fill);
    this.scene.fog = new THREE.FogExp2(0x35222c, 0.00122);
  }

  _buildWater() {
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec3 vWorld;
        void main(){ vec4 wp=modelMatrix*vec4(position,1.0); vWorld=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }
      `,
      fragmentShader: `
        precision highp float;
        varying vec3 vWorld; uniform float uTime;
        float hash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
        float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y); }
        void main(){
          vec2 p=vWorld.xz*.09;
          float t=uTime;
          float w=sin(p.x*1.6+t*.7)+sin(p.y*2.2-t*.54)+sin((p.x+p.y)*1.1+t*.31)*.8+sin((p.x-p.y)*2.7+t*.83)*.35;
          vec3 deep=vec3(.010,.030,.048), teal=vec3(.025,.105,.13), rose=vec3(.245,.085,.10);
          vec3 col=mix(deep,teal,.44+.17*w);
          float rip=smoothstep(.75,1.55,w);
          col=mix(col,vec3(.20,.34,.39),rip*.22);
          // warm sky glints, denser toward the horizon/sun
          float sp=smoothstep(.86,.99,noise(p*vec2(7.5,23.)+vec2(t*.22,-t*.14)))*smoothstep(.2,1.4,w);
          col+=vec3(.70,.29,.18)*sp*.24;
          vec3 v=normalize(cameraPosition-vWorld);
          float fres=pow(1.-clamp(v.y,0.,1.),3.2);
          col=mix(col,mix(rose,vec3(.43,.22,.16),.35),fres*.72);
          float dist=length(cameraPosition.xz-vWorld.xz);
          col=mix(col,vec3(.26,.105,.09),smoothstep(450.,1750.,dist)*.66);
          gl_FragColor=vec4(col,1.0);
        }
      `,
    });
    this.waterMat = mat;
    const geo = new THREE.PlaneGeometry(6000, 6000, 1, 1); geo.rotateX(-Math.PI / 2);
    this.water = new THREE.Mesh(geo, mat); this.water.position.set(0, -0.55, 0); this.water.renderOrder = -2;
    this.scene.add(this.water);
    // shore foam strips around each beach edge (east coast)
    const foamMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: `
        precision highp float; varying vec2 vUv; uniform float uTime;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
        void main(){
          float n=noise(vec2(vUv.x*18.0+uTime*.12,vUv.y*5.0));
          float wave=sin(vUv.x*34.0+uTime*.55)*.5+.5;
          float foam=smoothstep(.42,.72,n*.65+wave*.4)*smoothstep(0.,.21,vUv.y)*smoothstep(.58,.26,vUv.y);
          gl_FragColor=vec4(vec3(1.,.89,.82),foam*.6);
        }
      `,
    });
    this.foamMat = foamMat;
    const foam = new THREE.Mesh(new THREE.PlaneGeometry(1200, 8, 1, 1), foamMat);
    foam.rotation.x = -Math.PI / 2; foam.position.set(0, -0.51, 706); this.scene.add(foam);
    this._foam = foam;
  }

  // Low, cold rain streaks around the camera. Kept as one LineSegments draw call
  // so the weather costs almost nothing; drops wrap around the camera as it moves.
  _buildRain() {
    const N = 520;
    const pos = new Float32Array(N * 6);
    this.rainDrops = [];
    for (let i = 0; i < N; i++) {
      this.rainDrops.push({
        ox: (Math.random() - 0.5) * 74, oz: (Math.random() - 0.5) * 74,
        y: Math.random() * 30 - 2, sp: 20 + Math.random() * 16, len: 0.28 + Math.random() * 0.6,
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.LineBasicMaterial({ color: 0xaab6d0, transparent: true, opacity: 0.24, depthWrite: false, fog: false });
    const rain = new THREE.LineSegments(geo, mat);
    rain.frustumCulled = false; rain.renderOrder = 6;
    this.scene.add(rain);
    this.rain = rain; this.rainPos = pos; this._rainLast = null;
  }

  _updateRain(dt, camera) {
    if (!this.rain || !camera) return;
    const px = camera.position.x, pz = camera.position.z;
    const b = this.landmarks?.bank?.lobby;
    const indoors = !!b && px > b.minX - 1.5 && px < b.maxX + 1.5 && pz > b.minZ - 1.5 && pz < b.maxZ + 1.5 && camera.position.y < 12;
    this.rain.visible = !indoors;
    if (indoors) return;
    const pos = this.rainPos, drops = this.rainDrops;
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      d.y -= d.sp * dt; d.ox += 2.2 * dt; d.oz += 0.8 * dt;
      if (d.y < -0.4) { d.y = 16 + Math.random() * 18; d.ox = (Math.random() - 0.5) * 74; d.oz = (Math.random() - 0.5) * 74; }
      const k = i * 6, x = px + d.ox, z = pz + d.oz;
      pos[k] = x; pos[k + 1] = d.y; pos[k + 2] = z;
      pos[k + 3] = x + 0.14 + d.len * 0.12; pos[k + 4] = d.y + d.len; pos[k + 5] = z + 0.05;
    }
    this.rain.geometry.attributes.position.needsUpdate = true;
  }

  _buildGround() {
    // land masses
    const baseMat = new THREE.MeshStandardMaterial({ color: 0xb7a79f, roughness: 0.92, metalness: 0 });
    this.baseMat = baseMat;
    for (const isl of ISLANDS) {
      const w = isl.xMax - isl.xMin, d = isl.zMax - isl.zMin;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, d), baseMat);
      slab.position.set((isl.xMin + isl.xMax) / 2, -0.25, (isl.zMin + isl.zMax) / 2);
      this.scene.add(slab);
    }
    // quay walls: dark teal rim strips around land edges to add depth
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x3e4a58, roughness: 0.9 });
    for (const isl of ISLANDS) {
      const w = isl.xMax - isl.xMin, d = isl.zMax - isl.zMin, cx = (isl.xMin + isl.xMax) / 2, cz = (isl.zMin + isl.zMax) / 2;
      const add = (sx, sz, x, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(sx, 0.9, sz), rimMat); m.position.set(x, -0.18, z); this.scene.add(m); };
      add(w + 1.2, 0.7, cx, isl.zMin - 0.2); add(w + 1.2, 0.7, cx, isl.zMax + 0.2);
      add(0.7, d + 1.2, isl.xMin - 0.2, cz); add(0.7, d + 1.2, isl.xMax + 0.2, cz);
    }
    // sidewalk texture
    const tile = canvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#b7a8a5'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 500; i++) { ctx.fillStyle = `rgba(${Math.random() > .5 ? '255,240,225' : '40,35,55'},${0.025 + Math.random() * 0.035})`; ctx.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 10, 2 + Math.random() * 4); }
      ctx.strokeStyle = 'rgba(75,62,78,.32)'; ctx.lineWidth = 3;
      for (let i = 0; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * w / 2, 0); ctx.lineTo(i * w / 2, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * h / 2); ctx.lineTo(w, i * h / 2); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,220,205,.13)'; for (let i = 0; i < 4; i++) ctx.fillRect(0, i * 64 + 4, w, 2);
    });
    this.sidewalkMat = new THREE.MeshStandardMaterial({ map: tile, roughness: 0.84, metalness: 0.02 });
    this.sidewalkMat.map.repeat.set(1, 1);
    // perimeter promenades (surrounding the outer road ring)
    for (const isl of ISLANDS) {
      const addPad = (x0, x1, z0, z1) => {
        const w = x1 - x0, d = z1 - z0; if (w <= 0 || d <= 0) return;
        const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2);
        const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 4.2, uv.getY(i) * d / 4.2);
        const m = new THREE.Mesh(g, this.sidewalkMat); m.position.set((x0 + x1) / 2, 0.045, (z0 + z1) / 2); m.receiveShadow = true; this.scene.add(m);
      };
      const xMin = isl.xs[0], xMax = isl.xs[isl.xs.length - 1], zMin = isl.zs[0], zMax = isl.zs[isl.zs.length - 1];
      addPad(isl.xMin, isl.xMax, isl.zMin, zMin - CFG.ROAD_HALF);
      addPad(isl.xMin, isl.xMax, zMax + CFG.ROAD_HALF, isl.zMax);
      addPad(isl.xMin, xMin - CFG.ROAD_HALF, zMin - CFG.ROAD_HALF, zMax + CFG.ROAD_HALF);
      addPad(xMax + CFG.ROAD_HALF, isl.xMax, zMin - CFG.ROAD_HALF, zMax + CFG.ROAD_HALF);
      // grass green promenade accent near waterfront
      const grassMat = new THREE.MeshStandardMaterial({ color: 0x357a68, roughness: 0.96 });
      if (isl.id === 'main' || isl.id === 'east') {
        const g = new THREE.PlaneGeometry(12, isl.zMax - isl.zMin - 20); g.rotateX(-Math.PI / 2);
        const side = isl.id === 'main' ? isl.xMin + 24 : isl.xMin + 20;
        const m = new THREE.Mesh(g, grassMat); m.position.set(side, 0.055, (isl.zMin + isl.zMax) / 2); this.scene.add(m);
      }
    }
    // beach sand
    const sandTex = canvasTexture(256, 256, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#e6c393'); g.addColorStop(0.7, '#f0d3a7'); g.addColorStop(1, '#e4c08d');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 1300; i++) { ctx.fillStyle = `rgba(${Math.random() > .5 ? '255,246,222' : '100,71,48'},${.04 + Math.random() * .08})`; ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    });
    const sandMat = new THREE.MeshStandardMaterial({ map: sandTex, roughness: 0.94 });
    sandMat.map.repeat.set(1, 1);
    const sg = new THREE.PlaneGeometry(66, 1190); sg.rotateX(-Math.PI / 2);
    const suv = sg.attributes.uv; for (let i = 0; i < suv.count; i++) suv.setXY(i, suv.getX(i) * 66 / 9, suv.getY(i) * 1190 / 9);
    const sand = new THREE.Mesh(sg, sandMat); sand.position.set(636 + 33, 0.062, 10); this.scene.add(sand);
    // wet dark strip on beach
    const wet = new THREE.Mesh(new THREE.PlaneGeometry(18, 1190), new THREE.MeshStandardMaterial({ color: 0xb18e72, roughness: 0.46, metalness: 0.12 }));
    wet.rotation.x = -Math.PI / 2; wet.position.set(693, 0.064, 10); this.scene.add(wet);
  }

  _roadPlane(w, d, mat, x, z, y = 0.03, rotY = 0) {
    const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.rotation.y = rotY; m.receiveShadow = true; this.scene.add(m); return m;
  }

  _buildRoads() {
    const asphalt = canvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#292b3c'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 1900; i++) { ctx.fillStyle = `rgba(${Math.random() > .5 ? '190,205,230' : '5,8,20'},${0.025 + Math.random() * .055})`; const s = 1 + Math.random() * 2; ctx.fillRect(Math.random() * w, Math.random() * h, s, s); }
      // subtle worn patches
      for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(10,12,25,.08)'; ctx.beginPath(); ctx.ellipse(Math.random() * w, Math.random() * h, 24 + Math.random() * 38, 8 + Math.random() * 15, Math.random() * 3, 0, 7); ctx.fill(); }
    });
    asphalt.anisotropy = 8;
    this.asphaltMat = new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.72, metalness: 0.06, color: 0xffffff });
    this._roadPlane(5000, 5000, new THREE.MeshStandardMaterial({ color: 0x222334, roughness: 0.8 }), 0, 0, -0.005);
    // marking texture: U runs along the road, V across it
    const lined = canvasTexture(512, 128, (ctx, w, h) => {
      ctx.drawImage(asphalt.image, 0, 0, 256, 256, 0, 0, w, h);
      ctx.fillStyle = 'rgba(238,226,203,.8)'; ctx.fillRect(0, 8, w, 3); ctx.fillRect(0, h - 11, w, 3);
      ctx.fillStyle = 'rgba(249,200,92,.86)';
      ctx.fillRect(0, h / 2 - 4, w * 0.48, 2.5); ctx.fillRect(w * 0.56, h / 2 - 4, w * 0.44, 2.5);
      ctx.fillRect(0, h / 2 + 2, w * 0.48, 2.5); ctx.fillRect(w * 0.56, h / 2 + 2, w * 0.44, 2.5);
      ctx.fillStyle = 'rgba(240,232,212,.34)';
      for (let x = 12; x < w; x += 54) { ctx.fillRect(x, h * 0.25 - 1.5, 22, 2.5); ctx.fillRect(x, h * 0.75 - 1.5, 22, 2.5); }
    });
    lined.wrapS = lined.wrapT = THREE.RepeatWrapping;
    this.roadLineMat = new THREE.MeshStandardMaterial({ map: lined, roughness: 0.68, metalness: 0.07, color: 0xffffff });
    this.roadPlainGeo = new THREE.PlaneGeometry(1, 1); this.roadPlainGeo.rotateX(-Math.PI / 2);
    const edgeGeos = [], nodeGeos = [];
    for (const e of this.edges) {
      const g = new THREE.PlaneGeometry(e.length, CFG.ROAD_HALF * 2); g.rotateX(-Math.PI / 2);
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * e.length / 16, uv.getY(i));
      g.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.atan2(-e.dz, e.dx)).setPosition((e.x1 + e.x2) / 2, 0.036, (e.z1 + e.z2) / 2));
      edgeGeos.push(g);
      if (e.bridge) this._buildBridge(e);
    }
    const edgeMesh = new THREE.Mesh(mergeGeometries(edgeGeos, false), this.roadLineMat); this.scene.add(edgeMesh);
    // intersections (plain asphalt squares slightly raised)
    for (const n of this.nodes.values()) {
      const g = new THREE.PlaneGeometry(CFG.ROAD_HALF * 2 + 0.05, CFG.ROAD_HALF * 2 + 0.05); g.rotateX(-Math.PI / 2);
      const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2.2, uv.getY(i) * 2.2);
      g.translate(n.x, 0.04, n.z); nodeGeos.push(g);
    }
    const nodeMesh = new THREE.Mesh(mergeGeometries(nodeGeos, false), this.asphaltMat); this.scene.add(nodeMesh);
  }

  _buildBridge(e) {
    const cx = (e.x1 + e.x2) / 2, cz = (e.z1 + e.z2) / 2;
    const ang = Math.atan2(-e.dz, e.dx);
    const railMat = new THREE.MeshStandardMaterial({ color: 0x856b72, roughness: 0.56, metalness: 0.35 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x7cf7e2, toneMapped: false });
    const sideOffset = CFG.ROAD_HALF + 0.9;
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(e.length, 1.15, 0.45), railMat);
      rail.position.set(cx - e.dz * sideOffset * s, 0.6, cz + e.dx * sideOffset * s); rail.rotation.y = ang; this.scene.add(rail);
      const top = new THREE.Mesh(new THREE.BoxGeometry(e.length, 0.13, 0.18), glowMat);
      top.position.set(cx - e.dz * sideOffset * s, 1.2, cz + e.dx * sideOffset * s); top.rotation.y = ang; this.scene.add(top);
      // colliders for each 8m rail segment keep cars from leaving bridge
      const segs = Math.ceil(e.length / 10);
      for (let i = 0; i < segs; i++) {
        const a = (i + 0.5) / segs; const px = e.x1 + (e.x2 - e.x1) * a - e.dz * sideOffset * s, pz = e.z1 + (e.z2 - e.z1) * a + e.dx * sideOffset * s;
        const halfLong = e.length / segs / 2, halfWide = 0.25;
        const hx = Math.abs(e.dx) * halfLong + Math.abs(e.dz) * halfWide, hz = Math.abs(e.dz) * halfLong + Math.abs(e.dx) * halfWide;
        this.colliders.push({ minX: px - hx, maxX: px + hx, minZ: pz - hz, maxZ: pz + hz, kind: 'rail' });
      }
    }
    // support pylons / suspension posts
    const pylonMat = new THREE.MeshStandardMaterial({ color: 0xd0bbb0, roughness: 0.82 });
    for (const t of [0.22, 0.5, 0.78]) {
      for (const s of [-1, 1]) {
        const px = e.x1 + (e.x2 - e.x1) * t - e.dz * (sideOffset + 0.8) * s, pz = e.z1 + (e.z2 - e.z1) * t + e.dx * (sideOffset + 0.8) * s;
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 4.6, 0.9), pylonMat); p.position.set(px, 0.4, pz); this.scene.add(p);
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), new THREE.MeshBasicMaterial({ color: s > 0 ? 0xffd88b : 0xff6da9, toneMapped: false }));
        lamp.position.set(px, 2.9, pz); this.scene.add(lamp);
      }
    }
    const deck = new THREE.Mesh(new THREE.BoxGeometry(e.length + 2, 0.55, CFG.ROAD_HALF * 2 + 3.2), new THREE.MeshStandardMaterial({ color: 0x6f6170, roughness: 0.82 }));
    deck.position.set(cx, -0.33, cz); deck.rotation.y = ang; this.scene.add(deck);
  }

  _buildCrosswalks() {
    const tex = canvasTexture(128, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(244,232,210,.72)';
      for (let x = 6; x < w; x += 25) ctx.fillRect(x, 4, 13, h - 8);
    });
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.8 });
    const geo = new THREE.PlaneGeometry(3.0, CFG.ROAD_HALF * 2 - 2.0); geo.rotateX(-Math.PI / 2);
    const list = [];
    for (const n of this.nodes.values()) {
      for (let k = 0; k < 4; k++) list.push({ x: n.x, z: n.z, k, rot: k % 2 === 0 ? 0 : Math.PI / 2, off: (k < 2 ? -1 : 1) * (CFG.ROAD_HALF + 1.7), sign: k % 2 === 0 ? 1 : -1 });
    }
    const inst = new THREE.InstancedMesh(geo, mat, list.length);
    const dummy = new THREE.Object3D();
    list.forEach((d, i) => {
      if (d.k % 2 === 0) dummy.position.set(d.x + d.off, 0.048, d.z); else dummy.position.set(d.x, 0.048, d.z + d.off);
      dummy.rotation.set(0, d.k % 2 === 0 ? 0 : Math.PI / 2, 0); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true; this.scene.add(inst);
  }

  addCollider(x0, x1, z0, z1, kind = 'building') { this.colliders.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, kind }); }

  _addBatch(name, x, y, z, sx, sy, sz, color, rx = 0, ry = 0, rz = 0) {
    let b = this.batches.get(name);
    if (!b) { b = { items: [] }; this.batches.set(name, b); }
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'XYZ')),
      new THREE.Vector3(sx, sy, sz),
    );
    b.items.push({ m, c: new THREE.Color(color) });
  }

  _flushBatches() {
    const defs = {
      roof: { geo: new THREE.BoxGeometry(1, 1, 1), mat: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.74, metalness: 0.12 }) },
      trim: { geo: new THREE.BoxGeometry(1, 1, 1), mat: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, metalness: 0.08 }) },
      plinth: { geo: new THREE.BoxGeometry(1, 1, 1), mat: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.68, metalness: 0.08 }) },
      awning: { geo: new THREE.BoxGeometry(1, 1, 1), mat: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.64 }) },
      windows: { geo: new THREE.BoxGeometry(1, 1, 1), mat: new THREE.MeshBasicMaterial({ color: 0xffffff }) },
      tank: { geo: new THREE.CylinderGeometry(1.6, 1.6, 2.8, 10), mat: new THREE.MeshStandardMaterial({ color: 0x8d7c91, roughness: 0.85 }) },
      mast: { geo: new THREE.CylinderGeometry(0.14, 0.3, 12, 6), mat: new THREE.MeshStandardMaterial({ color: 0xbcb8cb, metalness: 0.7, roughness: 0.3 }) },
      beacon: { geo: new THREE.SphereGeometry(0.33, 8, 6), mat: new THREE.MeshBasicMaterial({ color: 0xff5d83, toneMapped: false }) },
      metal: { geo: new THREE.BoxGeometry(1, 1, 1), mat: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.56, metalness: 0.35 }) },
      neonBar: { geo: new THREE.BoxGeometry(1, 1, 1), mat: new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }) },
    };
    for (const [name, b] of this.batches) {
      const def = defs[name]; if (!def) continue;
      const inst = new THREE.InstancedMesh(def.geo, def.mat, b.items.length);
      const useColor = name !== 'tank' && name !== 'mast' && name !== 'beacon';
      b.items.forEach((it, i) => { inst.setMatrixAt(i, it.m); if (useColor) inst.setColorAt(i, it.c); });
      inst.instanceMatrix.needsUpdate = true; if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      inst.frustumCulled = false; this.scene.add(inst);
    }
    this.batches.clear();
  }

  // -------------------------------------------------------------------------
  // Buildings
  // -------------------------------------------------------------------------

  _registerSpecialBlocks() {
    const S = this.specialBlocks;
    S.set('-480,200', { type: 'safehouse' });
    S.set('535,320', { type: 'club' });
    S.set('-44,-100', { type: 'mansion' });
    S.set('-370,-40', { type: 'bank' });
    S.set('-370,80', { type: 'park', name: 'PALM COURT' });
    S.set('305,80', { type: 'park', name: 'LUNA GARDENS' });
    S.set('-590,-280', { type: 'portYard' });
    S.set('420,440', { type: 'parking' });
  }

  _districtKey(isl, cx, cz) {
    if (isl.id === 'starfish') return 'starfish';
    if (isl.id === 'sunset') return 'sunset';
    if (isl.id === 'east') return cz < -180 ? 'vicePoint' : cz < 190 ? 'washington' : 'oceanBeach';
    if (cx > -365) return 'downtown';
    if (cz > 130) return 'littleHavana';
    if (cz < -200) return 'port';
    return 'art';
  }

  _buildBlocks() {
    const rnd = this.rnd;
    const slabGeos = [];
    for (const isl of ISLANDS) {
      const { xs, zs } = isl;
      for (let ix = 0; ix < xs.length - 1; ix++) {
        for (let iz = 0; iz < zs.length - 1; iz++) {
          const x0 = xs[ix], x1 = xs[ix + 1], z0 = zs[iz], z1 = zs[iz + 1];
          const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
          const key = `${x0},${z0}`;
          // block sidewalk slab
          const sx0 = x0 + CFG.ROAD_HALF, sx1 = x1 - CFG.ROAD_HALF, sz0 = z0 + CFG.ROAD_HALF, sz1 = z1 - CFG.ROAD_HALF;
          const sw = sx1 - sx0, sd = sz1 - sz0;
          const g = new THREE.PlaneGeometry(sw, sd); g.rotateX(-Math.PI / 2);
          const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * sw / 4.2, uv.getY(i) * sd / 4.2);
          g.translate(cx, 0.065, cz); slabGeos.push(g);
          if (this.specialBlocks.has(key)) continue;
          const dkey = this._districtKey(isl, cx, cz);
          this._populateBlock(isl, { x0, x1, z0, z1, sx0, sx1, sz0, sz1, cx, cz, key, dkey });
        }
      }
    }
    this.scene.add(new THREE.Mesh(mergeGeometries(slabGeos, false), this.sidewalkMat));
  }

  _populateBlock(isl, b) {
    const rnd = this.rnd, d = b.dkey;
    const x0 = b.sx0 + 2.9, x1 = b.sx1 - 2.9, z0 = b.sz0 + 2.9, z1 = b.sz1 - 2.9;
    const bw = x1 - x0, bd = z1 - z0;
    let cols = 2, rows = 2;
    if (d === 'downtown') { cols = rnd() < 0.52 ? 1 : 2; rows = rnd() < 0.55 ? 1 : 2; }
    else if (d === 'port') { cols = 2; rows = 1 + (rnd() < 0.35 ? 1 : 0); }
    else if (d === 'starfish' || d === 'sunset') { cols = rnd() < 0.45 ? 1 : 2; rows = 1 + (rnd() < 0.35 ? 1 : 0); }
    else if (d === 'vicePoint' || d === 'washington') { cols = 2; rows = 2; }
    else if (d === 'oceanBeach') { cols = 2; rows = 2; }
    else if (d === 'littleHavana') { cols = 2; rows = 2; }
    const gap = 1.7;
    const lw = (bw - gap * (cols - 1)) / cols, ld = (bd - gap * (rows - 1)) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (cols * rows > 2 && rnd() < 0.07) continue; // pocket plaza / parking gap
        const lx0 = x0 + c * (lw + gap), lz0 = z0 + r * (ld + gap);
        const lot = { x0: lx0, x1: lx0 + lw, z0: lz0, z1: lz0 + ld };
        this._makeBuilding(lot, d, b, rnd);
      }
    }
  }

  _makeBuilding(lot, d, block, rnd) {
    const cx = (lot.x0 + lot.x1) / 2, cz = (lot.z0 + lot.z1) / 2;
    const lw = lot.x1 - lot.x0, ld = lot.z1 - lot.z0;
    let style, pal, height, bays, floors, shop = true;
    const palIdx = () => Math.floor(rnd() * FACADE_PALETTES.length);
    if (d === 'downtown') {
      style = rnd() < 0.58 ? 'glass' : 'artdeco'; pal = style === 'glass' ? [6, 7, 2, 3][Math.floor(rnd() * 4)] : palIdx();
      height = pick(rnd, [42, 54, 66, 78, 92, 108]) + range(rnd, -4, 5); bays = Math.max(4, Math.round(Math.min(lw, ld) / 5.2)); floors = Math.round(height / 3.7); shop = true;
    } else if (d === 'port') {
      style = 'warehouse'; pal = palIdx(); height = Math.round(range(rnd, 9, 15)); bays = Math.round(lw / 5); floors = 3; shop = false;
    } else if (d === 'starfish' || d === 'sunset') {
      style = rnd() < 0.54 ? 'villa' : 'artdeco'; pal = rnd() < 0.5 ? palIdx() : [0, 1, 2, 5][Math.floor(rnd() * 4)];
      height = style === 'villa' ? Math.round(range(rnd, 7.5, 11)) : Math.round(range(rnd, 13, 23)); bays = style === 'villa' ? 3 : Math.round(lw / 5); floors = style === 'villa' ? 2 : Math.round(height / 3.6); shop = style !== 'villa';
    } else if (d === 'vicePoint') {
      style = rnd() < 0.35 ? 'glass' : 'artdeco'; pal = palIdx(); height = Math.round(range(rnd, 25, 49)); bays = Math.round(lw / 5); floors = Math.round(height / 3.7); shop = true;
    } else if (d === 'washington') {
      style = 'artdeco'; pal = palIdx(); height = Math.round(range(rnd, 17, 35)); bays = Math.round(lw / 5); floors = Math.round(height / 3.7); shop = true;
    } else if (d === 'oceanBeach') {
      style = 'artdeco'; pal = palIdx(); height = Math.round(range(rnd, 12, 25)); bays = Math.round(lw / 5); floors = Math.round(height / 3.6); shop = true;
    } else if (d === 'littleHavana') {
      style = rnd() < 0.12 ? 'artdeco' : 'stucco'; pal = palIdx(); height = style === 'artdeco' ? Math.round(range(rnd, 13, 21)) : Math.round(range(rnd, 7.5, 15)); bays = Math.round(lw / 4.6); floors = Math.round(height / 3.4); shop = true;
    } else if (d === 'art') {
      style = rnd() < 0.38 ? 'warehouse' : rnd() < 0.45 ? 'artdeco' : 'stucco'; pal = palIdx();
      height = style === 'warehouse' ? Math.round(range(rnd, 10, 15)) : Math.round(range(rnd, 12, 26)); bays = Math.round(lw / 5); floors = Math.max(2, Math.round(height / 3.5)); shop = style !== 'warehouse';
    } else { style = 'artdeco'; pal = palIdx(); height = 20; bays = Math.round(lw / 5); floors = 5; }
    // footprint leaves a small breathing margin around the lot
    const margin = (d === 'downtown' && style === 'glass') ? 1.4 : 1.1 + rnd() * 1.4;
    const w = Math.max(8, lw - margin * 2), dd = Math.max(8, ld - margin * 2);
    const bld = { x: cx, z: cz, w, d: dd, h: height, style, palette: pal, bays, floors, district: d, block };
    this._addBuilding(bld, rnd, shop);
  }

  _frontOf(bld, block) {
    return this._frontsOf(bld, block)[0];
  }

  _frontsOf(bld, block) {
    // All four street-facing facades, nearest first.
    const l = bld.x - bld.w / 2, r = bld.x + bld.w / 2, n = bld.z - bld.d / 2, s = bld.z + bld.d / 2;
    const opts = [
      { side: 'w', dist: l - (block.sx0), x: l, z: bld.z, rot: -Math.PI / 2 },
      { side: 'e', dist: block.sx1 - r, x: r, z: bld.z, rot: Math.PI / 2 },
      { side: 'n', dist: n - block.sz0, x: bld.x, z: n, rot: Math.PI },
      { side: 's', dist: block.sz1 - s, x: bld.x, z: s, rot: 0 },
    ];
    if (block.__frontSide === 'n') return [{ side: 'n', dist: 0, x: bld.x, z: n, rot: Math.PI }];
    if (block.__frontSide === 's') return [{ side: 's', dist: 0, x: bld.x, z: s, rot: 0 }];
    opts.sort((a, b) => a.dist - b.dist);
    return opts;
  }

  _addBuilding(bld, rnd, shop) {
    const lab = this.lab, add = (m) => { this.scene.add(m); return m; };
    const { x, z, w, d, h, style, palette } = bld;
    const def = TEX_STYLES[style];
    const shops = SHOP_NAMES[bld.district] || SHOP_NAMES.downtown;
    const name = bld.name || pick(rnd, shops);
    bld.name = name;
    const tint = '#ffffff';
    const bodyMat = style === 'warehouse' ? lab.facadeMaterial(style, palette, 0, Math.round(w / 3.5), 3) : lab.facadeMaterial(style, palette, Math.floor(rnd() * 2), bld.bays, Math.max(2, bld.floors), tint);
    const pal = FACADE_PALETTES[palette % FACADE_PALETTES.length];
    const roofColor = style === 'villa' ? 0xa65b57 : 0x423a52;
    const trimMat = this._trimMat(pal);
    const plinthH = shop ? 4.1 : 0;
    const bodyH = Math.max(2, h - plinthH);
    this._addBodyGeo(bodyMat, new THREE.BoxGeometry(w, bodyH, d), x, plinthH + bodyH / 2 + 0.06, z);
    if (plinthH > 0) {
      this._addBatch('plinth', x, plinthH / 2 + 0.06, z, w + 0.45, plinthH, d + 0.45, new THREE.Color(pal.wall).multiplyScalar(0.72));
    }
    // roof cap
    this._addBatch('roof', x, h + 0.16, z, w + 0.55, 0.28, d + 0.55, roofColor);
    // roof trim line
    this._addBatch('trim', x, h - 0.12, z, w + 0.85, 0.42, d + 0.85, pal.trim);
    // setbacks on some towers
    if ((style === 'glass' || (style === 'artdeco' && h > 35)) && h > 30) {
      const topH = h * 0.16, topW = w * 0.58, topD = d * 0.58;
      const topMat = style === 'glass' ? lab.facadeMaterial('glass', 3, 0, Math.round(topW / 5), Math.round(topH / 3.8)) : bodyMat;
      this._addBodyGeo(topMat, new THREE.BoxGeometry(topW, topH, topD), x, h + topH / 2 + 0.1, z);
      this._addBatch('roof', x, h + topH + 0.18, z, topW + 0.5, 0.35, topD + 0.5, roofColor);
      if (h > 55 && rnd() < 0.7) {
        this._addBatch('mast', x, h + topH + 6.3, z, 1, 1, 1, 0xffffff);
        this._addBatch('beacon', x, h + topH + 12.4, z, 1, 1, 1, 0xffffff);
      }
    }
    // decorations / signs
    const front = this._frontOf(bld, bld.block);
    const nx = front.side === 'w' ? -1 : front.side === 'e' ? 1 : 0, nz = front.side === 'n' ? -1 : front.side === 's' ? 1 : 0;
    if (shop) {
      this._addShopfront(bld, front, pal, trimMat, name, rnd);
      // Corner buildings get real shop fronts on every street-facing side, not a blank plinth.
      for (const f of this._frontsOf(bld, bld.block)) {
        if (f === front || f.dist > 7.6) continue;
        this._addShopfront(bld, f, pal, trimMat, name, rnd, true);
      }
    } else {
      // warehouse doors & loading dock accent
      if (style === 'warehouse') {
        for (const off of [-w * 0.23, w * 0.23]) {
          if (front.side === 'w' || front.side === 'e') this._addBatch('trim', front.x + nx * 0.12, 2.45, z + off, 0.2, 4.8, 5.2, 0x3e3847);
          else this._addBatch('trim', x + off, 2.45, front.z + nz * 0.12, 5.2, 4.8, 0.2, 0x3e3847);
        }
      }
    }
    // rooftop clutter
    if (h < 40 && rnd() < 0.5 && style !== 'villa') {
      this._addBatch('tank', x + range(rnd, -w * 0.25, w * 0.25), h + 1.8, z + range(rnd, -d * 0.25, d * 0.25), 1, 1, 1, 0xffffff);
    }
    // billboards on selected tall roofs
    if ((style === 'glass' || (style === 'artdeco' && h > 24)) && rnd() < 0.3 && this.billboardSpots.length < 12) {
      this.billboardSpots.push({ ...front, bld, nx, nz, height: h });
    }
    // neon signs
    if (shop || (style === 'villa' && rnd() < 0.45)) {
      // deterministic per-name palette lets signs sharing a texture be merged into one draw call
      const nh = [...name].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
      const pinkSign = (nh & 1) === 0;
      const neon = lab.neon(name, { color: pinkSign ? '#ff6aa8' : '#5df4de', glow: pinkSign ? '#ff237e' : '#13d9c2' });
      const sw = Math.min(w * 0.6, 11), sh = sw * 0.24;
      this._addSignPlane(neon.mat, sw, sh, front.x + nx * 0.3, shop ? 4.6 : h + 1.25, front.z + nz * 0.3, front.rot);
      this.signMats.push({ mat: neon.mat, phase: rnd() * 10 });
      if ((bld.district === 'oceanBeach' || bld.district === 'washington' || bld.district === 'vicePoint') && h > 15) {
        const goldBlade = (nh & 2) === 0;
        const blade = lab.neon(name, { vertical: true, color: goldBlade ? '#ffdd7e' : '#63f5e0', glow: goldBlade ? '#ff8d27' : '#13c9bd' });
        const bh = Math.min(8.6, h * 0.42), bw = bh * 0.29;
        const along = w * 0.36;
        if (front.side === 'w' || front.side === 'e') this._addSignPlane(blade.mat, bw, bh, front.x + nx * 0.34, Math.max(9.4, h * 0.62), z - along, front.rot);
        else this._addSignPlane(blade.mat, bw, bh, x - along, Math.max(9.4, h * 0.62), front.z + nz * 0.34, front.rot);
        this.signMats.push({ mat: blade.mat, phase: rnd() * 10 });
      }
    }
    // architectural neon accent strips on hotels/towers
    if ((bld.district === 'oceanBeach' || bld.district === 'washington' || bld.district === 'vicePoint' || bld.district === 'downtown') && rnd() < 0.34) {
      const accentColor = pick(rnd, [0x66f5e1, 0xff79b3, 0xffd36e, 0x9aa5ff]);
      const pp = front.side === 'w' || front.side === 'e' ? { x: front.x + nx * 0.31, z: z - d * 0.46 } : { x: x - w * 0.46, z: front.z + nz * 0.31 };
      this._addBatch('neonBar', pp.x, 4.5 + h * 0.36, pp.z, front.side === 'w' || front.side === 'e' ? 0.11 : 0.5, h * 0.72, front.side === 'w' || front.side === 'e' ? 0.5 : 0.11, accentColor);
    }
    this.addCollider(x - w / 2, x + w / 2, z - d / 2, z + d / 2, 'building');
    bld.front = front; bld.shop = shop;
    this.buildings.push(bld);
    return bld;
  }

  _trimMat(pal) {
    const key = `trim|${pal.wall}`;
    if (!this._trimCache) this._trimCache = new Map();
    if (!this._trimCache.has(key)) this._trimCache.set(key, new THREE.MeshStandardMaterial({ color: pal.trim, roughness: 0.7, metalness: 0.08 }));
    return this._trimCache.get(key);
  }

  _addShopfront(bld, front, pal, trimMat, name, rnd) {
    const { x, z, w, d } = bld;
    const nx = front.side === 'w' ? -1 : front.side === 'e' ? 1 : 0, nz = front.side === 'n' ? -1 : front.side === 's' ? 1 : 0;
    const len = front.side === 'w' || front.side === 'e' ? d : w;
    const awningColors = [0xe45779, 0x2cbdb4, 0xf1b34e, 0x725ad1, 0xef7c4e];
    const acol = pick(rnd, awningColors);
    const sideX = front.side === 'w' || front.side === 'e';
    // striped awnings (instanced batch)
    const nBlocks = len < 14 ? 2 : 3;
    for (let i = 0; i < nBlocks; i++) {
      const along = -len * 0.44 + (i + 0.5) * (len * 0.88 / nBlocks);
      const col = i % 2 ? acol : pal.trim;
      if (sideX) this._addBatch('awning', front.x + nx * 0.75, 3.3, z + along, 1.25, 0.15, len * 0.88 / nBlocks - 0.13, col, 0, 0, nx * -0.28);
      else this._addBatch('awning', x + along, 3.3, front.z + nz * 0.75, len * 0.88 / nBlocks - 0.13, 0.15, 1.25, col, nz * 0.28, 0, 0);
    }
    // glowing shop windows and doors (instanced batch, per-instance colour)
    const warmCols = [0xd49d58, 0xe6ba78, 0xbb8c56, 0xc99854];
    const coolCols = [0x3e9095, 0x50a2a6, 0x367e87];
    const nW = Math.max(2, Math.floor(len / 11));
    for (let i = 0; i < nW; i++) {
      const along = -len * 0.4 + (i + 0.5) * (len * 0.8 / nW);
      const isDoor = i === Math.floor(nW / 2);
      const wc = isDoor ? 0x0c1526 : (rnd() < 0.56 ? pick(rnd, warmCols) : pick(rnd, coolCols));
      const ww = isDoor ? 1.8 : len * 0.8 / nW - 1.5, wh = isDoor ? 2.8 : 2.2;
      if (sideX) this._addBatch('windows', front.x + nx * 0.268, isDoor ? 1.45 : 1.95, z + along, 0.08, wh, ww, wc, 0, 0, 0);
      else this._addBatch('windows', x + along, isDoor ? 1.45 : 1.95, front.z + nz * 0.268, ww, wh, 0.08, wc, 0, 0, 0);
    }
  }

  // -------------------------------------------------------------------------
  // Handcrafted landmarks
  // -------------------------------------------------------------------------

  _buildSpecialPlaces() {
    const add = (m) => { this.scene.add(m); return m; };
    this._buildSafehouse();
    this._buildClub();
    this._buildMansion();
    this._buildBank();
    this._buildPark('-370,80', 'PALM COURT', 0x2b7e6f);
    this._buildPark('305,80', 'LUNA GARDENS', 0x44765e);
    this._buildParking('420,440');
    this._buildPortYard();
    this._buildBillboards();
  }

  _blockArea(key) {
    const [x0, z0] = key.split(',').map(Number);
    for (const isl of ISLANDS) {
      const xi = isl.xs.indexOf(x0), zi = isl.zs.indexOf(z0);
      if (xi >= 0 && xi < isl.xs.length - 1 && zi >= 0 && zi < isl.zs.length - 1) {
        const x1 = isl.xs[xi + 1], z1 = isl.zs[zi + 1];
        return { x0, x1, z0, z1, sx0: x0 + CFG.ROAD_HALF, sx1: x1 - CFG.ROAD_HALF, sz0: z0 + CFG.ROAD_HALF, sz1: z1 - CFG.ROAD_HALF, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2 };
      }
    }
    return null;
  }

  _buildSafehouse() {
    const b = this._blockArea('-480,200');
    b.__frontSide = 'n';
    // CASA RICO — pink art-deco apartment with a quiet courtyard
    const bld = { x: -415, z: 265, w: 54, d: 70, h: 17, style: 'artdeco', palette: 0, bays: 9, floors: 5, district: 'littleHavana', block: b, name: 'CASA RICO' };
    this._addBuilding(bld, this.rnd, true);
    // courtyard paving / planter / palms
    const court = new THREE.Mesh(new THREE.PlaneGeometry(34, 72), new THREE.MeshStandardMaterial({ color: 0xc4a992, roughness: 0.88 }));
    court.rotation.x = -Math.PI / 2; court.position.set(-459, 0.075, 260); this.scene.add(court);
    const neon = this.lab.neon('CASA RICO', { w: 760, h: 190, color: '#fff4cd', glow: '#ffb537', accent: '#ff5f9b' });
    const roofSign = new THREE.Mesh(new THREE.PlaneGeometry(18, 4.5), neon.mat); roofSign.position.set(-415, 20.5, 230.2); roofSign.rotation.y = Math.PI; this.scene.add(roofSign);
    this.signMats.push({ mat: neon.mat, phase: 2 });
    // balcony across front
    const balcMat = new THREE.MeshStandardMaterial({ color: 0xffe6e4, roughness: 0.62 });
    for (const yy of [5.0, 8.7, 12.4]) { const bm = new THREE.Mesh(new THREE.BoxGeometry(30, 0.28, 2.4), balcMat); bm.position.set(-415, yy, 229.2); this.scene.add(bm); }
    this.landmarks.safehouse = { x: -460, z: 222, building: bld };
  }

  _buildClub() {
    const b = this._blockArea('535,320');
    const cx = 578, cz = 390;
    // dark purple mega-club with glowing facade
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x261b46, roughness: 0.42, metalness: 0.35, emissive: 0x1c1138, emissiveIntensity: 0.42 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(70, 14, 62), bodyMat); body.position.set(cx, 7.1, cz + 5); this.scene.add(body);
    const top = new THREE.Mesh(new THREE.BoxGeometry(49, 3.4, 40), new THREE.MeshStandardMaterial({ color: 0x3a2864, roughness: 0.4, metalness: 0.3, emissive: 0x241345, emissiveIntensity: 0.4 })); top.position.set(cx, 15.8, cz + 5); this.scene.add(top);
    this.addCollider(cx - 35, cx + 35, cz - 26, cz + 36, 'building');
    // coloured columns
    const colors = [0x63f5e0, 0xff5aa5, 0xffd36e, 0x8d83ff];
    for (let i = 0; i < 5; i++) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(1.05, 14, 1.05), new THREE.MeshBasicMaterial({ color: colors[i % colors.length], toneMapped: false }));
      col.position.set(cx - 29 + i * 14.5, 7.1, cz - 26.4); this.scene.add(col); this.signMats.push({ mat: col.material, phase: i * 1.7, isBasic: true, base: 1 });
    }
    // horizontal light bands
    for (const yy of [5.2, 9.4, 13.2]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(70.4, 0.2, 0.22), new THREE.MeshBasicMaterial({ color: yy > 10 ? 0xff5aa5 : 0x5df4dd, toneMapped: false }));
      m.position.set(cx, yy, cz - 26.2); this.scene.add(m);
    }
    // main sign
    const signTex = this.lab.neon('AFTERGLOW', { w: 1024, h: 250, color: '#ffe7f4', glow: '#ff268a', accent: '#55f5e2', plate: 'rgba(9,6,25,.96)' });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(26, 6.4), signTex.mat); sign.position.set(cx, 10.2, cz - 26.62); sign.rotation.y = Math.PI; this.scene.add(sign); this.signMats.push({ mat: signTex.mat, phase: 1 });
    const roofSign = new THREE.Mesh(new THREE.PlaneGeometry(23, 5.6), signTex.mat); roofSign.position.set(cx, 18.4, cz - 12); roofSign.rotation.y = Math.PI; this.scene.add(roofSign);
    // door canopy & velvet rope posts
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(12, 0.35, 5.5), new THREE.MeshStandardMaterial({ color: 0x29193c, metalness: 0.4, roughness: 0.4 })); canopy.position.set(cx, 4.1, cz - 28.4); this.scene.add(canopy);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.6), new THREE.MeshBasicMaterial({ color: 0x090b1b })); door.position.set(cx, 1.9, cz - 26.1); door.rotation.y = Math.PI; this.scene.add(door);
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8b95f, metalness: 0.7, roughness: 0.25 });
    for (const sx of [-4.5, -2.2, 2.2, 4.5]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 1.1, 8), goldMat); post.position.set(cx + sx, 0.62, cz - 30.6 - (Math.abs(sx) > 3 ? 2 : 0)); this.scene.add(post);
    }
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6), new THREE.MeshStandardMaterial({ color: 0xd43870, roughness: 0.5 }));
    rope.rotation.z = Math.PI / 2; rope.position.set(cx - 3.35, 0.95, cz - 30.6); this.scene.add(rope);
    const rope2 = rope.clone(); rope2.position.x = cx + 3.35; this.scene.add(rope2);
    // glowing dance floor plaza
    const plaza = new THREE.Mesh(new THREE.PlaneGeometry(28, 10), new THREE.MeshStandardMaterial({ color: 0x25233f, roughness: 0.42, metalness: 0.5, emissive: 0xff3a8d, emissiveIntensity: 0.045 }));
    plaza.rotation.x = -Math.PI / 2; plaza.position.set(cx, 0.085, cz - 32); this.scene.add(plaza);
    this.landmarks.club = { x: cx, z: cz - 34, building: { x: cx, z: cz + 5, w: 70, d: 62, h: 16 } };
  }

  _buildMansion() {
    const cx = 0, cz = -80;
    const white = new THREE.MeshStandardMaterial({ color: 0xf3e9dc, roughness: 0.7 });
    const pink = new THREE.MeshStandardMaterial({ color: 0xf1a9bd, roughness: 0.7 });
    const terracotta = new THREE.MeshStandardMaterial({ color: 0xb55e59, roughness: 0.82 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(39, 9.2, 25), this.lab.facadeMaterial('villa', 5, 0, 4, 2)); body.position.set(cx, 4.68, cz - 3); this.scene.add(body);
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(12, 5.5, 17), white); wingL.position.set(cx - 23.5, 2.85, cz - 5); this.scene.add(wingL);
    const wingR = new THREE.Mesh(new THREE.BoxGeometry(12, 5.5, 17), white); wingR.position.set(cx + 23.5, 2.85, cz - 5); this.scene.add(wingR);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(41, 0.75, 27), terracotta); roof.position.set(cx, 9.55, cz - 3); this.scene.add(roof);
    const wingRoofL = new THREE.Mesh(new THREE.BoxGeometry(13, 0.6, 18), terracotta); wingRoofL.position.set(cx - 23.5, 5.9, cz - 5); this.scene.add(wingRoofL);
    const wingRoofR = wingRoofL.clone(); wingRoofR.position.x = cx + 23.5; this.scene.add(wingRoofR);
    this.addCollider(cx - 19.5, cx + 19.5, cz - 15.5, cz + 9.5, 'building');
    this.addCollider(cx - 29.5, cx - 17.5, cz - 13.5, cz + 3.5, 'building');
    this.addCollider(cx + 17.5, cx + 29.5, cz - 13.5, cz + 3.5, 'building');
    // columns / portico
    for (let i = 0; i < 6; i++) {
      const colm = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 5.8, 10), white); colm.position.set(cx - 10 + i * 4, 2.98, cz + 10.7); this.scene.add(colm);
    }
    const entab = new THREE.Mesh(new THREE.BoxGeometry(22.8, 0.8, 2.6), white); entab.position.set(cx, 6.3, cz + 10.7); this.scene.add(entab);
    const entRoof = new THREE.Mesh(new THREE.BoxGeometry(23.6, 0.45, 3.2), terracotta); entRoof.position.set(cx, 6.92, cz + 10.7); this.scene.add(entRoof);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 4.2), new THREE.MeshStandardMaterial({ color: 0x492c38, roughness: 0.5, metalness: 0.2, emissive: 0xffb574, emissiveIntensity: 0.22 })); door.position.set(cx, 2.2, cz + 9.56); this.scene.add(door);
    // pool
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(18, 8), new THREE.MeshStandardMaterial({ color: 0x24bfd3, roughness: 0.12, metalness: 0.45, emissive: 0x2dd9e0, emissiveIntensity: 0.55 })); pool.rotation.x = -Math.PI / 2; pool.position.set(24, 0.09, -68); this.scene.add(pool);
    const deck = new THREE.Mesh(new THREE.PlaneGeometry(21, 11), new THREE.MeshStandardMaterial({ color: 0xe6cdb4, roughness: 0.86 })); deck.rotation.x = -Math.PI / 2; deck.position.set(24, 0.08, -68); this.scene.add(deck);
    // driveway paving from front gate
    const drive = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 19), new THREE.MeshStandardMaterial({ color: 0xd6b8aa, roughness: 0.86 })); drive.rotation.x = -Math.PI / 2; drive.position.set(0, 0.079, -58.7); this.scene.add(drive);
    // fountain
    const fountBase = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.35, 0.55, 20), new THREE.MeshStandardMaterial({ color: 0xeee3d6, roughness: 0.65 })); fountBase.position.set(-12.5, 0.36, -57.5); this.scene.add(fountBase);
    const water = new THREE.Mesh(new THREE.CircleGeometry(1.8, 24), new THREE.MeshStandardMaterial({ color: 0x2dcbd8, emissive: 0x37d2dd, emissiveIntensity: 0.45, roughness: 0.15 })); water.rotation.x = -Math.PI / 2; water.position.set(-12.5, 0.66, -57.5); this.scene.add(water);
    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.25, 1.8, 10), white); spout.position.set(-12.5, 1.35, -57.5); this.scene.add(spout);
    this.addCollider(-14.8, -10.2, -59.8, -55.2, 'prop');
    // hedges and palms
    const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x1e6f5c, roughness: 0.95 });
    for (const xx of [-35, 35]) { const h = new THREE.Mesh(new THREE.BoxGeometry(3, 1.5, 36), hedgeMat); h.position.set(xx, 0.8, -73); this.scene.add(h); this.addCollider(xx - 1.5, xx + 1.5, -91, -55, 'prop'); }
    // gate arch
    const gate = new THREE.Mesh(new THREE.BoxGeometry(15.8, 0.5, 0.45), white); gate.position.set(0, 5.5, -49.7); this.scene.add(gate);
    for (const xx of [-7.9, 7.9]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 6, 0.9), white); p.position.set(xx, 3, -49.7); this.scene.add(p); this.addCollider(xx - .5, xx + .5, -50.2, -49.2, 'prop'); }
    const signTex = this.lab.neon('VILLA MIRAMAR', { w: 800, h: 130, color: '#fff3d1', glow: '#ffc052', bg: false, accent: '#57f3df' });
    const gateSign = new THREE.Mesh(new THREE.PlaneGeometry(12, 1.95), signTex.mat); gateSign.position.set(0, 5.65, -50.05); gateSign.rotation.y = Math.PI; this.scene.add(gateSign);
    const gateSign2 = new THREE.Mesh(new THREE.PlaneGeometry(12, 1.95), signTex.mat); gateSign2.position.set(0, 5.65, -49.35); this.scene.add(gateSign2);
    this.signMats.push({ mat: signTex.mat, phase: 0.7 });
    this.landmarks.mansion = { x: 0, z: -54, building: { x: 0, z: -80, w: 39, d: 25 } };
  }

  _buildBank() {
    const add = (m) => { this.scene.add(m); return m; };
    const cx = -315;
    const stone = new THREE.MeshStandardMaterial({ color: 0xe7dacb, roughness: 0.72, metalness: 0.04 });
    const stoneLight = new THREE.MeshStandardMaterial({ color: 0xf2e7da, roughness: 0.62, metalness: 0.04 });
    const stoneDark = new THREE.MeshStandardMaterial({ color: 0xbfae9f, roughness: 0.78, metalness: 0.05 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xd8a94f, roughness: 0.26, metalness: 0.78 });
    const wood = new THREE.MeshStandardMaterial({ color: 0x492c33, roughness: 0.52, metalness: 0.08 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x151827, roughness: 0.48, metalness: 0.34 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x1a4055, roughness: 0.12, metalness: 0.55, emissive: 0x1b3e54, emissiveIntensity: 0.32, transparent: true, opacity: 0.72 });
    const B = (mat, w, h, d, x, y, z, ry = 0, parent = null) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.y = ry; (parent || this.scene).add(m); return m; };

    // ---------- marble lobby floor ----------
    const marble = canvasTexture(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#d9c9b8'; ctx.fillRect(0, 0, w, h);
      const tile = 128;
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
        const alt = (x + y) % 2 === 0;
        const g = ctx.createLinearGradient(x * tile, y * tile, (x + 1) * tile, (y + 1) * tile);
        if (alt) { g.addColorStop(0, '#f3e8db'); g.addColorStop(1, '#d6c3b3'); } else { g.addColorStop(0, '#733e4a'); g.addColorStop(1, '#512e3b'); }
        ctx.fillStyle = g; ctx.fillRect(x * tile, y * tile, tile, tile);
        ctx.strokeStyle = 'rgba(255,245,228,.35)'; ctx.lineWidth = 3; ctx.strokeRect(x * tile + 2, y * tile + 2, tile - 4, tile - 4);
        if (alt) {
          ctx.strokeStyle = 'rgba(197,155,86,.38)'; ctx.lineWidth = 2; ctx.beginPath();
          ctx.moveTo(x * tile + 24, y * tile + 80); ctx.bezierCurveTo(x * tile + 50, y * tile + 18, x * tile + 92, y * tile + 110, x * tile + 104, y * tile + 32); ctx.stroke();
        } else {
          ctx.strokeStyle = 'rgba(231,192,116,.28)'; ctx.lineWidth = 2; ctx.beginPath();
          ctx.moveTo(x * tile + 22, y * tile + 32); ctx.bezierCurveTo(x * tile + 60, y * tile + 108, x * tile + 90, y * tile + 20, x * tile + 108, y * tile + 96); ctx.stroke();
        }
      }
    });
    marble.wrapS = marble.wrapT = THREE.RepeatWrapping; marble.repeat.set(8, 7.25);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(65, 58.4), new THREE.MeshStandardMaterial({ map: marble, roughness: 0.34, metalness: 0.15 }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(cx, 0.09, 6.1); add(floor);

    // ---------- perimeter walls (hollow ground-floor lobby, tower above) ----------
    // front wall pieces leave a 3.6 m doorway at x=-315
    B(stone, 31.7, 7.2, 1.8, -332.65, 3.6, -22.3);
    B(stone, 31.7, 7.2, 1.8, -297.35, 3.6, -22.3);
    B(stone, 3.7, 7.2, 1.8, cx, 5.4, -22.3); // header above the doorway
    B(stoneDark, 31.7, 0.55, 2.0, -332.65, 0.36, -22.25);
    B(stoneDark, 31.7, 0.55, 2.0, -297.35, 0.36, -22.25);
    B(stone, 5.1, 7.2, 58.6, -345.95, 3.6, 6.1);
    B(stone, 5.1, 7.2, 58.6, -284.05, 3.6, 6.1);
    B(stone, 67, 7.2, 1.8, cx, 3.6, 36.3);
    B(stone, 67, 7.2, 18.8, cx, 3.6, 46.6);
    // colliders: wall outlines, doorway stays open
    this.addCollider(-348.5, -316.8, -23.2, -21.4, 'building');
    this.addCollider(-313.2, -281.5, -23.2, -21.4, 'building');
    this.addCollider(-348.5, -343.4, -23.2, 35.4, 'building');
    this.addCollider(-286.6, -281.5, -23.2, 35.4, 'building');
    this.addCollider(-348.5, -281.5, 35.4, 56, 'building');

    // ---------- grand entrance facade ----------
    B(stoneDark, 70.4, 0.36, 3.4, cx, 6.08, -24.15);             // base moulding of entablature
    B(stoneLight, 71.2, 1.0, 3.4, cx, 6.72, -24.15);             // entablature
    B(gold, 71.4, 0.12, 3.46, cx, 6.28, -24.15);
    B(gold, 71.4, 0.12, 3.46, cx, 7.16, -24.15);
    const columnXs = [-345, -337, -329, -321, -309, -301, -293, -285];
    for (const x of columnXs) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.66, 5.7, 14), stoneLight); c.position.set(x, 3.45, -25.05); add(c);
      B(gold, 1.45, 0.22, 1.45, x, 0.72, -25.05); B(stoneDark, 1.5, 0.26, 1.5, x, 0.46, -25.05);
      B(stoneLight, 1.5, 0.32, 1.5, x, 6.12, -25.05); B(gold, 1.62, 0.13, 1.62, x, 5.94, -25.05);
      this.addCollider(x - 0.55, x + 0.55, -25.6, -24.5, 'building');
    }
    // arched-feel front windows with gold frames and mullions
    for (const wx of [-339.5, -329.2, -300.8, -290.5]) {
      B(gold, 2.55, 3.5, 0.16, wx, 3.42, -23.24, Math.PI);
      B(glass, 2.25, 3.2, 0.09, wx, 3.42, -23.31, Math.PI);
      B(gold, 0.1, 3.2, 0.12, wx, 3.42, -23.36, Math.PI); B(gold, 2.25, 0.1, 0.12, wx, 3.42, -23.36, Math.PI);
      B(stoneLight, 2.85, 0.24, 0.45, wx, 1.69, -23.35, Math.PI);
    }
    // doorway trim, transom, brass bollards, swung-open glass doors
    B(gold, 0.34, 3.55, 0.42, -316.94, 1.87, -23.3); B(gold, 0.34, 3.55, 0.42, -313.06, 1.87, -23.3);
    B(gold, 4.2, 0.4, 0.46, cx, 3.67, -23.3);
    B(glass, 3.4, 0.55, 0.08, cx, 4.1, -23.3, Math.PI);
    for (const sx of [-1, 1]) {
      const bx = cx + sx * 1.0, bz = -23.12;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.0, 10), gold); post.position.set(bx, 0.55, bz); add(post);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), gold); cap.position.set(bx, 1.12, bz); add(cap);
      this.addCollider(bx - 0.16, bx + 0.16, bz - 0.16, bz + 0.16, 'building');
      // door leaf hinged at the jamb, swung outward
      const hinge = new THREE.Group(); hinge.position.set(cx + sx * 1.78, 1.58, -23.12); hinge.rotation.y = -sx * 1.42;
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.48, 2.9, 0.07), glass); leaf.position.x = -sx * 0.74; hinge.add(leaf);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 0.11), gold); rail.position.set(-sx * 0.74, 1.25, 0); hinge.add(rail);
      const rail2 = rail.clone(); rail2.position.y = -1.25; hinge.add(rail2);
      add(hinge);
    }
    // main sign + entrance sign
    const signMain = this.lab.neon('HARBOR FIRST BANK', { w: 1400, h: 220, color: '#ffe9b3', glow: '#ffae3a', accent: '#63f5e1', plate: 'rgba(11,10,26,.95)' });
    const mainSign = new THREE.Mesh(new THREE.PlaneGeometry(29, 4.55), signMain.mat); mainSign.position.set(cx, 11.0, -22.72); mainSign.rotation.y = Math.PI; add(mainSign);
    const signSub = this.lab.neon('SAFE DEPOSIT · VAULT', { w: 900, h: 150, color: '#ffe4ad', glow: '#ff9d3e', accent: '#63f5e1' });
    const subSign = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 1.56), signSub.mat); subSign.position.set(cx, 5.42, -23.26); subSign.rotation.y = Math.PI; add(subSign);
    this.signMats.push({ mat: signMain.mat, phase: 0.6 }, { mat: signSub.mat, phase: 2.2 });
    // upper tower (above the lobby)
    const upperMat = this.lab.facadeMaterial('artdeco', 5, 0, 14, 9);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(67, 33, 77.8), upperMat); upper.position.set(cx, 7.2 + 16.5, 16.5); add(upper);
    this._addBatch('roof', cx, 40.35, 16.5, 67.6, 0.32, 78.4, 0x4b3e5b);
    this._addBatch('trim', cx, 40.05, 16.5, 67.9, 0.46, 78.7, 0xf1e4d4);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(38, 7.2, 46), this.lab.facadeMaterial('artdeco', 5, 0, 8, 2)); cap.position.set(cx, 43.9, 16.5); add(cap);
    this._addBatch('roof', cx, 47.6, 16.5, 38.7, 0.3, 46.7, 0x4b3e5b);
    this._addBatch('trim', cx, 47.3, 16.5, 39.1, 0.42, 47.1, 0xf1e4d4);
    // marquee plaque over the upper tower front
    const crestTex = this.lab.neon('EST. 1956', { w: 480, h: 110, color: '#ffe8b2', glow: '#ffae3a', bg: false, accent: '#63f5e1' });
    const crest = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 1.32), crestTex.mat); crest.position.set(cx, 38.6, -22.47); crest.rotation.y = Math.PI; add(crest);
    this.buildings.push({ x: cx, z: 16.5, w: 68, d: 79, h: 40, district: 'downtown' });

    // red carpet from the street to the teller line
    const carpet = new THREE.MeshStandardMaterial({ color: 0x7f223b, roughness: 0.93 });
    const carpetOuter = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 8.3), carpet); carpetOuter.rotation.x = -Math.PI / 2; carpetOuter.position.set(cx, 0.079, -27.7); add(carpetOuter);
    const carpetInner = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 52.4), carpet); carpetInner.rotation.x = -Math.PI / 2; carpetInner.position.set(cx, 0.096, 4.2); add(carpetInner);
    for (const sx of [-1, 1]) {
      B(gold, 0.08, 0.025, 52.4, cx + sx * 1.56, 0.099, 4.2); B(gold, 0.08, 0.025, 8.3, cx + sx * 1.65, 0.082, -27.7);
    }
    // planters flanking the red carpet
    for (const px of [-342, -288]) {
      B(stoneDark, 2.6, 0.85, 2.6, px, 0.5, -28.1); B(stoneLight, 2.8, 0.16, 2.8, px, 0.98, -28.1);
      const bush = new THREE.Mesh(new THREE.SphereGeometry(1.15, 10, 8), new THREE.MeshStandardMaterial({ color: 0x2c7a5e, roughness: 0.92 })); bush.scale.set(1.05, 0.85, 1.05); bush.position.set(px, 1.85, -28.1); add(bush);
      this.addCollider(px - 1.4, px + 1.4, -29.4, -26.8, 'building');
    }

    // ---------- interior architecture ----------
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(65, 58.4), new THREE.MeshStandardMaterial({ color: 0x4f3f55, roughness: 0.82, side: THREE.DoubleSide }));
    ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, 6.23, 6.1); add(ceil);
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xf7dcae });
    for (const lx of [-334, -315, -296]) for (const lz of [0.5, 19]) B(lightMat, 9.5, 0.05, 1.7, lx, 6.18, lz);
    const lobbyLight = new THREE.PointLight(0xffd4a4, 23, 40, 1.75); lobbyLight.position.set(cx, 5.1, 7); add(lobbyLight);
    const vaultLight = new THREE.PointLight(0xffd8a6, 30, 20, 1.7); vaultLight.position.set(-294, 5.3, 28.6); add(vaultLight);
    // wainscoting, gilt rails
    B(wood, 0.14, 1.9, 54.5, -343.32, 1.05, 6.2); B(wood, 0.14, 1.9, 54.5, -286.68, 1.05, 6.2);
    B(gold, 0.1, 0.1, 54.5, -343.24, 2.05, 6.2); B(gold, 0.1, 0.1, 54.5, -286.76, 2.05, 6.2);
    B(wood, 60.5, 2.2, 0.14, -318.0, 1.2, 35.33); B(gold, 60.5, 0.1, 0.1, -318.0, 2.36, 35.28);
    // columns inside the hall
    for (const px of [-332, -298]) for (const pz of [2, 17]) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.64, 6.0, 12), stoneLight); c.position.set(px, 3.1, pz); add(c);
      B(gold, 1.46, 0.2, 1.46, px, 0.2, pz); B(stoneDark, 1.5, 0.26, 1.5, px, 0.36, pz); B(stoneLight, 1.48, 0.3, 1.48, px, 6.05, pz);
      this.addCollider(px - 0.6, px + 0.6, pz - 0.6, pz + 0.6, 'building');
    }
    // chandelier above the central aisle
    {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.07, 8, 28), gold); ring.rotation.x = Math.PI / 2; ring.position.set(cx, 5.2, 5.5); add(ring);
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const l = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), lightMat); l.position.set(cx + Math.cos(a) * 1.25, 5.15, 5.5 + Math.sin(a) * 1.25); add(l); const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.0, 5), gold); cord.position.set(cx + Math.cos(a) * 1.25, 5.7, 5.5 + Math.sin(a) * 1.25); add(cord); }
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 6), gold); stem.position.set(cx, 5.72, 5.5); add(stem);
    }
    // bank crest medallion on the marble floor
    {
      const medTex = canvasTexture(256, 256, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h); ctx.translate(w / 2, h / 2);
        ctx.fillStyle = 'rgba(64,29,45,.88)'; ctx.beginPath(); ctx.arc(0, 0, 122, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#d6a64c'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 0, 111, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 96, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#f4d58b'; ctx.font = '400 130px "Bebas Neue", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('HFB', 0, 4);
      });
      medTex.wrapS = medTex.wrapT = THREE.ClampToEdgeWrapping;
      const med = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 4.8), new THREE.MeshBasicMaterial({ map: medTex, transparent: true, depthWrite: false })); med.rotation.x = -Math.PI / 2; med.position.set(cx, 0.102, 6.5); add(med);
    }
    // two waiting benches along the sides
    for (const [bx, bz, len] of [[-337, 11.5, 6.6], [-304.5, 23.5, 6.6]]) {
      B(wood, len, 0.16, 0.8, bx, 0.58, bz); B(wood, len, 0.72, 0.14, bx, 1.0, bz + 0.36);
      for (const off of [-len * 0.4, len * 0.4]) B(gold, 0.16, 0.56, 0.7, bx + off, 0.3, bz);
      this.addCollider(bx - len / 2, bx + len / 2, bz - 0.48, bz + 0.5, 'building');
    }
    // teller counter and brass-framed glass screens
    B(wood, 41.5, 1.05, 1.5, -321.75, 0.6, 31.1); B(stoneLight, 42.1, 0.16, 1.85, -321.75, 1.21, 31.1); B(gold, 42.1, 0.1, 1.87, -321.75, 1.11, 31.1);
    for (let i = 0; i < 6; i++) B(gold, 0.08, 0.8, 0.06, -341.4 + i * 7.8, 0.64, 30.33);
    for (const tx of [-336, -326, -316, -306]) {
      B(glass, 4.8, 2.1, 0.07, tx, 2.45, 31.08);
      B(gold, 0.1, 2.32, 0.12, tx - 2.45, 2.46, 31.08); B(gold, 0.1, 2.32, 0.12, tx + 2.45, 2.46, 31.08); B(gold, 4.95, 0.12, 0.12, tx, 3.62, 31.08);
    }
    B(gold, 41.9, 0.18, 0.2, -321.75, 3.68, 31.08);
    this.addCollider(-342.5, -301.0, 30.2, 32.0, 'building');
    const tellNeon = this.lab.neon('TELLERS', { w: 720, h: 160, color: '#ffedbd', glow: '#ffc04e', accent: '#63f5e1' });
    const tellSign = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 1.9), tellNeon.mat); tellSign.position.set(-323.5, 4.75, 35.27); tellSign.rotation.y = Math.PI; add(tellSign); this.signMats.push({ mat: tellNeon.mat, phase: 1.1 });

    // ---------- vault: circular steel door, wheel and gold interior ----------
    const mouth = new THREE.Group(); mouth.position.set(-294, 2.94, 35.3); add(mouth);
    const mouthBack = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 5.5), new THREE.MeshBasicMaterial({ color: 0x090b16 })); mouthBack.rotation.y = Math.PI; mouth.add(mouthBack);
    for (let row = 0; row < 4; row++) for (let k = 0; k < 4 - row; k++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.36, 0.22), gold); bar.position.set((k - (3 - row) / 2) * 0.9, -1.45 + row * 0.42, -0.06); mouth.add(bar);
    }
    const doorGrp = new THREE.Group(); doorGrp.position.set(-294, 3.15, 34.86); add(doorGrp);
    const steel = new THREE.MeshStandardMaterial({ color: 0x8998ad, roughness: 0.26, metalness: 0.85, emissive: 0x26364d, emissiveIntensity: 0.5 });
    const steelDark = new THREE.MeshStandardMaterial({ color: 0x3c475c, roughness: 0.32, metalness: 0.8, emissive: 0x151f31, emissiveIntensity: 0.5 });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.52, 2.52, 0.34, 36), steel); disc.rotation.x = Math.PI / 2; doorGrp.add(disc);
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.11, 8, 36), steelDark); outerRing.position.z = -0.21; doorGrp.add(outerRing);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.08, 8, 32), steelDark); innerRing.position.z = -0.22; doorGrp.add(innerRing);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 8), gold); bolt.rotation.x = Math.PI / 2; bolt.position.set(Math.cos(a) * 2.2, Math.sin(a) * 2.2, -0.27); doorGrp.add(bolt); }
    const vaultWheel = new THREE.Group(); vaultWheel.position.z = -0.36; doorGrp.add(vaultWheel);
    const wheelRing = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.065, 8, 26), gold); vaultWheel.add(wheelRing);
    for (let i = 0; i < 3; i++) { const spoke = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.065, 0.07), gold); spoke.rotation.z = i * Math.PI / 3; vaultWheel.add(spoke); }
    const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.15, 12), gold); wheelHub.rotation.x = Math.PI / 2; vaultWheel.add(wheelHub);
    const vaultNeon = this.lab.neon('VAULT', { w: 500, h: 150, color: '#ffe9b5', glow: '#ffb23d', accent: '#63f5e1' });
    const vs = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.55), vaultNeon.mat); vs.position.set(-294, 5.75, 35.22); vs.rotation.y = Math.PI; add(vs); this.signMats.push({ mat: vaultNeon.mat, phase: 3.1 });
    // small spotlights on the vault door add drama at dusk
    for (const lx of [-297.5, -290.5]) { const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.35, 8), gold); lamp.position.set(lx, 6.05, 34.95); add(lamp); }

    this.landmarks.bank = {
      x: cx, z: 16, entrance: { x: cx, z: -26.2 }, center: { x: cx, z: 4 },
      lobby: { minX: -343.4, maxX: -286.6, minZ: -21.4, maxZ: 35.4 },
      vault: { x: -294, z: 32.3, r: 4.2 }, vaultDoor: doorGrp, vaultWheel, vaultOpen: 0,
      staff: {
        guards: [{ x: -331, z: 8, h: Math.PI }, { x: -300, z: 11, h: Math.PI }, { x: -315, z: 14, h: Math.PI }],
        tellers: [{ x: -336, z: 33.1, h: Math.PI }, { x: -326, z: 33.1, h: Math.PI }, { x: -316, z: 33.1, h: Math.PI }, { x: -306, z: 33.1, h: Math.PI }],
        customers: [{ x: -322, z: 19, h: Math.PI }, { x: -308, z: 7, h: 2.4 }, { x: -338, z: 24, h: Math.PI }],
      },
    };
  }

  _buildPark(key, title, grassColor) {
    const b = this._blockArea(key); if (!b) return;
    const w = b.sx1 - b.sx0 - 5, d = b.sz1 - b.sz0 - 5;
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ color: grassColor, roughness: 0.96 }));
    grass.rotation.x = -Math.PI / 2; grass.position.set(b.cx, 0.08, b.cz); this.scene.add(grass);
    const pathMat = new THREE.MeshStandardMaterial({ color: 0xdcc7b2, roughness: 0.88 });
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(w, 4.4), pathMat); p1.rotation.x = -Math.PI / 2; p1.position.set(b.cx, 0.09, b.cz); this.scene.add(p1);
    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(4.4, d), pathMat); p2.rotation.x = -Math.PI / 2; p2.position.set(b.cx, 0.091, b.cz); this.scene.add(p2);
    const fount = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.8, 0.75, 20), new THREE.MeshStandardMaterial({ color: 0xd9cdc3, roughness: 0.7 })); fount.position.set(b.cx, 0.45, b.cz); this.scene.add(fount);
    const water = new THREE.Mesh(new THREE.CircleGeometry(3.7, 24), new THREE.MeshStandardMaterial({ color: 0x1fb6c5, emissive: 0x4de0df, emissiveIntensity: 0.35, roughness: 0.18 })); water.rotation.x = -Math.PI / 2; water.position.set(b.cx, 0.84, b.cz); this.scene.add(water);
    this.addCollider(b.cx - 4.5, b.cx + 4.5, b.cz - 4.5, b.cz + 4.5, 'prop');
    const neon = this.lab.neon(title, { w: 800, h: 150, color: '#ffe4a8', glow: '#ff8c42', accent: '#59f3df' });
    const archMat = new THREE.MeshStandardMaterial({ color: 0x5b4b67, roughness: 0.6, metalness: 0.3 });
    for (const xx of [b.cx - 12, b.cx + 12]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.55, 7, 0.55), archMat); p.position.set(xx, 3.5, b.sz0 + 1.1); this.scene.add(p); }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(24.5, 0.55, 0.65), archMat); beam.position.set(b.cx, 6.4, b.sz0 + 1.1); this.scene.add(beam);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(13.5, 2.5), neon.mat); sign.position.set(b.cx, 7.8, b.sz0 + 1.1); sign.rotation.y = Math.PI; this.scene.add(sign);
    const sign2 = sign.clone(); sign2.rotation.y = 0; sign2.position.z += 0.05; this.scene.add(sign2);
    this.signMats.push({ mat: neon.mat, phase: 3 });
    // benches + lanterns
    const benchMat = new THREE.MeshStandardMaterial({ color: 0x7e5750, roughness: 0.8 });
    for (const s of [-1, 1]) for (const t of [-0.3, 0.3]) {
      const bench = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.5, 0.8), benchMat); bench.position.set(b.cx + s * 15, 0.45, b.cz + t * d); this.scene.add(bench);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffdf9b, toneMapped: false })); lamp.position.set(b.cx + s * 20, 3.4, b.cz + t * d - s * 4); this.scene.add(lamp);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 3.4, 6), archMat); pole.position.set(b.cx + s * 20, 1.7, b.cz + t * d - s * 4); this.scene.add(pole);
    }
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      this.palms.push({ x: b.cx + Math.cos(a) * (w * 0.36), z: b.cz + Math.sin(a) * (d * 0.36), s: 0.85 + (i % 3) * 0.12, rot: i * 1.3 });
    }
    this.landmarks[key] = { x: b.cx, z: b.cz };
  }

  _buildParking(key) {
    const b = this._blockArea(key); if (!b) return;
    const lot = new THREE.Mesh(new THREE.PlaneGeometry(b.sx1 - b.sx0 - 2, b.sz1 - b.sz0 - 2), this.asphaltMat);
    lot.rotation.x = -Math.PI / 2; lot.position.set(b.cx, 0.075, b.cz); this.scene.add(lot);
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xf2dfb2, transparent: true, opacity: 0.55 });
    for (let i = 0; i < 7; i++) for (const s of [-1, 1]) {
      const l = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 14), lineMat); l.rotation.x = -Math.PI / 2; l.position.set(b.sx0 + 11 + i * 12, 0.085, b.cz + s * 17); this.scene.add(l);
    }
    this.landmarks.parking = { x: b.cx, z: b.cz };
  }

  _buildPortYard() {
    // stacks of shipping containers in the port margin (near north-west waterfront)
    const colors = [0xee6d65, 0x2ca4a8, 0xe2b04d, 0x5a6bd1, 0xe48e4e, 0x4f9e77];
    const rnd = this.rnd;
    for (let i = 0; i < 16; i++) {
      const x = -620 + (i % 6) * 15 + range(rnd, -2, 2), z = -565 + Math.floor(i / 6) * 15 + range(rnd, -2, 2);
      const stackH = 1 + Math.floor(rnd() * 3);
      for (let k = 0; k < stackH; k++) {
        const c = new THREE.Mesh(new THREE.BoxGeometry(11.8, 2.55, 2.45), new THREE.MeshStandardMaterial({ color: pick(rnd, colors), roughness: 0.72, metalness: 0.2 }));
        c.position.set(x, 1.33 + k * 2.6, z + (k % 2 ? 1.2 : 0)); this.scene.add(c);
      }
      this.addCollider(x - 5.9, x + 5.9, z - 1.4, z + 1.4, 'prop');
    }
    // gantry crane silhouette on the north quay
    const steel = new THREE.MeshStandardMaterial({ color: 0xe45a63, roughness: 0.56, metalness: 0.28 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x3a3e56, roughness: 0.6, metalness: 0.3 });
    const gx = -570, gz = -570;
    for (const sx of [-11, 11]) for (const szz of [-7, 7]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(1.2, 28, 1.2), steel); leg.position.set(gx + sx, 14, gz + szz); this.scene.add(leg); }
    for (const szz of [-7, 7]) { const beam = new THREE.Mesh(new THREE.BoxGeometry(24, 1.3, 1.3), steel); beam.position.set(gx, 28, gz + szz); this.scene.add(beam); }
    for (const sx of [-11, 11]) { const beam = new THREE.Mesh(new THREE.BoxGeometry(1.3, 24, 1.3), steel); beam.position.set(gx + sx, 28, gz); this.scene.add(beam); }
    const boom = new THREE.Mesh(new THREE.BoxGeometry(52, 1.8, 2.2), steel); boom.position.set(gx + 17, 30.5, gz); boom.rotation.y = 0.18; this.scene.add(boom);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(5, 3.4, 4), dark); cab.position.set(gx, 26.9, gz); this.scene.add(cab);
    // Pier 7 yard — the pick-up spot for "Hot Cargo" (instanced containers keep draw calls low)
    const yard = [[-570, -188, 0, 2], [-572, -247, 0, 1], [-500, -189, Math.PI / 2, 2], [-499, -247, Math.PI / 2, 1], [-557, -205, Math.PI / 2, 1]];
    for (const [x, z, rot, h] of yard) {
      for (let k = 0; k < h; k++) this._addBatch('metal', x, 1.33 + k * 2.6, z + (k % 2 ? 1.15 : 0), rot ? 2.45 : 11.8, 2.55, rot ? 11.8 : 2.45, pick(rnd, colors), 0, 0, 0);
      if (rot) this.addCollider(x - 1.45, x + 1.45, z - 5.95, z + 5.95, 'prop'); else this.addCollider(x - 5.95, x + 5.95, z - 1.45, z + 1.45, 'prop');
    }
    const pierNeon = this.lab.neon('PIER 7', { w: 720, h: 170, color: '#ffe2a2', glow: '#ff8f3f', accent: '#5cf3df' });
    for (const xx of [-538, -526]) { const post = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.0, 0.4), dark); post.position.set(xx, 3.5, -204); this.scene.add(post); this.addCollider(xx - .25, xx + .25, -204.25, -203.75, 'prop'); }
    const yardSign = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 2.25), pierNeon.mat); yardSign.position.set(-532, 8.0, -203.75); this.scene.add(yardSign);
    const yardBeam = new THREE.Mesh(new THREE.BoxGeometry(13, 0.5, 0.55), steel); yardBeam.position.set(-532, 6.75, -204); this.scene.add(yardBeam);
    this.signMats.push({ mat: pierNeon.mat, phase: 1.3 });
  }

  _buildBillboards() {
    const add = (m) => { this.scene.add(m); return m; };
    const steel = new THREE.MeshStandardMaterial({ color: 0x433d55, roughness: 0.56, metalness: 0.4 });
    this.billboardSpots.slice(0, BILLBOARDS.length).forEach((spot, i) => {
      const b = BILLBOARDS[i];
      const bb = this.lab.billboard(b, i);
      const w = 14, h = 6.1, y = spot.height + 6.0;
      const rot = spot.rot + (Math.cos(spot.rot) > 0.5 || spot.rot < -1 ? 0 : Math.PI);
      // place board facing the front's road direction
      const cx = spot.x + spot.nx * 3.4, cz = spot.z + spot.nz * 3.4;
      const plane = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), bb.mat)); plane.position.set(cx, y, cz); plane.rotation.y = spot.rot;
      const back = add(new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, h + 0.6, 0.35), steel)); back.position.set(cx - spot.nx * 0.3, y, cz - spot.nz * 0.3); back.rotation.y = spot.rot;
      for (const off of [-w * 0.32, w * 0.32]) {
        const leg = add(new THREE.Mesh(new THREE.BoxGeometry(0.32, 5.6, 0.32), steel));
        if (spot.side === 'w' || spot.side === 'e') leg.position.set(spot.x - spot.nx * 1.4, spot.height + 2.6, spot.z + off); else leg.position.set(spot.x + off, spot.height + 2.6, spot.z - spot.nz * 1.4);
      }
    });
  }

  _buildPierAndBeach() {
    const p = this.pier, rnd = this.rnd;
    const wood = canvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#8d6650'; ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 16) { ctx.fillStyle = 'rgba(40,22,25,.32)'; ctx.fillRect(0, y, w, 2); ctx.fillStyle = 'rgba(255,220,180,.09)'; ctx.fillRect(0, y + 2, w, 2); }
      for (let i = 0; i < 50; i++) { ctx.fillStyle = 'rgba(30,15,20,.15)'; ctx.fillRect(Math.random() * w, Math.random() * h, 2, 14); }
    });
    wood.wrapS = wood.wrapT = THREE.RepeatWrapping;
    const wmat = new THREE.MeshStandardMaterial({ map: wood, roughness: 0.8 });
    const ww = p.xMax - p.xMin, wd = p.zMax - p.zMin;
    const g = new THREE.BoxGeometry(ww, 0.55, wd); const deck = new THREE.Mesh(g, wmat); deck.position.set((p.xMin + p.xMax) / 2, -0.15, (p.zMin + p.zMax) / 2); this.scene.add(deck);
    const postMat = new THREE.MeshStandardMaterial({ color: 0x513e4b, roughness: 0.85 });
    for (let x = p.xMin + 8; x <= p.xMax; x += 16) for (const s of [-1, 1]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 5.2, 6), postMat); post.position.set(x, -2.5, (s < 0 ? p.zMin : p.zMax) + 0.6); this.scene.add(post); }
    // railings visual
    for (const zz of [p.zMin, p.zMax]) { const r = new THREE.Mesh(new THREE.BoxGeometry(ww, 0.9, 0.28), new THREE.MeshStandardMaterial({ color: 0xe6d7cf, roughness: 0.7 })); r.position.set((p.xMin + p.xMax) / 2, 0.8, zz); this.scene.add(r); }
    // pier entrance arch
    const neon = this.lab.neon('OCEAN PIER', { w: 800, h: 170, color: '#ffedc3', glow: '#ff4e9c', accent: '#51efd8' });
    const steel = new THREE.MeshStandardMaterial({ color: 0x564267, roughness: 0.5, metalness: 0.4 });
    for (const zz of [p.zMin - 2, p.zMax + 2]) { const post = new THREE.Mesh(new THREE.BoxGeometry(0.75, 9.5, 0.75), steel); post.position.set(699, 4.75, zz); this.scene.add(post); }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.75, 26), steel); beam.position.set(699, 9.5, 392); this.scene.add(beam);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(16, 3.4), neon.mat); sign.position.set(698.5, 11.7, 392); sign.rotation.y = -Math.PI / 2; this.scene.add(sign);
    this.signMats.push({ mat: neon.mat, phase: 0.4 });
    // ferris wheel
    this._buildFerrisWheel(816, 392);
    // little stalls
    const stallCols = [0xef799d, 0x42c9be, 0xf0c060, 0x8b75d5];
    for (let i = 0; i < 4; i++) {
      const x = 714 + i * 15, s = i % 2 ? 1 : -1;
      const stall = new THREE.Mesh(new THREE.BoxGeometry(7, 3.2, 5.5), new THREE.MeshStandardMaterial({ color: stallCols[i], roughness: 0.75 })); stall.position.set(x, 1.7, 392 + s * 4.1); this.scene.add(stall);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(8, 0.32, 7), new THREE.MeshStandardMaterial({ color: 0xfff2df, roughness: 0.65 })); roof.position.set(x, 3.5, 392 + s * 4.1); roof.rotation.z = 0.08; this.scene.add(roof);
    }
    // beach lifeguard towers, umbrellas
    for (const zz of [-380, -120, 140, 470]) this._lifeguard(665, zz, zz % 2 ? 0xf59db4 : 0x6cd5d0);
    const umbCols = [0xff6e9d, 0xffd166, 0x4fd8cd, 0xf58858, 0x8d7bdf, 0xf6ead6];
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xf1e2ca, roughness: 0.6 });
    const umbrellaGeo = new THREE.ConeGeometry(2.2, 0.8, 10, 1, true);
    for (let i = 0; i < 38; i++) {
      const ux = range(rnd, 647, 688), uz = range(rnd, -550, 570);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 2.6, 6), poleMat); pole.position.set(ux, 1.33, uz); this.scene.add(pole);
      const cap = new THREE.Mesh(umbrellaGeo, new THREE.MeshStandardMaterial({ color: pick(rnd, umbCols), roughness: 0.67, side: THREE.DoubleSide })); cap.position.set(ux, 2.6, uz); cap.rotation.z = range(rnd, -0.15, 0.15); this.scene.add(cap);
      if (i % 2 === 0) { const towel = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.05, 2.7), new THREE.MeshStandardMaterial({ color: pick(rnd, umbCols), roughness: 0.9 })); towel.position.set(ux + 1.4, 0.13, uz + 1.8); towel.rotation.y = range(rnd, -0.6, 0.6); this.scene.add(towel); }
    }
    // beach palms scattered
    for (let i = 0; i < 46; i++) this.palms.push({ x: range(rnd, 638, 652), z: range(rnd, -570, 590), s: range(rnd, 0.9, 1.35), rot: rnd() * 6.28 });
    // lighthouse
    const lh = new THREE.Group(); lh.position.set(678, 0.06, 565);
    const white = new THREE.MeshStandardMaterial({ color: 0xf3e6d8, roughness: 0.7 });
    const pink = new THREE.MeshStandardMaterial({ color: 0xec89a6, roughness: 0.7 });
    const stone = new THREE.MeshStandardMaterial({ color: 0x9f8b93, roughness: 0.8 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.8, 2.0, 12), stone); base.position.y = 1.0; lh.add(base);
    for (let i = 0; i < 5; i++) { const rad1 = 2.75 - i * 0.24, rad2 = 2.52 - i * 0.24; const seg = new THREE.Mesh(new THREE.CylinderGeometry(rad1, rad2, 3.3, 12), i % 2 ? white : pink); seg.position.y = 3.65 + i * 3.3; lh.add(seg); }
    const gallery = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.35, 12), stone); gallery.position.y = 20.0; lh.add(gallery);
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 2.3, 10), new THREE.MeshBasicMaterial({ color: 0xffe2a4, toneMapped: false })); lamp.position.y = 21.35; lh.add(lamp);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.65, 2.0, 10), new THREE.MeshStandardMaterial({ color: 0xb55761, roughness: 0.6 })); cap.position.y = 23.5; lh.add(cap);
    this.scene.add(lh); this.addCollider(674.4, 681.6, 561.4, 568.6, 'prop'); this.lighthouse = lh;
  }

  _lifeguard(x, z, color) {
    const g = new THREE.Group(); g.position.set(x, 0.07, z);
    const wood = new THREE.MeshStandardMaterial({ color: 0xf2e5d1, roughness: 0.76 });
    const accent = new THREE.MeshStandardMaterial({ color, roughness: 0.7 });
    const roof = new THREE.MeshStandardMaterial({ color: 0xde786a, roughness: 0.75 });
    for (const dx of [-1.2, 1.2]) for (const dz of [-1.2, 1.2]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.9, 0.25), wood); leg.position.set(dx, 1.45, dz); g.add(leg); }
    const hut = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.5, 3.4), accent); hut.position.y = 4.15; g.add(hut);
    const band = new THREE.Mesh(new THREE.BoxGeometry(3.46, 0.55, 3.46), wood); band.position.y = 4.15; g.add(band);
    const rf = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.45, 4), roof); rf.rotation.y = Math.PI / 4; rf.position.y = 6.1; g.add(rf);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.25, 4.8), wood); deck.position.set(0, 2.95, 2.1); g.add(deck);
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.18, 4.6), wood); ramp.position.set(0, 1.55, 4.9); ramp.rotation.x = 0.56; g.add(ramp);
    this.scene.add(g);
  }

  _buildFerrisWheel(x, z) {
    const g = new THREE.Group(); g.position.set(x, 0.6, z);
    const steel = new THREE.MeshStandardMaterial({ color: 0xf4e8e2, roughness: 0.48, metalness: 0.25 });
    const pink = new THREE.MeshStandardMaterial({ color: 0xf0659a, roughness: 0.45, metalness: 0.2, emissive: 0xff418b, emissiveIntensity: 0.35 });
    const teal = new THREE.MeshStandardMaterial({ color: 0x45d8d0, roughness: 0.45, metalness: 0.2, emissive: 0x20b9b4, emissiveIntensity: 0.4 });
    const R = 14.5;
    const wheel = new THREE.Group(); wheel.position.y = 17.5;
    for (const side of [-1.2, 1.2]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.23, 8, 48), side > 0 ? pink : teal); ring.rotation.y = Math.PI / 2; ring.position.x = side; wheel.add(ring);
      const inner = new THREE.Mesh(new THREE.TorusGeometry(R * 0.62, 0.12, 6, 36), steel); inner.rotation.y = Math.PI / 2; inner.position.x = side; wheel.add(inner);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 3.2, 12), steel); hub.rotation.z = Math.PI / 2; wheel.add(hub);
    const carCols = [0xfff1ca, 0xf8739f, 0x5de1d2, 0xffd16a, 0x9384ef, 0xfa9c67];
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2;
      const y = Math.cos(a) * R, zz = Math.sin(a) * R;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, R, 5), i % 2 ? steel : pink); spoke.position.set(0, y / 2, zz / 2); spoke.rotation.x = a; wheel.add(spoke);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.65, 1.7), new THREE.MeshStandardMaterial({ color: carCols[i % carCols.length], roughness: 0.45, metalness: 0.15, emissive: carCols[i % carCols.length], emissiveIntensity: 0.22 }));
      cab.position.set(0, y - 1.2, zz); cab.rotation.x = -a; wheel.add(cab);
    }
    g.add(wheel);
    // supports
    for (const sx of [-2.7, 2.7]) for (const sz of [-5, 5]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.36, 21, 6), steel); leg.position.set(sx, 9.5, sz * 0.5); leg.rotation.x = sz > 0 ? 0.25 : -0.25; g.add(leg);
    }
    for (const sx of [-2.7, 2.7]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 17.5, 6), steel); leg.position.set(sx, 8.7, 0); g.add(leg); }
    const base = new THREE.Mesh(new THREE.BoxGeometry(8, 0.8, 8), new THREE.MeshStandardMaterial({ color: 0x755d77, roughness: 0.8 })); base.position.y = 0.25; g.add(base);
    this.scene.add(g);
    this.anim.push((t) => { wheel.rotation.x = t * 0.075; });
    this.ferris = g;
  }

  _buildProps() {
    // perimeter trees / benches handled by palms; add some street-level bins & hydrants via instancing
    const rnd = this.rnd;
    const binGeo = new THREE.CylinderGeometry(0.32, 0.28, 0.9, 8);
    const binMat = new THREE.MeshStandardMaterial({ color: 0x445066, roughness: 0.55, metalness: 0.35 });
    const bins = new THREE.InstancedMesh(binGeo, binMat, 46);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 46; i++) {
      const e = this.edges[Math.floor(rnd() * this.edges.length)];
      const t = rnd(), lat = (rnd() < 0.5 ? 1 : -1) * (CFG.SIDEWALK_OFFSET + 0.8);
      dummy.position.set(e.x1 + (e.x2 - e.x1) * t - e.dz * lat, 0.5, e.z1 + (e.z2 - e.z1) * t + e.dx * lat); dummy.rotation.y = rnd() * 6; dummy.updateMatrix(); bins.setMatrixAt(i, dummy.matrix);
    }
    this.scene.add(bins);
  }

  _buildPalms() {
    const rnd = this.rnd;
    // palms along streets (excluding bridge edges)
    for (const e of this.edges) {
      if (e.bridge) continue;
      const count = Math.max(1, Math.floor(e.length / 34));
      for (let i = 0; i < count; i++) {
        if (rnd() < 0.25) continue;
        const t = (i + 0.5) / count + range(rnd, -0.14, 0.14);
        const lat = (rnd() < 0.5 ? 1 : -1) * (CFG.SIDEWALK_OFFSET - 0.7);
        this.palms.push({ x: e.x1 + (e.x2 - e.x1) * t - e.dz * lat, z: e.z1 + (e.z2 - e.z1) * t + e.dx * lat, s: range(rnd, 0.72, 1.18), rot: rnd() * 6.28 });
      }
    }
    // edge of mainland waterfront and east side etc.
    for (let i = 0; i < 46; i++) this.palms.push({ x: range(rnd, -642, -622), z: range(rnd, -560, 560), s: range(rnd, 0.85, 1.25), rot: rnd() * 6 });
    for (let i = 0; i < 30; i++) this.palms.push({ x: range(rnd, 138, 158), z: range(rnd, -560, 560), s: range(rnd, 0.8, 1.15), rot: rnd() * 6 });
    // beach and island extras already pushed
    // island corners
    for (const [cx, cz] of [[0, -300], [0, -500], [0, -110], [0, 70], [-70, -460], [70, -340], [-70, -100], [70, 40]]) {
      for (let k = 0; k < 3; k++) this.palms.push({ x: cx + range(rnd, -12, 12), z: cz + range(rnd, -12, 12), s: range(rnd, 0.85, 1.3), rot: rnd() * 6 });
    }
    // Build instanced trunks and fronds
    const trunkGeo = new THREE.CylinderGeometry(0.17, 0.32, 7.2, 5, 2);
    // gentle curve in the trunk
    const tp = trunkGeo.attributes.position;
    for (let i = 0; i < tp.count; i++) { const y = tp.getY(i) + 3.6; const bend = Math.pow(y / 7.2, 2) * 0.55; tp.setX(i, tp.getX(i) + bend); }
    trunkGeo.computeVertexNormals();
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8f654f, roughness: 0.94 });
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, this.palms.length);
    // frond texture
    const frondTex = canvasTexture(128, 512, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#22694f'); g.addColorStop(0.45, '#2b8760'); g.addColorStop(1, '#4e9f6c');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(w * 0.5, 0);
      for (let y = 0; y <= h; y += 12) { const t = y / h; const ww = w * (0.1 + 0.4 * Math.sin(Math.PI * Math.min(1, t * 1.08))); ctx.lineTo(w * 0.5 + ww, y); ctx.lineTo(w * 0.5 + ww * 0.62, y + 11); }
      for (let y = h; y >= 0; y -= 12) { const t = y / h; const ww = w * (0.1 + 0.4 * Math.sin(Math.PI * Math.min(1, t * 1.08))); ctx.lineTo(w * 0.5 - ww * 0.62, y + 9); ctx.lineTo(w * 0.5 - ww, y); }
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#a0b46c'; ctx.globalAlpha = 0.55; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w * 0.5, 0); ctx.lineTo(w * 0.5, h); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(10,45,35,.22)'; ctx.lineWidth = 2; for (let y = 25; y < h; y += 18) { ctx.beginPath(); ctx.moveTo(w / 2, y); ctx.lineTo(w * .95, y + 25); ctx.stroke(); ctx.beginPath(); ctx.moveTo(w / 2, y); ctx.lineTo(w * .05, y + 25); ctx.stroke(); }
    });
    frondTex.wrapS = frondTex.wrapT = THREE.ClampToEdgeWrapping;
    const frondMat = new THREE.MeshStandardMaterial({ map: frondTex, alphaTest: 0.38, side: THREE.DoubleSide, roughness: 0.88, color: 0xffffff });
    const leafGeos = [];
    const nLeaves = 8;
    for (let i = 0; i < nLeaves; i++) {
      const g = new THREE.PlaneGeometry(1.35, 4.8, 1, 2);
      // orient leaf: plane XY, length along Y. pivot at inner end; bend along Y
      g.translate(0, 2.4, 0);
      const p = g.attributes.position;
      for (let j = 0; j < p.count; j++) {
        const y = p.getY(j); const t = Math.max(0, Math.min(1, y / 4.8));
        p.setZ(j, -Math.pow(t, 1.65) * 2.4); // droop (local Z)
        p.setX(j, p.getX(j) * (1 - t * 0.5));
      }
      // Lay the frond out horizontally from the crown, radiating in all directions.
      g.rotateZ(-Math.PI / 2);
      g.rotateY((i / nLeaves) * Math.PI * 2 + (i % 2) * 0.22);
      g.translate(0.16, 0, 0);
      g.computeVertexNormals();
      leafGeos.push(g);
    }
    const crownGeo = mergeGeometries(leafGeos, false);
    const crowns = new THREE.InstancedMesh(crownGeo, frondMat, this.palms.length);
    const dummy = new THREE.Object3D();
    this.palms.forEach((p, i) => {
      const yBase = p.x > 630 ? 0.08 : 0.07;
      dummy.position.set(p.x, yBase, p.z); dummy.rotation.set(0, p.rot, 0); dummy.scale.setScalar(p.s); dummy.updateMatrix(); trunks.setMatrixAt(i, dummy.matrix);
      dummy.position.set(p.x + 0.55 * p.s * Math.cos(p.rot), yBase + 7.1 * p.s, p.z - 0.55 * p.s * Math.sin(p.rot)); dummy.rotation.set(0, p.rot, 0.12); dummy.scale.set(p.s * 0.95, p.s, p.s * 0.95); dummy.updateMatrix(); crowns.setMatrixAt(i, dummy.matrix);
    });
    trunks.instanceMatrix.needsUpdate = true; crowns.instanceMatrix.needsUpdate = true;
    this.scene.add(trunks); this.scene.add(crowns);
  }

  _buildStreetLights() {
    const lights = [];
    for (const e of this.edges) {
      const count = Math.max(1, Math.floor(e.length / 48));
      for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const side = (i + e.id) % 2 ? 1 : -1;
        const lat = side * (CFG.ROAD_HALF + 1.25);
        lights.push({ x: e.x1 + (e.x2 - e.x1) * t - e.dz * lat, z: e.z1 + (e.z2 - e.z1) * t + e.dx * lat, rot: Math.atan2(e.dx, e.dz) + (side > 0 ? 0 : Math.PI) });
      }
    }
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x31364b, roughness: 0.45, metalness: 0.5 });
    const poleGeo = new THREE.CylinderGeometry(0.075, 0.13, 5.8, 6); poleGeo.translate(0, 2.9, 0);
    const armGeo = new THREE.BoxGeometry(0.13, 0.13, 2.0); armGeo.translate(0, 5.72, 1.05);
    const merged = mergeGeometries([poleGeo, armGeo], false);
    const poles = new THREE.InstancedMesh(merged, poleMat, lights.length);
    // rounded warm lamp sphere
    const bulbGeo = new THREE.SphereGeometry(0.25, 6, 4);
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffd899, toneMapped: false });
    const bulbs = new THREE.InstancedMesh(bulbGeo, bulbMat, lights.length);
    const dummy = new THREE.Object3D();
    lights.forEach((l, i) => {
      dummy.position.set(l.x, 0.06, l.z); dummy.rotation.set(0, l.rot, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); poles.setMatrixAt(i, dummy.matrix);
      dummy.position.set(l.x + Math.sin(l.rot) * 2.0, 5.72, l.z + Math.cos(l.rot) * 2.0); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); bulbs.setMatrixAt(i, dummy.matrix);
    });
    poles.instanceMatrix.needsUpdate = true; bulbs.instanceMatrix.needsUpdate = true;
    this.scene.add(poles); this.scene.add(bulbs);
    this.streetLights = lights;
  }

  // -------------------------------------------------------------------------
  // Street furniture: traffic signals, hydrants, benches, planters (instanced)
  // -------------------------------------------------------------------------

  _buildStreetFurniture() {
    const rnd = mulberry32(0x5ee7ca1e);
    const dummy = new THREE.Object3D();
    const partBox = (arr, w, h, d, hex, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); paintGeometry(g, hex); arr.push(g); };
    const partCyl = (arr, rt, rb, h, seg, hex, x, y, z, rx = 0, rz = 0) => { const g = new THREE.CylinderGeometry(rt, rb, h, seg); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); paintGeometry(g, hex); arr.push(g); };
    const partSphere = (arr, r, hex, x, y, z, sx = 1, sy = 1, sz = 1, ws = 6, hs = 4) => { const g = new THREE.SphereGeometry(r, ws, hs); g.scale(sx, sy, sz); g.translate(x, y, z); paintGeometry(g, hex); arr.push(g); };
    const makeInstanced = (parts, material, items) => {
      const geo = mergeGeometries(parts, false); const mesh = new THREE.InstancedMesh(geo, material, items.length);
      items.forEach((it, i) => { dummy.position.set(it.x, it.y, it.z); dummy.rotation.set(0, it.rot || 0, 0); dummy.scale.setScalar(it.s || 1); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); });
      mesh.instanceMatrix.needsUpdate = true; mesh.frustumCulled = false; this.scene.add(mesh); return mesh;
    };

    // --- traffic signals on two diagonal corners of every junction ---
    const sig = [];
    partCyl(sig, 0.075, 0.1, 4.9, 6, 0x2c3143, 0, 2.45, 0);
    partBox(sig, 2.45, 0.085, 0.085, 0x2c3143, 1.22, 4.76, 0);
    partBox(sig, 0.11, 0.34, 0.11, 0x2c3143, 0.08, 4.93, 0);
    partBox(sig, 0.36, 0.98, 0.3, 0x181b29, 2.26, 4.2, 0);
    partBox(sig, 0.42, 0.07, 0.36, 0x3a3f54, 2.26, 4.76, 0);
    for (const zz of [-0.162, 0.162]) {
      partSphere(sig, 0.083, 0xff445e, 2.26, 4.51, zz, 1, 1, 0.55, 5, 3);
      partSphere(sig, 0.083, 0xffc44d, 2.26, 4.2, zz, 1, 1, 0.55, 5, 3);
      partSphere(sig, 0.083, 0x4de2a0, 2.26, 3.89, zz, 1, 1, 0.55, 5, 3);
    }
    const sigGeo = mergeGeometries(sig, false);
    const sigItems = [];
    let si = 0;
    for (const n of this.nodes.values()) {
      const c = (si++ % 2) ? 1 : -1;
      sigItems.push({ x: n.x + c * (CFG.ROAD_HALF + 1.38), y: 0.07, z: n.z + c * (CFG.ROAD_HALF + 1.38), rot: Math.atan2(c, -c) });
    }
    const sigMesh = new THREE.InstancedMesh(sigGeo, new THREE.MeshBasicMaterial({ vertexColors: true }), sigItems.length);
    sigItems.forEach((it, i) => { dummy.position.set(it.x, it.y, it.z); dummy.rotation.set(0, it.rot, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); sigMesh.setMatrixAt(i, dummy.matrix); });
    sigMesh.instanceMatrix.needsUpdate = true; sigMesh.frustumCulled = false; this.scene.add(sigMesh);

    // --- fire hydrants ---
    const hyd = [];
    partCyl(hyd, 0.16, 0.2, 0.58, 8, 0xc94e5c, 0, 0.35, 0);
    partSphere(hyd, 0.19, 0xc94e5c, 0, 0.67, 0, 1, 0.8, 1);
    partCyl(hyd, 0.08, 0.1, 0.62, 7, 0xa63d4a, 0, 0.48, 0, 0, Math.PI / 2);
    partCyl(hyd, 0.11, 0.11, 0.1, 8, 0xd9b56e, 0, 0.78, 0);
    partCyl(hyd, 0.2, 0.22, 0.1, 9, 0x9a3b47, 0, 0.06, 0);
    const hydItems = [];
    let hi = 0;
    for (const n of this.nodes.values()) {
      const sx = (hi++ % 2) ? 1 : -1;
      hydItems.push({ x: n.x + sx * (CFG.ROAD_HALF + 1.65), y: 0.06, z: n.z - sx * (CFG.ROAD_HALF + 1.65), rot: rnd() * 6 });
    }
    for (const e of this.edges) {
      if (e.bridge || rnd() < 0.55) continue;
      const t = 0.18 + rnd() * 0.64, side = rnd() < 0.5 ? 1 : -1, lat = side * 9.95;
      hydItems.push({ x: e.x1 + (e.x2 - e.x1) * t - e.dz * lat, y: 0.06, z: e.z1 + (e.z2 - e.z1) * t + e.dx * lat, rot: rnd() * 6 });
    }
    makeInstanced(hyd, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.3 }), hydItems);

    // --- benches along the pavements ---
    const bench = [];
    for (let k = 0; k < 3; k++) partBox(bench, 1.95, 0.055, 0.135, k === 1 ? 0x8f6657 : 0x78554c, 0, 0.48, -0.19 + k * 0.19);
    partBox(bench, 1.95, 0.12, 0.06, 0x8f6657, 0, 0.74, 0.31); partBox(bench, 1.95, 0.12, 0.06, 0x78554c, 0, 0.91, 0.35);
    for (const sx of [-0.74, 0.74]) { partBox(bench, 0.085, 0.46, 0.52, 0x293042, sx, 0.23, 0.02); partBox(bench, 0.085, 0.52, 0.065, 0x293042, sx, 0.74, 0.32); }
    const benchItems = [];
    for (const e of this.edges) {
      if (e.bridge) continue;
      const count = Math.floor(e.length / 42);
      if (count < 1) continue;
      for (let k = 0; k < count; k++) {
        if (rnd() < 0.45) continue;
        const t = (k + 0.5) / count + (rnd() - .5) * 0.14, side = rnd() < 0.5 ? 1 : -1, lat = side * 9.95;
        const x = e.x1 + (e.x2 - e.x1) * t - e.dz * lat, z = e.z1 + (e.z2 - e.z1) * t + e.dx * lat;
        // keep the bank's red carpet and the nightclub approach clear
        if (Math.abs(z + 40) < 9 && x > -352 && x < -278) continue;
        if (Math.abs(z - 332) < 8 && x > 548 && x < 610) continue;
        const rot = Math.atan2(-side * e.dz, side * e.dx);
        benchItems.push({ x, y: 0.065, z, rot });
        const c = Math.abs(Math.cos(rot)), s = Math.abs(Math.sin(rot));
        this.addCollider(x - (c * 0.98 + s * 0.34), x + (c * 0.98 + s * 0.34), z - (s * 0.98 + c * 0.34), z + (s * 0.98 + c * 0.34), 'prop');
      }
    }
    makeInstanced(bench, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.76, metalness: 0.06 }), benchItems);

    // --- stone planters with flowering shrubs ---
    const planter = [];
    partBox(planter, 1.35, 0.62, 1.35, 0xc7b4a5, 0, 0.31, 0); partBox(planter, 1.5, 0.14, 1.5, 0xe5d5c5, 0, 0.66, 0);
    partSphere(planter, 0.62, 0x2d7c5e, 0, 1.16, 0, 1.05, 0.86, 1.05); partSphere(planter, 0.42, 0x3e9270, 0.28, 1.05, 0.22, 1, 0.9, 1);
    partSphere(planter, 0.095, 0xff7aa8, -0.25, 1.53, 0.16); partSphere(planter, 0.08, 0xffd36c, 0.34, 1.48, -0.2); partSphere(planter, 0.08, 0xfff0dd, 0.1, 1.58, 0.33);
    const planterItems = [];
    for (const e of this.edges) {
      if (e.bridge || rnd() < 0.68) continue;
      const t = 0.2 + rnd() * 0.6, side = rnd() < 0.5 ? 1 : -1, lat = side * 9.92;
      const x = e.x1 + (e.x2 - e.x1) * t - e.dz * lat, z = e.z1 + (e.z2 - e.z1) * t + e.dx * lat;
      if (Math.abs(z + 40) < 9 && x > -352 && x < -278) continue;
      planterItems.push({ x, y: 0.065, z, rot: rnd() * 6 });
    }
    makeInstanced(planter, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.03 }), planterItems);
  }

  // -------------------------------------------------------------------------
  // Hand-painted street murals on Bahama-pink / art-district walls
  // -------------------------------------------------------------------------

  _buildMurals() {
    const tex = (draw) => { const t = canvasTexture(640, 400, draw); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
    const fonts = '"Bebas Neue", "Arial Narrow", sans-serif';
    const designs = [
      tex((c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b687c'); g.addColorStop(.6, '#1bb7b5'); g.addColorStop(1, '#24d6bd'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.fillStyle = '#ffd15c'; c.beginPath(); c.arc(w * .72, h * .42, 115, 0, 7); c.fill();
        c.fillStyle = '#f1478a'; for (let i = 0; i < 5; i++) { c.fillRect(0, h * .42 + 55 + i * 18, w, 8 - i); }
        c.fillStyle = '#151126'; for (const [tx, th] of [[80, 230], [125, 175], [175, 255], [225, 150], [275, 205], [60, 290]]) { c.fillRect(tx, h - th, 14, th - 55); }
        c.fillStyle = '#0a2d3a'; c.beginPath(); c.ellipse(415, 275, 46, 18, -.35, 0, 7); c.fill();
        c.strokeStyle = '#fff0d5'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(110, 180); c.quadraticCurveTo(230, 70, 310, 148); c.quadraticCurveTo(350, 185, 420, 150); c.stroke();
        c.fillStyle = '#fff4df'; c.font = `italic 400 122px ${fonts}`; c.textAlign = 'right'; c.fillText('HABANA', w - 30, 110);
        c.fillStyle = '#ffd15c'; c.font = `400 62px ${fonts}`; c.fillText('SUNSET · 1986', w - 36, h - 26);
      }),
      tex((c, w, h) => {
        const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#271342'); g.addColorStop(1, '#86345f'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.fillStyle = '#ff75ac'; c.beginPath(); c.ellipse(255, 225, 105, 68, -.2, 0, 7); c.fill();
        c.strokeStyle = '#ff75ac'; c.lineWidth = 30; c.lineCap = 'round'; c.beginPath(); c.moveTo(325, 218); c.bezierCurveTo(425, 160, 355, 70, 445, 84); c.stroke();
        c.fillStyle = '#ff75ac'; c.beginPath(); c.arc(448, 84, 27, 0, 7); c.fill();
        c.fillStyle = '#ffd36e'; c.beginPath(); c.moveTo(470, 78); c.lineTo(528, 98); c.lineTo(472, 108); c.fill();
        c.strokeStyle = '#57d8c5'; c.lineWidth = 9; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(180 + i * 18, 290); c.lineTo(180 + i * 18, 380); c.stroke(); }
        c.fillStyle = '#fff0dc'; c.font = `italic 400 108px ${fonts}`; c.textAlign = 'left'; c.fillText('FLAMINGO', 30, 108);
        c.fillStyle = '#57d8c5'; c.font = `400 42px ${fonts}`; c.fillText('LITTLE HAVANA', 36, 152);
      }),
      tex((c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0d2143'); g.addColorStop(1, '#123559'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        for (let k = 0; k < 7; k++) {
          const col = ['#42e5d0', '#ff5f9f', '#ffd166', '#667fff'][k % 4];
          c.strokeStyle = col; c.lineWidth = 8; c.beginPath();
          for (let x = 0; x <= w; x += 16) { const y = 225 + k * 20 + Math.sin(x * .025 + k * 1.3) * 16; if (x === 0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke();
        }
        c.fillStyle = '#ff7ea9'; c.beginPath(); c.arc(w * .76, 140, 86, Math.PI, 0); c.fill(); c.fillStyle = '#0d2143'; for (let i = 0; i < 4; i++) c.fillRect(w * .76 - 90, 88 + i * 18, 180, 5);
        c.fillStyle = '#fff1df'; c.font = `italic 400 116px ${fonts}`; c.fillText('NEON TIDES', 30, 104);
        c.fillStyle = '#42e5d0'; c.font = `400 38px ${fonts}`; c.fillText('THE ART DISTRICT', 36, 150);
      }),
      tex((c, w, h) => {
        c.fillStyle = '#20142e'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? '#ff784f' : '#ffd15c'; c.beginPath(); c.moveTo(-40 + i * 58, 0); c.lineTo(45 + i * 58, 0); c.lineTo(340 + i * 58, h); c.lineTo(255 + i * 58, h); c.fill(); }
        c.save(); c.translate(w * .69, h * .5); c.rotate(-.12); c.fillStyle = 'rgba(16,12,28,.92)'; c.fillRect(-216, -64, 430, 128); c.restore();
        c.save(); c.translate(w * .69, h * .5); c.rotate(-.12); c.fillStyle = '#fff3dc'; c.textAlign = 'center'; c.font = `italic 400 108px ${fonts}`; c.fillText('COPPERHEAD', 0, 14); c.fillStyle = '#ff7a52'; c.font = `400 32px ${fonts}`; c.fillText('V8 · KEEP THE MOTOR RUNNING', 0, 53); c.restore();
        c.strokeStyle = '#65f5e2'; c.lineWidth = 10; c.strokeRect(15, 15, w - 30, h - 30);
      }),
      tex((c, w, h) => {
        c.fillStyle = '#f4e1c6'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#eb5c57'; c.beginPath(); c.arc(w * .28, h * .52, 122, 0, 7); c.fill();
        c.fillStyle = '#f4e1c6'; c.beginPath(); c.arc(w * .335, h * .45, 102, 0, 7); c.fill();
        c.fillStyle = '#3a9b9c'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(w * .28 + Math.cos(i * 1.05) * 155, h * .52 + Math.sin(i * 1.05) * 155, 11, 0, 7); c.fill(); }
        c.fillStyle = '#342139'; c.font = `italic 400 142px ${fonts}`; c.textAlign = 'right'; c.fillText('LA LUNA', w - 28, 165); c.fillStyle = '#c34c52'; c.font = `400 44px ${fonts}`; c.fillText('CAFÉ · MÚSICA · SALSA', w - 34, 222); c.fillText('ABIERTO HASTA TARDE', w - 34, 278);
      }),
      tex((c, w, h) => {
        c.fillStyle = '#1b1238'; c.fillRect(0, 0, w, h);
        const cols = ['#ff61a4', '#5bf0dc', '#ffd46a', '#8678ff'];
        for (let i = 0; i < 7; i++) { const x = i * 105 - 20, y = (i % 2) ? 40 : h - 150; c.fillStyle = cols[i % 4]; c.beginPath(); c.moveTo(x, y + 110); c.lineTo(x + 78, y); c.lineTo(x + 156, y + 110); c.fill(); c.fillStyle = '#1b1238'; c.beginPath(); c.moveTo(x + 28, y + 110); c.lineTo(x + 78, y + 38); c.lineTo(x + 128, y + 110); c.fill(); }
        c.fillStyle = '#fff4df'; c.font = `italic 400 128px ${fonts}`; c.textAlign = 'center'; c.fillText('VICE POINT', w / 2, 228); c.fillStyle = '#5bf0dc'; c.font = `400 40px ${fonts}`; c.fillText('WHERE THE NIGHT NEVER ENDS', w / 2, 282);
      }),
    ];
    const rnd = mulberry32(0x4d757261);
    const districts = ['littleHavana', 'littleHavana', 'littleHavana', 'art', 'art', 'art'];
    const pool = this.buildings.filter(b => b.h >= 12 && b.h < 38 && !b.block?.__frontSide && (b.district === 'littleHavana' || b.district === 'art'));
    this.murals = [];
    let placed = 0;
    for (const d of districts) {
      const list = pool.filter(b => b.district === d && !b.__mural);
      if (!list.length) continue;
      const b = list[Math.floor(rnd() * list.length)]; b.__mural = true;
      // Painted high on the street-facing facade, above the neon shop sign and awnings.
      const side = b.front.side;
      const nx = side === 'e' ? 1 : side === 'w' ? -1 : 0, nz = side === 's' ? 1 : side === 'n' ? -1 : 0;
      const faceLen = (side === 'e' || side === 'w') ? b.d : b.w;
      const height = Math.min(5.4, b.h - 8.4), width = Math.min(faceLen * 0.6, height / 0.625);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshStandardMaterial({ map: designs[placed % designs.length], roughness: 0.8, metalness: 0.02, emissive: 0xffffff, emissiveMap: designs[placed % designs.length], emissiveIntensity: 0.18 }));
      const mx = b.front.x + nx * 0.34, mz = b.front.z + nz * 0.34, my = 6.15 + height / 2;
      m.position.set(mx, my, mz); m.rotation.y = b.front.rot; this.scene.add(m);
      this.murals.push({ x: mx, z: mz, side, district: b.district, width, height, nx, nz });
      placed++;
    }
  }

  // -------------------------------------------------------------------------
  // Queries & update
  // -------------------------------------------------------------------------

  // Random point on a sidewalk near (cx, cz). filter(e) selects edges.
  randomSidewalkPoint(cx, cz, minDist, maxDist, rnd = Math.random, filter = null) {
    const candidates = [];
    const latAbs = CFG.SIDEWALK_OFFSET - 0.15;
    for (const e of this.edges) {
      if (e.bridge || (filter && !filter(e))) continue;
      const px = (e.x1 + e.x2) / 2, pz = (e.z1 + e.z2) / 2;
      if (Math.hypot(px - cx, pz - cz) > maxDist + e.length * 0.5 + 14) continue;
      for (let i = 0; i < 13; i++) {
        const t = 0.06 + i * 0.88 / 12;
        for (const side of [-1, 1]) {
          const lat = side * latAbs;
          const x = e.x1 + (e.x2 - e.x1) * t - e.dz * lat, z = e.z1 + (e.z2 - e.z1) * t + e.dx * lat;
          const dd = Math.hypot(x - cx, z - cz);
          if (dd >= minDist && dd <= maxDist) candidates.push({ x, z, edge: e, side, t });
        }
      }
    }
    if (!candidates.length) return null;
    const q = candidates[Math.floor(rnd() * candidates.length)];
    return { ...q, dx: q.edge.dx * (rnd() < 0.5 ? 1 : -1), dz: q.edge.dz * (rnd() < 0.5 ? 1 : -1) };
  }

  update(elapsed, camera) {
    this.skyMat.uniforms.uTime.value = elapsed;
    this.waterMat.uniforms.uTime.value = elapsed;
    this.foamMat.uniforms.uTime.value = elapsed;
    const dt = this._rainLast == null ? 0 : Math.min(0.05, Math.max(0, elapsed - this._rainLast));
    this._rainLast = elapsed;
    if (camera) { this.sky.position.copy(camera.position); this._updateRain(dt, camera); }
    for (const fn of this.anim) fn(elapsed);
    // gentle neon flicker
    for (let i = 0; i < this.signMats.length; i++) {
      const s = this.signMats[i];
      if (s.base !== undefined) {
        const n = 0.86 + 0.1 * Math.sin(elapsed * 2.1 + s.phase) + 0.04 * Math.sin(elapsed * 13.7 + s.phase * 3);
        s.mat.opacity = 1; s.mat.color.setScalar(n);
      } else {
        const flick = 0.92 + 0.08 * Math.sin(elapsed * 3.0 + s.phase) + (Math.sin(elapsed * 29.2 + s.phase * 7) > 0.985 ? -0.35 : 0);
        s.mat.opacity = flick; // MeshBasicMaterial mat is shared across instances from cache; fine for subtle flicker
      }
    }
  }
}

// Resolve a circle against static AABBs. Returns aggregate push + strongest normal.
export function collideCircle(colliders, pos, radius) {
  let hit = false, nx = 0, nz = 0, penetration = 0;
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (pos.x + radius < c.minX || pos.x - radius > c.maxX || pos.z + radius < c.minZ || pos.z - radius > c.maxZ) continue;
    const qx = Math.max(c.minX, Math.min(pos.x, c.maxX));
    const qz = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
    let dx = pos.x - qx, dz = pos.z - qz;
    let d2 = dx * dx + dz * dz;
    if (d2 >= radius * radius) continue;
    let dist = Math.sqrt(d2);
    if (dist < 0.0001) {
      // center is inside the box: push out along shallowest axis
      const dl = pos.x - c.minX + radius, dr = c.maxX - pos.x + radius, dt = pos.z - c.minZ + radius, db = c.maxZ - pos.z + radius;
      const m = Math.min(dl, dr, dt, db);
      if (m === dl) { dx = -1; dz = 0; dist = 0; pos.x = c.minX - radius; }
      else if (m === dr) { dx = 1; dz = 0; dist = 0; pos.x = c.maxX + radius; }
      else if (m === dt) { dx = 0; dz = -1; dist = 0; pos.z = c.minZ - radius; }
      else { dx = 0; dz = 1; dist = 0; pos.z = c.maxZ + radius; }
      hit = true; nx = dx; nz = dz; penetration = Math.max(penetration, m);
    } else {
      const ux = dx / dist, uz = dz / dist, pen = radius - dist;
      pos.x += ux * pen; pos.z += uz * pen; hit = true;
      if (pen > penetration) { penetration = pen; nx = ux; nz = uz; }
    }
  }
  return hit ? { hit, nx, nz, penetration } : null;
}
