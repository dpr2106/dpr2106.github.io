// 0. 10 Neo-Kinetic Vibrant Themes
const THEMES = [
  {
    id: 'sunburst',
    name: 'Neo Sunburst',
    fx: ['#ff2e4c', '#ffd426', '#00d27a', '#ff7a00'],
    arenaBg: '#14161f',
    vars: {
      '--bg': '#fff6e5',
      '--body-bg': 'linear-gradient(155deg, #fff5dc 0%, #ffe8e2 48%, #e4fff2 100%)',
      '--grid-line': 'rgba(17, 18, 22, 0.05)',
      '--surface': '#fffdf7',
      '--surface-alt': '#f4f1e6',
      '--text': '#111216',
      '--text-muted': '#3d404d',
      '--border-ink': '#111216',
      '--shadow-ink': '#111216',
      '--nav-bg': 'rgba(255, 253, 247, 0.88)',
      '--c1': '#ff2e4c',
      '--c1-dark': '#c91233',
      '--c1-fg': '#ffffff',
      '--c2': '#ffd426',
      '--c2-bright': '#ffe14d',
      '--c2-fg': '#111216',
      '--c3': '#00d27a',
      '--c3-soft': '#2ce895',
      '--c3-fg': '#062113',
      '--blob-1': '#ff3b5c',
      '--blob-2': '#ffd426',
      '--blob-3': '#00e083',
      '--blob-opacity': '0.46',
      '--chip-bg': '#d7ffea',
      '--chip-fg': '#111216',
      '--eyebrow-fg': '#c91233',
      '--stripe-1': '#ffdce2',
      '--stripe-2': '#fff1b8',
      '--stripe-3': '#d6ffea',
      '--stripe-4': '#f1f5f9',
      '--stripe-fg': '#111216',
      '--footer-grad': 'linear-gradient(120deg, #ffe14d 0%, #c8ffd9 55%, #ffc7d0 100%)',
      '--footer-fg': '#111216',
    },
    stages: {
      arbiter: ['#ff2e4c', '#ffe8ed'],
      tinytrain: ['#ffd426', '#fff8d6'],
      reliability: ['#ff5c77', '#ffe8ed'],
      cf2291: ['#2ce895', '#e4fff1'],
    },
  },
  {
    id: 'arbiter-kinetic',
    name: 'Arbiter Kinetic',
    fx: ['#ef4444', '#f59e0b', '#10b981', '#3b82f6'],
    arenaBg: '#070b14',
    vars: {
      '--bg': '#070b14',
      '--body-bg': 'linear-gradient(155deg, #070b14 0%, #0d1424 52%, #071b18 100%)',
      '--grid-line': 'rgba(148, 163, 184, 0.085)',
      '--surface': '#0f172a',
      '--surface-alt': '#162038',
      '--text': '#f8fafc',
      '--text-muted': '#94a3b8',
      '--border-ink': '#38bdf8',
      '--shadow-ink': '#020617',
      '--nav-bg': 'rgba(15, 23, 42, 0.86)',
      '--c1': '#ef4444',
      '--c1-dark': '#dc2626',
      '--c1-fg': '#ffffff',
      '--c2': '#f59e0b',
      '--c2-bright': '#fbbf24',
      '--c2-fg': '#111216',
      '--c3': '#10b981',
      '--c3-soft': '#34d399',
      '--c3-fg': '#042319',
      '--blob-1': '#ef4444',
      '--blob-2': '#3b82f6',
      '--blob-3': '#10b981',
      '--blob-opacity': '0.28',
      '--chip-bg': '#052e2b',
      '--chip-fg': '#a7f3d0',
      '--eyebrow-fg': '#38bdf8',
      '--stripe-1': '#2b131d',
      '--stripe-2': '#291f0b',
      '--stripe-3': '#092a22',
      '--stripe-4': '#131d33',
      '--stripe-fg': '#f8fafc',
      '--footer-grad': 'linear-gradient(125deg, #0f172a 0%, #0b2938 55%, #122e25 100%)',
      '--footer-fg': '#f8fafc',
    },
    stages: {
      arbiter: ['#ef4444', '#14192b'],
      tinytrain: ['#f59e0b', '#171825'],
      reliability: ['#38bdf8', '#101c2d'],
      cf2291: ['#10b981', '#0c1f1c'],
    },
  },
  {
    id: 'cyber-acid',
    name: 'Acid Volt',
    fx: ['#b8ff00', '#00f5d4', '#ff2a85', '#fee440'],
    arenaBg: '#08090d',
    vars: {
      '--bg': '#090b10',
      '--body-bg': 'linear-gradient(155deg, #090b10 0%, #140b24 52%, #07191a 100%)',
      '--grid-line': 'rgba(184, 255, 0, 0.075)',
      '--surface': '#12151f',
      '--surface-alt': '#1c2030',
      '--text': '#f9fafb',
      '--text-muted': '#a1a1aa',
      '--border-ink': '#b8ff00',
      '--shadow-ink': '#000000',
      '--nav-bg': 'rgba(18, 21, 31, 0.88)',
      '--c1': '#ff2a85',
      '--c1-dark': '#e11d74',
      '--c1-fg': '#ffffff',
      '--c2': '#b8ff00',
      '--c2-bright': '#ccff33',
      '--c2-fg': '#090b10',
      '--c3': '#00f5d4',
      '--c3-soft': '#33ffdf',
      '--c3-fg': '#041f1c',
      '--blob-1': '#ff2a85',
      '--blob-2': '#b8ff00',
      '--blob-3': '#00f5d4',
      '--blob-opacity': '0.26',
      '--chip-bg': '#152812',
      '--chip-fg': '#ccff33',
      '--eyebrow-fg': '#b8ff00',
      '--stripe-1': '#2d1022',
      '--stripe-2': '#222b0c',
      '--stripe-3': '#0c2b27',
      '--stripe-4': '#1a1e2e',
      '--stripe-fg': '#f9fafb',
      '--footer-grad': 'linear-gradient(125deg, #161a26 0%, #24122b 55%, #0c2b27 100%)',
      '--footer-fg': '#f9fafb',
    },
    stages: {
      arbiter: ['#ff2a85', '#1d1222'],
      tinytrain: ['#b8ff00', '#182112'],
      reliability: ['#00f5d4', '#0f2124'],
      cf2291: ['#ccff33', '#132018'],
    },
  },
  {
    id: 'arcade-90s',
    name: 'Hyper Arcade',
    fx: ['#2563eb', '#ff3d71', '#ffcf00', '#00d68f'],
    arenaBg: '#121329',
    vars: {
      '--bg': '#f4f2ff',
      '--body-bg': 'linear-gradient(150deg, #f4f2ff 0%, #e6f0ff 50%, #ffe8f0 100%)',
      '--grid-line': 'rgba(37, 99, 235, 0.065)',
      '--surface': '#ffffff',
      '--surface-alt': '#ede9fe',
      '--text': '#111226',
      '--text-muted': '#3f4266',
      '--border-ink': '#111226',
      '--shadow-ink': '#111226',
      '--nav-bg': 'rgba(255, 255, 255, 0.88)',
      '--c1': '#ff3d71',
      '--c1-dark': '#db2759',
      '--c1-fg': '#ffffff',
      '--c2': '#ffcf00',
      '--c2-bright': '#ffdc33',
      '--c2-fg': '#111226',
      '--c3': '#2563eb',
      '--c3-soft': '#60a5fa',
      '--c3-fg': '#091536',
      '--blob-1': '#ff3d71',
      '--blob-2': '#ffcf00',
      '--blob-3': '#3b82f6',
      '--blob-opacity': '0.42',
      '--chip-bg': '#dbeafe',
      '--chip-fg': '#111226',
      '--eyebrow-fg': '#2563eb',
      '--stripe-1': '#ffe0ea',
      '--stripe-2': '#fff3bf',
      '--stripe-3': '#dbeafe',
      '--stripe-4': '#ede9fe',
      '--stripe-fg': '#111226',
      '--footer-grad': 'linear-gradient(120deg, #ffdc33 0%, #bfdbfe 55%, #ffc7d8 100%)',
      '--footer-fg': '#111216',
    },
    stages: {
      arbiter: ['#ff3d71', '#ffe8f0'],
      tinytrain: ['#ffcf00', '#fff8d6'],
      reliability: ['#60a5fa', '#e8f1ff'],
      cf2291: ['#60a5fa', '#eff6ff'],
    },
  },
  {
    id: 'sunset-synth',
    name: 'Mango Sunset',
    fx: ['#ff5400', '#ff007f', '#ffbd00', '#ff7b00'],
    arenaBg: '#1b1019',
    vars: {
      '--bg': '#fff1e6',
      '--body-bg': 'linear-gradient(155deg, #fff1e6 0%, #ffe0ec 48%, #fff4c9 100%)',
      '--grid-line': 'rgba(255, 84, 0, 0.06)',
      '--surface': '#fffaf5',
      '--surface-alt': '#ffe8d9',
      '--text': '#1c1018',
      '--text-muted': '#543548',
      '--border-ink': '#1c1018',
      '--shadow-ink': '#1c1018',
      '--nav-bg': 'rgba(255, 250, 245, 0.88)',
      '--c1': '#ff007f',
      '--c1-dark': '#d4006a',
      '--c1-fg': '#ffffff',
      '--c2': '#ffbd00',
      '--c2-bright': '#ffd038',
      '--c2-fg': '#1c1018',
      '--c3': '#ff5400',
      '--c3-soft': '#ff8547',
      '--c3-fg': '#220b00',
      '--blob-1': '#ff007f',
      '--blob-2': '#ffbd00',
      '--blob-3': '#ff5400',
      '--blob-opacity': '0.45',
      '--chip-bg': '#ffe4c4',
      '--chip-fg': '#1c1018',
      '--eyebrow-fg': '#d4006a',
      '--stripe-1': '#ffd6eb',
      '--stripe-2': '#ffefc2',
      '--stripe-3': '#ffe0cf',
      '--stripe-4': '#fdf2f8',
      '--stripe-fg': '#1c1018',
      '--footer-grad': 'linear-gradient(120deg, #ffd038 0%, #ffc4a3 55%, #ffb8dc 100%)',
      '--footer-fg': '#1c1018',
    },
    stages: {
      arbiter: ['#ff007f', '#ffe3f1'],
      tinytrain: ['#ffbd00', '#fff5d1'],
      reliability: ['#ff8547', '#ffece0'],
      cf2291: ['#ffbd00', '#fff3cc'],
    },
  },
  {
    id: 'mint-matrix',
    name: 'Kinetic Matrix',
    fx: ['#00ffa3', '#00d9ff', '#eaff00', '#10b981'],
    arenaBg: '#040d0a',
    vars: {
      '--bg': '#050f0c',
      '--body-bg': 'linear-gradient(155deg, #050f0c 0%, #071e1a 52%, #061824 100%)',
      '--grid-line': 'rgba(0, 255, 163, 0.08)',
      '--surface': '#0b1a16',
      '--surface-alt': '#122923',
      '--text': '#ecfdf5',
      '--text-muted': '#86efac',
      '--border-ink': '#00ffa3',
      '--shadow-ink': '#000000',
      '--nav-bg': 'rgba(11, 26, 22, 0.88)',
      '--c1': '#00d9ff',
      '--c1-dark': '#0284c7',
      '--c1-fg': '#ffffff',
      '--c2': '#eaff00',
      '--c2-bright': '#f2ff49',
      '--c2-fg': '#050f0c',
      '--c3': '#00ffa3',
      '--c3-soft': '#34ffba',
      '--c3-fg': '#031d14',
      '--blob-1': '#00ffa3',
      '--blob-2': '#00d9ff',
      '--blob-3': '#eaff00',
      '--blob-opacity': '0.24',
      '--chip-bg': '#063324',
      '--chip-fg': '#34ffba',
      '--eyebrow-fg': '#00ffa3',
      '--stripe-1': '#0b2533',
      '--stripe-2': '#242908',
      '--stripe-3': '#062b1f',
      '--stripe-4': '#102420',
      '--stripe-fg': '#ecfdf5',
      '--footer-grad': 'linear-gradient(125deg, #09221b 0%, #082936 55%, #172b0f 100%)',
      '--footer-fg': '#ecfdf5',
    },
    stages: {
      arbiter: ['#00d9ff', '#091f29'],
      tinytrain: ['#eaff00', '#181e0c'],
      reliability: ['#00ffa3', '#09221a'],
      cf2291: ['#34ffba', '#0b261d'],
    },
  },
  {
    id: 'matcha-pop',
    name: 'Matcha Citrus',
    fx: ['#00c853', '#ffe600', '#ff2e63', '#00b4d8'],
    arenaBg: '#121d15',
    vars: {
      '--bg': '#f4fbe8',
      '--body-bg': 'linear-gradient(155deg, #f4fbe8 0%, #e5ffd4 48%, #fff8cc 100%)',
      '--grid-line': 'rgba(0, 140, 60, 0.065)',
      '--surface': '#fcfff7',
      '--surface-alt': '#eaf5d5',
      '--text': '#0f2014',
      '--text-muted': '#35523d',
      '--border-ink': '#0f2014',
      '--shadow-ink': '#0f2014',
      '--nav-bg': 'rgba(252, 255, 247, 0.88)',
      '--c1': '#ff2e63',
      '--c1-dark': '#d11749',
      '--c1-fg': '#ffffff',
      '--c2': '#ffe600',
      '--c2-bright': '#ffed47',
      '--c2-fg': '#0f2014',
      '--c3': '#00c853',
      '--c3-soft': '#4ef086',
      '--c3-fg': '#072411',
      '--blob-1': '#00e676',
      '--blob-2': '#ffe600',
      '--blob-3': '#ff2e63',
      '--blob-opacity': '0.42',
      '--chip-bg': '#d4ffbf',
      '--chip-fg': '#0f2014',
      '--eyebrow-fg': '#008738',
      '--stripe-1': '#ffdbe6',
      '--stripe-2': '#fff8ba',
      '--stripe-3': '#cfffe0',
      '--stripe-4': '#eff6e0',
      '--stripe-fg': '#0f2014',
      '--footer-grad': 'linear-gradient(120deg, #ffed47 0%, #b8ffc9 55%, #ffccd9 100%)',
      '--footer-fg': '#0f2014',
    },
    stages: {
      arbiter: ['#ff2e63', '#ffe6ee'],
      tinytrain: ['#ffe600', '#fffad1'],
      reliability: ['#4ef086', '#e3ffed'],
      cf2291: ['#00c853', '#e0ffea'],
    },
  },
  {
    id: 'cobalt-studio',
    name: 'Cobalt Bauhaus',
    fx: ['#1d4ed8', '#ef4444', '#facc15', '#0ea5e9'],
    arenaBg: '#0f172a',
    vars: {
      '--bg': '#f8fafc',
      '--body-bg': 'linear-gradient(155deg, #f8fafc 0%, #e0edff 50%, #fef3c7 100%)',
      '--grid-line': 'rgba(29, 78, 216, 0.065)',
      '--surface': '#ffffff',
      '--surface-alt': '#e2e8f0',
      '--text': '#0f172a',
      '--text-muted': '#334155',
      '--border-ink': '#0f172a',
      '--shadow-ink': '#0f172a',
      '--nav-bg': 'rgba(255, 255, 255, 0.9)',
      '--c1': '#ef4444',
      '--c1-dark': '#dc2626',
      '--c1-fg': '#ffffff',
      '--c2': '#facc15',
      '--c2-bright': '#fde047',
      '--c2-fg': '#0f172a',
      '--c3': '#1d4ed8',
      '--c3-soft': '#60a5fa',
      '--c3-fg': '#091536',
      '--blob-1': '#2563eb',
      '--blob-2': '#facc15',
      '--blob-3': '#ef4444',
      '--blob-opacity': '0.38',
      '--chip-bg': '#dbeafe',
      '--chip-fg': '#0f172a',
      '--eyebrow-fg': '#1d4ed8',
      '--stripe-1': '#fee2e2',
      '--stripe-2': '#fef08a',
      '--stripe-3': '#dbeafe',
      '--stripe-4': '#f1f5f9',
      '--stripe-fg': '#0f172a',
      '--footer-grad': 'linear-gradient(120deg, #fde047 0%, #bfdbfe 55%, #fecaca 100%)',
      '--footer-fg': '#0f172a',
    },
    stages: {
      arbiter: ['#ef4444', '#fee2e2'],
      tinytrain: ['#facc15', '#fef9c3'],
      reliability: ['#60a5fa', '#dbeafe'],
      cf2291: ['#60a5fa', '#eff6ff'],
    },
  },
  {
    id: 'ultraviolet',
    name: 'Ultraviolet Pulse',
    fx: ['#a855f7', '#ec4899', '#22d3ee', '#facc15'],
    arenaBg: '#0b0716',
    vars: {
      '--bg': '#0b0716',
      '--body-bg': 'linear-gradient(155deg, #0b0716 0%, #1c0f36 52%, #0a1f2e 100%)',
      '--grid-line': 'rgba(168, 85, 247, 0.09)',
      '--surface': '#150f29',
      '--surface-alt': '#221842',
      '--text': '#faf5ff',
      '--text-muted': '#c4b5fd',
      '--border-ink': '#c084fc',
      '--shadow-ink': '#04020a',
      '--nav-bg': 'rgba(21, 15, 41, 0.88)',
      '--c1': '#ec4899',
      '--c1-dark': '#db2777',
      '--c1-fg': '#ffffff',
      '--c2': '#facc15',
      '--c2-bright': '#fde047',
      '--c2-fg': '#140c24',
      '--c3': '#22d3ee',
      '--c3-soft': '#67e8f9',
      '--c3-fg': '#082029',
      '--blob-1': '#a855f7',
      '--blob-2': '#ec4899',
      '--blob-3': '#22d3ee',
      '--blob-opacity': '0.3',
      '--chip-bg': '#2b184a',
      '--chip-fg': '#e9d5ff',
      '--eyebrow-fg': '#22d3ee',
      '--stripe-1': '#36122c',
      '--stripe-2': '#2b240c',
      '--stripe-3': '#0d2b36',
      '--stripe-4': '#221842',
      '--stripe-fg': '#faf5ff',
      '--footer-grad': 'linear-gradient(125deg, #1d1238 0%, #341336 55%, #0e2838 100%)',
      '--footer-fg': '#faf5ff',
    },
    stages: {
      arbiter: ['#ec4899', '#25122b'],
      tinytrain: ['#facc15', '#221f14'],
      reliability: ['#a855f7', '#1e1433'],
      cf2291: ['#22d3ee', '#0e222b'],
    },
  },
  {
    id: 'crimson-noir',
    name: 'Turbo Noir',
    fx: ['#ff1e42', '#ffb703', '#f8fafc', '#fb5607'],
    arenaBg: '#0b0b0e',
    vars: {
      '--bg': '#0c0c10',
      '--body-bg': 'linear-gradient(155deg, #0c0c10 0%, #1d0c12 50%, #14120c 100%)',
      '--grid-line': 'rgba(255, 30, 66, 0.08)',
      '--surface': '#15151b',
      '--surface-alt': '#22222b',
      '--text': '#f8fafc',
      '--text-muted': '#a1a1aa',
      '--border-ink': '#ff1e42',
      '--shadow-ink': '#000000',
      '--nav-bg': 'rgba(21, 21, 27, 0.9)',
      '--c1': '#ff1e42',
      '--c1-dark': '#d90429',
      '--c1-fg': '#ffffff',
      '--c2': '#ffb703',
      '--c2-bright': '#ffc933',
      '--c2-fg': '#111115',
      '--c3': '#fb5607',
      '--c3-soft': '#ff7b3b',
      '--c3-fg': '#1c0800',
      '--blob-1': '#ff1e42',
      '--blob-2': '#ffb703',
      '--blob-3': '#fb5607',
      '--blob-opacity': '0.26',
      '--chip-bg': '#2b0d14',
      '--chip-fg': '#ffc2cc',
      '--eyebrow-fg': '#ff4d6d',
      '--stripe-1': '#2d0f17',
      '--stripe-2': '#2b2009',
      '--stripe-3': '#2b150b',
      '--stripe-4': '#1f1f27',
      '--stripe-fg': '#f8fafc',
      '--footer-grad': 'linear-gradient(125deg, #240c12 0%, #181820 55%, #261a0a 100%)',
      '--footer-fg': '#f8fafc',
    },
    stages: {
      arbiter: ['#ff1e42', '#261017'],
      tinytrain: ['#ffb703', '#221c0f'],
      reliability: ['#fb5607', '#24140e'],
      cf2291: ['#ffc933', '#221c10'],
    },
  },
];

