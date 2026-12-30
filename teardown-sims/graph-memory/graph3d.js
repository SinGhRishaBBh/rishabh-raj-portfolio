import * as THREE from 'three';
import { CATEGORY_COLORS, EDGES, getNeighborhood, NODES } from './model.js';

function makeMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: opts.emissive ?? color,
    emissiveIntensity: opts.emissiveIntensity ?? 0.1,
    roughness: opts.roughness ?? 0.58,
    metalness: opts.metalness ?? 0.22,
    flatShading: opts.flatShading ?? true,
    transparent: true,
    opacity: opts.opacity ?? 1,
    wireframe: opts.wireframe ?? false,
  });
}

function buildNodeGroup(node, color) {
  const group = new THREE.Group();
  group.position.set(...node.pos);
  group.userData = { nodeId: node.id };

  const parts = []; // { mesh, mat, baseOpacity, emissiveScale }
  const addPart = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], baseOpacity = 1, emissiveScale = 1) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos);
    m.rotation.set(...rot);
    m.userData = { nodeId: node.id };
    group.add(m);
    parts.push({ mesh: m, mat, baseOpacity, emissiveScale });
    return m;
  };

  if (node.id === 'graph-memory') {
    // Faceted central Graph Memory hub: core octahedron + geodesic wireframe cage + equatorial ring
    addPart(new THREE.OctahedronGeometry(0.56, 0), makeMat(color, { roughness: 0.3, metalness: 0.35 }));
    addPart(
      new THREE.IcosahedronGeometry(0.76, 0),
      makeMat('#f4f1ea', { emissive: color, wireframe: true, opacity: 0.35 }),
      [0, 0, 0],
      [0, 0, 0],
      0.35,
      0.6
    );
    addPart(
      new THREE.TorusGeometry(0.72, 0.024, 6, 16),
      makeMat('#c5a059', { roughness: 0.35, metalness: 0.5 }),
      [0, 0, 0],
      [Math.PI / 2.4, 0.2, 0],
      0.9,
      0.9
    );
  } else if (node.category === 'database') {
    // Hexagonal database prism for KuzuDB: 3 stacked hex platters + glowing separator seams
    for (const y of [-0.24, 0, 0.24]) {
      addPart(new THREE.CylinderGeometry(0.46, 0.46, 0.17, 6), makeMat(color, { roughness: 0.35, metalness: 0.3 }), [0, y, 0]);
    }
    for (const y of [-0.12, 0.12]) {
      addPart(
        new THREE.CylinderGeometry(0.42, 0.42, 0.035, 6),
        makeMat('#a7f3d0', { emissive: color, roughness: 0.2 }),
        [0, y, 0],
        [0, 0, 0],
        0.95,
        1.4
      );
    }
  } else if (node.category === 'model') {
    // Layered compute structure for LiquidAI LFM2-1.2B: 3 compute slabs + central tensor core + bus bars
    for (const y of [-0.22, 0, 0.22]) {
      addPart(new THREE.BoxGeometry(0.76, 0.1, 0.54), makeMat(color, { roughness: 0.38, metalness: 0.35 }), [0, y, 0]);
    }
    addPart(
      new THREE.BoxGeometry(0.3, 0.6, 0.3),
      makeMat('#fda4af', { emissive: color, roughness: 0.25 }),
      [0, 0, 0],
      [0, 0, 0],
      0.95,
      1.3
    );
    for (const x of [-0.26, 0.26]) {
      addPart(new THREE.BoxGeometry(0.07, 0.54, 0.07), makeMat('#f4f1ea', { emissive: color }), [x, 0, 0.18], [0, 0, 0], 0.85, 0.8);
    }
  } else if (node.id === 'python') {
    // Compact interlocking dual-module for Python
    addPart(new THREE.BoxGeometry(0.4, 0.4, 0.4), makeMat(color, { roughness: 0.4 }), [-0.11, 0.09, 0.05]);
    addPart(new THREE.BoxGeometry(0.38, 0.38, 0.38), makeMat('#c5a059', { roughness: 0.4 }), [0.12, -0.1, -0.05], [0, 0, 0], 0.92, 0.9);
  } else if (node.category === 'person') {
    // Person entity: smooth sphere + subtle tilted orbital ring
    addPart(new THREE.SphereGeometry(0.44, 24, 24), makeMat(color, { flatShading: false, roughness: 0.35 }));
    addPart(
      new THREE.TorusGeometry(0.6, 0.02, 8, 32),
      makeMat('#f4f1ea', { emissive: color, flatShading: false }),
      [0, 0, 0],
      [Math.PI / 2.6, 0.35, 0],
      0.7,
      0.7
    );
  } else {
    // Compact module for verified concept branches
    addPart(new THREE.BoxGeometry(0.48, 0.32, 0.48), makeMat(color, { roughness: 0.42 }), [0, -0.06, 0]);
    addPart(new THREE.BoxGeometry(0.3, 0.14, 0.3), makeMat('#f4f1ea', { emissive: color }), [0, 0.17, 0], [0, 0, 0], 0.88, 0.9);
  }

  // Subtle selection halo ring (non-clickable)
  const haloMat = new THREE.MeshBasicMaterial({
    color: '#f4f1ea',
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
  });
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.8, 32), haloMat);
  halo.rotation.x = -Math.PI / 2;
  group.add(halo);

  return { group, parts, haloMat };
}

