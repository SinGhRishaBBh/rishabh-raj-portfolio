import * as THREE from 'three';
import { MULTILINGUAL_EXAMPLES, SAMPLE_LABS } from './model.js';

const FONT_SANS = "'Inter', 'Nirmala UI', 'Noto Sans Devanagari', system-ui, sans-serif";
const FONT_MONO = "'JetBrains Mono', 'Consolas', monospace";

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function makeTextPlate(text, {
  width = 360,
  height = 68,
  worldW = 2.0,
  worldH = 0.38,
  bg = 'rgba(15, 16, 17, 0.92)',
  border = 'rgba(244, 241, 234, 0.25)',
  color = '#f4f1ea',
  fontSize = 24,
  subtext = '',
  subColor = '#94a3b8',
} = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, width, height);
  roundRect(ctx, 2, 2, width - 4, height - 4, 10);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = border;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.font = `700 ${fontSize}px ${FONT_MONO}`;
  if (subtext) {
    ctx.fillText(text, width / 2, height * 0.36);
    ctx.fillStyle = subColor;
    ctx.font = `600 ${Math.round(fontSize * 0.68)}px ${FONT_MONO}`;
    ctx.fillText(subtext, width / 2, height * 0.72);
  } else {
    ctx.fillText(text, width / 2, height / 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(worldW, worldH), mat);
  return { mesh, mat, tex };
}

