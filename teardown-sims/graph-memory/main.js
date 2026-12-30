import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createGraphScene } from './graph3d.js';
import { CATEGORY_COLORS, CATEGORY_LABELS, EDGES, getNeighborhood, getNode, NODES } from './model.js';

const VIEWS = {
  overview: { label: 'Overview', pos: [0, 3.2, 13.2], target: [0.4, -0.55, 0] },
  relationships: { label: 'Node Relationships', pos: [1.5, 2.3, 10.2], target: [0.4, -0.45, 0] },
  isolate: { label: 'Isolated Neighborhood', pos: [0.5, 2.2, 8.6], target: [0, -0.2, 0] },
  database: { label: 'Database Representation', pos: [0, 8.5, 10.0], target: [0.8, -0.6, 0] },
};

const LEGEND_ITEMS = [
  { key: 'person', label: 'Person' },
  { key: 'project', label: 'Project' },
  { key: 'database', label: 'Database' },
  { key: 'model', label: 'Model' },
  { key: 'concept', label: 'Concept' },
];

const RESET_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`;

const CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #0f1011; color: #f4f1ea; font-family: 'Inter', system-ui, sans-serif; }
  #app { position: relative; width: 100%; height: 100%; }
  canvas { display: block; width: 100%; height: 100%; cursor: grab; touch-action: none; }
  canvas:active { cursor: grabbing; }
  .labels-layer { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .hud-top { position: absolute; top: 12px; left: 12px; right: 12px; display: flex; align-items: center; justify-content: space-between; gap: 8px; pointer-events: none; z-index: 4; }
  .badge { pointer-events: auto; display: inline-flex; align-items: center; gap: 7px; padding: 6px 10px; border: 1px solid rgba(197,160,89,0.35); background: rgba(15,16,17,0.9); font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: #c5a059; cursor: pointer; white-space: nowrap; flex-shrink: 0; }
  .badge .dot { width: 7px; height: 7px; border-radius: 50%; background: #34d399; }
  .badge.tour .dot { animation: pulse 1.3s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.2} }
  .controls-bar { pointer-events: auto; display: flex; flex-wrap: nowrap; align-items: center; gap: 5px; overflow-x: auto; max-width: 100%; scrollbar-width: none; }
  .controls-bar::-webkit-scrollbar { display: none; }
  .btn { cursor: pointer; border: 1px solid rgba(244,241,234,0.18); background: rgba(15,16,17,0.9); color: #a9aeb1; padding: 6px 9px; font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.06em; text-transform: uppercase; white-space: nowrap; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; }
  .btn:hover { border-color: rgba(197,160,89,0.65); color: #f4f1ea; }
  .btn.active { border-color: #c5a059; background: rgba(197,160,89,0.18); color: #f4f1ea; }
  .btn.icon-btn { padding: 5px 8px; }
  .node-tag { position: absolute; pointer-events: none; transform: translate(-50%, 0); display: flex; flex-direction: column-reverse; align-items: center; }
  .node-tag.above { transform: translate(-50%, -100%); flex-direction: column; }
  .node-pill { padding: 2px 7px; border: 1px solid rgba(197,160,89,0.45); background: rgba(15,16,17,0.92); font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #f4f1ea; white-space: nowrap; display: flex; align-items: center; gap: 5px; border-radius: 3px; }
  .node-pill .swatch { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
  .node-stem { width: 1px; height: 12px; background: rgba(197,160,89,0.5); }
  .node-dot { width: 5px; height: 5px; border-radius: 50%; background: #c5a059; box-shadow: 0 0 0 2px rgba(15,16,17,0.9); }
  .node-tag.selected { z-index: 3; }
  .node-tag.selected .node-pill { border-color: #c5a059; background: rgba(15,16,17,0.96); font-weight: 600; box-shadow: 0 2px 10px rgba(0,0,0,0.55); }
  .node-tag.selected .node-stem { background: #c5a059; }
  .node-tag.secondary .node-pill { opacity: 0.85; border-color: rgba(244,241,234,0.22); }
  .edge-tag { position: absolute; pointer-events: none; transform: translate(-50%, -50%); padding: 2px 6px; border: 1px solid rgba(148,163,184,0.38); background: rgba(15,16,17,0.92); font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.03em; color: #cbd5e1; white-space: nowrap; border-radius: 3px; }
  .edge-tag.connected { border-color: rgba(197,160,89,0.75); color: #f4f1ea; z-index: 2; }
  .hud-bottom-wrap { position: absolute; bottom: 12px; left: 12px; right: 12px; display: flex; flex-direction: column; gap: 8px; pointer-events: none; z-index: 4; }
  .legend { pointer-events: auto; align-self: flex-start; display: inline-flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 5px 10px; border: 1px solid rgba(244,241,234,0.14); background: rgba(15,16,17,0.88); font-family: 'JetBrains Mono', monospace; font-size: 9.5px; letter-spacing: 0.05em; text-transform: uppercase; color: #cbd5e1; }
  .legend-item { display: inline-flex; align-items: center; gap: 5px; }
  .legend-dot { width: 7px; height: 7px; border-radius: 2px; }
  .hud-bottom { display: grid; grid-template-columns: 1fr 1.15fr; gap: 10px; align-items: end; }
  .panel { pointer-events: auto; border: 1px solid rgba(244,241,234,0.16); background: rgba(15,16,17,0.9); padding: 11px 13px; }
  .label { font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; color: #c5a059; margin-bottom: 5px; display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
  .title { font-size: 14px; font-weight: 700; color: #f4f1ea; margin-bottom: 3px; }
  .small { font-size: 12px; line-height: 1.45; color: #a9aeb1; }
  .edges-list { display: flex; flex-direction: column; gap: 4px; max-height: 96px; overflow-y: auto; }
  .edge-row { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; color: #f4f1ea; border-left: 2px solid #c5a059; padding-left: 7px; }
  .edge-row span { color: #22d3ee; }
  @media (max-width: 900px) {
    .hud-top { flex-direction: column; align-items: stretch; gap: 6px; }
    .badge { align-self: flex-start; }
  }
  @media (max-width: 640px) {
    .node-pill { font-size: 9.5px; padding: 2px 5px; }
    .node-stem { height: 9px; }
    .edge-tag { font-size: 9.5px; padding: 1px 5px; }
  }
  @media (max-width: 780px) {
    .hud-top { top: 8px; left: 8px; right: 8px; }
    .hud-bottom-wrap { bottom: 8px; left: 8px; right: 8px; gap: 4px; }
    .hud-bottom { grid-template-columns: 1fr; gap: 0; }
    .panel { padding: 7px 9px; }
    .panel.rel-panel { display: none; }
    .panel .label-hint { display: none; }
    .title { font-size: 13px; margin-bottom: 2px; }
    .small { font-size: 11px; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .legend { gap: 6px; padding: 3px 7px; font-size: 8px; }
    .legend-dot { width: 6px; height: 6px; }
    .btn { padding: 5px 7px; font-size: 9px; }
  }
`;

