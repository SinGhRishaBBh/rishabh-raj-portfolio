import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ENSEMBLE_NOTE, HISTORICAL_AQI, ILLUSTRATIVE_FORECAST, LSTM_PARTS, XGB_PARTS } from './model.js';
import { createAirwareScene } from './pipeline3d.js';

const INITIAL_STATE = {
  view: 'overview',
  selectedLstm: 'input',
  selectedXgb: 'root',
  focusKind: 'lstm',
  autoTour: true,
};

const VIEWS = {
  overview: { label: 'Overview', pos: [-0.4, 4.8, 16.2], target: [-0.4, 0, 0] },
  historical: { label: 'Historical', pos: [-6.1, 2.0, 6.2], target: [-6.1, -0.1, 0] },
  lstm: { label: 'LSTM', pos: [-1.5, 0.9, 6.6], target: [-1.5, 0, 1.85] },
  xgboost: { label: 'XGBoost', pos: [-1.5, 0.9, -6.8], target: [-1.5, 0, -1.85] },
  pipeline: { label: 'Pipeline', pos: [4.2, 2.2, 8.8], target: [4.1, 0.05, 0] },
};

const CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body, #app {
    width: 100%; height: 100%; overflow: hidden;
    background: #000000; color: #f4f1ea;
    font-family: 'Inter', system-ui, sans-serif;
  }
  #app { position: fixed; inset: 0; }
  canvas { display: block; width: 100%; height: 100%; cursor: grab; touch-action: none; background: #000000; }
  canvas:active { cursor: grabbing; }

  .hud-top {
    position: absolute; top: 12px; left: 12px; right: 12px;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;
    pointer-events: none; z-index: 10;
  }
  .badge {
    pointer-events: auto; display: inline-flex; align-items: center; gap: 6px;
    padding: 4px 8px; border: 1px solid rgba(197,160,89,0.35);
    background: rgba(0,0,0,0.88); color: #c5a059;
    font-family: 'JetBrains Mono', monospace; font-size: 9.5px; letter-spacing: 0.08em;
    text-transform: uppercase; cursor: pointer; white-space: nowrap; flex-shrink: 0;
  }
  .badge:focus { outline: none; }
  .badge:focus-visible { outline: 1px solid #c5a059; outline-offset: 2px; }
  .badge .dot { width: 6px; height: 6px; border-radius: 50%; background: #22d3ee; flex-shrink: 0; }
  .badge.tour .dot { animation: pulse 1.3s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.2} }

  .views {
    pointer-events: auto; display: flex; flex-wrap: nowrap; gap: 5px;
    overflow-x: auto; max-width: 100%; scrollbar-width: none; -ms-overflow-style: none;
  }
  .views::-webkit-scrollbar { display: none; }

  .btn {
    cursor: pointer; border: 1px solid rgba(244,241,234,0.18);
    background: rgba(0,0,0,0.88); color: #a9aeb1;
    padding: 4px 7px; font-family: 'JetBrains Mono', monospace;
    font-size: 9.5px; letter-spacing: 0.06em; text-transform: uppercase;
    white-space: nowrap; flex-shrink: 0; transition: border-color 0.15s, color 0.15s, background 0.15s;
  }
  .btn:hover { border-color: rgba(197,160,89,0.6); color: #f4f1ea; }
  .btn:focus { outline: none; }
  .btn:focus-visible { outline: 1px solid #c5a059; outline-offset: 1px; }
  .btn.active { border-color: #c5a059; background: rgba(197,160,89,0.18); color: #f4f1ea; }

  .hud-bottom {
    position: absolute; bottom: 12px; left: 12px; right: 12px;
    display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 10px; align-items: end;
    pointer-events: none; z-index: 10;
  }
  .panel {
    pointer-events: auto; border: 1px solid rgba(244,241,234,0.15);
    background: rgba(0,0,0,0.88); padding: 11px 13px; min-width: 0;
  }
  .label {
    font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.1em;
    text-transform: uppercase; color: #c5a059; margin-bottom: 7px;
    display: flex; justify-content: space-between; gap: 8px; flex-wrap: nowrap;
  }
  .label span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sub-btns {
    display: flex; flex-wrap: nowrap; gap: 4px; margin-bottom: 7px;
    overflow-x: auto; scrollbar-width: none; -ms-overflow-style: none;
  }
  .sub-btns::-webkit-scrollbar { display: none; }
  .sub-btns .btn { padding: 4px 8px; font-size: 10px; }
  .small { font-size: 11px; line-height: 1.45; color: #a9aeb1; }
  .val { font-family: 'JetBrains Mono', monospace; font-size: 21px; font-weight: 700; color: #34d399; margin: 1px 0; }

  .callout-svg {
    position: absolute; inset: 0; width: 100%; height: 100%;
    pointer-events: none; z-index: 5;
  }
  .callout-layer {
    position: absolute; inset: 0; pointer-events: none; z-index: 6; overflow: hidden;
  }
  .callout-pill {
    position: absolute; transform: translate(-50%, -50%);
    background: rgba(15,16,17,0.90); border: 1px solid rgba(197,160,89,0.45);
    color: #f4f1ea; font-family: 'Inter', 'JetBrains Mono', monospace;
    font-size: 11px; font-weight: 500; letter-spacing: 0.03em;
    padding: 3px 8px; border-radius: 3px; white-space: nowrap;
    box-shadow: 0 2px 8px rgba(0,0,0,0.65);
  }
  .callout-pill.active {
    border-color: #c5a059; color: #f4f1ea; background: rgba(25,22,16,0.94);
  }
  @media (max-width: 640px) {
    .callout-pill { font-size: 9.5px; padding: 2px 6px; }
    .panel.explorer { display: none; }
    .pred-card { padding: 6px 9px; }
    .pred-card .label { margin-bottom: 2px; font-size: 8.5px; }
    .pred-card .val { font-size: 16px; }
    .pred-card .small { font-size: 9.5px; line-height: 1.25; }
  }

  @media (max-width: 780px) {
    .hud-top { top: 8px; left: 8px; right: 8px; gap: 6px; }
    .badge { padding: 4px 8px; font-size: 9px; }
    .btn { padding: 4px 7px; font-size: 9px; }
    .hud-bottom { bottom: 8px; left: 8px; right: 8px; grid-template-columns: 1fr; gap: 6px; }
    .panel { padding: 8px 10px; }
    .label { margin-bottom: 5px; font-size: 9px; }
    .val { font-size: 18px; }
    .small { font-size: 10px; line-height: 1.35; }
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
  renderer.setClearColor('#000000', 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#000000');
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
  camera.position.set(...VIEWS.overview.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = true;

  scene.add(new THREE.AmbientLight('#f4f1ea', 0.78));
  const key = new THREE.DirectionalLight('#fff5e4', 1.45);
  key.position.set(8, 12, 10);
  scene.add(key);

  const sim = createAirwareScene(scene);
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  let viewKey = INITIAL_STATE.view;
  let selectedLstm = INITIAL_STATE.selectedLstm;
  let selectedXgb = INITIAL_STATE.selectedXgb;
  let focusKind = INITIAL_STATE.focusKind;
  let autoTour = INITIAL_STATE.autoTour;
  let lastInput = performance.now();
  const camPos = new THREE.Vector3(...VIEWS[INITIAL_STATE.view].pos);
  const camTarget = new THREE.Vector3(...VIEWS[INITIAL_STATE.view].target);
  let moving = false;
  let clickables = [];
  let lastIdx = -1;

  const hudTop = document.createElement('div');
  hudTop.className = 'hud-top';
  const badge = document.createElement('button');
  badge.className = 'badge tour';
  badge.type = 'button';
  badge.innerHTML = '<span class="dot"></span><span id="tour-lbl">AUTO TOUR · AQI LAB</span>';
  badge.onclick = () => {
    autoTour = !autoTour;
    lastInput = performance.now();
    badge.blur();
    renderUI();
  };

  const viewsEl = document.createElement('div');
  viewsEl.className = 'views';
  const viewBtns = {};
  for (const [k, v] of Object.entries(VIEWS)) {
    const b = document.createElement('button');
    b.className = 'btn';
    b.type = 'button';
    b.textContent = v.label;
    b.onclick = () => {
      autoTour = false;
      lastInput = performance.now();
      b.blur();
      setView(k);
    };
    viewsEl.appendChild(b);
    viewBtns[k] = b;
  }
  function resetDemo() {
    moving = false;
    viewKey = INITIAL_STATE.view;
    selectedLstm = INITIAL_STATE.selectedLstm;
    selectedXgb = INITIAL_STATE.selectedXgb;
    focusKind = INITIAL_STATE.focusKind;
    autoTour = INITIAL_STATE.autoTour;
    lastIdx = -1;
    lastInput = performance.now();
    const v = VIEWS[INITIAL_STATE.view];
    const aspect = (app.clientWidth || window.innerWidth) / Math.max(1, app.clientHeight || window.innerHeight);
    const zScale = aspect < 0.85 ? 1.38 : aspect < 1.15 ? 1.16 : 1.0;
    camera.position.set(v.pos[0], v.pos[1], v.pos[2] * zScale);
    controls.target.set(...v.target);
    camPos.copy(camera.position);
    camTarget.copy(controls.target);
    controls.update();
    renderUI();
  }

  const resetBtn = document.createElement('button');
  resetBtn.className = 'btn';
  resetBtn.type = 'button';
  resetBtn.textContent = 'Reset';
  resetBtn.onclick = () => {
    resetBtn.blur();
    resetDemo();
  };
  viewsEl.appendChild(resetBtn);

  hudTop.append(badge, viewsEl);
  app.appendChild(hudTop);

  const hudBottom = document.createElement('div');
  hudBottom.className = 'hud-bottom';

  const explorer = document.createElement('div');
  explorer.className = 'panel explorer';
  explorer.innerHTML = `
    <div class="label"><span id="exp-title">LSTM Cell &amp; Gate Inspector</span><span>Click 3D part or button</span></div>
    <div class="sub-btns" id="sub-btns"></div>
    <div class="small" id="exp-note"></div>
  `;

  const predCard = document.createElement('div');
  predCard.className = 'panel pred-card';
  predCard.innerHTML = `
    <div class="label"><span>Illustrative Output</span><span>Not Live Model</span></div>
    <div class="val">AQI ${ILLUSTRATIVE_FORECAST.value}</div>
    <div class="small">Sequence: ${HISTORICAL_AQI.map((d) => d.aqi).join(' → ')} (illustrative)</div>
    <div class="small" style="margin-top:3px;color:#c5a059;">${ILLUSTRATIVE_FORECAST.note}</div>
  `;

  hudBottom.append(explorer, predCard);
  app.appendChild(hudBottom);

  // Projected 2D Engineering Callout Layer
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const calloutSvg = document.createElementNS(SVG_NS, 'svg');
  calloutSvg.setAttribute('class', 'callout-svg');
  app.appendChild(calloutSvg);

  const calloutLayer = document.createElement('div');
  calloutLayer.className = 'callout-layer';
  app.appendChild(calloutLayer);

  const STAGE_CALLOUTS = [
    { key: 'historical', label: 'Historical AQI (98→148)', dx: 0, dy: -26, color: '#22d3ee' },
    { key: 'lstm', label: 'LSTM Cell', dx: 0, dy: -28, color: '#22d3ee' },
    { key: 'xgboost', label: 'XGBoost Trees', dx: 0, dy: -28, color: '#c5a059' },
    { key: 'ensemble', label: 'Ensemble', dx: 0, dy: -26, color: '#f4f1ea' },
    { key: 'forecast', label: 'Forecast (AQI 154)', dx: 0, dy: -28, color: '#34d399' },
  ];

  const LSTM_CALLOUTS = [
    { key: 'forget', label: 'Forget', dx: -18, dy: 28, color: '#e05368' },
    { key: 'input', label: 'Input', dx: 0, dy: 30, color: '#c5a059' },
    { key: 'output', label: 'Output', dx: 18, dy: 28, color: '#34d399' },
    { key: 'cell', label: 'Cell State', dx: 0, dy: -26, color: '#22d3ee' },
    { key: 'hidden', label: 'Hidden State', dx: 0, dy: 24, color: '#f4f1ea' },
  ];

  const calloutPool = {};
  for (const def of [...STAGE_CALLOUTS, ...LSTM_CALLOUTS]) {
    const pill = document.createElement('div');
    pill.className = 'callout-pill';
    pill.textContent = def.label;
    calloutLayer.appendChild(pill);

    const line = document.createElementNS(SVG_NS, 'line');
    line.setAttribute('stroke', 'rgba(197,160,89,0.55)');
    line.setAttribute('stroke-width', '1');
    calloutSvg.appendChild(line);

    const dot = document.createElementNS(SVG_NS, 'circle');
    dot.setAttribute('r', '2.8');
    dot.setAttribute('fill', def.color);
    calloutSvg.appendChild(dot);

    calloutPool[def.key] = { def, pill, line, dot };
  }

  const projVec = new THREE.Vector3();
  function updateCallouts() {
    const w = app.clientWidth || window.innerWidth;
    const h = app.clientHeight || window.innerHeight;
    const topRect = hudTop.getBoundingClientRect();
    const botRect = hudBottom.getBoundingClientRect();
    const minY = Math.max(18, topRect.bottom + 14);
    const maxY = Math.min(h - 18, botRect.top - 14);
    const minX = 48;
    const maxX = w - 48;
    const showLstm = viewKey === 'lstm';

    for (const [key, item] of Object.entries(calloutPool)) {
      const isGate = LSTM_CALLOUTS.some((g) => g.key === key);
      if (isGate && !showLstm) {
        item.pill.style.display = 'none';
        item.line.style.display = 'none';
        item.dot.style.display = 'none';
        continue;
      }
      const anchor = sim.anchors[key];
      if (!anchor) continue;
      projVec.copy(anchor).project(camera);
      if (projVec.z > 1 || projVec.z < -1) {
        item.pill.style.display = 'none';
        item.line.style.display = 'none';
        item.dot.style.display = 'none';
        continue;
      }
      const ax = (projVec.x * 0.5 + 0.5) * w;
      const ay = (-projVec.y * 0.5 + 0.5) * h;

      if (ax < -40 || ax > w + 40 || ay < -40 || ay > h + 40) {
        item.pill.style.display = 'none';
        item.line.style.display = 'none';
        item.dot.style.display = 'none';
        continue;
      }

      const px = Math.max(minX, Math.min(maxX, ax + item.def.dx));
      const py = Math.max(minY, Math.min(maxY, ay + item.def.dy));

      item.pill.style.display = '';
      item.line.style.display = '';
      item.dot.style.display = '';
      item.pill.style.left = `${px.toFixed(1)}px`;
      item.pill.style.top = `${py.toFixed(1)}px`;
      item.pill.classList.toggle('active', isGate && selectedLstm === key);

      const dotY = Math.max(4, Math.min(h - 4, ay));
      const dotX = Math.max(4, Math.min(w - 4, ax));
      item.dot.setAttribute('cx', dotX.toFixed(1));
      item.dot.setAttribute('cy', dotY.toFixed(1));
      item.line.setAttribute('x1', dotX.toFixed(1));
      item.line.setAttribute('y1', dotY.toFixed(1));
      item.line.setAttribute('x2', px.toFixed(1));
      item.line.setAttribute('y2', py.toFixed(1));
    }
  }

  function setView(k) {
    viewKey = k;
    if (k === 'xgboost') focusKind = 'xgb';
    else if (k === 'lstm') focusKind = 'lstm';
    const aspect = (app.clientWidth || window.innerWidth) / Math.max(1, app.clientHeight || window.innerHeight);
    const zScale = aspect < 0.85 ? 1.38 : aspect < 1.15 ? 1.16 : 1.0;
    const v = VIEWS[k];
    camPos.set(v.pos[0], v.pos[1], v.pos[2] * zScale);
    camTarget.set(...v.target);
    moving = true;
    renderUI();
  }

  function renderUI() {
    badge.className = `badge ${autoTour ? 'tour' : ''}`;
    badge.querySelector('#tour-lbl').textContent = autoTour
      ? 'AUTO TOUR · AQI LAB'
      : 'INTERACTIVE · AQI LAB';

    for (const [k, b] of Object.entries(viewBtns)) {
      const isActive = viewKey === k;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }

    const sub = explorer.querySelector('#sub-btns');
    sub.innerHTML = '';
    const dict = focusKind === 'xgb' ? XGB_PARTS : LSTM_PARTS;
    const activeId = focusKind === 'xgb' ? selectedXgb : selectedLstm;
    explorer.querySelector('#exp-title').textContent =
      focusKind === 'xgb' ? 'XGBoost Tree-Plane Inspector' : 'LSTM Cell & Gate Inspector';

    for (const [id, info] of Object.entries(dict)) {
      const b = document.createElement('button');
      b.className = `btn ${activeId === id ? 'active' : ''}`;
      b.type = 'button';
      b.textContent = info.short || info.label;
      b.title = info.label;
      b.setAttribute('aria-pressed', activeId === id ? 'true' : 'false');
      b.onclick = () => {
        autoTour = false;
        lastInput = performance.now();
        b.blur();
        if (focusKind === 'xgb') selectedXgb = id;
        else selectedLstm = id;
        renderUI();
      };
      sub.appendChild(b);
    }

    explorer.querySelector('#exp-note').textContent =
      viewKey === 'pipeline' ? ENSEMBLE_NOTE : dict[activeId].plain;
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
      const { kind, id } = hits[0].object.userData;
      focusKind = kind;
      if (kind === 'xgb') selectedXgb = id;
      else selectedLstm = id;
      renderUI();
    }
  });
  canvas.addEventListener('wheel', () => { autoTour = false; lastInput = performance.now(); renderUI(); }, { passive: true });

  function resize() {
    const w = app.clientWidth || window.innerWidth;
    const h = app.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', resize);
  resize();
  renderUI();

  const TOUR = [
    { at: 0, view: 'overview', kind: 'lstm', lstm: 'input', xgb: 'root' },
    { at: 4, view: 'historical', kind: 'lstm', lstm: 'cell', xgb: 'root' },
    { at: 8, view: 'lstm', kind: 'lstm', lstm: 'forget', xgb: 'root' },
    { at: 12, view: 'xgboost', kind: 'xgb', lstm: 'output', xgb: 'boost' },
    { at: 16, view: 'pipeline', kind: 'lstm', lstm: 'hidden', xgb: 'leaf' },
  ];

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
        focusKind = TOUR[idx].kind;
        selectedLstm = TOUR[idx].lstm;
        selectedXgb = TOUR[idx].xgb;
        setView(TOUR[idx].view);
      }
    }
    const res = sim.update(viewKey, selectedLstm, selectedXgb, focusKind, t);
    clickables = res.clickables;

    if (moving) {
      camera.position.lerp(camPos, 0.07);
      controls.target.lerp(camTarget, 0.08);
      if (camera.position.distanceTo(camPos) < 0.08) moving = false;
    }
    controls.update();
    renderer.render(scene, camera);
    updateCallouts();
  }
  requestAnimationFrame(frame);
}

init();
