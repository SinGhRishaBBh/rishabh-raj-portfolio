import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createEvo2Scene } from './dna3d.js';
import { BASE_COLORS, BASE_NAMES, evaluateVariant, SEQUENCE } from './model.js';

// Standalone Teardown live experience for Evo2 + AlphaGenome 3D Workstation
const VIEWS = {
  overview: { label: 'Overview', pos: [0.2, 1.8, 21.5], target: [0.0, 0.2, 0] },
  cutaway: { label: 'Cutaway', pos: [-4.4, 1.0, 8.6], target: [-4.4, 0.1, 0] },
  evo2: { label: 'Evo2 Chamber', pos: [-3.4, 1.1, 11.8], target: [-3.4, 0.1, 0] },
  alphagenome: { label: 'AlphaGenome', pos: [4.3, 1.0, 11.2], target: [4.3, 0.1, 0] },
};

const CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #0f1011; color: #f4f1ea; font-family: 'Inter', system-ui, sans-serif; }
  #app { position: relative; width: 100%; height: 100%; }
  canvas { display: block; width: 100%; height: 100%; cursor: grab; touch-action: none; }
  canvas:active { cursor: grabbing; }
  .hud-top {
    position: absolute; top: 12px; left: 12px; right: 12px;
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    pointer-events: none;
  }
  .badge {
    pointer-events: auto; flex-shrink: 0;
    display: inline-flex; align-items: center; gap: 7px;
    padding: 6px 10px; border: 1px solid rgba(197,160,89,0.38);
    background: rgba(15,16,17,0.88); backdrop-filter: blur(8px);
    font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase;
    color: #c5a059; white-space: nowrap; cursor: pointer;
  }
  .badge .dot { width: 6px; height: 6px; border-radius: 50%; background: #22d3ee; flex-shrink: 0; }
  .badge.tour .dot { animation: pulse 1.3s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.2} }
  .views {
    pointer-events: auto;
    display: flex; flex-wrap: nowrap; align-items: center; gap: 5px;
    overflow-x: auto; scrollbar-width: none; -ms-overflow-style: none;
    max-width: 100%;
  }
  .views::-webkit-scrollbar { display: none; }
  .btn {
    cursor: pointer; flex-shrink: 0; white-space: nowrap;
    border: 1px solid rgba(244,241,234,0.18); background: rgba(15,16,17,0.88);
    color: #a9aeb1; padding: 6px 10px; font-family: 'JetBrains Mono', monospace; font-size: 10px;
    letter-spacing: 0.08em; text-transform: uppercase; transition: all 0.18s;
  }
  .btn:hover { border-color: rgba(197,160,89,0.65); color: #f4f1ea; }
  .btn.active { border-color: #c5a059; background: rgba(197,160,89,0.18); color: #f4f1ea; }
  .btn.reset-btn { border-color: rgba(34,211,238,0.35); color: #22d3ee; }
  .btn.reset-btn:hover { border-color: #22d3ee; background: rgba(34,211,238,0.14); }
  .hud-bottom {
    position: absolute; bottom: 12px; left: 12px; right: 12px;
    display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: end;
    pointer-events: none;
  }
  .panel {
    pointer-events: auto;
    border: 1px solid rgba(244,241,234,0.16); background: rgba(15,16,17,0.9);
    backdrop-filter: blur(10px); padding: 10px 12px; max-width: 640px;
  }
  .panel-label {
    font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.12em;
    text-transform: uppercase; color: #c5a059; margin-bottom: 6px;
    display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap;
  }
  .seq-row { display: flex; flex-wrap: nowrap; gap: 4px; margin-bottom: 8px; overflow-x: auto; scrollbar-width: none; }
  .seq-row::-webkit-scrollbar { display: none; }
  .base-btn {
    cursor: pointer; flex-shrink: 0; width: 28px; height: 28px; border: 1px solid rgba(244,241,234,0.18);
    background: rgba(255,255,255,0.04); color: #f4f1ea;
    font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
  }
  .base-btn.selected { border-color: #22d3ee; background: rgba(34,211,238,0.18); box-shadow: 0 0 10px rgba(34,211,238,0.28); }
  .alt-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 11px; color: #a9aeb1; }
  .readout {
    pointer-events: auto;
    border: 1px solid rgba(34,211,238,0.3); background: rgba(15,16,17,0.9);
    backdrop-filter: blur(10px); padding: 10px 12px; min-width: 260px; max-width: 340px;
  }
  .metric-row { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
  .metric-val { font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 700; color: #22d3ee; margin: 2px 0; }
  .formula { font-family: 'JetBrains Mono', monospace; font-size: 9px; color: #a9aeb1; }
  .small { font-size: 11px; line-height: 1.4; color: #a9aeb1; margin-top: 2px; }
  .tracks { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 7px; padding-top: 7px; border-top: 1px solid rgba(244,241,234,0.1); }
  .track-item { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #f4f1ea; }
  .track-item span { display: block; font-size: 9px; color: #c5a059; text-transform: uppercase; }
  .callout-layer {
    position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 2;
  }
  .callout-svg {
    position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
  }
  .callout-pill {
    position: absolute; transform: translate(-50%, -50%);
    background: rgba(15,16,17,0.90); border: 1px solid rgba(197,160,89,0.45);
    color: #f4f1ea; font-family: 'Inter', 'JetBrains Mono', monospace;
    font-size: 11px; font-weight: 600; letter-spacing: 0.02em;
    padding: 4px 8px; white-space: nowrap; backdrop-filter: blur(6px);
    box-shadow: 0 2px 8px rgba(0,0,0,0.45);
  }
  .callout-pill .accent { color: #22d3ee; font-family: 'JetBrains Mono', monospace; }
  .callout-pill .gold { color: #c5a059; font-family: 'JetBrains Mono', monospace; }
  @media (max-width: 639px) {
    .callout-pill { font-size: 9.5px; padding: 3px 6px; }
  }
  @media (max-width: 780px) {
    .hud-top { flex-direction: column; align-items: stretch; gap: 6px; top: 8px; left: 8px; right: 8px; }
    .badge { align-self: flex-start; font-size: 9px; padding: 5px 8px; }
    .btn { padding: 5px 8px; font-size: 9px; }
    .hud-bottom { grid-template-columns: 1fr; gap: 6px; bottom: 8px; left: 8px; right: 8px; }
    .panel { padding: 7px 9px; max-width: none; }
    .panel-label { font-size: 9px; margin-bottom: 4px; }
    .seq-row { margin-bottom: 5px; gap: 3px; }
    .base-btn { width: 24px; height: 24px; font-size: 11px; }
    .alt-row { font-size: 10px; gap: 4px; }
    .readout { min-width: 0; max-width: none; padding: 7px 9px; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .readout .panel-label, .readout .small, .readout .formula { display: none; }
    .metric-val { font-size: 16px; margin: 0; }
    .tracks { margin-top: 0; padding-top: 0; border-top: none; gap: 8px; }
  }
`;

function init() {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const app = document.getElementById('app');
  const canvas = document.createElement('canvas');
  app.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor('#0f1011', 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0f1011');
  scene.fog = new THREE.FogExp2('#0f1011', 0.015);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
  camera.position.set(...VIEWS.overview.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 4;
  controls.maxDistance = 46;

  // Studio Lighting (restrained scientific illumination)
  scene.add(new THREE.AmbientLight('#f4f1ea', 0.6));
  const keyLight = new THREE.DirectionalLight('#fff5e4', 1.35);
  keyLight.position.set(8, 12, 12);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight('#22d3ee', 0.55);
  rimLight.position.set(-10, -4, -8);
  scene.add(rimLight);

  const dna = createEvo2Scene(scene);

  // State
  const INITIAL_STATE = { view: 'overview', posIndex: 5, altBase: 'C', autoTour: true };
  let posIndex = INITIAL_STATE.posIndex;
  let altBase = INITIAL_STATE.altBase;
  let viewMode = INITIAL_STATE.view;
  let autoTour = INITIAL_STATE.autoTour;
  let lastInputAt = performance.now();
  let lastTourStep = -1;
  const camTargetPos = new THREE.Vector3(...VIEWS.overview.pos);
  const camTargetLook = new THREE.Vector3(...VIEWS.overview.target);
  let camTransition = false;

  // Build HUD
  const hudTop = document.createElement('div');
  hudTop.className = 'hud-top';
  const tourBadge = document.createElement('button');
  tourBadge.className = 'badge tour';
  tourBadge.type = 'button';
  tourBadge.innerHTML = '<span class="dot"></span><span id="tour-txt">AUTO TOUR · ILLUSTRATIVE</span>';
  tourBadge.onclick = () => {
    autoTour = !autoTour;
    lastInputAt = performance.now();
    renderUI();
  };

  const viewBar = document.createElement('div');
  viewBar.className = 'views';
  const viewBtns = {};
  for (const [key, v] of Object.entries(VIEWS)) {
    const b = document.createElement('button');
    b.className = 'btn';
    b.type = 'button';
    b.textContent = v.label;
    b.onclick = () => {
      autoTour = false;
      lastInputAt = performance.now();
      setView(key);
    };
    viewBar.appendChild(b);
    viewBtns[key] = b;
  }

  function resetDemo() {
    camTransition = false;
    viewMode = INITIAL_STATE.view;
    posIndex = INITIAL_STATE.posIndex;
    altBase = INITIAL_STATE.altBase;
    autoTour = INITIAL_STATE.autoTour;
    lastTourStep = -1;
    lastInputAt = performance.now();

    const v = VIEWS[INITIAL_STATE.view];
    const scale = getAspectScale(INITIAL_STATE.view);
    camTargetPos.set(
      v.target[0] + (v.pos[0] - v.target[0]) * scale,
      v.target[1] + (v.pos[1] - v.target[1]) * scale,
      v.target[2] + (v.pos[2] - v.target[2]) * scale
    );
    camTargetLook.set(...v.target);
    camera.position.copy(camTargetPos);
    controls.target.copy(camTargetLook);
    controls.update();

    dna.reset();
    renderUI();
  }

  const resetBtn = document.createElement('button');
  resetBtn.className = 'btn reset-btn';
  resetBtn.type = 'button';
  resetBtn.textContent = 'Reset Camera';
  resetBtn.onclick = resetDemo;
  viewBar.appendChild(resetBtn);

  hudTop.append(tourBadge, viewBar);
  app.appendChild(hudTop);

  const hudBottom = document.createElement('div');
  hudBottom.className = 'hud-bottom';

  const panel = document.createElement('div');
  panel.className = 'panel';
  panel.innerHTML = `
    <div class="panel-label">
      <span>12-bp DNA Context (Select Position)</span>
      <span id="pos-info">Pos 6: A → C</span>
    </div>
    <div class="seq-row" id="seq-row"></div>
    <div class="alt-row">
      <span>Alt Allele:</span>
      <div id="alt-btns" style="display:flex;gap:4px;"></div>
    </div>
  `;

  const readout = document.createElement('div');
  readout.className = 'readout';
  readout.innerHTML = `
    <div class="panel-label" style="margin-bottom:2px;">
      <span>Evo2 + AlphaGenome</span>
      <span>Illustrative</span>
    </div>
    <div class="metric-row">
      <div class="metric-val" id="dll-val">-2.40</div>
      <div class="formula">ΔLL = log P(alt) - log P(ref)</div>
    </div>
    <div class="small" id="dll-note"></div>
    <div class="tracks">
      <div class="track-item"><span>Expr</span><b id="tr-expr">0.74</b></div>
      <div class="track-item"><span>Chromatin</span><b id="tr-chrom">0.68</b></div>
      <div class="track-item"><span>TF Bind</span><b id="tr-tf">0.79</b></div>
    </div>
  `;

  hudBottom.append(panel, readout);
  app.appendChild(hudBottom);

  // Projected 2D Engineering Callout System
  const calloutLayer = document.createElement('div');
  calloutLayer.className = 'callout-layer';
  const calloutSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  calloutSvg.setAttribute('class', 'callout-svg');
  calloutLayer.appendChild(calloutSvg);
  app.appendChild(calloutLayer);

  const CALLOUT_DEFS = [
    { key: 'helix', dx: -44, dy: -34, color: '#22d3ee', mobileVisible: false },
    { key: 'variant', dx: -54, dy: 28, color: '#e05368', mobileVisible: true },
    { key: 'evo2', dx: 0, dy: -36, color: '#22d3ee', mobileVisible: true },
    { key: 'alphagenome', dx: 0, dy: -36, color: '#c5a059', mobileVisible: true },
  ];

  const callouts = CALLOUT_DEFS.map((def) => {
    const pill = document.createElement('div');
    pill.className = 'callout-pill';
    calloutLayer.appendChild(pill);

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('stroke', 'rgba(197,160,89,0.55)');
    line.setAttribute('stroke-width', '1.2');
    calloutSvg.appendChild(line);

    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('r', '3');
    dot.setAttribute('fill', def.color);
    dot.setAttribute('stroke', '#0f1011');
    dot.setAttribute('stroke-width', '1');
    calloutSvg.appendChild(dot);

    return { ...def, pill, line, dot, px: 0, py: 0, ax: 0, ay: 0, visible: false, halfW: 60 };
  });

  function updateCallouts(anchors, ev) {
    const w = app.clientWidth || window.innerWidth;
    const h = app.clientHeight || window.innerHeight;
    const isMobile = w < 640;

    const topRect = hudTop.getBoundingClientRect();
    const botRect = hudBottom.getBoundingClientRect();
    const topBound = (topRect.bottom || 52) + 14;
    const botBound = (botRect.top || h - 110) - 14;

    const sign = ev.deltaLL >= 0 ? '+' : '';
    const texts = {
      helix: 'DNA Double Helix',
      variant: ev.isMutated
        ? `Selected Variant · Pos ${ev.position} (${ev.ref}→${ev.alt})`
        : `Selected Variant · Pos ${ev.position} (${ev.ref})`,
      evo2: `Evo2 · ΔLL Scoring (${sign}${ev.deltaLL.toFixed(2)})`,
      alphagenome: isMobile ? 'AlphaGenome Tracks' : 'AlphaGenome (Expr · Chromatin · TF)',
    };

    const projVec = new THREE.Vector3();
    const activeItems = [];

    for (const c of callouts) {
      if (isMobile && !c.mobileVisible) {
        c.visible = false;
        c.pill.style.display = 'none';
        c.line.style.display = 'none';
        c.dot.style.display = 'none';
        continue;
      }

      const worldPos = anchors[c.key];
      projVec.copy(worldPos).project(camera);

      if (projVec.z > 1) {
        c.visible = false;
        c.pill.style.display = 'none';
        c.line.style.display = 'none';
        c.dot.style.display = 'none';
        continue;
      }

      c.pill.textContent = texts[c.key];
      c.pill.style.display = 'block';
      c.line.style.display = 'block';
      c.dot.style.display = 'block';

      const ax = (projVec.x * 0.5 + 0.5) * w;
      const ay = (-projVec.y * 0.5 + 0.5) * h;
      const halfW = Math.max(46, c.pill.offsetWidth / 2);

      c.ax = ax;
      c.ay = ay;
      c.halfW = halfW;
      c.px = Math.max(halfW + 8, Math.min(w - halfW - 8, ax + (isMobile ? c.dx * 0.4 : c.dx)));
      c.py = Math.max(topBound + 12, Math.min(botBound - 12, ay + (isMobile ? c.dy * 0.7 : c.dy)));
      c.visible = true;
      activeItems.push(c);
    }

    // Light vertical de-overlapping pass
    activeItems.sort((a, b) => a.py - b.py);
    for (let i = 1; i < activeItems.length; i++) {
      const prev = activeItems[i - 1];
      const cur = activeItems[i];
      const xOverlap = Math.abs(cur.px - prev.px) < (cur.halfW + prev.halfW + 8);
      if (xOverlap && cur.py - prev.py < 24) {
        cur.py = Math.min(botBound - 12, prev.py + 24);
      }
    }

    for (const c of activeItems) {
      c.pill.style.left = `${c.px.toFixed(1)}px`;
      c.pill.style.top = `${c.py.toFixed(1)}px`;
      c.dot.setAttribute('cx', c.ax.toFixed(1));
      c.dot.setAttribute('cy', c.ay.toFixed(1));
      c.line.setAttribute('x1', c.ax.toFixed(1));
      c.line.setAttribute('y1', c.ay.toFixed(1));
      c.line.setAttribute('x2', c.px.toFixed(1));
      c.line.setAttribute('y2', c.py.toFixed(1));
    }
  }

  const seqRow = panel.querySelector('#seq-row');
  const altBtnsWrap = panel.querySelector('#alt-btns');
  const seqButtons = SEQUENCE.map((b, i) => {
    const btn = document.createElement('button');
    btn.className = 'base-btn';
    btn.type = 'button';
    btn.textContent = b;
    btn.style.color = BASE_COLORS[b];
    btn.onclick = () => {
      autoTour = false;
      lastInputAt = performance.now();
      posIndex = i;
      altBase = SEQUENCE[i];
      renderUI();
    };
    seqRow.appendChild(btn);
    return btn;
  });

  const altButtons = ['A', 'T', 'G', 'C'].map((b) => {
    const btn = document.createElement('button');
    btn.className = 'btn';
    btn.type = 'button';
    btn.textContent = b;
    btn.onclick = () => {
      autoTour = false;
      lastInputAt = performance.now();
      altBase = b;
      renderUI();
    };
    altBtnsWrap.appendChild(btn);
    return { base: b, btn };
  });

  function getAspectScale(key) {
    const aspect = camera.aspect || 1;
    if (aspect >= 1.05) return 1.0;
    // Scale camera distance on narrow portrait viewports (e.g. 390px) so helix & chambers stay visible
    const baseFactor = key === 'overview' ? 1.02 : 0.85;
    return Math.min(2.15, Math.max(1.0, baseFactor / aspect));
  }

  function setView(key) {
    viewMode = key;
    const v = VIEWS[key];
    const scale = getAspectScale(key);
    camTargetPos.set(
      v.target[0] + (v.pos[0] - v.target[0]) * scale,
      v.target[1] + (v.pos[1] - v.target[1]) * scale,
      v.target[2] + (v.pos[2] - v.target[2]) * scale
    );
    camTargetLook.set(...v.target);
    camTransition = true;
    renderUI();
  }

  function renderUI() {
    const ev = evaluateVariant(posIndex, altBase);
    tourBadge.className = `badge ${autoTour ? 'tour' : ''}`;
    tourBadge.querySelector('#tour-txt').textContent = autoTour
      ? 'AUTO TOUR · ILLUSTRATIVE'
      : 'INTERACTIVE · ILLUSTRATIVE';

    for (const [k, btn] of Object.entries(viewBtns)) {
      btn.className = `btn ${viewMode === k ? 'active' : ''}`;
    }
    seqButtons.forEach((btn, i) => {
      btn.className = `base-btn ${i === posIndex ? 'selected' : ''}`;
    });
    altButtons.forEach(({ base, btn }) => {
      const isRef = base === ev.ref;
      btn.className = `btn ${altBase === base ? 'active' : ''}`;
      btn.textContent = isRef ? `${base} (Ref)` : base;
    });

    panel.querySelector('#pos-info').textContent = `Pos ${ev.position}: ${ev.ref} → ${ev.alt} (${BASE_NAMES[ev.alt]})`;
    readout.querySelector('#dll-val').textContent = `${ev.deltaLL >= 0 ? '+' : ''}${ev.deltaLL.toFixed(2)}`;
    readout.querySelector('#dll-val').style.color = ev.deltaLL <= -1.5 ? '#e05368' : ev.deltaLL < 0 ? '#c5a059' : '#22d3ee';
    readout.querySelector('#dll-note').textContent = ev.interpretation;
    readout.querySelector('#tr-expr').textContent = ev.tracks.expression.toFixed(2);
    readout.querySelector('#tr-chrom').textContent = ev.tracks.chromatin.toFixed(2);
    readout.querySelector('#tr-tf').textContent = ev.tracks.tfBinding.toFixed(2);
  }

  const pauseTour = () => {
    autoTour = false;
    lastInputAt = performance.now();
    renderUI();
  };
  canvas.addEventListener('pointerdown', pauseTour);
  canvas.addEventListener('wheel', pauseTour, { passive: true });

  function resize() {
    const w = app.clientWidth || window.innerWidth;
    const h = app.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    setView(viewMode);
  }
  window.addEventListener('resize', resize);
  resize();
  renderUI();

  const TOUR_STEPS = [
    { at: 0, view: 'overview', pos: 5, alt: 'A' },
    { at: 4, view: 'cutaway', pos: 5, alt: 'C' },
    { at: 9, view: 'evo2', pos: 2, alt: 'A' },
    { at: 14, view: 'alphagenome', pos: 7, alt: 'G' },
  ];

  function frame(now) {
    requestAnimationFrame(frame);
    const t = now / 1000;

    if (!autoTour && now - lastInputAt > 25000) {
      autoTour = true;
      lastTourStep = -1;
      renderUI();
    }

    if (autoTour) {
      const loopT = t % 19;
      let stepIdx = 0;
      for (let i = 0; i < TOUR_STEPS.length; i++) {
        if (loopT >= TOUR_STEPS[i].at) stepIdx = i;
      }
      if (stepIdx !== lastTourStep) {
        lastTourStep = stepIdx;
        const s = TOUR_STEPS[stepIdx];
        posIndex = s.pos;
        altBase = s.alt;
        setView(s.view);
      }
    }

    const ev = evaluateVariant(posIndex, altBase);
    const { activeY, anchors } = dna.update(ev, viewMode, t);

    if (camTransition) {
      if (viewMode === 'cutaway') {
        camTargetLook.y = activeY * 0.35;
      }
      camera.position.lerp(camTargetPos, 0.08);
      controls.target.lerp(camTargetLook, 0.1);
      if (camera.position.distanceTo(camTargetPos) < 0.08) camTransition = false;
    }

    controls.update();
    renderer.render(scene, camera);
    updateCallouts(anchors, ev);
  }
  requestAnimationFrame(frame);
}

init();