export function createGraphScene(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const nodeMeshes = new Map();
  const edgeMeshes = [];

  for (const n of NODES) {
    const color = CATEGORY_COLORS[n.category] || '#a9aeb1';
    const { group, parts, haloMat } = buildNodeGroup(n, color);
    root.add(group);
    nodeMeshes.set(n.id, {
      data: n,
      mesh: group,
      parts,
      haloMat,
      basePos: new THREE.Vector3(...n.pos),
    });
  }

  // Build edges as oriented cylinders + directional traversal pulse cones
  const up = new THREE.Vector3(0, 1, 0);
  EDGES.forEach((e, idx) => {
    const fromVec = new THREE.Vector3(...NODES.find((n) => n.id === e.from).pos);
    const toVec = new THREE.Vector3(...NODES.find((n) => n.id === e.to).pos);
    const dir = new THREE.Vector3().subVectors(toVec, fromVec);
    const len = dir.length();
    const normDir = dir.clone().normalize();
    const mid = new THREE.Vector3().addVectors(fromVec, toVec).multiplyScalar(0.5);

    const mat = new THREE.MeshStandardMaterial({
      color: '#94a3b8',
      emissive: '#64748b',
      emissiveIntensity: 0.25,
      roughness: 0.45,
      transparent: true,
      opacity: 0.6,
    });
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, len, 8), mat);
    cyl.position.copy(mid);
    cyl.quaternion.setFromUnitVectors(up, normDir);
    root.add(cyl);

    const pulseMat = new THREE.MeshBasicMaterial({
      color: '#22d3ee',
      transparent: true,
      opacity: 0.65,
    });
    const pulse = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.16, 8), pulseMat);
    pulse.quaternion.setFromUnitVectors(up, normDir);
    root.add(pulse);

    edgeMeshes.push({ edge: e, idx, mesh: cyl, mat, pulse, pulseMat, fromVec, toVec, mid });
  });

  // Grounded spatial reference grid & conceptual KuzuDB structural base rings
  const dbGroup = new THREE.Group();
  dbGroup.position.y = -3.2;
  const baseGrid = new THREE.GridHelper(16, 16, '#2a2e35', '#1b1d22');
  baseGrid.position.y = -0.02;
  dbGroup.add(baseGrid);
  const dbRingOuter = new THREE.Mesh(
    new THREE.RingGeometry(4.2, 4.32, 64),
    new THREE.MeshBasicMaterial({ color: '#34d399', transparent: true, opacity: 0.14, side: THREE.DoubleSide })
  );
  dbRingOuter.rotation.x = -Math.PI / 2;
  const dbRingInner = new THREE.Mesh(
    new THREE.RingGeometry(2.1, 2.2, 64),
    new THREE.MeshBasicMaterial({ color: '#c5a059', transparent: true, opacity: 0.14, side: THREE.DoubleSide })
  );
  dbRingInner.rotation.x = -Math.PI / 2;
  dbGroup.add(dbRingOuter, dbRingInner);
  root.add(dbGroup);

  function update(selectedId, viewMode, expanded, timeSec) {
    const { visibleIds, neighborIds } = getNeighborhood(selectedId, expanded);
    const isIsolated = viewMode === 'isolate';
    const isDb = viewMode === 'database';

    dbRingOuter.material.opacity = isDb ? 0.55 : 0.14;
    dbRingInner.material.opacity = isDb ? 0.55 : 0.14;

    const nodeScreenInfo = [];
    const clickableMeshes = [];

    for (const [id, item] of nodeMeshes.entries()) {
      const isVisible = visibleIds.has(id);
      const isSelected = id === selectedId;
      const isNeighbor = neighborIds.has(id);

      let targetScale = isVisible ? 1 : 0.001;
      if (isSelected) targetScale = 1.2;
      else if (isNeighbor && isVisible) targetScale = 1.05;

      let targetOpacity = 0;
      if (isVisible) {
        if (isIsolated && !isNeighbor) targetOpacity = 0.18;
        else targetOpacity = isSelected || isNeighbor ? 1.0 : 0.78;
      }

      item.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
      item.mesh.visible = item.mesh.scale.x > 0.02;

      const baseEmissive = isSelected ? 0.28 : isNeighbor ? 0.14 : 0.07;
      for (const p of item.parts) {
        const partTargetOp = targetOpacity * p.baseOpacity;
        p.mat.opacity += (partTargetOp - p.mat.opacity) * 0.12;
        p.mat.emissiveIntensity = baseEmissive * p.emissiveScale;
        if (item.mesh.visible) clickableMeshes.push(p.mesh);
      }

      item.haloMat.opacity = isSelected ? 0.6 : 0;

      // Restrained floating motion
      item.mesh.position.y = item.basePos.y + Math.sin(timeSec * 1.1 + item.basePos.x) * 0.035;
      if (isSelected) item.mesh.rotation.y = timeSec * 0.3;
      else item.mesh.rotation.y *= 0.94;

      if (item.mesh.visible) {
        nodeScreenInfo.push({
          id,
          data: item.data,
          pos: item.mesh.position.clone(),
          isSelected,
          isNeighbor,
          dimmed: isIsolated && !isNeighbor,
        });
      }
    }

    const edgeScreenInfo = [];
    for (const em of edgeMeshes) {
      const bothVisible = visibleIds.has(em.edge.from) && visibleIds.has(em.edge.to);
      const isConnected = em.edge.from === selectedId || em.edge.to === selectedId;

      let targetOp = 0;
      if (bothVisible) {
        if (isIsolated && !isConnected) targetOp = 0.12;
        else targetOp = isConnected ? 0.96 : 0.58;
      }

      em.mesh.visible = bothVisible;
      em.pulse.visible = bothVisible && (!isIsolated || isConnected);
      em.mat.opacity += (targetOp - em.mat.opacity) * 0.12;
      em.mat.color.set(isConnected ? '#c5a059' : '#94a3b8');
      em.mat.emissive.set(isConnected ? '#c5a059' : '#64748b');
      em.mat.emissiveIntensity = isConnected ? 0.55 : 0.25;

      // Subtle directional traversal pulse from -> to
      const speed = isConnected ? 0.42 : 0.26;
      const phase = (timeSec * speed + em.idx * 0.19) % 1;
      em.pulse.position.lerpVectors(em.fromVec, em.toVec, phase);
      const edgeFade = Math.min(phase / 0.12, (1 - phase) / 0.12, 1);
      const pulseScale = isConnected ? 1.0 : 0.72;
      em.pulse.scale.setScalar(pulseScale);
      em.pulseMat.color.set(isConnected ? '#c5a059' : '#22d3ee');
      em.pulseMat.opacity = bothVisible ? (isConnected ? 0.75 : 0.4) * edgeFade : 0;

      if (bothVisible) {
        edgeScreenInfo.push({
          edge: em.edge,
          mid: em.mid.clone(),
          isConnected,
          dimmed: isIsolated && !isConnected,
        });
      }
    }

    const selItem = nodeMeshes.get(selectedId);
    return {
      clickableMeshes,
      selectedPos: selItem ? selItem.mesh.position.clone() : new THREE.Vector3(0, 0, 0),
      nodeScreenInfo,
      edgeScreenInfo,
    };
  }

  function resetRotations() {
    for (const item of nodeMeshes.values()) {
      item.mesh.rotation.set(0, 0, 0);
    }
  }

  return { update, resetRotations };
}
