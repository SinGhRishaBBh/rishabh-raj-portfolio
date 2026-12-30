import * as THREE from 'three';
import { BASE_COLORS, COMPLEMENT, SEQUENCE } from './model.js';

/**
 * Creates a crisp, high-DPI canvas-textured 3D label plane.
 */
function createLabelPlane(width, height, canvasW, canvasH, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d');

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 4;

  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);

  let lastKey = null;
  function update(state, force = false) {
    const key = drawFn(ctx, canvasW, canvasH, state, lastKey, force);
    if (key !== lastKey || force) {
      lastKey = key;
      texture.needsUpdate = true;
    }
  }

  return { mesh, update };
}

/**
 * Builds a bounded 3D chamber frame (12 structural edge struts + optional translucent glass panels).
 */
function createChamberFrame(w, h, d, frameColor, accentColor) {
  const group = new THREE.Group();
  const hw = w / 2;
  const hh = h / 2;
  const hd = d / 2;
  const t = 0.065;

  const frameMat = new THREE.MeshStandardMaterial({
    color: frameColor,
    roughness: 0.45,
    metalness: 0.55,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 0.3,
    roughness: 0.4,
    metalness: 0.4,
  });

  // 4 vertical corner posts
  const vGeo = new THREE.BoxGeometry(t, h, t);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(vGeo, frameMat);
      post.position.set(sx * hw, 0, sz * hd);
      group.add(post);
    }
  }

  // 4 horizontal X rails (top & bottom, front & back)
  const xGeo = new THREE.BoxGeometry(w + t, t, t);
  for (const sy of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rail = new THREE.Mesh(xGeo, sy === 1 && sz === 1 ? accentMat : frameMat);
      rail.position.set(0, sy * hh, sz * hd);
      group.add(rail);
    }
  }

  // 4 horizontal Z rails (top & bottom, left & right)
  const zGeo = new THREE.BoxGeometry(t, t, d + t);
  for (const sy of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const rail = new THREE.Mesh(zGeo, frameMat);
      rail.position.set(sx * hw, sy * hh, 0);
      group.add(rail);
    }
  }

  // Subtle translucent glass enclosure panels (faded in Cutaway mode)
  const glassMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    transparent: true,
    opacity: 0.045,
    roughness: 0.2,
    metalness: 0.1,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), glassMat);
  backGlass.position.set(0, 0, -hd);
  const leftGlass = new THREE.Mesh(new THREE.PlaneGeometry(d - 0.1, h - 0.1), glassMat);
  leftGlass.rotation.y = Math.PI / 2;
  leftGlass.position.set(-hw, 0, 0);
  const rightGlass = new THREE.Mesh(new THREE.PlaneGeometry(d - 0.1, h - 0.1), glassMat);
  rightGlass.rotation.y = Math.PI / 2;
  rightGlass.position.set(hw, 0, 0);

  group.add(backGlass, leftGlass, rightGlass);

  return { group, glassMat };
}

/**
 * Builds the Evo2 + AlphaGenome 3D Workstation:
 * - Shared structured base
 * - Chamber A (Evo2): DNA double helix, Ref/Alt highlighting, context window, directional signal -> ΔLL scoring
 * - Chamber B (AlphaGenome): Three clearly labelled parallel output tracks (Expression, Chromatin, TF Binding)
 * - Visual connection from selected nucleotide position to both chambers
 */
