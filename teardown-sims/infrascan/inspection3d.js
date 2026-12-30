import * as THREE from 'three';
import { COMPONENTS, DEFECT_CLASSES } from './model.js';

function createConcreteTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  // Base matte weathered concrete
  ctx.fillStyle = '#7c8085';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Subtle vertical weathering streaks
  for (let i = 0; i < 65; i++) {
    const x = (i * 53) % size;
    const w = 6 + (i % 18);
    const alpha = 0.03 + (i % 5) * 0.01;
    ctx.fillStyle = i % 2 === 0 ? `rgba(40,43,46,${alpha})` : `rgba(170,174,178,${alpha * 0.7})`;
    ctx.fillRect(x, 0, w, size);
  }

  // Deterministic pseudo-random aggregate speckle for matte concrete depth
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 9500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 1.9;
    const shade = rand();
    if (shade < 0.45) {
      ctx.fillStyle = `rgba(52,55,58,${0.12 + rand() * 0.16})`;
      bctx.fillStyle = `rgba(75,75,75,${0.25 + rand() * 0.2})`;
    } else if (shade < 0.85) {
      ctx.fillStyle = `rgba(148,151,155,${0.1 + rand() * 0.14})`;
      bctx.fillStyle = `rgba(155,155,155,${0.2 + rand() * 0.2})`;
    } else {
      ctx.fillStyle = `rgba(182,178,170,${0.08 + rand() * 0.1})`;
      bctx.fillStyle = `rgba(190,190,190,0.22)`;
    }
    ctx.fillRect(x, y, r, r);
    bctx.fillRect(x, y, r, r);
  }

  // Formwork lift seams
  [128, 256, 384].forEach((y) => {
    ctx.fillStyle = 'rgba(35,38,42,0.35)';
    ctx.fillRect(0, y, size, 2);
    ctx.fillStyle = 'rgba(185,188,192,0.16)';
    ctx.fillRect(0, y + 2, size, 1.5);
    bctx.fillStyle = 'rgba(30,30,30,0.55)';
    bctx.fillRect(0, y, size, 2);
  });

  // Formwork tie-rod holes
  [96, 416].forEach((x) => {
    [64, 192, 320, 448].forEach((y) => {
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(38,40,43,0.65)';
      ctx.fill();
      bctx.beginPath();
      bctx.arc(x, y, 4.5, 0, Math.PI * 2);
      bctx.fillStyle = '#202020';
      bctx.fill();
    });
  });

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