let activeThemeIndex = 0;
let fxColors = [...THEMES[0].fx];
let rygPalette = THEMES[0].fx.slice(0, 3);
let arenaBgColor = THEMES[0].arenaBg;

// 1. Scroll progress ribbon
const scrollLine = document.getElementById('scroll-line');

function updateScrollLine() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  scrollLine.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}
window.addEventListener('scroll', updateScrollLine, { passive: true });
updateScrollLine();

// 2. Interactive Red/Yellow/Green Particle + Click Fireworks Canvas
const fxCanvas = document.getElementById('fx-canvas');
const fxCtx = fxCanvas.getContext('2d');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let fxW = 0, fxH = 0;

function resizeFx() {
  fxW = fxCanvas.width = window.innerWidth;
  fxH = fxCanvas.height = window.innerHeight;
}
resizeFx();
window.addEventListener('resize', resizeFx);

const floaters = Array.from({ length: 28 }, (_, i) => ({
  x: Math.random() * (fxW || 1200),
  y: Math.random() * (fxH || 800),
  vx: (Math.random() - 0.5) * 1.1,
  vy: (Math.random() - 0.5) * 1.1,
  r: 4 + (i % 5) * 2.2,
  color: fxColors[i % fxColors.length],
}));
const bursts = [];
let mouseX = -999, mouseY = -999;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (!reduceMotion && Math.random() < 0.35 && bursts.length < 90) {
    bursts.push({
      x: e.clientX + (Math.random() - 0.5) * 10,
      y: e.clientY + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * 2.4,
      vy: (Math.random() - 0.5) * 2.4,
      r: 3.5 + Math.random() * 3,
      life: 1,
      color: fxColors[Math.floor(Math.random() * fxColors.length)],
    });
  }
});

