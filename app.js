// 0. 10 Non-Neo Acid Styles + 10 Neo-Kinetic Vibrant Themes
const THEMES = [
  {
    id: 'acid-glass',
    name: 'Acid Glass',
    group: 'acid',
    style: 'glass',
    fx: ['#b8ff00', '#00f5d4', '#ff2a85', '#e4ff4d'],
    arenaBg: '#070a10',
    vars: {
      '--bg': '#07090f',
      '--body-bg': 'radial-gradient(circle at 18% 12%, rgba(184, 255, 0, 0.14), transparent 42%), radial-gradient(circle at 82% 28%, rgba(0, 245, 212, 0.13), transparent 45%), linear-gradient(155deg, #07090f 0%, #0d1322 54%, #08171a 100%)',
      '--grid-line': 'rgba(184, 255, 0, 0.05)',
      '--surface': 'rgba(16, 22, 34, 0.72)',
      '--surface-alt': 'rgba(255, 255, 255, 0.06)',
      '--text': '#f4f7fb',
      '--text-muted': '#a3b3c6',
      '--border-ink': 'rgba(184, 255, 0, 0.34)',
      '--shadow-ink': 'rgba(0, 0, 0, 0.5)',
      '--nav-bg': 'rgba(14, 19, 30, 0.72)',
      '--c1': '#ff2a85',
      '--c1-dark': '#d81b68',
      '--c1-fg': '#ffffff',
      '--c2': '#b8ff00',
      '--c2-bright': '#d2ff4d',
      '--c2-fg': '#070a10',
      '--c3': '#00f5d4',
      '--c3-soft': '#54ffea',
      '--c3-fg': '#041d1b',
      '--blob-1': '#b8ff00',
      '--blob-2': '#00f5d4',
      '--blob-3': '#ff2a85',
      '--blob-opacity': '0.28',
      '--chip-bg': 'rgba(184, 255, 0, 0.12)',
      '--chip-fg': '#d9ff66',
      '--eyebrow-fg': '#b8ff00',
      '--terminal-bg': 'rgba(8, 12, 20, 0.88)',
      '--terminal-border': 'rgba(0, 245, 212, 0.32)',
      '--terminal-fg': '#f4f7fb',
      '--terminal-muted': '#9cb0c9',
      '--stripe-1': 'rgba(255, 42, 133, 0.14)',
      '--stripe-2': 'rgba(184, 255, 0, 0.12)',
      '--stripe-3': 'rgba(0, 245, 212, 0.12)',
      '--stripe-4': 'rgba(255, 255, 255, 0.05)',
      '--stripe-fg': '#f4f7fb',
      '--footer-grad': 'linear-gradient(130deg, rgba(18, 25, 38, 0.85) 0%, rgba(36, 16, 36, 0.82) 52%, rgba(10, 34, 34, 0.85) 100%)',
      '--footer-fg': '#f4f7fb',
      '--alt-card-1': 'rgba(255, 42, 133, 0.13)',
      '--alt-card-2': 'rgba(184, 255, 0, 0.11)',
      '--alt-card-3': 'rgba(0, 245, 212, 0.11)',
      '--alt-shadow': '0 18px 44px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
      '--alt-shadow-hover': '0 24px 56px rgba(184, 255, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.22)',
      '--alt-nav-shadow': '0 12px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
      '--alt-glow': '0 10px 28px rgba(184, 255, 0, 0.22)',
    },
    stages: {
      arbiter: ['#ff2a85', 'rgba(32, 14, 28, 0.82)'],
      tinytrain: ['#b8ff00', 'rgba(20, 28, 12, 0.82)'],
      reliability: ['#00f5d4', 'rgba(10, 28, 30, 0.82)'],
      cf2291: ['#d2ff4d', 'rgba(16, 28, 20, 0.82)'],
    },
  },
  {
    id: 'acid-hud',
    name: 'Mecha Acid HUD',
    group: 'acid',
    style: 'hud',
    fx: ['#a3ff12', '#ffb800', '#00ffd5', '#ff3b5c'],
    arenaBg: '#060a0c',
    vars: {
      '--bg': '#060a0c',
      '--body-bg': 'linear-gradient(155deg, #060a0c 0%, #091518 50%, #0b160c 100%)',
      '--grid-line': 'rgba(163, 255, 18, 0.085)',
      '--surface': 'rgba(10, 18, 20, 0.88)',
      '--surface-alt': 'rgba(18, 32, 34, 0.9)',
      '--text': '#ecfeff',
      '--text-muted': '#8fb3b8',
      '--border-ink': 'rgba(163, 255, 18, 0.52)',
      '--shadow-ink': '#000000',
      '--nav-bg': 'rgba(8, 15, 17, 0.88)',
      '--c1': '#ff3b5c',
      '--c1-dark': '#d91e42',
      '--c1-fg': '#ffffff',
      '--c2': '#a3ff12',
      '--c2-bright': '#c1ff54',
      '--c2-fg': '#060a0c',
      '--c3': '#00ffd5',
      '--c3-soft': '#5cffea',
      '--c3-fg': '#031c18',
      '--blob-1': '#a3ff12',
      '--blob-2': '#00ffd5',
      '--blob-3': '#ffb800',
      '--blob-opacity': '0.18',
      '--chip-bg': 'rgba(163, 255, 18, 0.14)',
      '--chip-fg': '#a3ff12',
      '--eyebrow-fg': '#00ffd5',
      '--terminal-bg': '#050a0b',
      '--terminal-border': 'rgba(0, 255, 213, 0.42)',
      '--terminal-fg': '#e6fff9',
      '--terminal-muted': '#7eb8b2',
      '--stripe-1': 'rgba(255, 59, 92, 0.15)',
      '--stripe-2': 'rgba(163, 255, 18, 0.12)',
      '--stripe-3': 'rgba(0, 255, 213, 0.12)',
      '--stripe-4': 'rgba(255, 184, 0, 0.1)',
      '--stripe-fg': '#ecfeff',
      '--footer-grad': 'linear-gradient(125deg, #0a1416 0%, #101f12 55%, #1c1016 100%)',
      '--footer-fg': '#ecfeff',
      '--alt-card-1': 'rgba(255, 59, 92, 0.14)',
      '--alt-card-2': 'rgba(163, 255, 18, 0.11)',
      '--alt-card-3': 'rgba(0, 255, 213, 0.11)',
      '--alt-shadow': '0 0 0 1px rgba(163, 255, 18, 0.18), 0 14px 36px rgba(0, 0, 0, 0.55)',
      '--alt-shadow-hover': '0 0 24px rgba(163, 255, 18, 0.2), 0 18px 44px rgba(0, 0, 0, 0.65)',
      '--alt-nav-shadow': '0 0 20px rgba(0, 255, 213, 0.14)',
      '--alt-glow': '0 0 20px rgba(163, 255, 18, 0.28)',
    },
    stages: {
      arbiter: ['#ff3b5c', '#1a0b10'],
      tinytrain: ['#a3ff12', '#101c09'],
      reliability: ['#00ffd5', '#071c1b'],
      cf2291: ['#ffb800', '#1c1506'],
    },
  },
  {
    id: 'acid-swiss',
    name: 'Swiss Acid Grid',
    group: 'acid',
    style: 'swiss',
    fx: ['#d9ff00', '#ff4d3d', '#5effd6', '#ffffff'],
    arenaBg: '#0b0c0e',
    vars: {
      '--bg': '#0b0c0e',
      '--body-bg': 'linear-gradient(180deg, #0b0c0e 0%, #111318 100%)',
      '--grid-line': 'rgba(217, 255, 0, 0.08)',
      '--surface': '#13151a',
      '--surface-alt': '#1c1f27',
      '--text': '#f5f6f2',
      '--text-muted': '#9ea3ad',
      '--border-ink': 'rgba(217, 255, 0, 0.42)',
      '--shadow-ink': '#000000',
      '--nav-bg': 'rgba(19, 21, 26, 0.94)',
      '--c1': '#ff4d3d',
      '--c1-dark': '#d93626',
      '--c1-fg': '#ffffff',
      '--c2': '#d9ff00',
      '--c2-bright': '#e8ff5c',
      '--c2-fg': '#0b0c0e',
      '--c3': '#5effd6',
      '--c3-soft': '#8fffe3',
      '--c3-fg': '#061d17',
      '--blob-1': '#d9ff00',
      '--blob-2': '#ff4d3d',
      '--blob-3': '#5effd6',
      '--blob-opacity': '0.1',
      '--chip-bg': '#1d2210',
      '--chip-fg': '#d9ff00',
      '--eyebrow-fg': '#d9ff00',
      '--terminal-bg': '#090a0d',
      '--terminal-border': 'rgba(255, 255, 255, 0.22)',
      '--terminal-fg': '#f5f6f2',
      '--terminal-muted': '#9ea3ad',
      '--stripe-1': 'rgba(255, 77, 61, 0.14)',
      '--stripe-2': 'rgba(217, 255, 0, 0.12)',
      '--stripe-3': 'rgba(94, 255, 214, 0.12)',
      '--stripe-4': 'rgba(255, 255, 255, 0.05)',
      '--stripe-fg': '#f5f6f2',
      '--footer-grad': 'linear-gradient(90deg, #16181f 0%, #222611 55%, #241312 100%)',
      '--footer-fg': '#f5f6f2',
      '--alt-card-1': 'rgba(255, 77, 61, 0.14)',
      '--alt-card-2': 'rgba(217, 255, 0, 0.12)',
      '--alt-card-3': 'rgba(94, 255, 214, 0.12)',
      '--alt-shadow': '0 12px 30px rgba(0, 0, 0, 0.5)',
      '--alt-shadow-hover': '0 18px 40px rgba(217, 255, 0, 0.14)',
      '--alt-nav-shadow': '0 8px 24px rgba(0, 0, 0, 0.5)',
      '--alt-glow': '0 0 0 1px #d9ff00',
    },
    stages: {
      arbiter: ['#ff4d3d', '#1c1211'],
      tinytrain: ['#d9ff00', '#181c0c'],
      reliability: ['#5effd6', '#0e1d1a'],
      cf2291: ['#d9ff00', '#161a10'],
    },
  },
  {
    id: 'acid-chrome',
    name: 'Liquid Chrome',
    group: 'acid',
    style: 'chrome',
    fx: ['#c4ff00', '#00e5ff', '#c084fc', '#f8fafc'],
    arenaBg: '#0b0e14',
    vars: {
      '--bg': '#0c0f16',
      '--body-bg': 'linear-gradient(150deg, #0c0f16 0%, #151b26 48%, #0e1a24 100%)',
      '--grid-line': 'rgba(226, 232, 240, 0.055)',
      '--surface': 'rgba(22, 28, 38, 0.82)',
      '--surface-alt': 'rgba(38, 47, 64, 0.85)',
      '--text': '#f8fafc',
      '--text-muted': '#cbd5e1',
      '--border-ink': 'rgba(226, 232, 240, 0.34)',
      '--shadow-ink': '#020408',
      '--nav-bg': 'rgba(20, 26, 36, 0.84)',
      '--c1': '#c084fc',
      '--c1-dark': '#9333ea',
      '--c1-fg': '#ffffff',
      '--c2': '#c4ff00',
      '--c2-bright': '#dbff5c',
      '--c2-fg': '#0b0e14',
      '--c3': '#00e5ff',
      '--c3-soft': '#70f2ff',
      '--c3-fg': '#031d24',
      '--blob-1': '#c4ff00',
      '--blob-2': '#00e5ff',
      '--blob-3': '#c084fc',
      '--blob-opacity': '0.22',
      '--chip-bg': 'rgba(226, 232, 240, 0.12)',
      '--chip-fg': '#e4ff7a',
      '--eyebrow-fg': '#00e5ff',
      '--terminal-bg': '#090d14',
      '--terminal-border': 'rgba(226, 232, 240, 0.28)',
      '--terminal-fg': '#f8fafc',
      '--terminal-muted': '#94a3b8',
      '--stripe-1': 'rgba(192, 132, 252, 0.14)',
      '--stripe-2': 'rgba(196, 255, 0, 0.12)',
      '--stripe-3': 'rgba(0, 229, 255, 0.12)',
      '--stripe-4': 'rgba(255, 255, 255, 0.08)',
      '--stripe-fg': '#f8fafc',
      '--footer-grad': 'linear-gradient(135deg, #1b2230 0%, #241b35 55%, #122933 100%)',
      '--footer-fg': '#f8fafc',
      '--alt-card-1': 'rgba(192, 132, 252, 0.14)',
      '--alt-card-2': 'rgba(196, 255, 0, 0.12)',
      '--alt-card-3': 'rgba(0, 229, 255, 0.12)',
      '--alt-shadow': 'inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 18px 42px rgba(0, 0, 0, 0.5)',
      '--alt-shadow-hover': 'inset 0 1px 0 rgba(255, 255, 255, 0.36), 0 24px 54px rgba(0, 229, 255, 0.18)',
      '--alt-nav-shadow': 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 12px 30px rgba(0, 0, 0, 0.45)',
      '--alt-glow': '0 0 24px rgba(0, 229, 255, 0.25)',
    },
    stages: {
      arbiter: ['#c084fc', '#1a1526'],
      tinytrain: ['#c4ff00', '#171f0f'],
      reliability: ['#00e5ff', '#0d1e26'],
      cf2291: ['#f8fafc', '#181e28'],
    },
  },
  {
    id: 'acid-crt',
    name: 'Phosphor CRT',
    group: 'acid',
    style: 'crt',
    fx: ['#00ff66', '#c8ff00', '#ffb000', '#38ff9c'],
    arenaBg: '#030804',
    vars: {
      '--bg': '#030905',
      '--body-bg': 'radial-gradient(circle at 50% 30%, #07190c 0%, #030905 70%)',
      '--grid-line': 'rgba(0, 255, 102, 0.085)',
      '--surface': '#07140b',
      '--surface-alt': '#0d2213',
      '--text': '#d9ffe3',
      '--text-muted': '#7ed99b',
      '--border-ink': 'rgba(0, 255, 102, 0.46)',
      '--shadow-ink': '#000000',
      '--nav-bg': 'rgba(6, 18, 9, 0.92)',
      '--c1': '#ffb000',
      '--c1-dark': '#d98b00',
      '--c1-fg': '#040a05',
      '--c2': '#c8ff00',
      '--c2-bright': '#dbff52',
      '--c2-fg': '#040a05',
      '--c3': '#00ff66',
      '--c3-soft': '#5cff9d',
      '--c3-fg': '#021a0b',
      '--blob-1': '#00ff66',
      '--blob-2': '#c8ff00',
      '--blob-3': '#00cc52',
      '--blob-opacity': '0.16',
      '--chip-bg': 'rgba(0, 255, 102, 0.14)',
      '--chip-fg': '#5cff9d',
      '--eyebrow-fg': '#00ff66',
      '--terminal-bg': '#020804',
      '--terminal-border': 'rgba(0, 255, 102, 0.45)',
      '--terminal-fg': '#d9ffe3',
      '--terminal-muted': '#6ec98a',
      '--stripe-1': 'rgba(255, 176, 0, 0.14)',
      '--stripe-2': 'rgba(200, 255, 0, 0.12)',
      '--stripe-3': 'rgba(0, 255, 102, 0.14)',
      '--stripe-4': 'rgba(0, 255, 102, 0.06)',
      '--stripe-fg': '#d9ffe3',
      '--footer-grad': 'linear-gradient(125deg, #06140a 0%, #0b2410 55%, #1a1f08 100%)',
      '--footer-fg': '#d9ffe3',
      '--alt-card-1': 'rgba(255, 176, 0, 0.13)',
      '--alt-card-2': 'rgba(200, 255, 0, 0.11)',
      '--alt-card-3': 'rgba(0, 255, 102, 0.12)',
      '--alt-shadow': 'inset 0 0 0 1px rgba(0, 255, 102, 0.18), 0 0 26px rgba(0, 255, 102, 0.09)',
      '--alt-shadow-hover': '0 0 32px rgba(0, 255, 102, 0.22)',
      '--alt-nav-shadow': '0 0 20px rgba(0, 255, 102, 0.16)',
      '--alt-glow': '0 0 20px rgba(0, 255, 102, 0.32)',
    },
    stages: {
      arbiter: ['#ffb000', '#161405'],
      tinytrain: ['#c8ff00', '#0f1806'],
      reliability: ['#00ff66', '#051a0c'],
      cf2291: ['#5cff9d', '#071a0e'],
    },
  },
  {
    id: 'acid-halo',
    name: 'Neon Acid Halo',
    group: 'acid',
    style: 'halo',
    fx: ['#d4ff00', '#ff3df0', '#22f3ff', '#8b5cf6'],
    arenaBg: '#080714',
    vars: {
      '--bg': '#080714',
      '--body-bg': 'radial-gradient(circle at 20% 20%, rgba(212, 255, 0, 0.16), transparent 40%), radial-gradient(circle at 80% 70%, rgba(255, 61, 240, 0.18), transparent 45%), linear-gradient(155deg, #080714 0%, #140b29 55%, #071926 100%)',
      '--grid-line': 'rgba(212, 255, 0, 0.055)',
      '--surface': 'rgba(18, 14, 36, 0.78)',
      '--surface-alt': 'rgba(34, 24, 64, 0.82)',
      '--text': '#fbfaff',
      '--text-muted': '#c0b6e8',
      '--border-ink': 'rgba(212, 255, 0, 0.42)',
      '--shadow-ink': '#03020a',
      '--nav-bg': 'rgba(18, 14, 36, 0.8)',
      '--c1': '#ff3df0',
      '--c1-dark': '#d91ec9',
      '--c1-fg': '#ffffff',
      '--c2': '#d4ff00',
      '--c2-bright': '#e5ff59',
      '--c2-fg': '#090714',
      '--c3': '#22f3ff',
      '--c3-soft': '#78f8ff',
      '--c3-fg': '#041d24',
      '--blob-1': '#d4ff00',
      '--blob-2': '#ff3df0',
      '--blob-3': '#22f3ff',
      '--blob-opacity': '0.3',
      '--chip-bg': 'rgba(212, 255, 0, 0.14)',
      '--chip-fg': '#e8ff66',
      '--eyebrow-fg': '#22f3ff',
      '--terminal-bg': 'rgba(11, 8, 24, 0.9)',
      '--terminal-border': 'rgba(255, 61, 240, 0.36)',
      '--terminal-fg': '#fbfaff',
      '--terminal-muted': '#b5a8e0',
      '--stripe-1': 'rgba(255, 61, 240, 0.16)',
      '--stripe-2': 'rgba(212, 255, 0, 0.13)',
      '--stripe-3': 'rgba(34, 243, 255, 0.14)',
      '--stripe-4': 'rgba(139, 92, 246, 0.14)',
      '--stripe-fg': '#fbfaff',
      '--footer-grad': 'linear-gradient(125deg, #1b1138 0%, #301138 52%, #0e2836 100%)',
      '--footer-fg': '#fbfaff',
      '--alt-card-1': 'rgba(255, 61, 240, 0.14)',
      '--alt-card-2': 'rgba(212, 255, 0, 0.12)',
      '--alt-card-3': 'rgba(34, 243, 255, 0.12)',
      '--alt-shadow': '0 0 34px rgba(212, 255, 0, 0.13), 0 18px 42px rgba(0, 0, 0, 0.56)',
      '--alt-shadow-hover': '0 0 42px rgba(255, 61, 240, 0.25), 0 22px 50px rgba(0, 0, 0, 0.65)',
      '--alt-nav-shadow': '0 0 28px rgba(212, 255, 0, 0.18)',
      '--alt-glow': '0 0 28px rgba(212, 255, 0, 0.3)',
    },
    stages: {
      arbiter: ['#ff3df0', '#240e29'],
      tinytrain: ['#d4ff00', '#1a1e0e'],
      reliability: ['#22f3ff', '#0a2029'],
      cf2291: ['#d4ff00', '#19142c'],
    },
  },
  {
    id: 'acid-poster',
    name: 'Rave Poster',
    group: 'acid',
    style: 'poster',
    fx: ['#ff1f7a', '#b6e600', '#00b87a', '#111216'],
    arenaBg: '#12150f',
    vars: {
      '--bg': '#f4ffe0',
      '--body-bg': 'linear-gradient(155deg, #f4ffe0 0%, #e4ff94 52%, #ffe0ee 100%)',
      '--grid-line': 'rgba(17, 18, 22, 0.08)',
      '--surface': '#fbfff0',
      '--surface-alt': '#ecffb8',
      '--text': '#111216',
      '--text-muted': '#2f3624',
      '--border-ink': '#111216',
      '--shadow-ink': '#111216',
      '--nav-bg': 'rgba(251, 255, 240, 0.92)',
      '--c1': '#e60067',
      '--c1-dark': '#b30050',
      '--c1-fg': '#ffffff',
      '--c2': '#d8ff00',
      '--c2-bright': '#e8ff5c',
      '--c2-fg': '#111216',
      '--c3': '#00d98b',
      '--c3-soft': '#5effc4',
      '--c3-fg': '#052417',
      '--blob-1': '#d8ff00',
      '--blob-2': '#ff1f7a',
      '--blob-3': '#00e096',
      '--blob-opacity': '0.36',
      '--chip-bg': '#e2ff7a',
      '--chip-fg': '#111216',
      '--eyebrow-fg': '#b30050',
      '--terminal-bg': '#111216',
      '--terminal-border': '#2e3322',
      '--terminal-fg': '#f4ffe0',
      '--terminal-muted': '#bdd49c',
      '--stripe-1': '#ffd6e7',
      '--stripe-2': '#e8ff66',
      '--stripe-3': '#ccffea',
      '--stripe-4': '#eef5dc',
      '--stripe-fg': '#111216',
      '--footer-grad': 'linear-gradient(120deg, #e8ff66 0%, #c7ffea 55%, #ffd1e5 100%)',
      '--footer-fg': '#111216',
      '--alt-card-1': '#ffe0ed',
      '--alt-card-2': '#e8ff66',
      '--alt-card-3': '#dfffe9',
      '--alt-shadow': '0 10px 26px rgba(17, 18, 22, 0.08)',
      '--alt-shadow-hover': '0 16px 34px rgba(17, 18, 22, 0.14)',
      '--alt-nav-shadow': '0 8px 22px rgba(17, 18, 22, 0.1)',
      '--alt-glow': '0 6px 18px rgba(230, 0, 103, 0.18)',
    },
    stages: {
      arbiter: ['#e60067', '#ffe3ef'],
      tinytrain: ['#8db800', '#f4ffbd'],
      reliability: ['#00b87a', '#dcffef'],
      cf2291: ['#111216', '#e8ff66'],
    },
  },
  {
    id: 'acid-blueprint',
    name: 'CAD Acid Spec',
    group: 'acid',
    style: 'blueprint',
    fx: ['#b8ff00', '#00e5ff', '#ff4d73', '#93c5fd'],
    arenaBg: '#040e1c',
    vars: {
      '--bg': '#061224',
      '--body-bg': 'linear-gradient(155deg, #061224 0%, #091d38 55%, #061926 100%)',
      '--grid-line': 'rgba(0, 229, 255, 0.1)',
      '--surface': 'rgba(9, 24, 48, 0.84)',
      '--surface-alt': 'rgba(15, 38, 72, 0.88)',
      '--text': '#eef8ff',
      '--text-muted': '#8ec5e8',
      '--border-ink': 'rgba(0, 229, 255, 0.5)',
      '--shadow-ink': '#020710',
      '--nav-bg': 'rgba(8, 22, 44, 0.88)',
      '--c1': '#ff4d73',
      '--c1-dark': '#e11d48',
      '--c1-fg': '#ffffff',
      '--c2': '#b8ff00',
      '--c2-bright': '#d2ff4d',
      '--c2-fg': '#061224',
      '--c3': '#00e5ff',
      '--c3-soft': '#67f0ff',
      '--c3-fg': '#031d26',
      '--blob-1': '#00e5ff',
      '--blob-2': '#b8ff00',
      '--blob-3': '#3b82f6',
      '--blob-opacity': '0.18',
      '--chip-bg': 'rgba(0, 229, 255, 0.14)',
      '--chip-fg': '#7ff2ff',
      '--eyebrow-fg': '#b8ff00',
      '--terminal-bg': '#040d1b',
      '--terminal-border': 'rgba(0, 229, 255, 0.45)',
      '--terminal-fg': '#eef8ff',
      '--terminal-muted': '#8ec5e8',
      '--stripe-1': 'rgba(255, 77, 115, 0.15)',
      '--stripe-2': 'rgba(184, 255, 0, 0.12)',
      '--stripe-3': 'rgba(0, 229, 255, 0.14)',
      '--stripe-4': 'rgba(147, 197, 253, 0.1)',
      '--stripe-fg': '#eef8ff',
      '--footer-grad': 'linear-gradient(125deg, #091d38 0%, #0d2b45 55%, #162417 100%)',
      '--footer-fg': '#eef8ff',
      '--alt-card-1': 'rgba(255, 77, 115, 0.14)',
      '--alt-card-2': 'rgba(184, 255, 0, 0.11)',
      '--alt-card-3': 'rgba(0, 229, 255, 0.12)',
      '--alt-shadow': '0 14px 34px rgba(0, 6, 18, 0.5)',
      '--alt-shadow-hover': '0 18px 42px rgba(0, 229, 255, 0.18)',
      '--alt-nav-shadow': '0 10px 28px rgba(0, 6, 18, 0.5)',
      '--alt-glow': '0 0 22px rgba(0, 229, 255, 0.28)',
    },
    stages: {
      arbiter: ['#ff4d73', '#1c1024'],
      tinytrain: ['#b8ff00', '#102216'],
      reliability: ['#00e5ff', '#092236'],
      cf2291: ['#67f0ff', '#0a1f36'],
    },
  },
  {
    id: 'acid-duotone',
    name: 'Noir Duotone',
    group: 'acid',
    style: 'duotone',
    fx: ['#ccff00', '#ffffff', '#99cc00', '#e8ff66'],
    arenaBg: '#050505',
    vars: {
      '--bg': '#050505',
      '--body-bg': 'linear-gradient(160deg, #050505 0%, #0b0d07 55%, #050505 100%)',
      '--grid-line': 'rgba(204, 255, 0, 0.065)',
      '--surface': '#0c0d0a',
      '--surface-alt': '#161811',
      '--text': '#ffffff',
      '--text-muted': '#b5bd9e',
      '--border-ink': 'rgba(204, 255, 0, 0.48)',
      '--shadow-ink': '#000000',
      '--nav-bg': 'rgba(10, 11, 8, 0.92)',
      '--c1': '#ffffff',
      '--c1-dark': '#d4d9c7',
      '--c1-fg': '#050505',
      '--c2': '#ccff00',
      '--c2-bright': '#e2ff66',
      '--c2-fg': '#050505',
      '--c3': '#a8e600',
      '--c3-soft': '#d2ff4d',
      '--c3-fg': '#050505',
      '--blob-1': '#ccff00',
      '--blob-2': '#ffffff',
      '--blob-3': '#99cc00',
      '--blob-opacity': '0.14',
      '--chip-bg': '#171c0b',
      '--chip-fg': '#ccff00',
      '--eyebrow-fg': '#ccff00',
      '--terminal-bg': '#040503',
      '--terminal-border': 'rgba(204, 255, 0, 0.36)',
      '--terminal-fg': '#ffffff',
      '--terminal-muted': '#a3ad88',
      '--stripe-1': 'rgba(255, 255, 255, 0.08)',
      '--stripe-2': 'rgba(204, 255, 0, 0.14)',
      '--stripe-3': 'rgba(168, 230, 0, 0.11)',
      '--stripe-4': 'rgba(255, 255, 255, 0.04)',
      '--stripe-fg': '#ffffff',
      '--footer-grad': 'linear-gradient(125deg, #0d0e0a 0%, #1b2209 55%, #0d0e0a 100%)',
      '--footer-fg': '#ffffff',
      '--alt-card-1': 'rgba(255, 255, 255, 0.08)',
      '--alt-card-2': 'rgba(204, 255, 0, 0.13)',
      '--alt-card-3': 'rgba(168, 230, 0, 0.11)',
      '--alt-shadow': '0 14px 36px rgba(0, 0, 0, 0.65)',
      '--alt-shadow-hover': '0 18px 44px rgba(204, 255, 0, 0.16)',
      '--alt-nav-shadow': '0 10px 28px rgba(0, 0, 0, 0.65)',
      '--alt-glow': '0 0 22px rgba(204, 255, 0, 0.25)',
    },
    stages: {
      arbiter: ['#ffffff', '#121310'],
      tinytrain: ['#ccff00', '#121608'],
      reliability: ['#d2ff4d', '#11140a'],
      cf2291: ['#ccff00', '#0e1108'],
    },
  },
  {
    id: 'acid-prism',
    name: 'Acid Prism',
    group: 'acid',
    style: 'prism',
    fx: ['#ccff00', '#00f5d4', '#a855f7', '#ff2e93'],
    arenaBg: '#090612',
    vars: {
      '--bg': '#090612',
      '--body-bg': 'radial-gradient(circle at 15% 25%, rgba(168, 85, 247, 0.18), transparent 42%), radial-gradient(circle at 85% 20%, rgba(0, 245, 212, 0.15), transparent 40%), linear-gradient(155deg, #090612 0%, #160c28 52%, #071920 100%)',
      '--grid-line': 'rgba(0, 245, 212, 0.065)',
      '--surface': 'rgba(18, 12, 34, 0.78)',
      '--surface-alt': 'rgba(31, 20, 56, 0.84)',
      '--text': '#faf7ff',
      '--text-muted': '#bfb4e6',
      '--border-ink': 'rgba(0, 245, 212, 0.42)',
      '--shadow-ink': '#030208',
      '--nav-bg': 'rgba(16, 11, 30, 0.82)',
      '--c1': '#ff2e93',
      '--c1-dark': '#d81b76',
      '--c1-fg': '#ffffff',
      '--c2': '#ccff00',
      '--c2-bright': '#e0ff5e',
      '--c2-fg': '#090612',
      '--c3': '#00f5d4',
      '--c3-soft': '#6bffea',
      '--c3-fg': '#041f1c',
      '--blob-1': '#a855f7',
      '--blob-2': '#ccff00',
      '--blob-3': '#00f5d4',
      '--blob-opacity': '0.32',
      '--chip-bg': 'rgba(168, 85, 247, 0.18)',
      '--chip-fg': '#e6ff66',
      '--eyebrow-fg': '#00f5d4',
      '--terminal-bg': 'rgba(10, 7, 20, 0.9)',
      '--terminal-border': 'rgba(168, 85, 247, 0.42)',
      '--terminal-fg': '#faf7ff',
      '--terminal-muted': '#b9aee0',
      '--stripe-1': 'rgba(255, 46, 147, 0.15)',
      '--stripe-2': 'rgba(204, 255, 0, 0.13)',
      '--stripe-3': 'rgba(0, 245, 212, 0.14)',
      '--stripe-4': 'rgba(168, 85, 247, 0.16)',
      '--stripe-fg': '#faf7ff',
      '--footer-grad': 'linear-gradient(125deg, #1b1033 0%, #2d1130 52%, #0b2929 100%)',
      '--footer-fg': '#faf7ff',
      '--alt-card-1': 'rgba(255, 46, 147, 0.14)',
      '--alt-card-2': 'rgba(204, 255, 0, 0.12)',
      '--alt-card-3': 'rgba(0, 245, 212, 0.13)',
      '--alt-shadow': '0 0 0 1px rgba(204, 255, 0, 0.16), 0 0 36px rgba(0, 245, 212, 0.14), 0 18px 46px rgba(0, 0, 0, 0.58)',
      '--alt-shadow-hover': '0 0 42px rgba(204, 255, 0, 0.24), 0 22px 54px rgba(168, 85, 247, 0.22)',
      '--alt-nav-shadow': '0 0 24px rgba(0, 245, 212, 0.16)',
      '--alt-glow': '0 0 26px rgba(0, 245, 212, 0.3)',
    },
    stages: {
      arbiter: ['#ff2e93', '#220e24'],
      tinytrain: ['#ccff00', '#181c0c'],
      reliability: ['#00f5d4', '#091f24'],
      cf2291: ['#a855f7', '#1a102b'],
    },
  },
  {
    id: 'sunburst',
    name: 'Neo Sunburst',
    group: 'neo',
    style: 'neo',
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
THEMES.forEach((t) => {
  if (!t.group) t.group = 'neo';
  if (!t.style) t.style = 'neo';
});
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
const themeGridAcid = document.getElementById('theme-grid-acid');
const themeGridNeo = document.getElementById('theme-grid-neo');
const navThemeName = document.getElementById('nav-theme-name');
const navNextBtn = document.getElementById('nav-next-btn');
const dockStyleTag = document.getElementById('dock-style-tag');
const dockActiveLabel = document.getElementById('dock-active-label');
const prevBtn = document.getElementById('theme-prev-btn');
const nextBtn = document.getElementById('theme-next-btn');
const shuffleBtn = document.getElementById('theme-shuffle-btn');

const OPTIONAL_THEME_VARS = [
  '--terminal-bg',
  '--terminal-border',
  '--terminal-fg',
  '--terminal-muted',
  '--alt-card-1',
  '--alt-card-2',
  '--alt-card-3',
  '--alt-shadow',
  '--alt-shadow-hover',
  '--alt-nav-shadow',
  '--alt-glow',
];

function applyTheme(idx, burst = true) {
  activeThemeIndex = ((idx % THEMES.length) + THEMES.length) % THEMES.length;
  const t = THEMES[activeThemeIndex];
  const root = document.documentElement;
  root.dataset.theme = t.id;
  root.dataset.style = t.style || 'neo';
  OPTIONAL_THEME_VARS.forEach((k) => root.style.removeProperty(k));
  Object.entries(t.vars).forEach(([k, v]) => root.style.setProperty(k, v));

  fxColors = [...t.fx];
  rygPalette = t.fx.slice(0, 3);
  arenaBgColor = t.arenaBg;
  floaters.forEach((f, i) => { f.color = fxColors[i % fxColors.length]; });

  const num = String(activeThemeIndex + 1).padStart(2, '0');
  const styleLabel = (t.style || 'neo').toUpperCase();
  if (navThemeName) navThemeName.textContent = `${num} · ${t.name}`;
  if (dockActiveLabel) dockActiveLabel.textContent = `${num} / ${THEMES.length} · ${t.name}`;
  if (dockStyleTag) dockStyleTag.textContent = `STYLE: ${styleLabel} · 10 ACID + 10 NEO`;

  document.querySelectorAll('.theme-chip').forEach((chip) => {
    const on = Number(chip.dataset.themeIdx) === activeThemeIndex;
    chip.classList.toggle('active', on);
    chip.setAttribute('aria-checked', String(on));
  });

  renderProject(activeProjectKey);
  drawArena();
  try { localStorage.setItem('dpr_theme_id', t.id); } catch (_) {}
  if (burst) triggerBurst(24);
}

function renderThemeChips(container, groupName) {
  if (!container) return;
  const entries = THEMES.map((t, idx) => ({ t, idx })).filter(({ t }) => t.group === groupName);
  container.innerHTML = entries
    .map(
      ({ t, idx }) => `
        <button type="button" role="radio" aria-checked="${idx === 0}" class="theme-chip ripple-host" data-theme-idx="${idx}">
          <span class="chip-dots">
            <i style="background:${t.fx[0]}"></i>
            <i style="background:${t.fx[1]}"></i>
            <i style="background:${t.fx[2]}"></i>
          </span>
          <span class="chip-label">${String(idx + 1).padStart(2, '0')} · ${t.name}</span>
        </button>`
    )
    .join('');

  container.querySelectorAll('.theme-chip').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTheme(Number(btn.dataset.themeIdx));
    });
  });
}