function makeLabReportTexture() {
  const w = 720;
  const h = 880;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Dark clinical report card
  ctx.fillStyle = '#13161a';
  ctx.fillRect(0, 0, w, h);

  // Top header bar
  ctx.fillStyle = '#1c2128';
  ctx.fillRect(0, 0, w, 104);
  ctx.fillStyle = '#c5a059';
  ctx.fillRect(0, 0, w, 6);

  ctx.fillStyle = '#c5a059';
  ctx.font = `700 22px ${FONT_MONO}`;
  ctx.fillText('LAB REPORT · FICTIONAL SAMPLE', 32, 46);

  ctx.fillStyle = '#94a3b8';
  ctx.font = `500 18px ${FONT_MONO}`;
  ctx.fillText('PANEL: CBC + METABOLIC · SYNTHETIC INPUT', 32, 80);

  // Column headers
  ctx.fillStyle = '#64748b';
  ctx.font = `700 17px ${FONT_MONO}`;
  ctx.fillText('PARAMETER', 32, 146);
  ctx.fillText('RESULT', 300, 146);
  ctx.fillText('REF RANGE', 485, 146);
  ctx.fillText('FLAG', 625, 146);

  ctx.strokeStyle = 'rgba(244,241,234,0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(28, 164);
  ctx.lineTo(w - 28, 164);
  ctx.stroke();

  SAMPLE_LABS.forEach((row, idx) => {
    const y0 = 186 + idx * 204;

    roundRect(ctx, 24, y0, w - 48, 182, 12);
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244,241,234,0.1)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Parameter name
    ctx.fillStyle = '#f4f1ea';
    ctx.font = `700 26px ${FONT_SANS}`;
    ctx.fillText(row.param, 42, y0 + 48);

    // Value
    ctx.fillStyle = row.statusColor;
    ctx.font = `700 22px ${FONT_MONO}`;
    ctx.fillText(row.value, 300, y0 + 48);

    // Range
    ctx.fillStyle = '#94a3b8';
    ctx.font = `500 20px ${FONT_MONO}`;
    ctx.fillText(row.range, 485, y0 + 48);

    // Flag pill
    roundRect(ctx, 608, y0 + 22, 84, 34, 8);
    ctx.fillStyle = row.statusColor + '28';
    ctx.fill();
    ctx.strokeStyle = row.statusColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = row.statusColor;
    ctx.font = `700 16px ${FONT_MONO}`;
    ctx.textAlign = 'center';
    ctx.fillText(row.flag, 650, y0 + 45);
    ctx.textAlign = 'left';

    // Reference range bar
    const barX = 42;
    const barY = y0 + 110;
    const barW = w - 84;
    const barH = 14;

    ctx.fillStyle = '#1e293b';
    roundRect(ctx, barX, barY, barW, barH, 7);
    ctx.fill();

    // Normal reference zone (0.30 to 0.70)
    ctx.fillStyle = 'rgba(52, 211, 153, 0.35)';
    ctx.fillRect(barX + barW * 0.30, barY, barW * 0.40, barH);
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(barX + barW * 0.30, barY, barW * 0.40, barH);

    // Marker dot
    const mx = barX + barW * row.normPos;
    ctx.beginPath();
    ctx.arc(mx, barY + barH / 2, 11, 0, Math.PI * 2);
    ctx.fillStyle = row.statusColor;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#13161a';
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = `500 15px ${FONT_MONO}`;
    ctx.fillText('LOW', barX, barY + 38);
    ctx.textAlign = 'center';
    ctx.fillText('REFERENCE BAND', barX + barW * 0.5, barY + 38);
    ctx.textAlign = 'right';
    ctx.fillText('HIGH', barX + barW, barY + 38);
    ctx.textAlign = 'left';
  });

  // Footer
  ctx.fillStyle = '#64748b';
  ctx.font = `600 17px ${FONT_MONO}`;
  ctx.fillText('STRUCTURED FHIR / JSON PAYLOAD  →  PRE-LLM GATE', 32, h - 32);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeSafetyPlaneTexture() {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, w, h);

  // Subtle translucent crimson tint
  ctx.fillStyle = 'rgba(224, 83, 104, 0.10)';
  ctx.fillRect(0, 0, w, h);

  // Fine inspection grid
  ctx.strokeStyle = 'rgba(224, 83, 104, 0.25)';
  ctx.lineWidth = 1.5;
  for (let i = 32; i < w; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(w, i);
    ctx.stroke();
  }

  // Center inspection reticle
  ctx.strokeStyle = 'rgba(244, 241, 234, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 110, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(244, 241, 234, 0.75)';
  ctx.font = `700 22px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.fillText('DETERMINISTIC GATE', w / 2, 54);
  ctx.font = `600 18px ${FONT_MONO}`;
  ctx.fillStyle = '#fda4af';
  ctx.fillText('SCAN · FILTER · ROUTE', w / 2, h - 38);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeChannelTexture(data, isActive) {
  const w = 640;
  const h = 190;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = isActive ? '#102420' : '#121619';
  ctx.fillRect(0, 0, w, h);

  // Left accent bar
  ctx.fillStyle = isActive ? '#34d399' : '#334155';
  ctx.fillRect(0, 0, 14, h);

  // Header
  ctx.fillStyle = isActive ? '#34d399' : '#94a3b8';
  ctx.font = `700 26px ${FONT_MONO}`;
  ctx.fillText(data.channelTitle, 32, 46);

  // SSE pill
  roundRect(ctx, w - 160, 20, 134, 34, 8);
  ctx.fillStyle = isActive ? 'rgba(52, 211, 153, 0.22)' : 'rgba(148, 163, 184, 0.12)';
  ctx.fill();
  ctx.fillStyle = isActive ? '#34d399' : '#64748b';
  ctx.font = `700 16px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.fillText(isActive ? 'STREAMING ●' : 'SSE READY', w - 93, 43);
  ctx.textAlign = 'left';

  // Preview text (wrapped to 2 lines)
  ctx.fillStyle = isActive ? '#f4f1ea' : '#94a3b8';
  ctx.font = `500 22px ${FONT_SANS}`;
  const words = data.preview3d.split(' ');
  let line1 = '';
  let line2 = '';
  for (const word of words) {
    if ((line1 + ' ' + word).trim().length <= 38) {
      line1 = (line1 + ' ' + word).trim();
    } else {
      line2 = (line2 + ' ' + word).trim();
    }
  }
  ctx.fillText(line1, 32, 102);
  if (line2) ctx.fillText(line2, 32, 138);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Builds the 3D MediAI pipeline cutaway:
 * 01 Lab Input -> 02 Deterministic Safety Gate -> 03 MedGemma 2 E4B Chamber -> 04 Multilingual SSE Output
 */