window.addEventListener('click', (e) => {
  if (reduceMotion) return;
  for (let i = 0; i < 16; i++) {
    const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
    const spd = 2.5 + Math.random() * 4;
    bursts.push({
      x: e.clientX,
      y: e.clientY,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      r: 4 + Math.random() * 3,
      life: 1,
      color: fxColors[i % fxColors.length],
    });
  }
});

function triggerBurst(count = 28) {
  if (reduceMotion) return;
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 3 + Math.random() * 6;
    bursts.push({
      x: Math.random() * fxW,
      y: Math.random() * (fxH * 0.55),
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 1.5,
      r: 4.5 + Math.random() * 4,
      life: 1.15,
      color: fxColors[i % fxColors.length],
    });
  }
}

// Navbar Pop FX confetti shower
const popBtn = document.getElementById('fx-burst-btn');
if (popBtn) {
  popBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    triggerBurst(42);
  });
}

function tickFx() {
  fxCtx.clearRect(0, 0, fxW, fxH);
  for (const f of floaters) {
    const dx = f.x - mouseX;
    const dy = f.y - mouseY;
    const dist = Math.hypot(dx, dy);
    if (dist < 140 && dist > 1) {
      f.vx += (dx / dist) * 0.25;
      f.vy += (dy / dist) * 0.25;
    }
    f.vx *= 0.985;
    f.vy *= 0.985;
    if (Math.hypot(f.vx, f.vy) < 0.35) {
      f.vx += (Math.random() - 0.5) * 0.15;
      f.vy += (Math.random() - 0.5) * 0.15;
    }
    f.x += f.vx;
    f.y += f.vy;
    if (f.x < -20) f.x = fxW + 20;
    if (f.x > fxW + 20) f.x = -20;
    if (f.y < -20) f.y = fxH + 20;
    if (f.y > fxH + 20) f.y = -20;

    fxCtx.globalAlpha = 0.28;
    fxCtx.fillStyle = f.color;
    fxCtx.beginPath();
    fxCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    fxCtx.fill();
  }

  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx;
    b.y += b.vy;
    b.vy += 0.06;
    b.life -= 0.032;
    if (b.life <= 0) { bursts.splice(i, 1); continue; }
    fxCtx.globalAlpha = b.life * 0.78;
    fxCtx.fillStyle = b.color;
    fxCtx.beginPath();
    fxCtx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
    fxCtx.fill();
  }
  fxCtx.globalAlpha = 1;
  if (!reduceMotion) requestAnimationFrame(tickFx);
}
if (!reduceMotion) requestAnimationFrame(tickFx);