renderThemeChips(themeGridAcid, 'acid');
renderThemeChips(themeGridNeo, 'neo');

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
navNextBtn?.addEventListener('click', (e) => { e.stopPropagation(); applyTheme(activeThemeIndex + 1); });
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
const themeGridAcid = document.getElementById('theme-grid-acid');
const themeGridNeo = document.getElementById('theme-grid-neo');
const navThemeName = document.getElementById('nav-theme-name');
const navNextBtn = document.getElementById('nav-next-btn');
const dockStyleTag = document.getElementById('dock-style-tag');
const dockActiveLabel = document.getElementById('dock-active-label');
const prevBtn = document.getElementById('theme-prev-btn');
const nextBtn = document.getElementById('theme-next-btn');
const shuffleBtn = document.getElementById('theme-shuffle-btn');

const OPTIONAL_THEME_VARS = [
  '--terminal-bg',
  '--terminal-border',
  '--terminal-fg',
  '--terminal-muted',
  '--alt-card-1',
  '--alt-card-2',
  '--alt-card-3',
  '--alt-shadow',
  '--alt-shadow-hover',
  '--alt-nav-shadow',
  '--alt-glow',
];

function applyTheme(idx, burst = true) {
  activeThemeIndex = ((idx % THEMES.length) + THEMES.length) % THEMES.length;
  const t = THEMES[activeThemeIndex];
  const root = document.documentElement;
  root.dataset.theme = t.id;
  root.dataset.style = t.style || 'neo';
  OPTIONAL_THEME_VARS.forEach((k) => root.style.removeProperty(k));
  Object.entries(t.vars).forEach(([k, v]) => root.style.setProperty(k, v));

  fxColors = [...t.fx];
  rygPalette = t.fx.slice(0, 3);
  arenaBgColor = t.arenaBg;
  floaters.forEach((f, i) => { f.color = fxColors[i % fxColors.length]; });

  const num = String(activeThemeIndex + 1).padStart(2, '0');
  const styleLabel = (t.style || 'neo').toUpperCase();
  if (navThemeName) navThemeName.textContent = `${num} · ${t.name}`;
  if (dockActiveLabel) dockActiveLabel.textContent = `${num} / ${THEMES.length} · ${t.name}`;
  if (dockStyleTag) dockStyleTag.textContent = `STYLE: ${styleLabel} · 10 ACID + 10 NEO`;

  document.querySelectorAll('.theme-chip').forEach((chip) => {
    const on = Number(chip.dataset.themeIdx) === activeThemeIndex;
    chip.classList.toggle('active', on);
    chip.setAttribute('aria-checked', String(on));
  });

  renderProject(activeProjectKey);
  drawArena();
  try { localStorage.setItem('dpr_theme_id', t.id); } catch (_) {}
  if (burst) triggerBurst(24);
}