export function createMediaiScene(scene) {
  const root = new THREE.Group();
  scene.add(root);

  // Shared workstation base chassis
  const baseMat = new THREE.MeshStandardMaterial({ color: '#181b20', roughness: 0.7, metalness: 0.35 });
  const baseDeck = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.24, 3.8), baseMat);
  baseDeck.position.set(0.15, -1.78, 0);
  root.add(baseDeck);

  // Precision guide rails along pipeline
  const railMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.4, metalness: 0.7 });
  for (const zOff of [-0.55, 0.55]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.06, 0.08), railMat);
    rail.position.set(0.15, -1.62, zOff);
    root.add(rail);
  }

  // Central data bus spine
  const busSpine = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 12.2, 14),
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.4, metalness: 0.6 })
  );
  busSpine.rotation.z = Math.PI / 2;
  busSpine.position.set(0.15, 0, 0);
  root.add(busSpine);

  // Directional chevrons between stages
  const chevronMat = new THREE.MeshStandardMaterial({
    color: '#64748b',
    emissive: '#22d3ee',
    emissiveIntensity: 0.25,
    roughness: 0.4,
  });
  const chevronXs = [-3.9, -3.55, -0.05, 0.3, 4.0, 4.35];
  chevronXs.forEach((cx) => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 12), chevronMat);
    cone.rotation.z = -Math.PI / 2;
    cone.position.set(cx, 0, 0);
    root.add(cone);
  });

  const nodes = [];

  // =========================================================================
  // 1. LAB INPUT (x = -5.8): Realistic Structured Lab Report Panel
  // =========================================================================
  const inputGroup = new THREE.Group();
  inputGroup.position.set(-5.8, 0, 0);

  const inputFrameMat = new THREE.MeshStandardMaterial({
    color: '#22262d',
    emissive: '#c5a059',
    emissiveIntensity: 0.14,
    roughness: 0.45,
    metalness: 0.5,
  });
  const inputBacking = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.85, 0.22), inputFrameMat);
  inputGroup.add(inputBacking);

  // Pedestal mount
  const inputPedestal = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.36, 0.5), baseMat);
  inputPedestal.position.set(0, -1.52, 0);
  inputGroup.add(inputPedestal);

  // Lab Report Canvas face
  const labTex = makeLabReportTexture();
  const labFace = new THREE.Mesh(
    new THREE.PlaneGeometry(2.18, 2.66),
    new THREE.MeshBasicMaterial({ map: labTex })
  );
  labFace.position.z = 0.12;
  inputGroup.add(labFace);

  // Subtle scan highlight bar on lab report
  const labScanBar = new THREE.Mesh(
    new THREE.PlaneGeometry(2.14, 0.06),
    new THREE.MeshBasicMaterial({ color: '#c5a059', transparent: true, opacity: 0.45 })
  );
  labScanBar.position.z = 0.13;
  inputGroup.add(labScanBar);

  root.add(inputGroup);
  nodes.push({ id: 'input', group: inputGroup, mat: inputFrameMat });

  // =========================================================================
  // 2. DETERMINISTIC SAFETY GATE (x = -1.9): Translucent Inspection Portal
  // =========================================================================
  const safetyGroup = new THREE.Group();
  safetyGroup.position.set(-1.9, 0, 0);

  const safetyFrameMat = new THREE.MeshStandardMaterial({
    color: '#e05368',
    emissive: '#e05368',
    emissiveIntensity: 0.25,
    roughness: 0.4,
    metalness: 0.45,
  });

  // Portal pillars & arch
  const pillarGeo = new THREE.BoxGeometry(0.24, 2.8, 0.24);
  const leftPillar = new THREE.Mesh(pillarGeo, safetyFrameMat);
  leftPillar.position.set(0, 0, -0.82);
  const rightPillar = new THREE.Mesh(pillarGeo, safetyFrameMat);
  rightPillar.position.set(0, 0, 0.82);
  const topArch = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 1.88), safetyFrameMat);
  topArch.position.set(0, 1.4, 0);
  const botBase = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.24, 1.88), baseMat);
  botBase.position.set(0, -1.52, 0);
  safetyGroup.add(leftPillar, rightPillar, topArch, botBase);

  // Translucent inspection/filtering planes
  const safetyPlaneTex = makeSafetyPlaneTexture();
  const filterPlaneMat = new THREE.MeshBasicMaterial({
    map: safetyPlaneTex,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const filterPlane1 = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 2.4), filterPlaneMat);
  filterPlane1.rotation.y = Math.PI / 2;
  filterPlane1.position.x = -0.18;

  const filterPlane2 = new THREE.Mesh(
    new THREE.PlaneGeometry(1.45, 2.4),
    new THREE.MeshBasicMaterial({
      color: '#e05368',
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  filterPlane2.rotation.y = Math.PI / 2;
  filterPlane2.position.x = 0.18;
  safetyGroup.add(filterPlane1, filterPlane2);

  // Sweeping laser scan bar inside gate
  const gateLaser = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.04, 1.45),
    new THREE.MeshBasicMaterial({ color: '#fda4af' })
  );
  safetyGroup.add(gateLaser);

  // Safety rule badges (Input Scanning, Safety Checks, Red-Flag, Tele-MANAS)
  const safetyChecks = [
    { text: 'INPUT SCANNING', y: 0.92, z: 1.05, border: 'rgba(224,83,104,0.6)', color: '#fda4af' },
    { text: 'SAFETY CHECKS', y: 0.32, z: 1.05, border: 'rgba(224,83,104,0.6)', color: '#fda4af' },
    { text: 'RED-FLAG DETECT', y: -0.28, z: 1.05, border: 'rgba(245,158,11,0.7)', color: '#fcd34d' },
    { text: 'TELE-MANAS / 112', y: -0.88, z: 1.05, border: 'rgba(224,83,104,0.85)', color: '#f4f1ea', sub: 'EMERGENCY ROUTE' },
  ];
  safetyChecks.forEach((chk) => {
    const plate = makeTextPlate(chk.text, {
      width: 300,
      height: chk.sub ? 72 : 52,
      worldW: 1.55,
      worldH: chk.sub ? 0.37 : 0.27,
      border: chk.border,
      color: chk.color,
      fontSize: 21,
      subtext: chk.sub || '',
      subColor: '#fda4af',
    });
    plate.mesh.position.set(0, chk.y, chk.z);
    safetyGroup.add(plate.mesh);
  });

  root.add(safetyGroup);
  nodes.push({ id: 'safety', group: safetyGroup, mat: safetyFrameMat });

  // =========================================================================
  // 3. MEDGEMMA 2 E4B CORE (x = +2.1): Layered Computational Inference Chamber
  // =========================================================================
  const modelGroup = new THREE.Group();
  modelGroup.position.set(2.1, 0, 0);

  // Open cutaway inference bay (top/bottom plates + 4 corner pillars + translucent side baffles)
  const chamberMat = new THREE.MeshStandardMaterial({
    color: '#22d3ee',
    emissive: '#22d3ee',
    emissiveIntensity: 0.16,
    roughness: 0.25,
    metalness: 0.4,
    transparent: true,
    opacity: 0.18,
    depthWrite: false,
  });
  const bayPlateMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    roughness: 0.45,
    metalness: 0.65,
  });
  const topBayPlate = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.12, 2.25), bayPlateMat);
  topBayPlate.position.y = 1.32;
  const botBayPlate = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.14, 2.25), bayPlateMat);
  botBayPlate.position.y = -1.3;
  modelGroup.add(topBayPlate, botBayPlate);

  // 4 corner structural struts
  const strutMat = new THREE.MeshStandardMaterial({
    color: '#0e7490',
    emissive: '#22d3ee',
    emissiveIntensity: 0.28,
    roughness: 0.35,
    metalness: 0.6,
  });
  const strutGeo = new THREE.BoxGeometry(0.1, 2.62, 0.1);
  for (const sx of [-1.2, 1.2]) {
    for (const sz of [-1.05, 1.05]) {
      const strut = new THREE.Mesh(strutGeo, strutMat);
      strut.position.set(sx, 0.01, sz);
      modelGroup.add(strut);
    }
  }

  // Translucent back & side glass baffles (front remains open for cutaway inspection)
  const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 2.52), chamberMat);
  backGlass.position.set(0, 0.01, -1.05);
  modelGroup.add(backGlass);

  // Pedestal
  const modelPedestal = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.32, 1.6), baseMat);
  modelPedestal.position.set(0, -1.52, 0);
  modelGroup.add(modelPedestal);

  // CPU Inference Die / Heatsink at chamber base
  const cpuBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.22, 1.4),
    new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.35, metalness: 0.75 })
  );
  cpuBase.position.y = -0.98;
  modelGroup.add(cpuBase);

  // Thermal heatsink fins
  const finMat = new THREE.MeshStandardMaterial({ color: '#c5a059', roughness: 0.35, metalness: 0.7 });
  for (let i = -3; i <= 3; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 1.25), finMat);
    fin.position.set(i * 0.21, -0.78, 0);
    modelGroup.add(fin);
  }

  // Layered transformer compute wafers (LiteRT-LM layers)
  const layerWafers = [];
  const waferGeo = new THREE.BoxGeometry(1.75, 0.11, 1.45);
  [-0.35, 0.0, 0.35, 0.70].forEach((yOff) => {
    const wMat = new THREE.MeshStandardMaterial({
      color: '#0e7490',
      emissive: '#22d3ee',
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.4,
      transparent: true,
      opacity: 0.85,
    });
    const wafer = new THREE.Mesh(waferGeo, wMat);
    wafer.position.y = yOff;
    modelGroup.add(wafer);
    layerWafers.push(wafer);
  });

  // KV-Cache rotating token buffer ring
  const kvRingMat = new THREE.MeshStandardMaterial({
    color: '#c5a059',
    emissive: '#c5a059',
    emissiveIntensity: 0.55,
    roughness: 0.35,
  });
  const kvRing = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.045, 10, 48), kvRingMat);
  kvRing.rotation.x = Math.PI / 2;
  kvRing.position.y = 0.18;
  modelGroup.add(kvRing);

  // Sub-labels inside/front of chamber
  const litertBadge = makeTextPlate('LiteRT-LM · E4B', {
    width: 280,
    height: 48,
    worldW: 1.55,
    worldH: 0.27,
    border: 'rgba(34,211,238,0.65)',
    color: '#67e8f9',
    fontSize: 20,
  });
  litertBadge.mesh.position.set(0, 1.05, 1.24);
  modelGroup.add(litertBadge.mesh);

  const cpuBadge = makeTextPlate('CPU INFERENCE', {
    width: 260,
    height: 48,
    worldW: 1.45,
    worldH: 0.26,
    border: 'rgba(197,160,89,0.65)',
    color: '#fcd34d',
    fontSize: 20,
  });
  cpuBadge.mesh.position.set(0, -1.02, 1.24);
  modelGroup.add(cpuBadge.mesh);

  root.add(modelGroup);
  nodes.push({ id: 'model', group: modelGroup, mat: chamberMat });

  // =========================================================================
  // 4. MULTILINGUAL SSE OUTPUT (x = +6.1): 3 Clear Channels with Preview Text
  // =========================================================================
  const streamGroup = new THREE.Group();
  streamGroup.position.set(6.1, 0, 0);

  const rackMat = new THREE.MeshStandardMaterial({
    color: '#181d22',
    emissive: '#34d399',
    emissiveIntensity: 0.12,
    roughness: 0.5,
    metalness: 0.45,
  });
  const rackSpine = new THREE.Mesh(new THREE.BoxGeometry(2.7, 3.05, 0.24), rackMat);
  rackSpine.position.set(0, 0, -0.45);
  streamGroup.add(rackSpine);

  const streamPedestal = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.32, 1.2), baseMat);
  streamPedestal.position.set(0, -1.52, 0);
  streamGroup.add(streamPedestal);

  const langKeys = ['en', 'hi', 'hinglish'];
  const channelYs = [1.02, 0.0, -1.02];
  const channels = langKeys.map((k, idx) => {
    const chGroup = new THREE.Group();
    chGroup.position.set(0, channelYs[idx], 0);

    const boxMat = new THREE.MeshStandardMaterial({
      color: '#162024',
      emissive: '#34d399',
      emissiveIntensity: 0.2,
      roughness: 0.4,
      metalness: 0.35,
    });
    const box = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.78, 0.65), boxMat);
    chGroup.add(box);

    const texInactive = makeChannelTexture(MULTILINGUAL_EXAMPLES[k], false);
    const texActive = makeChannelTexture(MULTILINGUAL_EXAMPLES[k], true);
    const faceMat = new THREE.MeshBasicMaterial({ map: texInactive });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.48, 0.74), faceMat);
    face.position.z = 0.335;
    chGroup.add(face);

    streamGroup.add(chGroup);
    return { key: k, y: channelYs[idx], group: chGroup, boxMat, faceMat, texInactive, texActive };
  });

  root.add(streamGroup);
  nodes.push({ id: 'stream', group: streamGroup, mat: rackMat });

  // =========================================================================
  // DIRECTIONAL ANIMATED PACKETS (Input -> Safety Gate -> MedGemma -> SSE)
  // =========================================================================
  const packets = [];
  const packetGeo = new THREE.SphereGeometry(0.14, 14, 14);
  for (let i = 0; i < 4; i++) {
    const pMat = new THREE.MeshStandardMaterial({
      color: '#f4f1ea',
      emissive: '#c5a059',
      emissiveIntensity: 0.95,
      roughness: 0.25,
    });
    const mesh = new THREE.Mesh(packetGeo, pMat);
    mesh.scale.set(1.5, 0.95, 0.95);
    root.add(mesh);
    packets.push({ mesh, mat: pMat, offset: i * 0.25 });
  }

  function update(activeStageId, langIndex, timeSec) {
    const targetChannelY = channelYs[Math.max(0, Math.min(2, langIndex))];

    // Animate directional packets from x = -5.8 -> -1.9 -> +2.1 -> +6.1
    for (const p of packets) {
      const u = (timeSec * 0.22 + p.offset) % 1;
      const x = -5.8 + u * 11.9;
      p.mesh.position.x = x;

      // Route Y smoothly toward selected SSE output channel after leaving MedGemma (x > 2.1)
      if (x > 2.1) {
        const tOut = Math.min(1, (x - 2.1) / 3.4);
        const smooth = tOut * tOut * (3 - 2 * tOut);
        p.mesh.position.y = smooth * targetChannelY;
      } else {
        p.mesh.position.y = Math.sin(timeSec * 4 + p.offset * 10) * 0.05;
      }

      // Color transitions along pipeline stages
      if (x < -1.9) {
        p.mat.emissive.set('#c5a059'); // Raw Lab Input
      } else if (x < 2.1) {
        p.mat.emissive.set('#22d3ee'); // Passed Safety Gate -> MedGemma
      } else {
        p.mat.emissive.set('#34d399'); // Multilingual SSE Output
      }
    }

    // Lab report scanline animation
    labScanBar.position.y = Math.sin(timeSec * 1.4) * 1.05;

    // Safety gate laser sweep
    gateLaser.position.y = Math.sin(timeSec * 2.4) * 1.05;

    // MedGemma layered wafers & KV-cache rotation
    kvRing.rotation.z = timeSec * 0.8;
    layerWafers.forEach((wafer, idx) => {
      const pulse = 0.25 + 0.25 * Math.sin(timeSec * 3.2 - idx * 0.9);
      wafer.material.emissiveIntensity = activeStageId === 'model' ? pulse + 0.35 : pulse;
    });

    // Stage active highlights
    for (const n of nodes) {
      const isActive = n.id === activeStageId;
      if (n.id === 'model') {
        n.mat.opacity = isActive ? 0.14 : 0.26;
        n.mat.emissiveIntensity = isActive ? 0.35 : 0.16;
      } else {
        n.mat.emissiveIntensity = isActive ? 0.45 : 0.14;
      }
      n.group.scale.setScalar(isActive ? 1.04 : 1.0);
    }

    // Synchronize 3D SSE channels with selected language
    channels.forEach((ch, idx) => {
      const isLang = idx === langIndex;
      ch.faceMat.map = isLang ? ch.texActive : ch.texInactive;
      ch.boxMat.emissiveIntensity = isLang ? 0.75 : 0.12;
      ch.group.position.z = isLang ? 0.22 : 0;
      ch.group.scale.setScalar(isLang ? 1.05 : 0.97);
    });
  }

  const anchors = {
    input: new THREE.Vector3(-5.8, 1.48, 0),
    safety: new THREE.Vector3(-1.9, 1.52, 0),
    model: new THREE.Vector3(2.1, 1.42, 0),
    stream: new THREE.Vector3(6.1, 1.52, 0),
  };

  return { update, anchors };
}