// 3. Elastic 3D Tilt on Bento Cards
if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 5).toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// 4. Tap Ripples
document.addEventListener('click', (e) => {
  const host = e.target.closest('.ripple-host');
  if (!host) return;
  const rect = host.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const wave = document.createElement('span');
  wave.className = 'ripple-wave';
  wave.style.width = wave.style.height = `${size}px`;
  wave.style.left = `${e.clientX - rect.left - size / 2}px`;
  wave.style.top = `${e.clientY - rect.top - size / 2}px`;
  host.appendChild(wave);
  wave.addEventListener('animationend', () => wave.remove());
});

// 5. Scroll Reveal + Clamped Counters
function runCounter(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const target = Number(el.dataset.count || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  if (reduceMotion) {
    el.textContent = `${prefix}${target}${suffix}`;
    return;
  }
  const start = performance.now();
  function frame(ts) {
    const p = Math.max(0, Math.min(1, (ts - start) / 850));
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = `${prefix}${Math.round(target * ease)}${suffix}`;
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      entry.target.querySelectorAll('[data-count]').forEach(runCounter);
      io.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal-scroll').forEach((el) => io.observe(el));
document.querySelectorAll('.hero-section [data-count]').forEach(runCounter);

// 6. Interactive Project Workbench (Vivid Color Themes)
const projectData = {
  arbiter: {
    stageColor: '#ff2e4c',
    stageBg: '#ffe8ed',
    kicker: 'MULTI-AGENT SYSTEMS CONTROL PLANE',
    title: 'Arbiter Control Plane',
    link: 'https://github.com/dpr2106/arbiter',
    summary:
      'Local-first Java 25 & Spring Boot 4 control plane coordinating parallel AI coding agents via isolated Git worktrees, 3-tier cross-language semantic conflict analysis, YAML/entropy secret firewall, and SHA-256 hash-chained SQLite WAL audit logs.',
    stats: [
      { v: '140 tests', l: '62 test classes' },
      { v: '139 classes', l: 'Java 25 · Spring Boot 4' },
      { v: 'O(log N)', l: 'Merge-tree bisection' },
    ],
    mode: 'tabs',
    items: [
      {
        label: 'Worktree & Merge',
        text: 'Spawns dedicated Git worktrees under .arbiter/worktrees with commit-tree ref snapshots before rollbacks, preflights branches via git merge-tree --write-tree, and runs O(log N) binary bisection to isolate broken branches.',
      },
      {
        label: '3-Tier Semantic',
        text: 'Detects LINE_HUNK overlaps, SAME_SYMBOL edits, and cross-file SIGNATURE_DRIFT arity breaks across Java, TypeScript/JavaScript, Python, and C++, paired with A -> B -> A edit-loop auto-freeze.',
      },
      {
        label: 'MCP & Audit',
        text: 'Serves 9 MCP tools and 7 resources over Streamable HTTP (POST /mcp), a 13-command fast-path CLI, live SSE control room, Shannon-entropy secret redaction, and SHA-256 hash-chained audit verification.',
      },
    ],
  },
  tinytrain: {
    stageColor: '#ffd426',
    stageBg: '#fff8d6',
    kicker: 'OFFLINE ML SYSTEMS ENGINE',
    title: 'LeanML (TinyTrain)',
    link: 'https://github.com/dpr2106/LeanML',
    summary:
      'CPU-first desktop tabular ML engine running isolated NDJSON JSON-RPC worker subprocesses, chunked Zstd Parquet streaming (>=32 MB), from-scratch NumPy histogram GBM, CV calibration & drift checks, and SHA-256 verified artifact bundles.',
    stats: [
      { v: '106 + 41', l: 'pytest & Vitest tests' },
      { v: 'From-scratch', l: 'NumPy GBM + Calibration' },
      { v: '>= 32 MB', l: 'Chunked Parquet stream' },
    ],
    mode: 'tabs',
    items: [
      {
        label: 'Worker IPC',
        text: 'Isolated Python worker communicates over structured NDJSON JSON-RPC with cross-process file locks so Electron UI stays responsive during heavy fits.',
      },
      {
        label: 'Parquet Stream',
        text: 'Streams >=32 MB CSV inputs into Zstd-compressed Parquet chunks, avoiding Python memory bloat on commodity hardware.',
      },
      {
        label: 'Calibration & Bundles',
        text: 'Generates stratified CV folds, probability calibration, permutation importance, drift checks, and SHA-256 verified model bundles.',
      },
    ],
  },
  reliability: {
    stageColor: '#ff5c77',
    stageBg: '#ffe8ed',
    kicker: 'RAG BENCHMARK & GROUNDING',
    title: 'AI Reliability Lab (STING)',
    link: 'https://github.com/dpr2106/ai-reliability-lab',
    summary:
      'Evaluation and regression platform replacing subjective prompt checks with Cranfield IR metrics, inline citation parsing ([CHK-xxx]), lexical/NLI groundedness auditing, and CI regression gating at 93% coverage.',
    stats: [
      { v: '0.9688', l: 'Hybrid RRF Recall@5' },
      { v: '1.0000', l: 'Hit Rate@5' },
      { v: '93%', l: 'Measured test coverage' },
    ],
    mode: 'bars',
    bars: [
      { name: 'Hybrid RRF (k=60) Recall@5', val: '0.9688', pct: '96.88%' },
      { name: 'Dense FAISS (FlatIP) Recall@5', val: '0.9479', pct: '94.79%' },
      { name: 'Okapi BM25 Recall@5', val: '0.8542', pct: '85.42%' },
    ],
  },
  cf2291: {
    stageColor: '#2ce895',
    stageBg: '#e4fff1',
    kicker: 'HEURISTIC OPTIMIZATION',
    title: 'ICPC Heuristic Solver (#2291)',
    link: null,
    summary:
      'Engineered an iterative C++20 heuristic solver using time-budgeted simulated annealing, incremental delta evaluation, and custom fast PRNG under strict single-thread memory and millisecond budgets.',
    stats: [
      { v: '899.38', l: 'Codeforces PB score' },
      { v: 'C++20', l: 'Zero heap churn loop' },
      { v: '<4.7 s', l: 'Time-bounded judge' },
    ],
    mode: 'tabs',
    items: [
      {
        label: 'Delta Scoring',
        text: 'Computes exact O(1)/local objective deltas during swap, rotate, and shift moves instead of full O(N) sequence recomputation.',
      },
      {
        label: 'Adaptive Cooling',
        text: 'Balances feasible-penalty schedules and multi-neighborhood move probabilities across the live millisecond clock.',
      },
    ],
  },
};

const stageEl = document.getElementById('inspector-stage');
const insKicker = document.getElementById('ins-kicker');
const insTitle = document.getElementById('ins-title');
const insLinkWrap = document.getElementById('ins-link-wrap');
const insSummary = document.getElementById('ins-summary');
const insWidget = document.getElementById('ins-widget');
const insStats = document.getElementById('ins-stats');

let activeProjectKey = 'arbiter';

function renderProject(key) {
  activeProjectKey = key;
  const p = projectData[key];
  const theme = THEMES[activeThemeIndex];
  const [stColor, stBg] = (theme.stages && theme.stages[key]) || [p.stageColor, p.stageBg];
  stageEl.style.setProperty('--stage-color', stColor);
  stageEl.style.setProperty('--stage-bg', stBg);
  stageEl.classList.remove('pop');
  void stageEl.offsetWidth;
  stageEl.classList.add('pop');

  insKicker.textContent = p.kicker;
  insTitle.textContent = p.title;
  insSummary.textContent = p.summary;
  insLinkWrap.innerHTML = p.link
    ? `<a href="${p.link}" target="_blank" rel="noopener" class="repo-pill-link ripple-host">GitHub Repository ↗</a>`
    : `<span class="badge-private">Private / Contest Source</span>`;

  insStats.innerHTML = p.stats
    .map((s) => `<div class="ins-stat"><strong>${s.v}</strong><span>${s.l}</span></div>`)
    .join('');

  if (p.mode === 'tabs') {
    insWidget.innerHTML = `
      <div class="sub-tabs">
        ${p.items.map((it, idx) => `<button type="button" class="sub-btn ripple-host ${idx === 0 ? 'active' : ''}" data-sub="${idx}">${it.label}</button>`).join('')}
      </div>
      <div class="sub-detail" id="sub-detail">${p.items[0].text}</div>
    `;
    insWidget.querySelectorAll('.sub-btn').forEach((b) => {
      b.addEventListener('click', () => {
        insWidget.querySelectorAll('.sub-btn').forEach((x) => x.classList.toggle('active', x === b));
        document.getElementById('sub-detail').textContent = p.items[Number(b.dataset.sub)].text;
      });
    });
  } else {
    insWidget.innerHTML = `
      <div class="bar-group">
        ${p.bars
          .map(
            (b) => `
          <div>
            <div class="bar-label"><span>${b.name}</span><strong>${b.val}</strong></div>
            <div class="bar-track"><div class="bar-fill" style="width: ${b.pct}"></div></div>
          </div>`
          )
          .join('')}
      </div>
    `;
  }
}

const selectors = document.querySelectorAll('.proj-selector');
selectors.forEach((btn) => {
  btn.addEventListener('click', () => {
    selectors.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    renderProject(btn.dataset.proj);
  });
});
renderProject('arbiter');

// Filter tabs
document.querySelectorAll('.filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    const cat = tab.dataset.cat;
    document.querySelectorAll('.filter-tab').forEach((t) => t.classList.toggle('active', t === tab));
    let firstVisible = null;
    selectors.forEach((btn) => {
      const show = cat === 'all' || btn.dataset.cat === cat;
      btn.classList.toggle('hidden-cat', !show);
      if (show && !firstVisible) firstVisible = btn;
    });
    const activeHidden = document.querySelector('.proj-selector.active.hidden-cat');
    if (activeHidden && firstVisible) firstVisible.click();
  });
});

