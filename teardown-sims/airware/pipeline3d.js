import * as THREE from 'three';
import { HISTORICAL_AQI, ILLUSTRATIVE_FORECAST, LSTM_PARTS, XGB_PARTS } from './model.js';

function makeForecastPanelTexture(aqiValue) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#050608';
  ctx.fillRect(0, 0, 512, 320);

  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 300);

  ctx.fillStyle = 'rgba(52, 211, 153, 0.12)';
  ctx.fillRect(14, 14, 484, 52);

  ctx.fillStyle = '#c5a059';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ILLUSTRATIVE FORECAST', 256, 48);

  ctx.fillStyle = '#34d399';
  ctx.font = '700 84px "JetBrains Mono", monospace';
  ctx.fillText(`AQI ${aqiValue}`, 256, 164);

  ctx.fillStyle = '#a9aeb1';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText('98 → 112 → 126 → 141 → 134 → 148', 256, 224);

  ctx.fillStyle = '#c5a059';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText('SAMPLE OUTPUT · NOT LIVE MODEL', 256, 272);

  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}

function buildRibbonSurface(curve, baselineY, halfWidth, segments = 60) {
  const pts = curve.getPoints(segments);
  const positions = [];
  const colors = [];
  const indices = [];

  const cLow = new THREE.Color('#22d3ee');
  const cHigh = new THREE.Color('#c5a059');

  // Top surface ribbon (z from -halfWidth to +halfWidth) + vertical curtain down to baselineY
  for (let i = 0; i <= segments; i++) {
    const p = pts[i];
    const t = Math.min(1, Math.max(0, (p.y - baselineY) / 2.1));
    const col = cLow.clone().lerp(cHigh, t);

    // 0: back top, 1: front top, 2: front bottom
    positions.push(p.x, p.y, -halfWidth);
    colors.push(col.r, col.g, col.b);

    positions.push(p.x, p.y, halfWidth);
    colors.push(col.r, col.g, col.b);

    positions.push(p.x, baselineY, halfWidth);
    colors.push(col.r * 0.25, col.g * 0.25, col.b * 0.25);

    positions.push(p.x, baselineY, -halfWidth);
    colors.push(col.r * 0.25, col.g * 0.25, col.b * 0.25);
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 4;
    const b = (i + 1) * 4;
    // Top ribbon face
    indices.push(a, a + 1, b);
    indices.push(a + 1, b + 1, b);
    // Front curtain face
    indices.push(a + 1, a + 2, b + 1);
    indices.push(a + 2, b + 2, b + 1);
    // Back curtain face
    indices.push(a + 3, a, b + 3);
    indices.push(a, b, b + 3);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function createAirwareScene(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const clickables = [];

  // ── 0. Subtle Structured Dark Laboratory Base Plane & Grid ─────────────────
  const labBaseY = -1.72;
  const labPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 8.5),
    new THREE.MeshStandardMaterial({
      color: '#050709',
      roughness: 0.92,
      metalness: 0.1,
      transparent: true,
      opacity: 0.85,
    })
  );
  labPlane.rotation.x = -Math.PI / 2;
  labPlane.position.set(-0.5, labBaseY, 0);
  root.add(labPlane);

  const labGrid = new THREE.GridHelper(20, 28, '#1d2b36', '#10171d');
  labGrid.position.set(-0.5, labBaseY + 0.005, 0);
  labGrid.scale.set(1, 1, 0.42);
  labGrid.material.transparent = true;
  labGrid.material.opacity = 0.45;
  root.add(labGrid);

  const labBorder = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(20, 0.02, 8.5)),
    new THREE.LineBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0.14 })
  );
  labBorder.position.set(-0.5, labBaseY, 0);
  root.add(labBorder);

  // ── 1. Historical AQI 3D Time-Series Ribbon/Surface Curve (x = -8.0 to -4.2) ─
  const histGroup = new THREE.Group();
  root.add(histGroup);

  const baselineY = -1.15;
  const histPoints = HISTORICAL_AQI.map((d, i) => {
    const x = -8.0 + i * 0.74;
    const y = baselineY + ((d.aqi - 75) / 85) * 1.95;
    return new THREE.Vector3(x, y, 0);
  });

  const histCurve = new THREE.CatmullRomCurve3(histPoints, false, 'catmullrom', 0.35);

  // Translucent 3D ribbon surface
  const ribbonGeo = buildRibbonSurface(histCurve, baselineY, 0.26, 64);
  const ribbonMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.36,
    roughness: 0.35,
    metalness: 0.15,
    side: THREE.DoubleSide,
  });
  const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
  histGroup.add(ribbonMesh);

  // Glowing top spline tube
  const splineMat = new THREE.MeshStandardMaterial({
    color: '#22d3ee',
    emissive: '#22d3ee',
    emissiveIntensity: 0.45,
    roughness: 0.3,
  });
  const splineMesh = new THREE.Mesh(new THREE.TubeGeometry(histCurve, 64, 0.048, 10, false), splineMat);
  histGroup.add(splineMesh);

  // Baseline rail
  const baseRailMat = new THREE.MeshStandardMaterial({ color: '#3b4248', roughness: 0.6 });
  const baseRail = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.035, 0.64), baseRailMat);
  baseRail.position.set(-6.15, baselineY - 0.02, 0);
  histGroup.add(baseRail);

  const histNodes = HISTORICAL_AQI.map((d, i) => {
    const p = histPoints[i];
    const isElevated = d.aqi > 130;
    const col = isElevated ? '#c5a059' : '#22d3ee';
    const mat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.45,
      roughness: 0.35,
    });
    const node = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), mat);
    node.position.copy(p);
    histGroup.add(node);

    // Drop line to baseline
    const dropH = p.y - baselineY;
    const dropMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35 });
    const dropLine = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, dropH, 6), dropMat);
    dropLine.position.set(p.x, baselineY + dropH / 2, 0);
    histGroup.add(dropLine);

    return { node, mat };
  });

  // ── 2. Meaningful LSTM Cutaway Cell (x = -1.5, z = 1.85) ───────────────────
  const lstmGroup = new THREE.Group();
  lstmGroup.position.set(-1.5, 0, 1.85);
  root.add(lstmGroup);

  // Open cutaway architectural frame (backplane + top/bottom edge rails, front open)
  const frameEdgeMat = new THREE.MeshStandardMaterial({ color: '#2b3a42', roughness: 0.5, metalness: 0.4 });
  const backPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 2.55),
    new THREE.MeshStandardMaterial({ color: '#071318', transparent: true, opacity: 0.55, roughness: 0.7, side: THREE.DoubleSide })
  );
  backPlane.position.z = -0.65;
  lstmGroup.add(backPlane);

  const frameWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(3.6, 2.55, 1.3)),
    new THREE.LineBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0.22 })
  );
  lstmGroup.add(frameWire);

  // Track all meshes/sprites per LSTM component for crisp isolation
  const lstmParts = {
    cell: { mats: [], meshes: [], sprites: [] },
    forget: { mats: [], meshes: [], sprites: [] },
    input: { mats: [], meshes: [], sprites: [] },
    output: { mats: [], meshes: [], sprites: [] },
    hidden: { mats: [], meshes: [], sprites: [] },
  };

  function registerLstm(id, mesh, mat) {
    mesh.userData = { kind: 'lstm', id };
    clickables.push(mesh);
    lstmGroup.add(mesh);
    lstmParts[id].meshes.push(mesh);
    lstmParts[id].mats.push(mat);
  }

  function makeLstmMat(hex, baseEmissive = 0.35) {
    return new THREE.MeshStandardMaterial({
      color: hex,
      emissive: hex,
      emissiveIntensity: baseEmissive,
      roughness: 0.35,
      metalness: 0.2,
      transparent: true,
      opacity: 1,
    });
  }

  // (a) Horizontal Cell State Rail (y = 0.82)
  const cellMat = makeLstmMat(LSTM_PARTS.cell.color, 0.45);
  const cellRail = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 3.25, 16), cellMat);
  cellRail.rotation.z = Math.PI / 2;
  cellRail.position.set(0, 0.82, 0);
  registerLstm('cell', cellRail, cellMat);

  // Flow rings along Cell State rail
  [-1.2, -0.45, 0.45, 1.2].forEach((rx) => {
    const ringMat = makeLstmMat(LSTM_PARTS.cell.color, 0.5);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 20), ringMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(rx, 0.82, 0);
    registerLstm('cell', ring, ringMat);
  });

  // (b) Forget Gate (x = -0.95, distinct shutter/valve + multiply junction on Cell rail)
  const forgetMat = makeLstmMat(LSTM_PARTS.forget.color, 0.4);
  const forgetRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.065, 12, 28), forgetMat);
  forgetRing.position.set(-0.95, 0.04, 0);
  registerLstm('forget', forgetRing, forgetMat);

  const forgetVaneA = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.06), makeLstmMat(LSTM_PARTS.forget.color, 0.45));
  forgetVaneA.position.set(-0.95, 0.04, 0);
  forgetVaneA.rotation.z = Math.PI / 4;
  registerLstm('forget', forgetVaneA, forgetVaneA.material);

  const forgetVaneB = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.06), makeLstmMat(LSTM_PARTS.forget.color, 0.45));
  forgetVaneB.position.set(-0.95, 0.04, 0);
  forgetVaneB.rotation.z = -Math.PI / 4;
  registerLstm('forget', forgetVaneB, forgetVaneB.material);

  const forgetStem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.62, 10), makeLstmMat(LSTM_PARTS.forget.color, 0.35));
  forgetStem.position.set(-0.95, 0.48, 0);
  registerLstm('forget', forgetStem, forgetStem.material);

  const forgetJunc = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), makeLstmMat(LSTM_PARTS.forget.color, 0.55));
  forgetJunc.position.set(-0.95, 0.82, 0);
  registerLstm('forget', forgetJunc, forgetJunc.material);

  // (c) Input Gate (x = 0.0, dual-stage sigmoid ring + tanh candidate core + additive junction)
  const inputRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.065, 12, 28), makeLstmMat(LSTM_PARTS.input.color, 0.4));
  inputRing.position.set(0.0, 0.04, 0);
  registerLstm('input', inputRing, inputRing.material);

  const inputCore = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.16, 6), makeLstmMat(LSTM_PARTS.input.color, 0.5));
  inputCore.rotation.x = Math.PI / 2;
  inputCore.position.set(0.0, 0.04, 0);
  registerLstm('input', inputCore, inputCore.material);

  const inputStem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.62, 10), makeLstmMat(LSTM_PARTS.input.color, 0.35));
  inputStem.position.set(0.0, 0.48, 0);
  registerLstm('input', inputStem, inputStem.material);

  const inputJunc = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), makeLstmMat(LSTM_PARTS.input.color, 0.55));
  inputJunc.position.set(0.0, 0.82, 0);
  registerLstm('input', inputJunc, inputJunc.material);

  // (d) Output Gate (x = 0.95, aperture ring + octahedron filter + tap from Cell rail to Hidden rail)
  const outputRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.065, 12, 28), makeLstmMat(LSTM_PARTS.output.color, 0.4));
  outputRing.position.set(0.95, 0.04, 0);
  registerLstm('output', outputRing, outputRing.material);

  const outputCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), makeLstmMat(LSTM_PARTS.output.color, 0.5));
  outputCore.position.set(0.95, 0.04, 0);
  registerLstm('output', outputCore, outputCore.material);

  const outputTopStem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 10), makeLstmMat(LSTM_PARTS.output.color, 0.35));
  outputTopStem.position.set(0.95, 0.48, 0);
  registerLstm('output', outputTopStem, outputTopStem.material);

  const outputBotStem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 10), makeLstmMat(LSTM_PARTS.output.color, 0.35));
  outputBotStem.position.set(0.95, -0.4, 0);
  registerLstm('output', outputBotStem, outputBotStem.material);

  // (e) Hidden State Rail + Curved 3D Feedback Loop (y = -0.78)
  const hiddenRail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 14), makeLstmMat(LSTM_PARTS.hidden.color, 0.3));
  hiddenRail.rotation.z = Math.PI / 2;
  hiddenRail.position.set(0, -0.78, 0);
  registerLstm('hidden', hiddenRail, hiddenRail.material);

  // Gate feed taps from Hidden State rail up to Forget & Input gates
  [-0.95, 0.0].forEach((gx) => {
    const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.56, 8), makeLstmMat(LSTM_PARTS.hidden.color, 0.25));
    tap.position.set(gx, -0.44, 0);
    registerLstm('hidden', tap, tap.material);
  });

  // Curved 3D Feedback Loop from right output back to left input
  const feedbackCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.38, -0.78, 0),
    new THREE.Vector3(1.62, -1.06, -0.25),
    new THREE.Vector3(0.0, -1.26, -0.38),
    new THREE.Vector3(-1.62, -1.06, -0.25),
    new THREE.Vector3(-1.38, -0.78, 0),
  ]);
  const feedbackTube = new THREE.Mesh(
    new THREE.TubeGeometry(feedbackCurve, 44, 0.042, 10, false),
    makeLstmMat(LSTM_PARTS.hidden.color, 0.35)
  );
  registerLstm('hidden', feedbackTube, feedbackTube.material);

  const feedbackPulseMat = new THREE.MeshBasicMaterial({ color: '#f4f1ea', transparent: true, opacity: 1 });
  const feedbackPulse = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), feedbackPulseMat);
  lstmGroup.add(feedbackPulse);
  lstmParts.hidden.mats.push(feedbackPulseMat);

  // ── 3. XGBoost Multiple Structured Decision-Tree Planes (x = -1.5, z = -1.85) ─
  const xgbGroup = new THREE.Group();
  xgbGroup.position.set(-1.5, 0, -1.85);
  root.add(xgbGroup);

  const xgbParts = {
    root: { mats: [], meshes: [] },
    branch: { mats: [], meshes: [] },
    leaf: { mats: [], meshes: [] },
    boost: { mats: [], meshes: [] },
  };

  function registerXgb(id, mesh, mat, parent = xgbGroup) {
    mesh.userData = { kind: 'xgb', id };
    clickables.push(mesh);
    parent.add(mesh);
    xgbParts[id].meshes.push(mesh);
    xgbParts[id].mats.push(mat);
  }

  function makeXgbMat(hex, baseEmissive = 0.35) {
    return new THREE.MeshStandardMaterial({
      color: hex,
      emissive: hex,
      emissiveIntensity: baseEmissive,
      roughness: 0.4,
      transparent: true,
      opacity: 1,
    });
  }

  // Three structured decision-tree planes staggered cleanly
  const treePlaneConfigs = [
    { label: 'TREE 1', x: -1.12, z: 0.32 },
    { label: 'TREE 2', x: 0.0, z: 0.0 },
    { label: 'TREE 3', x: 1.12, z: -0.32 },
  ];

  treePlaneConfigs.forEach((cfg) => {
    const planeGroup = new THREE.Group();
    planeGroup.position.set(cfg.x, 0, cfg.z);
    xgbGroup.add(planeGroup);

    // Translucent glass plane + crisp border
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(1.05, 1.95),
      new THREE.MeshStandardMaterial({
        color: '#1a150b',
        transparent: true,
        opacity: 0.42,
        roughness: 0.6,
        side: THREE.DoubleSide,
      })
    );
    planeGroup.add(glass);

    const border = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.05, 1.95, 0.02)),
      new THREE.LineBasicMaterial({ color: '#c5a059', transparent: true, opacity: 0.35 })
    );
    planeGroup.add(border);

    // Root Split Node
    const rootNode = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 14), makeXgbMat(XGB_PARTS.root.color, 0.45));
    rootNode.position.set(0, 0.68, 0.04);
    registerXgb('root', rootNode, rootNode.material, planeGroup);

    // Depth-1 internal split nodes & branches
    [-0.24, 0.24].forEach((nx) => {
      const start = new THREE.Vector3(0, 0.68, 0.04);
      const end = new THREE.Vector3(nx, 0.12, 0.04);
      const branch = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.LineCurve3(start, end), 4, 0.024, 8, false),
        makeXgbMat(XGB_PARTS.branch.color, 0.35)
      );
      registerXgb('branch', branch, branch.material, planeGroup);

      const midNode = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), makeXgbMat(XGB_PARTS.branch.color, 0.4));
      midNode.position.copy(end);
      registerXgb('branch', midNode, midNode.material, planeGroup);

      // Depth-2 branches to leaves
      [-0.13, 0.13].forEach((lx) => {
        const leafPos = new THREE.Vector3(nx + lx, -0.52, 0.04);
        const subBranch = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.LineCurve3(end, leafPos), 4, 0.018, 6, false),
          makeXgbMat(XGB_PARTS.branch.color, 0.3)
        );
        registerXgb('branch', subBranch, subBranch.material, planeGroup);

        const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.08), makeXgbMat(XGB_PARTS.leaf.color, 0.45));
        leaf.position.copy(leafPos);
        registerXgb('leaf', leaf, leaf.material, planeGroup);
      });
    });
  });

  // Sequential Boosting connectors between Tree 1 -> Tree 2 -> Tree 3
  for (let i = 0; i < treePlaneConfigs.length - 1; i++) {
    const a = treePlaneConfigs[i];
    const b = treePlaneConfigs[i + 1];
    const boostCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(a.x + 0.35, -0.78, a.z),
      new THREE.Vector3((a.x + b.x) / 2, -1.04, (a.z + b.z) / 2 + 0.18),
      new THREE.Vector3(b.x - 0.35, 0.68, b.z),
    ]);
    const boostTube = new THREE.Mesh(
      new THREE.TubeGeometry(boostCurve, 24, 0.032, 8, false),
      makeXgbMat(XGB_PARTS.boost.color, 0.45)
    );
    registerXgb('boost', boostTube, boostTube.material);
  }

  // ── 4. Neutral Ensemble Convergence (x = 2.6, z = 0) ────────────────────────
  const lstmOutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.2, -0.1, 0),
    new THREE.Vector3(-3.3, 0.04, 1.85),
  ]);
  const xgbInCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-4.2, -0.1, 0),
    new THREE.Vector3(-3.3, 0.0, -1.85),
  ]);
  const lstmConvCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.3, 0.0, 1.85),
    new THREE.Vector3(1.5, 0.0, 1.1),
    new THREE.Vector3(2.6, 0.0, 0),
  ]);
  const xgbConvCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.2, 0.0, -1.85),
    new THREE.Vector3(1.5, 0.0, -1.1),
    new THREE.Vector3(2.6, 0.0, 0),
  ]);
  const outConvCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.6, 0.0, 0),
    new THREE.Vector3(5.2, 0.0, 0),
  ]);

  const conduitDefs = [
    { curve: lstmOutCurve, color: '#22d3ee' },
    { curve: xgbInCurve, color: '#c5a059' },
    { curve: lstmConvCurve, color: '#22d3ee' },
    { curve: xgbConvCurve, color: '#c5a059' },
    { curve: outConvCurve, color: '#34d399' },
  ];
  conduitDefs.forEach((c) => {
    const mat = new THREE.MeshStandardMaterial({ color: c.color, emissive: c.color, emissiveIntensity: 0.25, transparent: true, opacity: 0.65 });
    root.add(new THREE.Mesh(new THREE.TubeGeometry(c.curve, 28, 0.032, 8, false), mat));
  });

  const ensGroup = new THREE.Group();
  ensGroup.position.set(2.6, 0, 0);
  root.add(ensGroup);

  const ensOuterMat = new THREE.MeshStandardMaterial({ color: '#f4f1ea', emissive: '#f4f1ea', emissiveIntensity: 0.3, roughness: 0.35 });
  const ensOuterRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.065, 14, 48), ensOuterMat);
  ensOuterRing.rotation.y = Math.PI / 2;
  ensGroup.add(ensOuterRing);

  const ensInnerMat = new THREE.MeshStandardMaterial({ color: '#c5a059', emissive: '#c5a059', emissiveIntensity: 0.4, roughness: 0.35 });
  const ensInnerRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.05, 12, 36), ensInnerMat);
  ensInnerRing.rotation.y = Math.PI / 2;
  ensGroup.add(ensInnerRing);

  const ensCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.26, 0),
    new THREE.MeshStandardMaterial({ color: '#34d399', emissive: '#34d399', emissiveIntensity: 0.5, roughness: 0.3 })
  );
  ensGroup.add(ensCore);

  // ── 5. Structured 3D Forecast Display (x = 6.2, z = 0) ──────────────────────
  const outGroup = new THREE.Group();
  outGroup.position.set(6.2, 0, 0);
  root.add(outGroup);

  // Display frame & calibrated vertical AQI gauge
  const panelTex = makeForecastPanelTexture(ILLUSTRATIVE_FORECAST.value);
  const panelMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.35, 1.48),
    new THREE.MeshBasicMaterial({ map: panelTex, side: THREE.DoubleSide })
  );
  panelMesh.position.set(0, 0.12, 0);
  outGroup.add(panelMesh);

  // Pedestal base
  const pedMat = new THREE.MeshStandardMaterial({ color: '#1b2024', roughness: 0.5, metalness: 0.4 });
  const pedBase = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.12, 0.65), pedMat);
  pedBase.position.set(0, -0.78, 0);
  outGroup.add(pedBase);

  // Calibrated AQI level bar on side of display (154 / 200 scale)
  const gaugeBg = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 1.42, 0.08),
    new THREE.MeshStandardMaterial({ color: '#161a1d', roughness: 0.6 })
  );
  gaugeBg.position.set(-1.32, 0.12, 0);
  outGroup.add(gaugeBg);

  const fillH = (ILLUSTRATIVE_FORECAST.value / 200) * 1.36;
  const gaugeFill = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, fillH, 0.1),
    new THREE.MeshStandardMaterial({ color: '#34d399', emissive: '#34d399', emissiveIntensity: 0.6 })
  );
  gaugeFill.position.set(-1.32, 0.12 - 1.36 / 2 + fillH / 2, 0);
  outGroup.add(gaugeFill);

  // Signal pulses along main pipeline
  const pulseLstm = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), new THREE.MeshBasicMaterial({ color: '#22d3ee' }));
  const pulseXgb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), new THREE.MeshBasicMaterial({ color: '#c5a059' }));
  const pulseOut = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), new THREE.MeshBasicMaterial({ color: '#34d399' }));
  root.add(pulseLstm, pulseXgb, pulseOut);

  function update(viewKey, selectedLstm, selectedXgb, focusKind, timeSec) {
    const p = (timeSec * 0.28) % 1;
    // Animate pulses along LSTM and XGBoost convergence conduits
    const convT = p;
    pulseLstm.position.copy(lstmConvCurve.getPointAt(convT));
    pulseXgb.position.copy(xgbConvCurve.getPointAt(convT));
    pulseOut.position.copy(outConvCurve.getPointAt(convT));

    // Hidden state feedback loop pulse
    const fbT = (timeSec * 0.38) % 1;
    feedbackPulse.position.copy(feedbackCurve.getPointAt(fbT));

    // Historical nodes
    histNodes.forEach((n, i) => {
      const pulse = viewKey === 'historical' ? 0.65 + Math.sin(timeSec * 3 + i) * 0.18 : 0.35;
      n.mat.emissiveIntensity = pulse;
    });
    splineMat.emissiveIntensity = viewKey === 'historical' ? 0.68 : 0.38;

    // LSTM isolation & highlighting
    const isolateLstm = viewKey === 'lstm' || focusKind === 'lstm';
    for (const [id, part] of Object.entries(lstmParts)) {
      const isSelected = id === selectedLstm;
      const targetOpacity = isolateLstm ? (isSelected ? 1.0 : 0.2) : (isSelected ? 0.95 : 0.55);
      const targetEmissive = isSelected ? 0.95 : (isolateLstm ? 0.08 : 0.25);

      part.mats.forEach((m) => {
        m.opacity = targetOpacity;
        if ('emissiveIntensity' in m) m.emissiveIntensity = targetEmissive;
      });
      part.sprites.forEach((sm) => {
        sm.opacity = isolateLstm ? (isSelected ? 1.0 : 0.25) : 0.9;
      });
    }

    // XGBoost isolation & highlighting
    const isolateXgb = viewKey === 'xgboost' || focusKind === 'xgb';
    for (const [id, part] of Object.entries(xgbParts)) {
      const isSelected = id === selectedXgb;
      const targetOpacity = isolateXgb ? (isSelected ? 1.0 : 0.22) : (isSelected ? 0.95 : 0.58);
      const targetEmissive = isSelected ? 0.95 : (isolateXgb ? 0.08 : 0.28);

      part.mats.forEach((m) => {
        m.opacity = targetOpacity;
        if ('emissiveIntensity' in m) m.emissiveIntensity = targetEmissive;
      });
    }

    ensOuterRing.rotation.x = timeSec * 0.35;
    ensInnerRing.rotation.x = -timeSec * 0.5;
    ensCore.rotation.y = timeSec * 0.7;

    return { clickables };
  }

  const anchors = {
    historical: new THREE.Vector3(-6.15, 0.82, 0),
    lstm: new THREE.Vector3(-1.5, 1.28, 1.85),
    xgboost: new THREE.Vector3(-1.5, 1.12, -1.85),
    ensemble: new THREE.Vector3(2.6, 0.96, 0),
    forecast: new THREE.Vector3(6.2, 0.88, 0),
    forget: new THREE.Vector3(-2.45, 0.04, 1.85),
    input: new THREE.Vector3(-1.5, 0.04, 1.85),
    output: new THREE.Vector3(-0.55, 0.04, 1.85),
    cell: new THREE.Vector3(-1.5, 0.82, 1.85),
    hidden: new THREE.Vector3(-1.5, -1.26, 1.47),
  };

  return { update, anchors };
}