export function createEvo2Scene(scene) {
  const root = new THREE.Group();
  scene.add(root);

  // ── 1. Shared Structured Workstation Base ──────────────────────────────────
  const baseGroup = new THREE.Group();
  baseGroup.position.set(0, -4.15, 0);
  root.add(baseGroup);

  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(16.2, 0.42, 7.6),
    new THREE.MeshStandardMaterial({ color: '#15181c', roughness: 0.65, metalness: 0.35 })
  );
  baseGroup.add(plinth);

  // Precision perimeter trim rail
  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(16.36, 0.12, 7.76),
    new THREE.MeshStandardMaterial({ color: '#2b313a', roughness: 0.45, metalness: 0.55 })
  );
  trim.position.y = -0.15;
  baseGroup.add(trim);

  // Subtle calibration grid lines on top of base
  const gridHelper = new THREE.GridHelper(15.6, 26, '#2a323d', '#1c2128');
  gridHelper.position.y = 0.215;
  gridHelper.scale.set(1, 1, 0.46);
  baseGroup.add(gridHelper);

  // ── 2. Chamber A (Evo2) ────────────────────────────────────────────────────
  // Spans x: [-7.5, +0.3], center x = -3.6, width = 7.8, height = 7.8, depth = 6.6
  const CHAMBER_A_X = -3.6;
  const CHAMBER_Y = 0.0;
  const chamberAFrame = createChamberFrame(7.8, 7.8, 6.6, '#252c35', '#22d3ee');
  chamberAFrame.group.position.set(CHAMBER_A_X, CHAMBER_Y, 0);
  root.add(chamberAFrame.group);

  const chamberALabel = createLabelPlane(4.8, 0.72, 640, 96, (ctx, w, h, _st, lastKey) => {
    if (lastKey === 'static') return 'static';
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0f1216';
    ctx.fillRect(2, 2, w - 4, h - 4);
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.fillStyle = '#22d3ee';
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText('CHAMBER A · EVO2', 24, 42);
    ctx.fillStyle = '#a9aeb1';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText('SEQUENCE LIKELIHOOD & ΔLL SCORING', 24, 74);
    return 'static';
  });
  chamberALabel.mesh.position.set(CHAMBER_A_X, 4.35, 0.2);
  chamberALabel.update(null, true);
  root.add(chamberALabel.mesh);

  // ── 2a. DNA Double Helix inside Chamber A ──────────────────────────────────
  const HELIX_X = -5.1;
  const helixGroup = new THREE.Group();
  helixGroup.position.set(HELIX_X, 0.0, 0);
  root.add(helixGroup);

  const RADIUS = 1.28;
  const RISE = 0.56;
  const TWIST = 0.56;
  const N = SEQUENCE.length;
  const Y_OFFSET = -((N - 1) * RISE) / 2;

  const strandPtsA = [];
  const strandPtsB = [];
  const pairNodes = [];

  const sphereGeo = new THREE.SphereGeometry(0.135, 16, 16);
  const sugarGeo = new THREE.BoxGeometry(0.16, 0.11, 0.16);
  const purineGeo = new THREE.CylinderGeometry(0.088, 0.088, RADIUS * 0.96, 14);
  purineGeo.rotateZ(Math.PI / 2);
  const purineRingGeo = new THREE.CylinderGeometry(0.115, 0.115, RADIUS * 0.36, 14);
  purineRingGeo.rotateZ(Math.PI / 2);
  const pyrimidineGeo = new THREE.CylinderGeometry(0.082, 0.082, RADIUS * 0.66, 14);
  pyrimidineGeo.rotateZ(Math.PI / 2);

  const PURINES = new Set(['A', 'G']);

  const backboneMatA = new THREE.MeshStandardMaterial({ color: '#c5a059', roughness: 0.5, metalness: 0.32 });
  const backboneMatB = new THREE.MeshStandardMaterial({ color: '#8e969c', roughness: 0.52, metalness: 0.28 });

  for (let i = 0; i < N; i++) {
    const angle = i * TWIST;
    const y = Y_OFFSET + i * RISE;
    const xA = Math.cos(angle) * RADIUS;
    const zA = Math.sin(angle) * RADIUS;
    const xB = -xA;
    const zB = -zA;

    strandPtsA.push(new THREE.Vector3(xA, y, zA));
    strandPtsB.push(new THREE.Vector3(xB, y, zB));

    const pairGroup = new THREE.Group();
    pairGroup.position.set(0, y, 0);
    pairGroup.rotation.y = -angle;
    helixGroup.add(pairGroup);

    const refBase = SEQUENCE[i];
    const compBase = COMPLEMENT[refBase];
    const isRefPurine = PURINES.has(refBase);

    const matA = new THREE.MeshStandardMaterial({
      color: BASE_COLORS[refBase],
      emissive: BASE_COLORS[refBase],
      emissiveIntensity: 0.16,
      roughness: 0.48,
      metalness: 0.18,
      transparent: true,
      opacity: 1,
    });
    const matB = new THREE.MeshStandardMaterial({
      color: BASE_COLORS[compBase],
      emissive: BASE_COLORS[compBase],
      emissiveIntensity: 0.12,
      roughness: 0.48,
      metalness: 0.18,
      transparent: true,
      opacity: 1,
    });

    const nodeA = new THREE.Mesh(sphereGeo, backboneMatA);
    nodeA.position.set(RADIUS, 0, 0);
    const nodeB = new THREE.Mesh(sphereGeo, backboneMatB);
    nodeB.position.set(-RADIUS, 0, 0);

    // Sugar-phosphate connector knuckles
    const sugarA = new THREE.Mesh(sugarGeo, backboneMatA);
    sugarA.position.set(RADIUS - 0.16, 0, 0);
    const sugarB = new THREE.Mesh(sugarGeo, backboneMatB);
    sugarB.position.set(-RADIUS + 0.16, 0, 0);

    const halfA = new THREE.Mesh(isRefPurine ? purineGeo : pyrimidineGeo, matA);
    const baseXA = isRefPurine ? RADIUS * 0.46 : RADIUS * 0.59;
    halfA.position.set(baseXA, 0, 0);
    if (isRefPurine) {
      const collarA = new THREE.Mesh(purineRingGeo, matA);
      collarA.position.set(0.18, 0, 0);
      halfA.add(collarA);
    }

    const halfB = new THREE.Mesh(isRefPurine ? pyrimidineGeo : purineGeo, matB);
    const baseXB = isRefPurine ? -RADIUS * 0.59 : -RADIUS * 0.46;
    halfB.position.set(baseXB, 0, 0);
    if (!isRefPurine) {
      const collarB = new THREE.Mesh(purineRingGeo, matB);
      collarB.position.set(-0.18, 0, 0);
      halfB.add(collarB);
    }

    // Hydrogen bond indicator positioned at the purine-pyrimidine junction
    const bondMat = new THREE.MeshStandardMaterial({
      color: '#f4f1ea',
      emissive: '#f4f1ea',
      emissiveIntensity: 0.22,
      roughness: 0.4,
    });
    const bond = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 12), bondMat);
    const bondX = isRefPurine ? -0.14 : 0.14;
    bond.position.set(bondX, 0, 0);

    // Ref allele ghost marker (visible when mutated so Ref vs Alt is clear)
    const refMarkerMat = new THREE.MeshStandardMaterial({
      color: BASE_COLORS[refBase],
      emissive: BASE_COLORS[refBase],
      emissiveIntensity: 0.28,
      transparent: true,
      opacity: 0,
    });
    const refMarker = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), refMarkerMat);
    refMarker.position.set(RADIUS * 0.65, 0.18, 0);
    refMarker.visible = false;

    pairGroup.add(nodeA, nodeB, sugarA, sugarB, halfA, halfB, bond, refMarker);
    pairNodes.push({
      index: i,
      group: pairGroup,
      baseY: y,
      baseXA,
      baseXB,
      halfA,
      halfB,
      matA,
      matB,
      bond,
      bondMat,
      refMarker,
      refMarkerMat,
    });
  }

  const tubeGeoA = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strandPtsA), 96, 0.075, 10, false);
  const tubeGeoB = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strandPtsB), 96, 0.075, 10, false);
  helixGroup.add(new THREE.Mesh(tubeGeoA, backboneMatA));
  helixGroup.add(new THREE.Mesh(tubeGeoB, backboneMatB));

  // ── 2b. Sequence Context Window Bracket & Selected Allele Tag ──────────────
  const contextGroup = new THREE.Group();
  contextGroup.position.set(HELIX_X, 0, 0);
  root.add(contextGroup);

  const bracketMat = new THREE.MeshStandardMaterial({
    color: '#22d3ee',
    emissive: '#22d3ee',
    emissiveIntensity: 0.55,
    roughness: 0.35,
  });
  const winH = RISE * 5.0; // ±2.5 bp context window
  const bracketSpine = new THREE.Mesh(new THREE.BoxGeometry(0.06, winH, 0.06), bracketMat);
  bracketSpine.position.set(-1.85, 0, 0);
  const bracketTop = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.06), bracketMat);
  bracketTop.position.set(-1.65, winH / 2, 0);
  const bracketBot = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.06), bracketMat);
  bracketBot.position.set(-1.65, -winH / 2, 0);

  // Selection clamp right on the active nucleotide
  const clampLeft = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.24), bracketMat);
  clampLeft.position.set(-1.55, 0, 0);
  contextGroup.add(bracketSpine, bracketTop, bracketBot, clampLeft);

  // ── 2c. Evo2 Likelihood Scoring & ΔLL Module inside Chamber A ──────────────
  const EVO_MOD_X = -1.35;
  const evoModGroup = new THREE.Group();
  evoModGroup.position.set(EVO_MOD_X, 0, 0);
  root.add(evoModGroup);

  const evoChassis = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 5.4, 1.7),
    new THREE.MeshStandardMaterial({ color: '#171b21', roughness: 0.5, metalness: 0.45 })
  );
  evoModGroup.add(evoChassis);

  const evoFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.38, 5.48, 1.74),
    new THREE.MeshStandardMaterial({ color: '#22d3ee', roughness: 0.4, metalness: 0.5, wireframe: true })
  );
  evoModGroup.add(evoFrame);

  const evoHeader = createLabelPlane(2.15, 0.72, 440, 148, (ctx, w, h, _st, lastKey) => {
    if (lastKey === 'hdr') return 'hdr';
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0e1318';
    ctx.fillRect(2, 2, w - 4, h - 4);
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.fillStyle = '#22d3ee';
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText('EVO2 LIKELIHOOD', 18, 44);
    ctx.fillStyle = '#f4f1ea';
    ctx.font = '600 21px "JetBrains Mono", monospace';
    ctx.fillText('ΔLL = log P(alt) - log P(ref)', 18, 86);
    ctx.fillStyle = '#a9aeb1';
    ctx.font = '500 17px "JetBrains Mono", monospace';
    ctx.fillText('< 0: LOWER ALT LIKELIHOOD', 18, 122);
    return 'hdr';
  });
  evoHeader.mesh.position.set(0, 2.0, 0.88);
  evoHeader.update(null, true);
  evoModGroup.add(evoHeader.mesh);

  // ΔLL Zero-baseline & dynamic bar meter
  const meterBg = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 2.2, 0.08),
    new THREE.MeshStandardMaterial({ color: '#0b0d10', roughness: 0.7 })
  );
  meterBg.position.set(0, 0.25, 0.86);
  evoModGroup.add(meterBg);

  const zeroLine = new THREE.Mesh(
    new THREE.BoxGeometry(1.65, 0.04, 0.12),
    new THREE.MeshStandardMaterial({ color: '#f4f1ea', emissive: '#f4f1ea', emissiveIntensity: 0.4 })
  );
  zeroLine.position.set(0, 0.55, 0.89);
  evoModGroup.add(zeroLine);

  const dllBarMat = new THREE.MeshStandardMaterial({
    color: '#22d3ee',
    emissive: '#22d3ee',
    emissiveIntensity: 0.65,
    roughness: 0.35,
  });
  const dllBar = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.0, 0.14), dllBarMat);
  dllBar.position.set(0, 0.55, 0.91);
  evoModGroup.add(dllBar);

  const evoReadout = createLabelPlane(2.15, 0.86, 440, 176, (ctx, w, h, ev) => {
    if (!ev) return '';
    const key = `${ev.deltaLL.toFixed(2)}:${ev.isMutated}`;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0e1318';
    ctx.fillRect(2, 2, w - 4, h - 4);
    const col = ev.deltaLL <= -1.5 ? '#e05368' : ev.deltaLL < 0 ? '#c5a059' : '#22d3ee';
    ctx.strokeStyle = col;
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, w - 4, h - 4);

    ctx.fillStyle = col;
    ctx.font = '700 44px "JetBrains Mono", monospace';
    const sign = ev.deltaLL >= 0 ? '+' : '';
    ctx.fillText(`ΔLL ${sign}${ev.deltaLL.toFixed(2)}`, 20, 62);

    ctx.fillStyle = '#f4f1ea';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    const status = !ev.isMutated
      ? 'REF BASELINE (0.00)'
      : ev.deltaLL <= -1.5
      ? 'DISRUPTIVE CONTEXT'
      : ev.deltaLL < 0
      ? 'MILD LIKELIHOOD DROP'
      : 'TOLERATED CONTEXT';
    ctx.fillText(status, 20, 108);

    ctx.fillStyle = '#a9aeb1';
    ctx.font = '500 17px "JetBrains Mono", monospace';
    ctx.fillText('ILLUSTRATIVE SCORE', 20, 146);
    return key;
  });
  evoReadout.mesh.position.set(0, -1.65, 0.88);
  evoModGroup.add(evoReadout.mesh);

  // ── 3. Chamber B (AlphaGenome) ─────────────────────────────────────────────
  // Spans x: [+1.1, +7.5], center x = +4.3, width = 6.4, height = 7.8, depth = 6.6
  const CHAMBER_B_X = 4.3;
  const chamberBFrame = createChamberFrame(6.4, 7.8, 6.6, '#2e2920', '#c5a059');
  chamberBFrame.group.position.set(CHAMBER_B_X, CHAMBER_Y, 0);
  root.add(chamberBFrame.group);

  const chamberBLabel = createLabelPlane(4.8, 0.72, 640, 96, (ctx, w, h, _st, lastKey) => {
    if (lastKey === 'staticB') return 'staticB';
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#14120e';
    ctx.fillRect(2, 2, w - 4, h - 4);
    ctx.strokeStyle = '#c5a059';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.fillStyle = '#c5a059';
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText('CHAMBER B · ALPHAGENOME', 24, 42);
    ctx.fillStyle = '#a9aeb1';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText('3 PARALLEL REGULATORY OUTPUT TRACKS', 24, 74);
    return 'staticB';
  });
  chamberBLabel.mesh.position.set(CHAMBER_B_X, 4.35, 0.2);
  chamberBLabel.update(null, true);
  root.add(chamberBLabel.mesh);

  const TRACK_SPECS = [
    { key: 'expression', title: 'EXPRESSION', y: 2.0, color: '#22d3ee' },
    { key: 'chromatin', title: 'CHROMATIN', y: 0.2, color: '#c5a059' },
    { key: 'tfBinding', title: 'TF BINDING', y: -1.6, color: '#34d399' },
  ];

  const trackObjects = TRACK_SPECS.map((spec) => {
    const tGroup = new THREE.Group();
    tGroup.position.set(CHAMBER_B_X + 0.15, spec.y, 0);
    root.add(tGroup);

    // Track housing channel
    const housing = new THREE.Mesh(
      new THREE.BoxGeometry(4.9, 1.05, 1.35),
      new THREE.MeshStandardMaterial({ color: '#171a1f', roughness: 0.55, metalness: 0.4 })
    );
    tGroup.add(housing);

    // Accent rail
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(4.96, 0.08, 1.4),
      new THREE.MeshStandardMaterial({ color: spec.color, emissive: spec.color, emissiveIntensity: 0.35 })
    );
    rail.position.y = -0.52;
    tGroup.add(rail);

    // 10 stepped signal bars along the track
    const bars = [];
    const barCount = 10;
    for (let b = 0; b < barCount; b++) {
      const bMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        emissive: spec.color,
        emissiveIntensity: 0.45,
        roughness: 0.35,
      });
      const bMesh = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.6, 0.45), bMat);
      bMesh.position.set(-0.35 + b * 0.28, -0.1, 0.52);
      tGroup.add(bMesh);
      bars.push({ mesh: bMesh, mat: bMat, phase: b * 0.45 });
    }

    // Track label plate on the left side of the track face
    const labelPlane = createLabelPlane(1.85, 0.78, 360, 152, (ctx, w, h, val) => {
      const vStr = typeof val === 'number' ? val.toFixed(2) : '0.00';
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#0f1216';
      ctx.fillRect(2, 2, w - 4, h - 4);
      ctx.strokeStyle = spec.color;
      ctx.lineWidth = 3;
      ctx.strokeRect(2, 2, w - 4, h - 4);
      ctx.fillStyle = spec.color;
      ctx.font = '700 26px "JetBrains Mono", monospace';
      ctx.fillText(spec.title, 16, 48);
      ctx.fillStyle = '#f4f1ea';
      ctx.font = '700 40px "JetBrains Mono", monospace';
      ctx.fillText(vStr, 16, 108);
      ctx.fillStyle = '#a9aeb1';
      ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.fillText('ILLUSTRATIVE', 148, 108);
      return `${spec.key}:${vStr}`;
    });
    labelPlane.mesh.position.set(-1.45, 0, 0.72);
    tGroup.add(labelPlane.mesh);

    return { spec, tGroup, bars, labelPlane };
  });

  // ── 4. Visual Signal Conduits (Selected Nucleotide -> Both Chambers) ───────
  const conduitMat = new THREE.MeshStandardMaterial({
    color: '#22d3ee',
    emissive: '#22d3ee',
    emissiveIntensity: 0.45,
    roughness: 0.3,
  });
  const busMat = new THREE.MeshStandardMaterial({
    color: '#c5a059',
    emissive: '#c5a059',
    emissiveIntensity: 0.4,
    roughness: 0.3,
  });

  // Dynamic Y-tracking conduit from Helix (x = -3.75) -> Evo2 Module (x = -2.5)
  const evoConduit = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.35, 10), conduitMat);
  evoConduit.rotation.z = Math.PI / 2;
  evoConduit.position.set(-3.12, 0, 0);
  root.add(evoConduit);

  // Inter-chamber bridge from Evo2 Module right side (x = -0.2) -> Vertical Manifold (x = +0.75)
  const bridgeConduit = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.0, 10), busMat);
  bridgeConduit.rotation.z = Math.PI / 2;
  bridgeConduit.position.set(0.28, 0, 0);
  root.add(bridgeConduit);

  // Vertical manifold spine at x = +0.75 connecting y = -1.6 to y = +2.0
  const manifoldSpine = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.7, 12), busMat);
  manifoldSpine.position.set(0.75, 0.2, 0);
  root.add(manifoldSpine);

  // 3 parallel feed conduits from manifoldSpine (x = +0.75) -> Chamber B tracks (x = +2.0)
  TRACK_SPECS.forEach((spec) => {
    const feed = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.25, 10), busMat);
    feed.rotation.z = Math.PI / 2;
    feed.position.set(1.38, spec.y, 0);
    root.add(feed);
  });

  // Directional signal pulse capsules (move purposefully along conduits)
  const pulseGeo = new THREE.SphereGeometry(0.09, 12, 12);
  const evoPulses = [0, 0.5].map((offset) => {
    const m = new THREE.Mesh(pulseGeo, new THREE.MeshBasicMaterial({ color: '#22d3ee' }));
    root.add(m);
    return { mesh: m, offset };
  });

  const trackPulses = TRACK_SPECS.map((spec, idx) => {
    const m = new THREE.Mesh(pulseGeo, new THREE.MeshBasicMaterial({ color: spec.color }));
    root.add(m);
    return { mesh: m, targetY: spec.y, offset: idx * 0.28 };
  });

  // ── 5. Frame Update & Reset ────────────────────────────────────────────────
  let helixAngle = 0;
  let lastTimeSec = 0;

  function reset() {
    helixAngle = 0;
    helixGroup.rotation.y = 0;
  }

  function update(evalState, viewMode, timeSec) {
    const activeIdx = evalState.posIndex;
    const isCutaway = viewMode === 'cutaway';
    const dt = lastTimeSec > 0 ? Math.min(0.05, Math.max(0, timeSec - lastTimeSec)) : 0;
    lastTimeSec = timeSec;

    // Restrained helix rotation (slower in cutaway so user can inspect Ref/Alt)
    helixAngle += dt * (isCutaway ? 0.04 : 0.1);
    helixGroup.rotation.y = helixAngle;

    const activeY = Y_OFFSET + activeIdx * RISE;

    // Fade chamber glass in cutaway mode
    const glassTarget = isCutaway ? 0.01 : 0.045;
    chamberAFrame.glassMat.opacity += (glassTarget - chamberAFrame.glassMat.opacity) * 0.12;
    chamberBFrame.glassMat.opacity += (glassTarget - chamberBFrame.glassMat.opacity) * 0.12;

    for (const p of pairNodes) {
      const isSelected = p.index === activeIdx;
      const dist = Math.abs(p.index - activeIdx);

      const targetOpacity = isCutaway ? (isSelected ? 1.0 : 0.22) : 0.94;
      p.matA.opacity += (targetOpacity - p.matA.opacity) * 0.12;
      p.matB.opacity += (targetOpacity - p.matB.opacity) * 0.12;

      if (isSelected) {
        const altColor = new THREE.Color(BASE_COLORS[evalState.alt]);
        const compColor = new THREE.Color(BASE_COLORS[evalState.altComp]);
        p.matA.color.copy(altColor);
        p.matA.emissive.copy(altColor);
        p.matA.emissiveIntensity = evalState.isMutated ? 0.55 : 0.35;
        p.matB.color.copy(compColor);
        p.matB.emissive.copy(compColor);
        p.matB.emissiveIntensity = 0.28;

        const sep = isCutaway || evalState.isMutated ? 0.18 : 0.0;
        p.halfA.position.x = p.baseXA + sep;
        p.halfB.position.x = p.baseXB - sep;
        p.bondMat.emissive.set(evalState.isMutated ? '#e05368' : '#22d3ee');
        p.bond.scale.setScalar(1.18 + Math.sin(timeSec * 3) * 0.08);

        p.refMarker.visible = evalState.isMutated;
        p.refMarkerMat.opacity = evalState.isMutated ? 0.8 : 0;
      } else {
        const refColor = new THREE.Color(BASE_COLORS[SEQUENCE[p.index]]);
        const compColor = new THREE.Color(BASE_COLORS[COMPLEMENT[SEQUENCE[p.index]]]);
        p.matA.color.copy(refColor);
        p.matA.emissive.copy(refColor);
        p.matA.emissiveIntensity = dist <= 2 ? 0.18 : 0.08;
        p.matB.color.copy(compColor);
        p.matB.emissive.copy(compColor);
        p.matB.emissiveIntensity = 0.08;
        p.halfA.position.x = p.baseXA;
        p.halfB.position.x = p.baseXB;
        p.bondMat.emissive.set('#f4f1ea');
        p.bond.scale.setScalar(0.85);
        p.refMarker.visible = false;
      }
    }

    // Track context window & conduits smoothly to activeY
    contextGroup.position.y += (activeY - contextGroup.position.y) * 0.14;
    const curY = contextGroup.position.y;
    evoConduit.position.y = curY;
    bridgeConduit.position.y = curY;

    evoReadout.update(evalState);

    // Update ΔLL bar height & color
    const dll = evalState.deltaLL;
    const normH = Math.max(0.08, Math.min(1.05, Math.abs(dll) / 2.6 * 1.05));
    dllBar.scale.y = normH;
    if (dll < 0) {
      dllBar.position.y = 0.55 - normH / 2;
      dllBarMat.color.set(dll <= -1.5 ? '#e05368' : '#c5a059');
      dllBarMat.emissive.set(dll <= -1.5 ? '#e05368' : '#c5a059');
    } else {
      dllBar.position.y = 0.55 + normH / 2;
      dllBarMat.color.set('#22d3ee');
      dllBarMat.emissive.set('#22d3ee');
    }

    // Update Chamber B 3 parallel tracks
    trackObjects.forEach((tr) => {
      const val = evalState.tracks[tr.spec.key];
      tr.labelPlane.update(val);
      tr.bars.forEach((b, idx) => {
        const envelope = Math.sin((idx / (tr.bars.length - 1)) * Math.PI) * 0.6 + 0.4;
        const hScale = Math.max(0.12, val * envelope * (0.9 + 0.1 * Math.sin(timeSec * 3 + b.phase)));
        b.mesh.scale.y = hScale;
        b.mesh.position.y = -0.4 + hScale * 0.3;
        b.mat.emissiveIntensity = 0.25 + val * 0.7;
      });
    });

    // Directional pulses: Helix -> Evo2
    evoPulses.forEach((p) => {
      const u = (timeSec * 0.75 + p.offset) % 1;
      p.mesh.position.set(-3.75 + u * 1.35, curY, 0);
    });

    // Directional pulses: Evo2 bridge -> Manifold -> AlphaGenome 3 tracks
    trackPulses.forEach((p) => {
      const u = (timeSec * 0.55 + p.offset) % 1;
      if (u < 0.3) {
        const t1 = u / 0.3;
        p.mesh.position.set(-0.2 + t1 * 0.95, curY, 0);
      } else if (u < 0.65) {
        const t2 = (u - 0.3) / 0.35;
        p.mesh.position.set(0.75, curY + (p.targetY - curY) * t2, 0);
      } else {
        const t3 = (u - 0.65) / 0.35;
        p.mesh.position.set(0.75 + t3 * 1.3, p.targetY, 0);
      }
    });

    return {
      activeY: curY,
      anchors: {
        helix: new THREE.Vector3(HELIX_X, 2.75, 0.7),
        variant: new THREE.Vector3(HELIX_X + 0.3, curY, 0.9),
        evo2: new THREE.Vector3(EVO_MOD_X, 2.15, 0.9),
        alphagenome: new THREE.Vector3(CHAMBER_B_X + 0.15, 2.55, 0.75),
      },
    };
  }

  return { update, reset };
}