// 7. Copy Email
function wireCopy(btnId) {
  const btn = document.getElementById(btnId);
  const orig = btn.textContent;
  btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('prashanthraodugyala34@gmail.com'); } catch (_) {}
    btn.textContent = 'Copied!';
    setTimeout(() => (btn.textContent = orig), 1800);
  });
}
wireCopy('hero-copy-email');
wireCopy('footer-copy-email');

// 8. Crazy Red/Yellow/Green Micro-Arena Arcade with Screen-Shake & Floating +1s
const canvas = document.getElementById('arena-canvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('game-score');
const bestEl = document.getElementById('game-best');
const gameBtn = document.getElementById('game-btn');
const gameCard = document.getElementById('lab-game-card');

let best = 0;
try { best = Number(localStorage.getItem('dpr_ryg_best') || 0); } catch (_) {}
bestEl.textContent = String(best);

let px = canvas.width / 2, obstacles = [], particles = [], floatTexts = [], score = 0, running = false, raf = null;
const keys = { l: false, r: false };

function drawArena() {
  ctx.fillStyle = arenaBgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
  for (let x = 0; x < canvas.width; x += 36) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }

  // Player paddle
  const grad = ctx.createLinearGradient(px - 22, 174, px + 22, 184);
  grad.addColorStop(0, rygPalette[0]);
  grad.addColorStop(0.5, rygPalette[1]);
  grad.addColorStop(1, rygPalette[2]);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(px - 22, 174, 44, 11, 5);
  ctx.fill();

  obstacles.forEach((o) => {
    ctx.fillStyle = o.color;
    ctx.beginPath();
    ctx.roundRect(o.x, o.y, 15, 15, 4);
    ctx.fill();
  });

  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.x += pt.vx; pt.y += pt.vy; pt.life -= 0.045;
    if (pt.life <= 0) { particles.splice(i, 1); continue; }
    ctx.globalAlpha = pt.life;
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x, pt.y, 4, 4);
  }

  for (let i = floatTexts.length - 1; i >= 0; i--) {
    const ft = floatTexts[i];
    ft.y -= 0.9; ft.life -= 0.04;
    if (ft.life <= 0) { floatTexts.splice(i, 1); continue; }
    ctx.globalAlpha = ft.life;
    ctx.fillStyle = '#00d27a';
    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('+1', ft.x, ft.y);
  }
  ctx.globalAlpha = 1;

  if (!running) {
    ctx.fillStyle = '#fffdf7';
    ctx.font = '700 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(score > 0 ? `BOOM! Score ${score} — click Start Game` : 'Click Start Game for Red/Yellow/Green Dodge', canvas.width / 2, 102);
  }
}