function init() {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const app = document.getElementById('app');
  const canvas = document.createElement('canvas');
  app.appendChild(canvas);

  const labelsLayer = document.createElement('div');
  labelsLayer.className = 'labels-layer';
  app.appendChild(labelsLayer);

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
  controls.minDistance = 4;
  controls.maxDistance = 24;

  scene.add(new THREE.AmbientLight('#f4f1ea', 0.78));
  const key = new THREE.DirectionalLight('#fff5e4', 1.45);
  key.position.set(8, 12, 10);
  scene.add(key);

  const graph = createGraphScene(scene);
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const INITIAL_STATE = { view: 'overview', selectedId: 'graph-memory', expanded: true, autoTour: true };
  let selectedId = INITIAL_STATE.selectedId;
  let viewKey = INITIAL_STATE.view;
  let expanded = INITIAL_STATE.expanded;
  let autoTour = INITIAL_STATE.autoTour;
  let lastInput = performance.now();
  const camPos = new THREE.Vector3(...VIEWS.overview.pos);
  const camTarget = new THREE.Vector3(...VIEWS.overview.target);
  let moving = false;
  let clickable = [];
  let lastIdx = -1;

  // Persistent node & edge label pools
  const nodeTagMap = new Map();
  for (const n of NODES) {
    const el = document.createElement('div');
    el.className = 'node-tag above';
    el.innerHTML = `<div class="node-pill"><span class="swatch" style="background:${CATEGORY_COLORS[n.category]}"></span><span>${n.label}</span></div><div class="node-stem"></div><div class="node-dot" style="background:${CATEGORY_COLORS[n.category]}"></div>`;
    labelsLayer.appendChild(el);
    nodeTagMap.set(n.id, el);
  }

  const edgeTagMap = new Map();
  for (const e of EDGES) {
    const keyId = `${e.from}->${e.to}`;
    const el = document.createElement('div');
    el.className = 'edge-tag';
    el.textContent = e.type;
    labelsLayer.appendChild(el);
    edgeTagMap.set(keyId, el);
  }

  // Top HUD
  const hudTop = document.createElement('div');
  hudTop.className = 'hud-top';

  const tourBtn = document.createElement('button');
  tourBtn.className = 'badge tour';
  tourBtn.type = 'button';
  tourBtn.innerHTML = '<span class="dot"></span><span id="tour-lbl">AUTO TOUR · ILLUSTRATIVE GRAPH</span>';
  tourBtn.onclick = () => { autoTour = !autoTour; lastInput = performance.now(); renderUI(); };

  const controlsBar = document.createElement('div');
  controlsBar.className = 'controls-bar';

  const viewBtns = {};
  for (const [k, v] of Object.entries(VIEWS)) {
    const b = document.createElement('button');
    b.className = 'btn';
    b.type = 'button';
    b.textContent = v.label;
    b.onclick = () => { autoTour = false; lastInput = performance.now(); setView(k); };
    controlsBar.appendChild(b);
    viewBtns[k] = b;
  }

  const expandBtn = document.createElement('button');
  expandBtn.className = 'btn active';
  expandBtn.type = 'button';
  expandBtn.onclick = () => {
    autoTour = false;
    lastInput = performance.now();
    expanded = !expanded;
    if (!expanded && getNode(selectedId).branch) selectedId = 'graph-memory';
    renderUI();
  };

  const resetBtn = document.createElement('button');
  resetBtn.className = 'btn icon-btn';
  resetBtn.type = 'button';
  resetBtn.title = 'Reset Camera';
  resetBtn.setAttribute('aria-label', 'Reset Camera');
  resetBtn.innerHTML = RESET_ICON_SVG;
  resetBtn.onclick = resetDemo;

  controlsBar.append(expandBtn, resetBtn);
  hudTop.append(tourBtn, controlsBar);
  app.appendChild(hudTop);

  // Bottom HUD + persistent node-type legend
  const hudBottomWrap = document.createElement('div');
  hudBottomWrap.className = 'hud-bottom-wrap';

  const legend = document.createElement('div');
  legend.className = 'legend';
  legend.innerHTML = LEGEND_ITEMS.map(
    (item) => `<span class="legend-item"><span class="legend-dot" style="background:${CATEGORY_COLORS[item.key]}"></span>${item.label}</span>`
  ).join('');

  const hudBottom = document.createElement('div');
  hudBottom.className = 'hud-bottom';

  const nodePanel = document.createElement('div');
  nodePanel.className = 'panel';
  nodePanel.innerHTML = `
    <div class="label"><span id="node-cat"></span><span class="label-hint">Click any 3D node · Illustrative</span></div>
    <div class="title" id="node-title"></div>
    <div class="small" id="node-summary"></div>
  `;

  const relPanel = document.createElement('div');
  relPanel.className = 'panel rel-panel';
  relPanel.innerHTML = `
    <div class="label"><span id="rel-hdr">Connected Relationships</span><span>Experimental · Not Live KuzuDB</span></div>
    <div class="edges-list" id="edges-list"></div>
  `;

  hudBottom.append(nodePanel, relPanel);
  hudBottomWrap.append(legend, hudBottom);
  app.appendChild(hudBottomWrap);

  function resetDemo() {
    moving = false;
    viewKey = INITIAL_STATE.view;
    selectedId = INITIAL_STATE.selectedId;
    expanded = INITIAL_STATE.expanded;
    autoTour = INITIAL_STATE.autoTour;
    lastIdx = -1;
    lastInput = performance.now();
    const isNarrow = (app.clientWidth || window.innerWidth) < 780;
    const zBoost = isNarrow ? 1.32 : 1;
    const v = VIEWS[INITIAL_STATE.view];
    camera.position.set(v.pos[0], v.pos[1], v.pos[2] * zBoost);
    controls.target.set(v.target[0], v.target[1] - (isNarrow ? 0.35 : 0), v.target[2]);
    camPos.copy(camera.position);
    camTarget.copy(controls.target);
    controls.update();
    graph.resetRotations();
    renderUI();
  }

  function setView(k) {
    viewKey = k;
    const isNarrow = (app.clientWidth || window.innerWidth) < 780;
    const zBoost = isNarrow ? 1.32 : 1;
    camPos.set(VIEWS[k].pos[0], VIEWS[k].pos[1], VIEWS[k].pos[2] * zBoost);
    camTarget.set(VIEWS[k].target[0], VIEWS[k].target[1] - (isNarrow ? 0.35 : 0), VIEWS[k].target[2]);
    if (k === 'isolate') {
      const n = getNode(selectedId);
      camTarget.set(n.pos[0], n.pos[1] - (isNarrow ? 0.25 : 0), n.pos[2]);
    }
    moving = true;
    renderUI();
  }

  function renderUI() {
    const node = getNode(selectedId);
    const { connectedEdges } = getNeighborhood(selectedId, expanded);

    tourBtn.className = `badge ${autoTour ? 'tour' : ''}`;
    tourBtn.querySelector('#tour-lbl').textContent = autoTour
      ? 'AUTO TOUR · ILLUSTRATIVE GRAPH'
      : 'INTERACTIVE · ILLUSTRATIVE GRAPH';

    for (const [k, b] of Object.entries(viewBtns)) b.className = `btn ${viewKey === k ? 'active' : ''}`;
    expandBtn.textContent = expanded ? 'Collapse Branches' : 'Expand Branches';
    expandBtn.className = `btn ${expanded ? 'active' : ''}`;

    nodePanel.querySelector('#node-cat').textContent = CATEGORY_LABELS[node.category] || 'Entity';
    nodePanel.querySelector('#node-cat').style.color = CATEGORY_COLORS[node.category];
    nodePanel.querySelector('#node-title').textContent = node.label;
    nodePanel.querySelector('#node-summary').textContent = node.summary;

    const listEl = relPanel.querySelector('#edges-list');
    relPanel.querySelector('#rel-hdr').textContent =
      viewKey === 'database' ? 'Conceptual KuzuDB Edge Rows' : 'Connected Relationships';
    listEl.innerHTML = connectedEdges
      .map((e) => `<div class="edge-row">${getNode(e.from).label} <span>→ ${e.type} →</span> ${getNode(e.to).label}</div>`)
      .join('');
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
    const hits = raycaster.intersectObjects(clickable, false);
    if (hits.length > 0 && hits[0].object.userData?.nodeId) {
      selectedId = hits[0].object.userData.nodeId;
      if (viewKey === 'isolate') setView('isolate');
      else renderUI();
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
    { at: 0, node: 'graph-memory', view: 'overview' },
    { at: 4, node: 'kuzudb', view: 'relationships' },
    { at: 8, node: 'lfm2', view: 'isolate' },
    { at: 12, node: 'rishabh', view: 'database' },
  ];

  function projectToScreen(vec3, w, h) {
    const p = vec3.clone().project(camera);
    return {
      x: (p.x * 0.5 + 0.5) * w,
      y: (-p.y * 0.5 + 0.5) * h,
      visible: p.z > -1 && p.z < 1,
    };
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const t = now / 1000;

    if (!autoTour && now - lastInput > 25000) { autoTour = true; lastIdx = -1; renderUI(); }
    if (autoTour) {
      const lt = t % 16;
      let idx = 0;
      for (let i = 0; i < TOUR.length; i++) if (lt >= TOUR[i].at) idx = i;
      if (idx !== lastIdx) {
        lastIdx = idx;
        selectedId = TOUR[idx].node;
        setView(TOUR[idx].view);
      }
    }

    const res = graph.update(selectedId, viewKey, expanded, t);
    clickable = res.clickableMeshes;

    const w = app.clientWidth || window.innerWidth;
    const h = app.clientHeight || window.innerHeight;
    const topRect = hudTop.getBoundingClientRect();
    const botRect = hudBottomWrap.getBoundingClientRect();
    const minY = Math.max(46, topRect.bottom + 14);
    const maxY = Math.min(h - 46, botRect.top - 14);
    const minX = 52;
    const maxX = w - 52;
    const clamp = (val, lo, hi) => (lo <= hi ? Math.min(Math.max(val, lo), hi) : (lo + hi) * 0.5);

    // Update persistent entity labels with stem + HUD clamping
    const activeNodeIds = new Set();
    const placedNodes = [];
    for (const info of res.nodeScreenInfo) {
      const showLabel = !info.data.branch || info.isSelected || info.isNeighbor;
      if (!showLabel || info.dimmed) continue;
      const pt = projectToScreen(info.pos, w, h);
      if (!pt.visible) continue;
      const el = nodeTagMap.get(info.id);
      if (!el) continue;
      const below = info.id === 'lfm2' || info.id === 'local-ai';
      const cx = clamp(pt.x, minX, maxX);
      const cy = clamp(pt.y, below ? minY : minY + 28, below ? maxY - 28 : maxY);
      activeNodeIds.add(info.id);
      placedNodes.push({ x: cx, y: below ? cy + 20 : cy - 20 });
      el.style.display = 'flex';
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.className = `node-tag ${below ? 'below' : 'above'}${info.isSelected ? ' selected' : info.data.branch ? ' secondary' : ''}`;
    }
    for (const [id, el] of nodeTagMap.entries()) {
      if (!activeNodeIds.has(id)) el.style.display = 'none';
    }

    // Update readable relationship labels (clamped away from HUD & nudged clear of node pills)
    const activeEdgeKeys = new Set();
    for (const info of res.edgeScreenInfo) {
      if (info.dimmed) continue;
      const pt = projectToScreen(info.mid, w, h);
      if (!pt.visible) continue;
      const keyId = `${info.edge.from}->${info.edge.to}`;
      const el = edgeTagMap.get(keyId);
      if (!el) continue;
      let cx = clamp(pt.x, minX, maxX);
      let cy = clamp(pt.y, minY + 8, maxY - 8);
      for (const np of placedNodes) {
        if (Math.abs(cx - np.x) < 64 && Math.abs(cy - np.y) < 24) {
          cy = clamp(cy + (cy >= np.y ? 20 : -20), minY + 8, maxY - 8);
        }
      }
      activeEdgeKeys.add(keyId);
      el.style.display = 'block';
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.className = `edge-tag${info.isConnected ? ' connected' : ''}`;
    }
    for (const [keyId, el] of edgeTagMap.entries()) {
      if (!activeEdgeKeys.has(keyId)) el.style.display = 'none';
    }

    if (moving) {
      camera.position.lerp(camPos, 0.07);
      controls.target.lerp(camTarget, 0.08);
      if (camera.position.distanceTo(camPos) < 0.08) moving = false;
    }

    controls.update();
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
}

init();