function createSwinPatchTexture(gridCount, accentHex) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, size, size);

  const cell = size / gridCount;
  for (let r = 0; r < gridCount; r++) {
    for (let c = 0; c < gridCount; c++) {
      const dist = Math.hypot((c + 0.5) / gridCount - 0.52, (r + 0.5) / gridCount - 0.44);
      const activation = Math.max(0.08, Math.min(0.95, 1 - dist * 1.45));
      ctx.fillStyle = `rgba(34, 211, 238, ${(activation * 0.52).toFixed(2)})`;
      ctx.fillRect(c * cell + 2, r * cell + 2, cell - 4, cell - 4);
    }
  }

  // Shifted window / patch grid lines
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = 0.65;
  for (let i = 0; i <= gridCount; i++) {
    const p = i * cell;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Header strip
  ctx.fillStyle = 'rgba(15,16,17,0.82)';
  ctx.fillRect(0, 0, size, 26);
  ctx.fillStyle = '#22d3ee';
  ctx.font = 'bold 13px monospace';
  ctx.fillText(`SWIN-B ${gridCount}x${gridCount} PATCHES`, 10, 17);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawDefectShape(ctx, defectId, size, mode) {
  // mode: 'mask' | 'gradcam'
  ctx.save();
  if (defectId === 'crack') {
    if (mode === 'mask') {
      ctx.strokeStyle = '#e05368';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(size * 0.34, size * 0.2);
      ctx.lineTo(size * 0.46, size * 0.38);
      ctx.lineTo(size * 0.42, size * 0.56);
      ctx.lineTo(size * 0.58, size * 0.78);
      ctx.stroke();
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(size * 0.46, size * 0.38);
      ctx.lineTo(size * 0.68, size * 0.32);
      ctx.moveTo(size * 0.42, size * 0.56);
      ctx.lineTo(size * 0.26, size * 0.68);
      ctx.stroke();
    } else {
      const pts = [
        [0.44, 0.36, 0.26],
        [0.43, 0.54, 0.24],
        [0.54, 0.7, 0.22],
        [0.62, 0.34, 0.18],
      ];
      pts.forEach(([px, py, rad]) => {
        const g = ctx.createRadialGradient(size * px, size * py, 4, size * px, size * py, size * rad);
        g.addColorStop(0, 'rgba(239, 68, 68, 0.92)');
        g.addColorStop(0.35, 'rgba(245, 158, 11, 0.72)');
        g.addColorStop(0.68, 'rgba(34, 211, 238, 0.32)');
        g.addColorStop(1, 'rgba(34, 211, 238, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
      });
    }
  } else if (defectId === 'spallation') {
    if (mode === 'mask') {
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(size * 0.3, size * 0.36);
      ctx.lineTo(size * 0.56, size * 0.28);
      ctx.lineTo(size * 0.72, size * 0.46);
      ctx.lineTo(size * 0.64, size * 0.7);
      ctx.lineTo(size * 0.34, size * 0.66);
      ctx.closePath();
      ctx.fill();
    } else {
      const g = ctx.createRadialGradient(size * 0.51, size * 0.49, 10, size * 0.51, size * 0.49, size * 0.34);
      g.addColorStop(0, 'rgba(239, 68, 68, 0.95)');
      g.addColorStop(0.4, 'rgba(249, 115, 22, 0.75)');
      g.addColorStop(0.72, 'rgba(56, 189, 248, 0.32)');
      g.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    }
  } else if (defectId === 'efflorescence') {
    if (mode === 'mask') {
      ctx.fillStyle = '#a3e635';
      [
        [0.42, 0.44, 0.13],
        [0.57, 0.48, 0.11],
        [0.48, 0.6, 0.1],
      ].forEach(([cx, cy, r]) => {
        ctx.beginPath();
        ctx.arc(size * cx, size * cy, size * r, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      [
        [0.45, 0.46, 0.28],
        [0.55, 0.54, 0.24],
      ].forEach(([px, py, rad]) => {
        const g = ctx.createRadialGradient(size * px, size * py, 8, size * px, size * py, size * rad);
        g.addColorStop(0, 'rgba(239, 68, 68, 0.88)');
        g.addColorStop(0.42, 'rgba(250, 204, 21, 0.65)');
        g.addColorStop(0.75, 'rgba(34, 211, 238, 0.28)');
        g.addColorStop(1, 'rgba(34, 211, 238, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
      });
    }
  } else {
    // exposed-bars
    if (mode === 'mask') {
      ctx.fillStyle = '#f59e0b';
      [0.36, 0.5, 0.64].forEach((x) => {
        ctx.fillRect(size * x - 7, size * 0.28, 14, size * 0.44);
      });
      [0.4, 0.6].forEach((y) => {
        ctx.fillRect(size * 0.3, size * y - 6, size * 0.4, 12);
      });
    } else {
      const g = ctx.createRadialGradient(size * 0.5, size * 0.5, 12, size * 0.5, size * 0.5, size * 0.35);
      g.addColorStop(0, 'rgba(239, 68, 68, 0.94)');
      g.addColorStop(0.38, 'rgba(245, 158, 11, 0.72)');
      g.addColorStop(0.72, 'rgba(34, 211, 238, 0.3)');
      g.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    }
  }
  ctx.restore();
}

function updateSegmentationCanvas(canvas, defectId) {
  const size = canvas.width;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, size, size);

  // Pixel grid overlay
  ctx.strokeStyle = 'rgba(148,163,184,0.12)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 16; i++) {
    const p = (i * size) / 16;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  drawDefectShape(ctx, defectId, size, 'mask');

  ctx.fillStyle = 'rgba(15,16,17,0.88)';
  ctx.fillRect(0, 0, size, 28);
  ctx.fillStyle = '#a5f3fc';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('SEGFORMER-B4 · 6-CLASS MASK', 10, 18);
}

function updateGradCamCanvas(canvas, defectId) {
  const size = canvas.width;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  // Subtle cool baseline tint so the translucent overlay is clearly visible
  ctx.fillStyle = 'rgba(14, 116, 144, 0.14)';
  ctx.fillRect(0, 0, size, size);

  drawDefectShape(ctx, defectId, size, 'gradcam');

  // Corner reticle marks
  ctx.strokeStyle = 'rgba(224, 83, 104, 0.85)';
  ctx.lineWidth = 3;
  const m = 12;
  const L = 24;
  [
    [m, m, 1, 1],
    [size - m, m, -1, 1],
    [m, size - m, 1, -1],
    [size - m, size - m, -1, -1],
  ].forEach(([x, y, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(x, y + dy * L);
    ctx.lineTo(x, y);
    ctx.lineTo(x + dx * L, y);
    ctx.stroke();
  });

  ctx.fillStyle = 'rgba(15,16,17,0.82)';
  ctx.fillRect(0, 0, size, 28);
  ctx.fillStyle = '#fda4af';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('GRAD-CAM SALIENCY PROJECTION', 10, 18);
}

function updateReportCanvas(canvas, defectId) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d');

  // Crisp light engineering report paper
  ctx.fillStyle = '#f4f1ea';
  ctx.fillRect(0, 0, w, h);

  // Top FastAPI + ReportLab header band
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, w, 62);
  ctx.fillStyle = '#34d399';
  ctx.fillRect(0, 58, w, 4);

  ctx.fillStyle = '#f4f1ea';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('INFRASCAN REPORT', 18, 28);
  ctx.fillStyle = '#9ca3af';
  ctx.font = '12px monospace';
  ctx.fillText('FastAPI + ReportLab PDF', 18, 48);

  const def = DEFECT_CLASSES.find((d) => d.id === defectId) || DEFECT_CLASSES[0];

  // Defect class badge
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(18, 78, w - 36, 40);
  ctx.fillStyle = '#c5a059';
  ctx.font = 'bold 11px monospace';
  ctx.fillText('ILLUSTRATIVE SUBJECT', 28, 94);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px monospace';
  ctx.fillText(def.code, 28, 111);

  // Mini visual preview (concrete + Grad-CAM box)
  ctx.fillStyle = '#6b7280';
  ctx.fillRect(18, 132, w - 36, 112);
  ctx.save();
  ctx.translate(64, 132);
  drawDefectShape(ctx, defectId, 112, 'gradcam');
  ctx.restore();
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 132, w - 36, 112);

  // Structured metadata rows (verified technologies only, no fabricated metrics)
  const rows = [
    ['DATASET', 'dacl10k / CODEBRIM'],
    ['BACKBONE', 'Swin-B + Grad-CAM'],
    ['SEGMENT.', 'SegFormer-B4 (6-cls)'],
    ['PIPELINE', 'PyTorch -> FastAPI'],
    ['OUTPUT', 'ReportLab PDF + UI'],
    ['REVIEW', 'Human Sign-off Req.'],
  ];

  let y = 268;
  rows.forEach(([k, v], idx) => {
    ctx.fillStyle = idx % 2 === 0 ? '#e7e3da' : '#f4f1ea';
    ctx.fillRect(18, y - 16, w - 36, 24);
    ctx.fillStyle = '#4b5563';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(k, 26, y);
    ctx.fillStyle = '#111827';
    ctx.font = '11px monospace';
    ctx.fillText(v, 108, y);
    y += 26;
  });

  // Footer
  ctx.fillStyle = '#6b7280';
  ctx.font = '10px monospace';
  ctx.fillText('ASSISTIVE INSPECTION RECORD', 18, h - 18);
}

function createLabelPlate(title, accentHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 84;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0f1011';
  ctx.fillRect(0, 0, 512, 84);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 76);

  ctx.fillStyle = accentHex;
  ctx.fillRect(4, 4, 14, 76);

  ctx.fillStyle = '#f4f1ea';
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 262, 43);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.15, 0.36),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true })
  );
  return mesh;
}