function stepArena() {
  if (!running) { drawArena();

// 9. Theme Studio Switcher Wiring
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeDock = document.getElementById('theme-dock');
const themeGrid = document.getElementById('theme-grid');
const navThemeName = document.getElementById('nav-theme-name');
const dockActiveLabel = document.getElementById('dock-active-label');
const prevBtn = document.getElementById('theme-prev-btn');
const nextBtn = document.getElementById('theme-next-btn');
const shuffleBtn = document.getElementById('theme-shuffle-btn');

function applyTheme(idx, burst = true) {
  activeThemeIndex = ((idx % THEMES.length) + THEMES.length) % THEMES.length;
  const t = THEMES[activeThemeIndex];
  const root = document.documentElement;
  root.dataset.theme = t.id;
  Object.entries(t.vars).forEach(([k, v]) => root.style.setProperty(k, v));

  fxColors = [...t.fx];
  rygPalette = t.fx.slice(0, 3);
  arenaBgColor = t.arenaBg;
  floaters.forEach((f, i) => { f.color = fxColors[i % fxColors.length]; });

  const num = String(activeThemeIndex + 1).padStart(2, '0');
  if (navThemeName) navThemeName.textContent = `${num} · ${t.name}`;
  if (dockActiveLabel) dockActiveLabel.textContent = `${num} / 10 · ${t.name}`;

  themeGrid?.querySelectorAll('.theme-chip').forEach((chip, i) => {
    const on = i === activeThemeIndex;
    chip.classList.toggle('active', on);
    chip.setAttribute('aria-checked', String(on));
  });

  renderProject(activeProjectKey);
  drawArena();
  try { localStorage.setItem('dpr_theme_id', t.id); } catch (_) {}
  if (burst) triggerBurst(24);
}

if (themeGrid) {
  themeGrid.innerHTML = THEMES.map(
    (t, i) => `
      <button type="button" role="radio" aria-checked="${i === 0}" class="theme-chip ripple-host" data-theme-idx="${i}">
        <span class="chip-dots">
          <i style="background:${t.fx[0]}"></i>
          <i style="background:${t.fx[1]}"></i>
          <i style="background:${t.fx[2]}"></i>
        </span>
        <span class="chip-label">${String(i + 1).padStart(2, '0')} · ${t.name}</span>
      </button>`
  ).join('');

  themeGrid.querySelectorAll('.theme-chip').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTheme(Number(btn.dataset.themeIdx));
    });
  });
}