function renderThemeChips(container, groupName) {
  if (!container) return;
  const entries = THEMES.map((t, idx) => ({ t, idx })).filter(({ t }) => t.group === groupName);
  container.innerHTML = entries
    .map(
      ({ t, idx }) => `
        <button type="button" role="radio" aria-checked="${idx === 0}" class="theme-chip ripple-host" data-theme-idx="${idx}">
          <span class="chip-dots">
            <i style="background:${t.fx[0]}"></i>
            <i style="background:${t.fx[1]}"></i>
            <i style="background:${t.fx[2]}"></i>
          </span>
          <span class="chip-label">${String(idx + 1).padStart(2, '0')} · ${t.name}</span>
        </button>`
    )
    .join('');

  container.querySelectorAll('.theme-chip').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTheme(Number(btn.dataset.themeIdx));
    });
  });
}

renderThemeChips(themeGridAcid, 'acid');
renderThemeChips(themeGridNeo, 'neo');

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
navNextBtn?.addEventListener('click', (e) => { e.stopPropagation(); applyTheme(activeThemeIndex + 1); });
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
const themeGridAcid = document.getElementById('theme-grid-acid');
const themeGridNeo = document.getElementById('theme-grid-neo');
const navThemeName = document.getElementById('nav-theme-name');
const navNextBtn = document.getElementById('nav-next-btn');
const dockStyleTag = document.getElementById('dock-style-tag');
const dockActiveLabel = document.getElementById('dock-active-label');
const prevBtn = document.getElementById('theme-prev-btn');
const nextBtn = document.getElementById('theme-next-btn');
const shuffleBtn = document.getElementById('theme-shuffle-btn');