function buildPhysicalDefects(pierGroup) {
  const faceZ = 0.662;

  // 1. CRACK: Recessed branching concrete fracture with chipped shoulders
  const crackGroup = new THREE.Group();
  const creviceMat = new THREE.MeshStandardMaterial({ color: '#141619', roughness: 0.98 });
  const shoulderMat = new THREE.MeshStandardMaterial({ color: '#8f9499', roughness: 0.94 });
  const crackSegments = [
    { x: -0.22, y: 0.68, len: 0.48, rot: -0.45, w: 0.042 },
    { x: -0.05, y: 0.3, len: 0.46, rot: 0.18, w: 0.048 },
    { x: 0.05, y: -0.1, len: 0.52, rot: -0.35, w: 0.042 },
    { x: 0.22, y: -0.52, len: 0.44, rot: 0.24, w: 0.032 },
    { x: 0.18, y: 0.42, len: 0.42, rot: 1.05, w: 0.026 },
    { x: -0.24, y: -0.24, len: 0.38, rot: 0.88, w: 0.024 },
    { x: 0.28, y: -0.18, len: 0.26, rot: -1.12, w: 0.018 },
  ];
  crackSegments.forEach((s) => {
    // Deep dark inner fracture groove
    const groove = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.len, 0.035), creviceMat);
    groove.position.set(s.x, s.y, faceZ + 0.008);
    groove.rotation.z = s.rot;
    groove.userData = { id: 'input' };
    crackGroup.add(groove);

    // Chipped concrete shoulders flanking the fracture
    [-1, 1].forEach((side) => {
      const shoulder = new THREE.Mesh(new THREE.BoxGeometry(s.w * 0.7, s.len * 0.96, 0.018), shoulderMat);
      const dx = Math.cos(s.rot) * s.w * 0.85 * side;
      const dy = Math.sin(s.rot) * s.w * 0.85 * side;
      shoulder.position.set(s.x + dx, s.y + dy, faceZ + 0.003);
      shoulder.rotation.z = s.rot;
      shoulder.userData = { id: 'input' };
      crackGroup.add(shoulder);
    });
  });
  pierGroup.add(crackGroup);

  // 2. SPALLATION: Irregular stepped spalled cavity exposing rough inner aggregate
  const spallGroup = new THREE.Group();
  const outerCavityMat = new THREE.MeshStandardMaterial({ color: '#474c52', roughness: 0.96 });
  const innerCoreMat = new THREE.MeshStandardMaterial({ color: '#26292e', roughness: 0.98 });
  const aggMat = new THREE.MeshStandardMaterial({ color: '#9c9080', roughness: 0.88 });
  const shardMat = new THREE.MeshStandardMaterial({ color: '#787d82', roughness: 0.94 });

  const outerRim = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48, 0), outerCavityMat);
  outerRim.scale.set(1.12, 1.34, 0.16);
  outerRim.position.set(0.05, 0.05, faceZ - 0.012);
  outerRim.userData = { id: 'input' };

  const innerCore = new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 0), innerCoreMat);
  innerCore.scale.set(1.0, 1.25, 0.18);
  innerCore.position.set(0.03, 0.04, faceZ + 0.004);
  innerCore.userData = { id: 'input' };

  spallGroup.add(outerRim, innerCore);

  const aggOffsets = [
    [-0.14, 0.24, 0.042],
    [0.18, 0.16, 0.048],
    [-0.06, -0.18, 0.042],
    [0.14, -0.26, 0.036],
    [0.02, 0.02, 0.052],
    [-0.2, -0.02, 0.034],
    [0.06, 0.34, 0.032],
    [0.22, -0.06, 0.038],
  ];
  aggOffsets.forEach(([ox, oy, r], idx) => {
    const pebble = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), idx % 3 === 0 ? shardMat : aggMat);
    pebble.position.set(ox + 0.03, oy + 0.04, faceZ + 0.024);
    pebble.rotation.set(idx * 0.6, idx * 0.8, 0.3);
    pebble.userData = { id: 'input' };
    spallGroup.add(pebble);
  });
  pierGroup.add(spallGroup);

  // 3. EFFLORESCENCE: Crystalline white/pale-mineral salt deposits + moisture halo
  const efflorGroup = new THREE.Group();
  const haloMat = new THREE.MeshStandardMaterial({
    color: '#64748b',
    roughness: 0.94,
    transparent: true,
    opacity: 0.42,
  });
  const crystalMat = new THREE.MeshStandardMaterial({
    color: '#f1f5f9',
    emissive: '#cbd5e1',
    emissiveIntensity: 0.08,
    roughness: 0.55,
  });
  const halo = new THREE.Mesh(new THREE.CircleGeometry(0.58, 22), haloMat);
  halo.scale.set(0.95, 1.28, 1);
  halo.position.set(0.02, 0.04, faceZ + 0.002);
  halo.userData = { id: 'input' };
  efflorGroup.add(halo);

  const crystalSpots = [
    [-0.14, 0.28, 0.085],
    [0.08, 0.34, 0.07],
    [0.16, 0.06, 0.105],
    [-0.08, -0.02, 0.115],
    [0.04, -0.22, 0.09],
    [-0.18, -0.28, 0.06],
    [0.2, -0.18, 0.065],
    [-0.02, 0.16, 0.075],
    [0.12, -0.34, 0.055],
  ];
  crystalSpots.forEach(([cx, cy, r], i) => {
    const cluster = new THREE.Mesh(new THREE.OctahedronGeometry(r, 0), crystalMat);
    cluster.scale.set(1.15, 0.88, 0.32);
    cluster.position.set(cx, cy, faceZ + 0.016);
    cluster.rotation.set(i * 0.5, i * 0.9, i * 0.4);
    cluster.userData = { id: 'input' };
    efflorGroup.add(cluster);
  });
  pierGroup.add(efflorGroup);

  // 4. EXPOSED BARS: Recessed spalled pocket revealing ribbed corroded reinforcement steel grid
  const rebarGroup = new THREE.Group();
  const pocketRim = new THREE.Mesh(
    new THREE.BoxGeometry(1.04, 1.36, 0.04),
    new THREE.MeshStandardMaterial({ color: '#4b5056', roughness: 0.95 })
  );
  pocketRim.position.set(0, 0.05, faceZ - 0.006);
  pocketRim.userData = { id: 'input' };

  const pocket = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 1.24, 0.06),
    new THREE.MeshStandardMaterial({ color: '#222529', roughness: 0.98 })
  );
  pocket.position.set(0, 0.05, faceZ + 0.002);
  pocket.userData = { id: 'input' };
  rebarGroup.add(pocketRim, pocket);

  const steelMat = new THREE.MeshStandardMaterial({
    color: '#8c4a27',
    emissive: '#451a03',
    emissiveIntensity: 0.14,
    metalness: 0.72,
    roughness: 0.44,
  });

  [-0.25, 0, 0.25].forEach((bx) => {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.14, 12), steelMat);
    bar.position.set(bx, 0.05, faceZ + 0.036);
    bar.userData = { id: 'input' };
    rebarGroup.add(bar);
    // Rebar ribs
    for (let ry = -0.45; ry <= 0.55; ry += 0.12) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.006, 6, 12), steelMat);
      rib.rotation.x = Math.PI / 2;
      rib.position.set(bx, ry, faceZ + 0.036);
      rib.userData = { id: 'input' };
      rebarGroup.add(rib);
    }
  });
  [-0.28, 0.05, 0.38].forEach((by) => {
    const stirrup = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.82, 10), steelMat);
    stirrup.rotation.z = Math.PI / 2;
    stirrup.position.set(0, by, faceZ + 0.056);
    stirrup.userData = { id: 'input' };
    rebarGroup.add(stirrup);
  });
  pierGroup.add(rebarGroup);

  return {
    crack: crackGroup,
    spallation: spallGroup,
    efflorescence: efflorGroup,
    'exposed-bars': rebarGroup,
  };
}