if (themeToggleBtn && themeDock) {
  themeToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !themeDock.hasAttribute('hidden');
    if (open) {
      themeDock.setAttribute('hidden', '');
      themeToggleBtn.setAttribute('aria-expanded', 'false');
    } else {
      themeDock.removeAttribute('hidden');
      themeToggleBtn.setAttribute('aria-expanded', 'true');
    }
  });
}
prevBtn?.addEventListener('click', (e) => { e.stopPropagation(); applyTheme(activeThemeIndex - 1); });
nextBtn?.addEventListener('click', (e) => { e.stopPropagation(); applyTheme(activeThemeIndex + 1); });
shuffleBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  let next = Math.floor(Math.random() * THEMES.length);
  if (next === activeThemeIndex) next = (activeThemeIndex + 1) % THEMES.length;
  applyTheme(next);
});

let initialThemeIdx = 0;
try {
  const urlTheme = new URLSearchParams(window.location.search).get('theme');
  const savedTheme = localStorage.getItem('dpr_theme_id');
  const lookup = urlTheme || savedTheme;
  const found = THEMES.findIndex((t) => t.id === lookup);
  if (found >= 0) initialThemeIdx = found;
} catch (_) {}
applyTheme(initialThemeIdx, false); return; }
  if (keys.l) px = Math.max(24, px - 6.5);
  if (keys.r) px = Math.min(canvas.width - 24, px + 6.5);

  if (Math.random() < 0.08) {
    obstacles.push({
      x: Math.random() * (canvas.width - 15),
      y: -15,
      v: 2.3 + Math.min(4, score / 16),
      color: rygPalette[Math.floor(Math.random() * rygPalette.length)],
    });
  }
  for (let i = obstacles.length - 1; i >= 0; i--) {
    const o = obstacles[i];
    o.y += o.v;
    if (o.y + 15 >= 174 && o.y <= 185 && o.x + 15 >= px - 22 && o.x <= px + 22) {
      running = false;
      gameBtn.textContent = 'Play Again';
      gameCard.classList.remove('shake');
      void gameCard.offsetWidth;
      gameCard.classList.add('shake');
      for (let k = 0; k < 22; k++) {
        particles.push({
          x: px,
          y: 178,
          vx: (Math.random() - 0.5) * 5.5,
          vy: (Math.random() - 0.5) * 5.5,
          life: 1,
          color: rygPalette[k % rygPalette.length],
        });
      }
      if (score > best) {
        best = score;
        bestEl.textContent = String(best);
        try { localStorage.setItem('dpr_ryg_best', String(best)); } catch (_) {}
      }
    } else if (o.y > canvas.height) {
      obstacles.splice(i, 1);
      score++;
      scoreEl.textContent = String(score);
      floatTexts.push({ x: o.x + 7, y: 196, life: 1 });
    }
  }
  drawArena();

// 9. Theme Studio Switcher Wiring
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeDock = document.getElementById('theme-dock');
const themeGrid = document.getElementById('theme-grid');
const navThemeName = document.getElementById('nav-theme-name');
const dockActiveLabel = document.getElementById('dock-active-label');
const prevBtn = document.getElementById('theme-prev-btn');
const nextBtn = document.getElementById('theme-next-btn');
const shuffleBtn = document.getElementById('theme-shuffle-btn');

function applyTheme(idx, burst = true) {
  activeThemeIndex = ((idx % THEMES.length) + THEMES.length) % THEMES.length;
  const t = THEMES[activeThemeIndex];
  const root = document.documentElement;
  root.dataset.theme = t.id;
  Object.entries(t.vars).forEach(([k, v]) => root.style.setProperty(k, v));

  fxColors = [...t.fx];
  rygPalette = t.fx.slice(0, 3);
  arenaBgColor = t.arenaBg;
  floaters.forEach((f, i) => { f.color = fxColors[i % fxColors.length]; });

  const num = String(activeThemeIndex + 1).padStart(2, '0');
  if (navThemeName) navThemeName.textContent = `${num} · ${t.name}`;
  if (dockActiveLabel) dockActiveLabel.textContent = `${num} / 10 · ${t.name}`;

  themeGrid?.querySelectorAll('.theme-chip').forEach((chip, i) => {
    const on = i === activeThemeIndex;
    chip.classList.toggle('active', on);
    chip.setAttribute('aria-checked', String(on));
  });

  renderProject(activeProjectKey);
  drawArena();
  try { localStorage.setItem('dpr_theme_id', t.id); } catch (_) {}
  if (burst) triggerBurst(24);
}