const OPTIONAL_THEME_VARS = [
  '--terminal-bg',
  '--terminal-border',
  '--terminal-fg',
  '--terminal-muted',
  '--alt-card-1',
  '--alt-card-2',
  '--alt-card-3',
  '--alt-shadow',
  '--alt-shadow-hover',
  '--alt-nav-shadow',
  '--alt-glow',
];

function applyTheme(idx, burst = true) {
  activeThemeIndex = ((idx % THEMES.length) + THEMES.length) % THEMES.length;
  const t = THEMES[activeThemeIndex];
  const root = document.documentElement;
  root.dataset.theme = t.id;
  root.dataset.style = t.style || 'neo';
  OPTIONAL_THEME_VARS.forEach((k) => root.style.removeProperty(k));
  Object.entries(t.vars).forEach(([k, v]) => root.style.setProperty(k, v));

  fxColors = [...t.fx];
  rygPalette = t.fx.slice(0, 3);
  arenaBgColor = t.arenaBg;
  floaters.forEach((f, i) => { f.color = fxColors[i % fxColors.length]; });

  const num = String(activeThemeIndex + 1).padStart(2, '0');
  const styleLabel = (t.style || 'neo').toUpperCase();
  if (navThemeName) navThemeName.textContent = `${num} · ${t.name}`;
  if (dockActiveLabel) dockActiveLabel.textContent = `${num} / ${THEMES.length} · ${t.name}`;
  if (dockStyleTag) dockStyleTag.textContent = `STYLE: ${styleLabel} · 10 ACID + 10 NEO`;

  document.querySelectorAll('.theme-chip').forEach((chip) => {
    const on = Number(chip.dataset.themeIdx) === activeThemeIndex;
    chip.classList.toggle('active', on);
    chip.setAttribute('aria-checked', String(on));
  });

  renderProject(activeProjectKey);
  drawArena();
  try { localStorage.setItem('dpr_theme_id', t.id); } catch (_) {}
  if (burst) triggerBurst(24);
}

function renderThemeChips(container, groupName) {
  if (!container) return;
  const entries = THEMES.map((t, idx) => ({ t, idx })).filter(({ t }) => t.group === groupName);
  container.innerHTML = entries
    .map(
      ({ t, idx }) => `
        <button type="button" role="radio" aria-checked="${idx === 0}" class="theme-chip ripple-host" data-theme-idx="${idx}">
          <span class="chip-dots">
            <i style="background:${t.fx[0]}"></i>
            <i style="background:${t.fx[1]}"></i>
            <i style="background:${t.fx[2]}"></i>
          </span>
          <span class="chip-label">${String(idx + 1).padStart(2, '0')} · ${t.name}</span>
        </button>`
    )
    .join('');

  container.querySelectorAll('.theme-chip').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTheme(Number(btn.dataset.themeIdx));
    });
  });
}

renderThemeChips(themeGridAcid, 'acid');
renderThemeChips(themeGridNeo, 'neo');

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
navNextBtn?.addEventListener('click', (e) => { e.stopPropagation(); applyTheme(activeThemeIndex + 1); });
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
