import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createInfrascanScene } from './inspection3d.js';
import { COMPONENTS, DEFECT_CLASSES } from './model.js';

const VIEWS = {
  overview: { label: 'Overview', pos: [0.2, 3.6, 15.2], target: [0.1, -0.3, 0], comp: 'input' },
  input: { label: 'Input', pos: [-4.3, 1.4, 6.2], target: [-5.8, -0.1, 0], comp: 'input' },
  processing: { label: 'Processing', pos: [-0.8, 1.6, 6.4], target: [-1.6, -0.1, 0], comp: 'model' },
  analysis: { label: 'Analysis', pos: [3.2, 1.5, 6.2], target: [2.4, -0.1, 0], comp: 'gradcam' },
  output: { label: 'Output', pos: [6.8, 1.5, 6.2], target: [6.0, -0.1, 0], comp: 'report' },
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
    pointer-events: auto; display: inline-flex; align-items: center; gap: 7px;
    padding: 5px 10px; border: 1px solid rgba(197,160,89,0.35);
    background: rgba(15,16,17,0.9); font-family: 'JetBrains Mono', monospace;
    font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase;
    color: #c5a059; cursor: pointer; white-space: nowrap; flex-shrink: 0;
  }
  .badge .dot { width: 6px; height: 6px; border-radius: 50%; background: #e05368; flex-shrink: 0; }
  .badge.tour .dot { animation: pulse 1.3s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.2} }

  .views {
    pointer-events: auto; display: flex; flex-wrap: nowrap; gap: 5px;
    overflow-x: auto; max-width: 100%; scrollbar-width: none; -ms-overflow-style: none;
  }
  .views::-webkit-scrollbar { display: none; }

  .btn {
    cursor: pointer; border: 1px solid rgba(244,241,234,0.18);
    background: rgba(15,16,17,0.88); color: #a9aeb1;
    padding: 5px 9px; font-family: 'JetBrains Mono', monospace;
    font-size: 10px; letter-spacing: 0.06em; text-transform: uppercase;
    white-space: nowrap; flex-shrink: 0; transition: border-color 0.15s, color 0.15s;
  }
  .btn:hover { border-color: rgba(197,160,89,0.6); color: #f4f1ea; }
  .btn.active { border-color: #c5a059; background: rgba(197,160,89,0.18); color: #f4f1ea; }

  .hud-bottom {
    position: absolute; bottom: 12px; left: 12px; right: 12px;
    display: grid; grid-template-columns: 1.25fr 0.95fr; gap: 10px;
    align-items: end; pointer-events: none;
  }
  .panel {
    pointer-events: auto; border: 1px solid rgba(244,241,234,0.16);
    background: rgba(15,16,17,0.9); padding: 10px 12px; min-width: 0;
  }
  .label {
    font-family: 'JetBrains Mono', monospace; font-size: 10px;
    letter-spacing: 0.1em; text-transform: uppercase; color: #c5a059;
    margin-bottom: 6px; display: flex; justify-content: space-between; gap: 8px;
    white-space: nowrap; overflow: hidden;
  }
  .label span:last-child { color: #7a8086; }
  .sub-btns {
    display: flex; flex-wrap: nowrap; gap: 5px; margin-bottom: 7px;
    overflow-x: auto; scrollbar-width: none; -ms-overflow-style: none;
  }
  .sub-btns::-webkit-scrollbar { display: none; }
  .small { font-size: 11px; line-height: 1.45; color: #a9aeb1; }

  .callouts { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .callout-dot {
    position: absolute; width: 6px; height: 6px; border-radius: 50%;
    transform: translate(-50%, -50%);
    box-shadow: 0 0 6px rgba(197,160,89,0.5);
  }
  .callout-stem {
    position: absolute; width: 1px; background: rgba(197,160,89,0.55);
    transform-origin: top center;
  }
  .callout-pill {
    position: absolute; transform: translate(-50%, -50%);
    background: rgba(15,16,17,0.90);
    border: 1px solid rgba(197,160,89,0.45);
    color: #f4f1ea;
    font-family: 'JetBrains Mono', 'Inter', monospace;
    font-size: 11px; letter-spacing: 0.04em;
    padding: 3px 8px; white-space: nowrap;
  }
  .callout-pill.active {
    border-color: #c5a059;
    background: rgba(15,16,17,0.96);
    box-shadow: 0 0 10px rgba(197,160,89,0.22);
  }

  @media (max-width: 640px) {
    .callout-pill { font-size: 9.5px; padding: 2px 6px; }
  }

  @media (max-width: 820px) {
    .hud-top { flex-direction: column; align-items: stretch; gap: 6px; top: 8px; left: 8px; right: 8px; }
    .badge { align-self: flex-start; font-size: 9px; padding: 4px 8px; }
    .hud-bottom { grid-template-columns: 1fr; gap: 6px; bottom: 8px; left: 8px; right: 8px; }
    .panel { padding: 8px 10px; }
    .btn { padding: 4px 8px; font-size: 9.5px; }
    .label { font-size: 9px; margin-bottom: 5px; }
    .sub-btns { margin-bottom: 5px; }
    .small { font-size: 10px; line-height: 1.35; }
    #comp-io { display: none; }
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
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
  camera.position.set(...VIEWS.overview.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = true;

  scene.add(new THREE.AmbientLight('#f4f1ea', 0.72));
  const key = new THREE.DirectionalLight('#fff5e4', 1.45);
  key.position.set(6, 12, 11);
  scene.add(key);
  const rim = new THREE.DirectionalLight('#93c5fd', 0.45);
  rim.position.set(-8, 4, -8);
  scene.add(rim);

  const sim = createInfrascanScene(scene);
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const INITIAL_STATE = { view: 'overview', selectedComp: 'input', defectId: 'crack', autoTour: true };

  let viewKey = INITIAL_STATE.view;
  let selectedComp = INITIAL_STATE.selectedComp;
  let defectId = INITIAL_STATE.defectId;
  let autoTour = INITIAL_STATE.autoTour;
  let lastInput = performance.now();
  const camPos = new THREE.Vector3(...VIEWS.overview.pos);
  const camTarget = new THREE.Vector3(...VIEWS.overview.target);
  let moving = false;
  let clickables = [];
  let lastIdx = -1;

  const hudTop = document.createElement('div');
  hudTop.className = 'hud-top';
  const badge = document.createElement('button');
  badge.className = 'badge tour';
  badge.type = 'button';
  badge.innerHTML = '<span class="dot"></span><span id="tour-lbl">AUTO TOUR · ILLUSTRATIVE</span>';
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
  resetBtn.textContent = 'Reset';
  resetBtn.title = 'Reset Camera';
  resetBtn.onclick = () => resetDemo();
  viewsEl.appendChild(resetBtn);
  hudTop.append(badge, viewsEl);

  const hudBottom = document.createElement('div');
  hudBottom.className = 'hud-bottom';

  const compPanel = document.createElement('div');
  compPanel.className = 'panel';
  compPanel.innerHTML = `
    <div class="label"><span>Pipeline Stage</span><span>Click 3D or Tab</span></div>
    <div class="sub-btns" id="comp-btns"></div>
    <div class="small" id="comp-note"></div>
    <div class="small" id="comp-io" style="margin-top:4px;color:#f4f1ea;"></div>
  `;

  const defectPanel = document.createElement('div');
  defectPanel.className = 'panel defect-panel';
  defectPanel.innerHTML = `
    <div class="label"><span>Defect Subject</span><span>3D Concrete Pier</span></div>
    <div class="sub-btns" id="def-btns"></div>
    <div class="small" id="def-note"></div>
  `;

  hudBottom.append(compPanel, defectPanel);
  const calloutLayer = document.createElement('div');
  calloutLayer.className = 'callouts';
  app.append(calloutLayer, hudTop, hudBottom);

  const compWrap = compPanel.querySelector('#comp-btns');
  const compBtns = {};
  for (const [k, c] of Object.entries(COMPONENTS)) {
    const b = document.createElement('button');
    b.className = 'btn';
    b.type = 'button';
    b.textContent = c.label;
    b.onclick = () => { autoTour = false; lastInput = performance.now(); selectedComp = k; renderUI(); };
    compWrap.appendChild(b);
    compBtns[k] = b;
  }

  const defWrap = defectPanel.querySelector('#def-btns');
  const defBtns = {};
  for (const d of DEFECT_CLASSES) {
    const b = document.createElement('button');
    b.className = 'btn';
    b.type = 'button';
    b.textContent = d.label;
    b.onclick = () => { autoTour = false; lastInput = performance.now(); defectId = d.id; renderUI(); };
    defWrap.appendChild(b);
    defBtns[d.id] = b;
  }

  function getResponsivePos(k) {
    const base = VIEWS[k].pos;
    const aspect = (app.clientWidth || window.innerWidth) / Math.max(1, app.clientHeight || window.innerHeight);
    if (aspect < 0.85) {
      const zoomScale = k === 'overview' ? 1.45 : 1.28;
      return [base[0], base[1] + 0.3, base[2] * zoomScale];
    }
    return base;
  }

  function setView(k) {
    viewKey = k;
    selectedComp = VIEWS[k].comp;
    const p = getResponsivePos(k);
    camPos.set(p[0], p[1], p[2]);
    camTarget.set(...VIEWS[k].target);
    moving = true;
    renderUI();
  }

  function resetDemo() {
    moving = false;
    viewKey = INITIAL_STATE.view;
    selectedComp = INITIAL_STATE.selectedComp;
    defectId = INITIAL_STATE.defectId;
    autoTour = INITIAL_STATE.autoTour;
    lastIdx = -1;
    lastInput = performance.now();
    const p = getResponsivePos(INITIAL_STATE.view);
    camPos.set(p[0], p[1], p[2]);
    camTarget.set(...VIEWS[INITIAL_STATE.view].target);
    camera.position.copy(camPos);
    controls.target.copy(camTarget);
    controls.update();
    renderUI();
  }

  function renderUI() {
    badge.className = `badge ${autoTour ? 'tour' : ''}`;
    badge.querySelector('#tour-lbl').textContent = autoTour
      ? 'AUTO TOUR · ILLUSTRATIVE'
      : 'INTERACTIVE · ILLUSTRATIVE';
    for (const [k, b] of Object.entries(viewBtns)) b.className = `btn ${viewKey === k ? 'active' : ''}`;
    for (const [k, b] of Object.entries(compBtns)) b.className = `btn ${selectedComp === k ? 'active' : ''}`;
    for (const [k, b] of Object.entries(defBtns)) b.className = `btn ${defectId === k ? 'active' : ''}`;

    const c = COMPONENTS[selectedComp];
    compPanel.querySelector('#comp-note').textContent = c.plain;
    compPanel.querySelector('#comp-io').textContent = `In: ${c.input} → Out: ${c.output}`;
    const d = DEFECT_CLASSES.find((x) => x.id === defectId) || DEFECT_CLASSES[0];
    defectPanel.querySelector('#def-note').textContent = d.note;
  }

  let downXY = null;
  canvas.addEventListener('pointerdown', (ev) => {
    autoTour = false;
    lastInput = performance.now();
    downXY = [ev.clientX, ev.clientY];
    renderUI();
  });
  canvas.addEventListener('pointerup', (ev) => {
    if (!downXY) return;
    const dist = Math.hypot(ev.clientX - downXY[0], ev.clientY - downXY[1]);
    downXY = null;
    if (dist > 6) return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickables, false);
    if (hits.length > 0 && hits[0].object.userData?.id) {
      selectedComp = hits[0].object.userData.id;
      renderUI();
    }
  });
  canvas.addEventListener('wheel', () => { autoTour = false; lastInput = performance.now(); renderUI(); }, { passive: true });

  function resize() {
    const w = app.clientWidth || window.innerWidth;
    const h = app.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.fov = w / h < 0.85 ? 50 : 42;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', resize);
  resize();
  setView('overview');
  renderUI();

  const TOUR = [
    { at: 0, view: 'overview' },
    { at: 4, view: 'input' },
    { at: 8, view: 'processing' },
    { at: 12, view: 'analysis' },
    { at: 16, view: 'output' },
  ];

  const calloutEls = new Map();
  const projVec = new THREE.Vector3();

  function updateCallouts(anchors) {
    if (!anchors) return;
    const w = app.clientWidth || window.innerWidth;
    const h = app.clientHeight || window.innerHeight;
    const topRect = hudTop.getBoundingClientRect();
    const botRect = hudBottom.getBoundingClientRect();
    const minY = Math.max(46, topRect.bottom + 18);
    const maxY = Math.min(h - 60, botRect.top - 18);
    const isMobile = w < 640;
    const stemLen = isMobile ? 22 : 34;

    for (const a of anchors) {
      let entry = calloutEls.get(a.id);
      if (!entry) {
        const dot = document.createElement('div');
        dot.className = 'callout-dot';
        dot.style.background = a.color;
        const stem = document.createElement('div');
        stem.className = 'callout-stem';
        const pill = document.createElement('div');
        pill.className = 'callout-pill';
        pill.textContent = a.label;
        calloutLayer.append(stem, dot, pill);
        entry = { dot, stem, pill };
        calloutEls.set(a.id, entry);
      }

      projVec.copy(a.pos).project(camera);
      const visible = projVec.z <= 1 && projVec.z >= -1;
      if (!visible) {
        entry.dot.style.display = 'none';
        entry.stem.style.display = 'none';
        entry.pill.style.display = 'none';
        continue;
      }

      const sx = (projVec.x * 0.5 + 0.5) * w;
      const sy = (-projVec.y * 0.5 + 0.5) * h;

      if (sx < -40 || sx > w + 40 || sy < -40 || sy > h + 40) {
        entry.dot.style.display = 'none';
        entry.stem.style.display = 'none';
        entry.pill.style.display = 'none';
        continue;
      }

      entry.dot.style.display = 'block';
      entry.stem.style.display = 'block';
      entry.pill.style.display = 'block';
      entry.pill.className = `callout-pill ${selectedComp === a.id ? 'active' : ''}`;

      const padX = isMobile ? 64 : 88;
      const stagger = (a.stagger || 0) * (isMobile ? 0.65 : 1);
      const px = Math.max(padX, Math.min(w - padX, sx));
      const py = Math.max(minY, Math.min(maxY, sy - stemLen - stagger));

      entry.dot.style.left = `${sx}px`;
      entry.dot.style.top = `${sy}px`;

      entry.pill.style.left = `${px}px`;
      entry.pill.style.top = `${py}px`;

      const dx = sx - px;
      const dy = sy - py;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dx, dy);
      entry.stem.style.left = `${px}px`;
      entry.stem.style.top = `${py}px`;
      entry.stem.style.height = `${Math.max(0, dist)}px`;
      entry.stem.style.transform = `rotate(${-angle}rad)`;
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const t = now / 1000;
    if (!autoTour && now - lastInput > 25000) { autoTour = true; lastIdx = -1; renderUI(); }
    if (autoTour) {
      const lt = t % 20;
      let idx = 0;
      for (let i = 0; i < TOUR.length; i++) if (lt >= TOUR[i].at) idx = i;
      if (idx !== lastIdx) {
        lastIdx = idx;
        setView(TOUR[idx].view);
      }
    }
    const res = sim.update(selectedComp, defectId, t);
    clickables = res.clickables;

    if (moving) {
      camera.position.lerp(camPos, 0.07);
      controls.target.lerp(camTarget, 0.08);
      if (camera.position.distanceTo(camPos) < 0.08) moving = false;
    }
    controls.update();
    renderer.render(scene, camera);
    updateCallouts(res.anchors);
  }
  requestAnimationFrame(frame);
}

init();
