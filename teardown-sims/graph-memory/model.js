// Pure illustrative knowledge-graph data & neighborhood logic for Graph Memory 3D Teardown.
// No Three.js here. Fictional/illustrative example entities only — not stored production records.

export const CATEGORY_COLORS = {
  person: '#c5a059',   // Gold
  project: '#22d3ee',  // Cyan
  database: '#34d399', // Emerald
  model: '#e05368',    // Crimson
  concept: '#a9aeb1',  // Mist
};

export const CATEGORY_LABELS = {
  person: 'Entity · Person',
  project: 'Entity · Project',
  database: 'Graph Database',
  model: 'Language Model',
  concept: 'Concept / Branch',
};

export const NODES = [
  {
    id: 'rishabh',
    label: 'Rishabh',
    category: 'person',
    pos: [-3.2, 1.3, 0.4],
    branch: false,
    summary: 'Illustrative person node working on the experimental Graph Memory architecture.',
  },
  {
    id: 'graph-memory',
    label: 'Graph Memory',
    category: 'project',
    pos: [0, 0.1, 0],
    branch: false,
    summary: 'Experimental cross-platform AI memory system exploring structured knowledge representation.',
  },
  {
    id: 'kuzudb',
    label: 'KuzuDB',
    category: 'database',
    pos: [3.2, 1.3, 0.8],
    branch: false,
    summary: 'Embedded graph database used to store and traverse connected nodes and relationships.',
  },
  {
    id: 'lfm2',
    label: 'LiquidAI LFM2-1.2B',
    category: 'model',
    pos: [3.0, -1.5, -0.8],
    branch: false,
    summary: 'Compact local language model explored for AI integration in the Graph Memory project.',
  },
  {
    id: 'python',
    label: 'Python',
    category: 'concept',
    pos: [-2.9, -1.15, 0.8],
    branch: false,
    summary: 'Primary programming language coordinating the Graph Memory prototype.',
  },
  // Expandable branch nodes
  {
    id: 'entities',
    label: 'Entities (Nodes)',
    category: 'concept',
    pos: [5.4, 2.5, 1.8],
    branch: true,
    summary: 'Illustrative concept: individual people, projects, or facts represented as graph nodes.',
  },
  {
    id: 'relations',
    label: 'Relationships (Edges)',
    category: 'concept',
    pos: [5.6, 0.2, -1.6],
    branch: true,
    summary: 'Illustrative concept: typed links connecting two nodes with clear meaning.',
  },
  {
    id: 'context',
    label: 'Persistent Context',
    category: 'concept',
    pos: [-0.2, 2.8, -1.7],
    branch: true,
    summary: 'Illustrative concept: retaining organized context beyond a single conversation.',
  },
  {
    id: 'local-ai',
    label: 'Local Inference',
    category: 'concept',
    pos: [5.0, -2.6, 1.2],
    branch: true,
    summary: 'Illustrative concept: running a compact 1.2B model locally alongside graph storage.',
  },
];

export const EDGES = [
  { from: 'rishabh', to: 'graph-memory', type: 'works_on', plain: 'Rishabh is developing the Graph Memory prototype.' },
  { from: 'graph-memory', to: 'kuzudb', type: 'uses', plain: 'Graph Memory uses KuzuDB for graph-based storage.' },
  { from: 'graph-memory', to: 'lfm2', type: 'explores', plain: 'Graph Memory explores LiquidAI LFM2-1.2B integration.' },
  { from: 'graph-memory', to: 'python', type: 'built_with', plain: 'Graph Memory is implemented in Python.' },
  { from: 'kuzudb', to: 'entities', type: 'stores', plain: 'KuzuDB stores entities as typed nodes.' },
  { from: 'kuzudb', to: 'relations', type: 'connects', plain: 'KuzuDB connects nodes via typed relationship edges.' },
  { from: 'graph-memory', to: 'context', type: 'organizes', plain: 'Graph structure helps organize persistent context.' },
  { from: 'lfm2', to: 'local-ai', type: 'supports', plain: 'LiquidAI LFM2-1.2B is explored for local AI workflows.' },
];

export function getNode(id) {
  return NODES.find((n) => n.id === id) || NODES[1];
}

export function getNeighborhood(nodeId, expanded) {
  const visibleIds = new Set(NODES.filter((n) => expanded || !n.branch).map((n) => n.id));
  const connectedEdges = EDGES.filter(
    (e) => visibleIds.has(e.from) && visibleIds.has(e.to) && (e.from === nodeId || e.to === nodeId)
  );
  const neighborIds = new Set([nodeId]);
  for (const e of connectedEdges) {
    neighborIds.add(e.from);
    neighborIds.add(e.to);
  }
  return { visibleIds, connectedEdges, neighborIds };
}
