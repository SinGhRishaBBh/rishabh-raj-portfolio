import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { MULTILINGUAL_EXAMPLES, STAGES } from './model.js';
import { createMediaiScene } from './pipeline3d.js';

const VIEWS = {
  overview: { label: 'Overview', pos: [0.15, 3.2, 17.8], target: [0.15, 0, 0], stage: 'input' },
  input: { label: 'Lab Input', pos: [-5.8, 0.5, 7.2], target: [-5.8, 0, 0], stage: 'input' },
  safety: { label: 'Safety Gate', pos: [-0.8, 1.1, 6.8], target: [-1.9, 0, 0], stage: 'safety' },
  model: { label: 'MedGemma', pos: [2.6, 1.6, 7.0], target: [2.1, 0, 0], stage: 'model' },
  stream: { label: 'SSE Output', pos: [6.1, 0.4, 7.2], target: [6.1, 0, 0], stage: 'stream' },
};

const LANG_KEYS = ['en', 'hi', 'hinglish'];
const INITIAL_STATE = { view: 'overview', langKey: 'en', autoTour: true };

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
    padding: 6px 10px; border: 1px solid rgba(197,160,89,0.35);
    background: rgba(15,16,17,0.88);
    font-family: 'JetBrains Mono', monospace; font-size: 10px;
    letter-spacing: 0.08em; text-transform: uppercase; color: #c5a059;
    cursor: pointer; white-space: nowrap;
  }
  .badge .dot { width: 7px; height: 7px; border-radius: 50%; background: #34d399; flex-shrink: 0; }
  .badge.tour .dot { animation: pulse 1.3s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.2} }

  .views {
    pointer-events: auto; display: flex; align-items: center; flex-wrap: nowrap; gap: 5px;
    overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch;
    max-width: 100%;
  }
  .views::-webkit-scrollbar { display: none; }

  .btn {
    cursor: pointer; flex-shrink: 0; white-space: nowrap;
    border: 1px solid rgba(244,241,234,0.18); background: rgba(15,16,17,0.88);
    color: #a9aeb1; padding: 6px 10px;
    font-family: 'JetBrains Mono', monospace; font-size: 10px;
    letter-spacing: 0.07em; text-transform: uppercase;
  }
  .btn:hover { border-color: rgba(197,160,89,0.6); color: #f4f1ea; }
  .btn.active { border-color: #c5a059; background: rgba(197,160,89,0.18); color: #f4f1ea; }

  .hud-bottom {
    position: absolute; bottom: 12px; left: 12px; right: 12px;
    display: grid; grid-template-columns: minmax(220px, 0.85fr) 1.15fr;
    gap: 10px; align-items: end; pointer-events: none;
  }
  .panel {
    pointer-events: auto;
    border: 1px solid rgba(244,241,234,0.16);
    background: rgba(15,16,17,0.9);
    padding: 11px 13px;
  }
  .label {
    font-family: 'JetBrains Mono', monospace; font-size: 10px;
    letter-spacing: 0.1em; text-transform: uppercase; color: #c5a059;
    margin-bottom: 6px; display: flex; align-items: center; justify-content: space-between; gap: 8px;
  }
  .small { font-size: 12px; line-height: 1.48; color: #f4f1ea; }

  .callouts { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .callout {
    position: absolute; left: 0; top: 0;
    transform: translate(-50%, -100%);
    display: flex; flex-direction: column; align-items: center;
    will-change: transform, opacity;
  }
  .callout-pill {
    background: rgba(15,16,17,0.90);
    border: 1px solid rgba(197,160,89,0.45);
    color: #f4f1ea;
    font-family: 'JetBrains Mono', 'Inter', monospace;
    font-size: 11px; line-height: 1.2; letter-spacing: 0.04em;
    padding: 4px 8px; white-space: nowrap;
  }
  .callout.active .callout-pill {
    border-color: #c5a059;
    background: rgba(24,22,18,0.95);
    box-shadow: 0 0 10px rgba(197,160,89,0.22);
  }
  .callout-stem { width: 1px; height: 18px; background: rgba(197,160,89,0.55); }
  .callout-dot { width: 5px; height: 5px; border-radius: 50%; background: #c5a059; }

  @media (max-width: 640px) {
    .callout-pill { font-size: 9px; padding: 2px 5px; }
    .callout-stem { height: 10px; }
    .callout:nth-child(even) .callout-stem { height: 30px; }
    .callout-dot { width: 4px; height: 4px; }
  }

  @media (max-width: 780px) {
    .hud-top { flex-direction: column; align-items: flex-start; gap: 6px; top: 10px; left: 10px; right: 10px; }
    .views { width: 100%; }
    .btn { padding: 5px 8px; font-size: 9.5px; }
    .badge { padding: 5px 9px; font-size: 9.5px; }
    .hud-bottom { grid-template-columns: 1fr; bottom: 10px; left: 10px; right: 10px; }
    .panel.stage-info { display: none; }
    .panel { padding: 8px 10px; }
    .small { font-size: 11px; line-height: 1.38; }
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
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  camera.position.set(...VIEWS.overview.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;

  scene.add(new THREE.AmbientLight('#f4f1ea', 0.72));
  const key = new THREE.DirectionalLight('#fff5e4', 1.45);
  key.position.set(6, 10, 12);
  scene.add(key);

  const sim = createMediaiScene(scene);

  let viewKey = INITIAL_STATE.view;
  let langKey = INITIAL_STATE.langKey;
  let autoTour = INITIAL_STATE.autoTour;
  let lastInput = performance.now();
  const camPos = new THREE.Vector3(...VIEWS.overview.pos);
  const camTarget = new THREE.Vector3(...VIEWS.overview.target);
  let moving = false;
  let lastIdx = -1;
  let tourOrigin = performance.now();

  const hudTop = document.createElement('div');
  hudTop.className = 'hud-top';

  const badge = document.createElement('button');
  badge.className = 'badge tour';
  badge.type = 'button';
  badge.innerHTML = '<span class="dot"></span><span id="tour-lbl">AUTO TOUR · CONCEPTUAL</span>';
  badge.onclick = () => { autoTour = !autoTour; lastInput = performance.now(); renderUI(); };

  const viewsEl = document.createElement('div');
  viewsEl.className = 'views';
  const viewBtns = {};
  for (const [k, v] of Object.entries(VIEWS)) {
    const b = document.createElement('button');
    b.className = 'btn';
    b.type = 'button';
    b.textContent = v.label;
    b.onclick = () => { autoTour = false; lastInput = performance.now(); setView(k); };
    viewsEl.appendChild(b);
    viewBtns[k] = b;
  }

  const resetBtn = document.createElement('button');
  resetBtn.className = 'btn';
  resetBtn.type = 'button';
  resetBtn.title = 'Reset Camera';
  resetBtn.textContent = '↺';
  resetBtn.onclick = () => resetDemo();
  viewsEl.appendChild(resetBtn);

  hudTop.append(badge, viewsEl);
  app.appendChild(hudTop);

  const hudBottom = document.createElement('div');
  hudBottom.className = 'hud-bottom';

  const stagePanel = document.createElement('div');
  stagePanel.className = 'panel stage-info';
  stagePanel.innerHTML = `
    <div class="label"><span id="st-title"></span></div>
    <div class="small" id="st-note"></div>
  `;

  const langPanel = document.createElement('div');
  langPanel.className = 'panel';
  langPanel.innerHTML = `
    <div class="label"><span>SSE Output</span><div id="lang-btns" style="display:flex;gap:4px;"></div></div>
    <div class="small" id="lang-txt"></div>
  `;

  hudBottom.append(stagePanel, langPanel);
  app.appendChild(hudBottom);

  const CALLOUT_DEFS = [
    { id: 'input', text: '01 · Lab Report Input' },
    { id: 'safety', text: '02 · Safety Gate' },
    { id: 'model', text: '03 · MedGemma 2 E4B' },
    { id: 'stream', text: '04 · Multilingual SSE' },
  ];
  const calloutsLayer = document.createElement('div');
  calloutsLayer.className = 'callouts';
  const calloutEls = CALLOUT_DEFS.map((def) => {
    const el = document.createElement('div');
    el.className = 'callout';
    el.innerHTML = `<div class="callout-pill">${def.text}</div><div class="callout-stem"></div><div class="callout-dot"></div>`;
    calloutsLayer.appendChild(el);
    return { ...def, el, pill: el.querySelector('.callout-pill') };
  });
  app.appendChild(calloutsLayer);

  const langBtns = {};
  const langWrap = langPanel.querySelector('#lang-btns');
  for (const k of LANG_KEYS) {
    const b = document.createElement('button');
    b.className = 'btn';
    b.type = 'button';
    b.textContent = MULTILINGUAL_EXAMPLES[k].label;
    b.onclick = () => { autoTour = false; lastInput = performance.now(); langKey = k; renderUI(); };
    langWrap.appendChild(b);
    langBtns[k] = b;
  }

  function getScaledPos(k) {
    const v = VIEWS[k];
    const aspect = (app.clientWidth || window.innerWidth) / Math.max(1, app.clientHeight || window.innerHeight);
    const zScale = aspect < 0.75 ? 1.85 : aspect < 1.05 ? 1.32 : 1.0;
    return [v.pos[0], v.pos[1], v.pos[2] * zScale];
  }

  function setView(k) {
    viewKey = k;
    const v = VIEWS[k];
    camPos.set(...getScaledPos(k));
    camTarget.set(...v.target);
    moving = true;
    renderUI();
  }

  function resetDemo() {
    moving = false;
    viewKey = INITIAL_STATE.view;
    langKey = INITIAL_STATE.langKey;
    autoTour = INITIAL_STATE.autoTour;
    lastIdx = -1;
    tourOrigin = performance.now();
    lastInput = tourOrigin;
    const pos = getScaledPos(INITIAL_STATE.view);
    camPos.set(...pos);
    camTarget.set(...VIEWS[INITIAL_STATE.view].target);
    camera.position.set(...pos);
    controls.target.set(...VIEWS[INITIAL_STATE.view].target);
    controls.update();
    renderUI();
  }

  function renderUI() {
    badge.className = `badge ${autoTour ? 'tour' : ''}`;
    badge.querySelector('#tour-lbl').textContent = autoTour
      ? 'AUTO TOUR · CONCEPTUAL'
      : 'INTERACTIVE · CONCEPTUAL';
    for (const [k, b] of Object.entries(viewBtns)) b.className = `btn ${viewKey === k ? 'active' : ''}`;
    for (const [k, b] of Object.entries(langBtns)) b.className = `btn ${langKey === k ? 'active' : ''}`;
    const st = STAGES.find((s) => s.id === VIEWS[viewKey].stage) || STAGES[0];
    stagePanel.querySelector('#st-title').textContent = st.label;
    stagePanel.querySelector('#st-note').textContent = st.note;
    langPanel.querySelector('#lang-txt').textContent = MULTILINGUAL_EXAMPLES[langKey].summary;
  }

  const pause = () => { autoTour = false; lastInput = performance.now(); renderUI(); };
  canvas.addEventListener('pointerdown', pause);
  canvas.addEventListener('wheel', pause, { passive: true });

  function resize() {
    const w = app.clientWidth || window.innerWidth;
    const h = app.clientHeight || window.innerHeight;
    const aspect = w / Math.max(1, h);
    camera.aspect = aspect;
    camera.fov = aspect < 0.75 ? 58 : aspect < 1.05 ? 46 : 38;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    setView(viewKey);
  }
  window.addEventListener('resize', resize);
  resize();
  renderUI();

  const TOUR = [
    { at: 0, view: 'overview', lang: 'en' },
    { at: 4, view: 'input', lang: 'en' },
    { at: 8, view: 'safety', lang: 'en' },
    { at: 12, view: 'model', lang: 'hi' },
    { at: 16, view: 'stream', lang: 'hinglish' },
  ];

  const projVec = new THREE.Vector3();
  function updateCallouts(activeStageId) {
    const w = app.clientWidth || window.innerWidth;
    const h = app.clientHeight || window.innerHeight;
    const topRect = hudTop.getBoundingClientRect();
    const botRect = hudBottom.getBoundingClientRect();
    const minY = topRect.bottom + 30;
    const maxY = botRect.top - 8;

    for (const c of calloutEls) {
      projVec.copy(sim.anchors[c.id]).project(camera);
      if (projVec.z > 1) {
        c.el.style.opacity = '0';
        continue;
      }
      const rawX = (projVec.x * 0.5 + 0.5) * w;
      const rawY = (-projVec.y * 0.5 + 0.5) * h;
      if (rawX < -80 || rawX > w + 80) {
        c.el.style.opacity = '0';
        continue;
      }
      const halfW = (c.pill.offsetWidth || 100) / 2 + 6;
      const x = Math.max(halfW, Math.min(w - halfW, rawX));
      const y = Math.max(minY, Math.min(maxY, rawY));
      c.el.style.opacity = '1';
      c.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
      c.el.className = `callout ${c.id === activeStageId ? 'active' : ''}`;
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const t = now / 1000;
    if (!autoTour && now - lastInput > 25000) { autoTour = true; lastIdx = -1; tourOrigin = now; renderUI(); }
    if (autoTour) {
      const lt = ((now - tourOrigin) / 1000) % 20;
      let idx = 0;
      for (let i = 0; i < TOUR.length; i++) if (lt >= TOUR[i].at) idx = i;
      if (idx !== lastIdx) {
        lastIdx = idx;
        langKey = TOUR[idx].lang;
        setView(TOUR[idx].view);
      }
    }
    sim.update(VIEWS[viewKey].stage, LANG_KEYS.indexOf(langKey), t);
    if (moving) {
      camera.position.lerp(camPos, 0.08);
      controls.target.lerp(camTarget, 0.09);
      if (camera.position.distanceTo(camPos) < 0.08) moving = false;
    }
    controls.update();
    renderer.render(scene, camera);
    updateCallouts(VIEWS[viewKey].stage);
  }
  requestAnimationFrame(frame);
}

init();