export function createInfrascanScene(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const clickables = [];
  const concreteTex = createConcreteTextures();

  // Structured dark inspection bench, subtle grid & pipeline rail
  const baseBench = new THREE.Mesh(
    new THREE.BoxGeometry(15.2, 0.22, 3.2),
    new THREE.MeshStandardMaterial({ color: '#17191d', roughness: 0.82, metalness: 0.22 })
  );
  baseBench.position.set(0.1, -1.78, 0);
  root.add(baseBench);

  const benchGrid = new THREE.GridHelper(16, 32, '#2a3038', '#1e2228');
  benchGrid.position.set(0.1, -1.668, 0);
  benchGrid.scale.set(1, 1, 0.22);
  root.add(benchGrid);

  const rail = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 12.2, 12),
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.45, metalness: 0.55 })
  );
  rail.rotation.z = Math.PI / 2;
  rail.position.set(0.1, 0, -0.55);
  root.add(rail);

  // =========================================================
  // 1. Concrete Bridge Pier Subject (x = -5.8)
  // =========================================================
  const pierGroup = new THREE.Group();
  pierGroup.position.set(-5.8, -0.1, 0);

  const pierMat = new THREE.MeshStandardMaterial({
    map: concreteTex.map,
    bumpMap: concreteTex.bumpMap,
    bumpScale: 0.055,
    color: '#d4d6d8',
    emissive: '#c5a059',
    emissiveIntensity: 0.04,
    roughness: 0.94,
    metalness: 0.03,
  });

  const pierCol = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.7, 1.32), pierMat);
  pierCol.userData = { id: 'input' };
  const pierPlinth = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.34, 1.72), pierMat);
  pierPlinth.position.y = -1.42;
  pierPlinth.userData = { id: 'input' };
  const pierCap = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.28, 1.58), pierMat);
  pierCap.position.y = 1.44;
  pierCap.userData = { id: 'input' };

  // Subtle inspection reticle frame on concrete face
  const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.22, 1.52, 0.02));
  const frameMat = new THREE.LineBasicMaterial({ color: '#c5a059', transparent: true, opacity: 0.72 });
  const inspFrame = new THREE.LineSegments(frameGeo, frameMat);
  inspFrame.position.set(0, 0.05, 0.675);

  pierGroup.add(pierCol, pierPlinth, pierCap, inspFrame);
  const defectGroups = buildPhysicalDefects(pierGroup);

  root.add(pierGroup);
  clickables.push(pierCol, pierPlinth, pierCap);

  // =========================================================
  // 2. Model Processing: Swin-B & SegFormer-B4 (x = -1.6)
  // =========================================================
  const modelGroup = new THREE.Group();
  modelGroup.position.set(-1.6, 0, 0);

  const swinSpecs = [
    { x: -0.95, scale: 1.0, grid: 16 },
    { x: -0.4, scale: 0.8, grid: 8 },
    { x: 0.12, scale: 0.62, grid: 4 },
  ];
  const stageMats = swinSpecs.map((spec) => {
    const tex = createSwinPatchTexture(spec.grid, '#22d3ee');
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      emissive: '#22d3ee',
      emissiveIntensity: 0.18,
      roughness: 0.35,
      transparent: true,
      opacity: 0.9,
    });
    const plane = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 2.0 * spec.scale, 1.85 * spec.scale),
      mat
    );
    plane.position.set(spec.x, 0.05, 0);
    plane.userData = { id: 'model' };
    modelGroup.add(plane);
    clickables.push(plane);
    return mat;
  });

  // SegFormer-B4 Segmentation Mask Plane (distinct from Grad-CAM)
  const segCanvas = document.createElement('canvas');
  segCanvas.width = 256;
  segCanvas.height = 256;
  updateSegmentationCanvas(segCanvas, 'crack');
  const segTex = new THREE.CanvasTexture(segCanvas);
  segTex.colorSpace = THREE.SRGBColorSpace;
  const segMat = new THREE.MeshStandardMaterial({
    map: segTex,
    emissive: '#38bdf8',
    emissiveIntensity: 0.16,
    roughness: 0.32,
  });
  const segPlane = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.95, 1.8), segMat);
  segPlane.position.set(0.85, 0.05, 0);
  segPlane.userData = { id: 'model' };
  modelGroup.add(segPlane);
  clickables.push(segPlane);

  root.add(modelGroup);

  // =========================================================
  // 3. Grad-CAM Translucent Heatmap Projection (x = 2.4)
  // =========================================================
  const camGroup = new THREE.Group();
  camGroup.position.set(2.4, 0, 0);

  // Concrete reference slice
  const refSliceMat = new THREE.MeshStandardMaterial({
    map: concreteTex.map,
    color: '#9ca3af',
    roughness: 0.9,
    transparent: true,
    opacity: 0.58,
  });
  const refSlice = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.1, 1.75), refSliceMat);
  refSlice.position.set(-0.22, 0.05, 0);
  refSlice.userData = { id: 'gradcam' };

  // Distinct translucent Grad-CAM saliency heatmap projection over the defect region
  const camCanvas = document.createElement('canvas');
  camCanvas.width = 256;
  camCanvas.height = 256;
  updateGradCamCanvas(camCanvas, 'crack');
  const camTex = new THREE.CanvasTexture(camCanvas);
  camTex.colorSpace = THREE.SRGBColorSpace;
  const camMat = new THREE.MeshStandardMaterial({
    map: camTex,
    emissive: '#e05368',
    emissiveIntensity: 0.25,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    roughness: 0.25,
  });
  const camHeatPlane = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.1, 1.75), camMat);
  camHeatPlane.position.set(0.24, 0.05, 0);
  camHeatPlane.userData = { id: 'gradcam' };

  // Projection guide rails connecting feature slice to translucent heatmap
  const beamMat = new THREE.MeshBasicMaterial({ color: '#e05368', transparent: true, opacity: 0.35 });
  [
    [0.85, 0.72],
    [0.85, -0.72],
    [-0.75, 0.72],
    [-0.75, -0.72],
  ].forEach(([by, bz]) => {
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.46, 6), beamMat);
    beam.rotation.z = Math.PI / 2;
    beam.position.set(0.01, by + 0.05, bz);
    camGroup.add(beam);
  });

  camGroup.add(refSlice, camHeatPlane);
  root.add(camGroup);
  clickables.push(refSlice, camHeatPlane);

  // =========================================================
  // 4. FastAPI + ReportLab Output Representation (x = 6.0)
  // =========================================================
  const reportGroup = new THREE.Group();
  reportGroup.position.set(6.0, 0, 0);

  // FastAPI backend gateway module
  const apiMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    emissive: '#34d399',
    emissiveIntensity: 0.16,
    roughness: 0.42,
    metalness: 0.35,
  });
  const apiBox = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.35, 1.25), apiMat);
  apiBox.position.set(-0.62, -0.15, -0.18);
  apiBox.userData = { id: 'report' };

  // ReportLab PDF structured inspection report sheet
  const repCanvas = document.createElement('canvas');
  repCanvas.width = 320;
  repCanvas.height = 440;
  updateReportCanvas(repCanvas, 'crack');
  const repTex = new THREE.CanvasTexture(repCanvas);
  repTex.colorSpace = THREE.SRGBColorSpace;
  const repMat = new THREE.MeshStandardMaterial({
    map: repTex,
    emissive: '#34d399',
    emissiveIntensity: 0.08,
    roughness: 0.45,
  });
  const docMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.25, 1.64), repMat);
  docMesh.position.set(0.18, 0.08, 0.12);
  docMesh.rotation.y = -0.25;
  docMesh.userData = { id: 'report' };

  reportGroup.add(apiBox, docMesh);
  root.add(reportGroup);
  clickables.push(apiBox, docMesh);

  // Directional signal pulses along pipeline
  const pulses = [0, 0.33, 0.66].map((offset) => {
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 12, 12),
      new THREE.MeshBasicMaterial({ color: '#f4f1ea' })
    );
    p.userData = { offset };
    root.add(p);
    return p;
  });

  const anchors = [
    { id: 'input', label: '01 · Concrete Pier', color: '#c5a059', pos: new THREE.Vector3(-5.8, 1.5, 0), stagger: 0 },
    { id: 'model', label: '02 · Swin-B / SegFormer', color: '#22d3ee', pos: new THREE.Vector3(-1.6, 1.15, 0), stagger: 26 },
    { id: 'gradcam', label: '03 · Grad-CAM Heatmap', color: '#e05368', pos: new THREE.Vector3(2.4, 1.15, 0), stagger: 0 },
    { id: 'report', label: '04 · ReportLab PDF', color: '#34d399', pos: new THREE.Vector3(6.0, 1.25, 0), stagger: 20 },
  ];

  let lastDefectId = null;

  function update(selectedId, defectId, timeSec) {
    if (defectId !== lastDefectId) {
      lastDefectId = defectId;
      for (const [k, grp] of Object.entries(defectGroups)) {
        grp.visible = k === defectId;
      }
      updateSegmentationCanvas(segCanvas, defectId);
      segTex.needsUpdate = true;
      updateGradCamCanvas(camCanvas, defectId);
      camTex.needsUpdate = true;
      updateReportCanvas(repCanvas, defectId);
      repTex.needsUpdate = true;
    }

    pulses.forEach((pulse) => {
      const p = (timeSec * 0.24 + pulse.userData.offset) % 1;
      pulse.position.x = -5.8 + p * 11.8;
      pulse.position.y = Math.sin(timeSec * 4 + pulse.userData.offset * 6) * 0.06;
      pulse.position.z = -0.55;
    });

    pierMat.emissiveIntensity = selectedId === 'input' ? 0.14 : 0.03;
    frameMat.opacity = selectedId === 'input' ? 0.95 : 0.45;

    stageMats.forEach((m, i) => {
      m.emissiveIntensity = selectedId === 'model' ? 0.38 + Math.sin(timeSec * 3 + i) * 0.08 : 0.14;
    });
    segMat.emissiveIntensity = selectedId === 'model' ? 0.32 : 0.12;

    camMat.emissiveIntensity = selectedId === 'gradcam' ? 0.45 + Math.sin(timeSec * 2.8) * 0.08 : 0.18;
    camHeatPlane.position.x = 0.24 + Math.sin(timeSec * 2.2) * 0.03;

    apiMat.emissiveIntensity = selectedId === 'report' ? 0.34 : 0.12;
    repMat.emissiveIntensity = selectedId === 'report' ? 0.18 : 0.05;

    return { clickables, anchors };
  }

  return { update };
}