if (themeGrid) {
  themeGrid.innerHTML = THEMES.map(
    (t, i) => `
      <button type="button" role="radio" aria-checked="${i === 0}" class="theme-chip ripple-host" data-theme-idx="${i}">
        <span class="chip-dots">
          <i style="background:${t.fx[0]}"></i>
          <i style="background:${t.fx[1]}"></i>
          <i style="background:${t.fx[2]}"></i>
        </span>
        <span class="chip-label">${String(i + 1).padStart(2, '0')} · ${t.name}</span>
      </button>`
  ).join('');

  themeGrid.querySelectorAll('.theme-chip').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTheme(Number(btn.dataset.themeIdx));
    });
  });
}

if (themeToggleBtn && themeDock) {
  themeToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !themeDock.hasAttribute('hidden');
    if (open) {
      themeDock.setAttribute('hidden', '');
      themeToggleBtn.setAttribute('aria-expanded', 'false');
    } else {
      themeDock.removeAttribute('hidden');
      themeToggleBtn.setAttribute('aria-expanded', 'true');
    }
  });
}
prevBtn?.addEventListener('click', (e) => { e.stopPropagation(); applyTheme(activeThemeIndex - 1); });
nextBtn?.addEventListener('click', (e) => { e.stopPropagation(); applyTheme(activeThemeIndex + 1); });
shuffleBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  let next = Math.floor(Math.random() * THEMES.length);
  if (next === activeThemeIndex) next = (activeThemeIndex + 1) % THEMES.length;
  applyTheme(next);
});

let initialThemeIdx = 0;
try {
  const urlTheme = new URLSearchParams(window.location.search).get('theme');
  const savedTheme = localStorage.getItem('dpr_theme_id');
  const lookup = urlTheme || savedTheme;
  const found = THEMES.findIndex((t) => t.id === lookup);
  if (found >= 0) initialThemeIdx = found;
} catch (_) {}
applyTheme(initialThemeIdx, false);
  if (running) raf = requestAnimationFrame(stepArena);
}

canvas.addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  px = Math.max(24, Math.min(canvas.width - 24, ((e.clientX - r.left) / r.width) * canvas.width));
});
window.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') keys.l = true; if (e.key === 'ArrowRight') keys.r = true; });
window.addEventListener('keyup', (e) => { if (e.key === 'ArrowLeft') keys.l = false; if (e.key === 'ArrowRight') keys.r = false; });
gameBtn.addEventListener('click', () => {
  cancelAnimationFrame(raf);
  obstacles = []; particles = []; floatTexts = []; score = 0; scoreEl.textContent = '0';
  running = true; gameBtn.textContent = 'Restart';
  stepArena();
});
drawArena();

// 9. Theme Studio Switcher Wiring
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const themeDock = document.getElementById('theme-dock');
const themeGrid = document.getElementById('theme-grid');
const navThemeName = document.getElementById('nav-theme-name');
const dockActiveLabel = document.getElementById('dock-active-label');
const prevBtn = document.getElementById('theme-prev-btn');
const nextBtn = document.getElementById('theme-next-btn');
const shuffleBtn = document.getElementById('theme-shuffle-btn');

function applyTheme(idx, burst = true) {
  activeThemeIndex = ((idx % THEMES.length) + THEMES.length) % THEMES.length;
  const t = THEMES[activeThemeIndex];
  const root = document.documentElement;
  root.dataset.theme = t.id;
  Object.entries(t.vars).forEach(([k, v]) => root.style.setProperty(k, v));

  fxColors = [...t.fx];
  rygPalette = t.fx.slice(0, 3);
  arenaBgColor = t.arenaBg;
  floaters.forEach((f, i) => { f.color = fxColors[i % fxColors.length]; });

  const num = String(activeThemeIndex + 1).padStart(2, '0');
  if (navThemeName) navThemeName.textContent = `${num} · ${t.name}`;
  if (dockActiveLabel) dockActiveLabel.textContent = `${num} / 10 · ${t.name}`;

  themeGrid?.querySelectorAll('.theme-chip').forEach((chip, i) => {
    const on = i === activeThemeIndex;
    chip.classList.toggle('active', on);
    chip.setAttribute('aria-checked', String(on));
  });

  renderProject(activeProjectKey);
  drawArena();
  try { localStorage.setItem('dpr_theme_id', t.id); } catch (_) {}
  if (burst) triggerBurst(24);
}

if (themeGrid) {
  themeGrid.innerHTML = THEMES.map(
    (t, i) => `
      <button type="button" role="radio" aria-checked="${i === 0}" class="theme-chip ripple-host" data-theme-idx="${i}">
        <span class="chip-dots">
          <i style="background:${t.fx[0]}"></i>
          <i style="background:${t.fx[1]}"></i>
          <i style="background:${t.fx[2]}"></i>
        </span>
        <span class="chip-label">${String(i + 1).padStart(2, '0')} · ${t.name}</span>
      </button>`
  ).join('');

  themeGrid.querySelectorAll('.theme-chip').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTheme(Number(btn.dataset.themeIdx));
    });
  });
}

if (themeToggleBtn && themeDock) {
  themeToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !themeDock.hasAttribute('hidden');
    if (open) {
      themeDock.setAttribute('hidden', '');
      themeToggleBtn.setAttribute('aria-expanded', 'false');
    } else {
      themeDock.removeAttribute('hidden');
      themeToggleBtn.setAttribute('aria-expanded', 'true');
    }
  });
}
prevBtn?.addEventListener('click', (e) => { e.stopPropagation(); applyTheme(activeThemeIndex - 1); });
nextBtn?.addEventListener('click', (e) => { e.stopPropagation(); applyTheme(activeThemeIndex + 1); });
shuffleBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  let next = Math.floor(Math.random() * THEMES.length);
  if (next === activeThemeIndex) next = (activeThemeIndex + 1) % THEMES.length;
  applyTheme(next);
});

let initialThemeIdx = 0;
try {
  const urlTheme = new URLSearchParams(window.location.search).get('theme');
  const savedTheme = localStorage.getItem('dpr_theme_id');
  const lookup = urlTheme || savedTheme;
  const found = THEMES.findIndex((t) => t.id === lookup);
  if (found >= 0) initialThemeIdx = found;
} catch (_) {}
applyTheme(initialThemeIdx, false);
