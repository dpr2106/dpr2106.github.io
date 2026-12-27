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
const fxColors = ['#ff2e4c', '#ffd426', '#00d27a', '#ff7a00'];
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

// Navbar Pop FX confetti shower
const popBtn = document.getElementById('fx-burst-btn');
if (popBtn) {
  popBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (reduceMotion) return;
    for (let i = 0; i < 42; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 3 + Math.random() * 6.5;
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
  labelproof: {
    stageColor: '#2ce895',
    stageBg: '#e4fff1',
    kicker: 'ANDROID CLIENT ARCHITECTURE',
    title: 'LabelProof Mobile',
    link: null,
    summary:
      'Turns packaged-goods captures into auditable compliance evidence offline: enforces atomic bundle validation before rename, separates auth pauses from upload errors, and keeps Room/WorkManager state consistent across 63 Kotlin files and 32 tests.',
    stats: [
      { v: '63 files', l: 'Kotlin codebase' },
      { v: '32 tests', l: 'JUnit & storage suite' },
      { v: 'Offline-first', l: 'Room + WorkManager' },
    ],
    mode: 'tabs',
    items: [
      {
        label: 'Capture & Seal',
        text: 'AtomicCaptureWriter writes metadata, seals zip bundles cleanly, validates schema enums (package_type, package_type_source), and sweeps orphan files before commit.',
      },
      {
        label: 'Upload Ledger',
        text: 'Missing-token uploads pause in WAITING_FOR_SIGN_IN without data loss; PURGED captures are excluded on sign-in requeue, and display names sync post-202 ack.',
      },
      {
        label: 'CameraX Safety',
        text: 'Persists observed optical zoom provenance instead of rejected requests and reflows viewports cleanly so advisories never overlap capture controls.',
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

function renderProject(key) {
  const p = projectData[key];
  stageEl.style.setProperty('--stage-color', p.stageColor);
  stageEl.style.setProperty('--stage-bg', p.stageBg);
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
const rygPalette = ['#ff2e4c', '#ffd426', '#00d27a'];

function drawArena() {
  ctx.fillStyle = '#14161f';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(255, 212, 38, 0.08)';
  for (let x = 0; x < canvas.width; x += 36) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }

  // Player paddle (Red-Yellow-Green gradient)
  const grad = ctx.createLinearGradient(px - 22, 174, px + 22, 184);
  grad.addColorStop(0, '#ff2e4c');
  grad.addColorStop(0.5, '#ffd426');
  grad.addColorStop(1, '#00d27a');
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
  if (!running) { drawArena(); return; }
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
