// Pure educational & verified architecture data for InfraScan 3D Teardown.
// No Three.js here. No fabricated metrics or unverified training parameters.

export const COMPONENTS = {
  input: {
    id: 'input',
    label: '01 · Concrete Pier',
    color: '#c5a059',
    input: 'Bridge concrete surface photographs (dacl10k / CODEBRIM).',
    output: 'Prepared image frames entering the PyTorch vision pipeline.',
    plain: 'Captures surface imagery of concrete structures (cracks, spallation, efflorescence, exposed bars).',
  },
  model: {
    id: 'model',
    label: '02 · Swin-B / SegFormer-B4',
    color: '#22d3ee',
    input: 'Prepared inspection image tensors.',
    output: 'Multiscale patch features (Swin-B) & pixel-level segmentation masks (earlier SegFormer-B4).',
    plain: 'Swin-B hierarchical Vision Transformer on dacl10k; earlier work used SegFormer-B4 on a 6-class imbalanced dataset.',
  },
  gradcam: {
    id: 'gradcam',
    label: '03 · Grad-CAM',
    color: '#e05368',
    input: 'Model feature maps and gradients from the target prediction.',
    output: 'Translucent spatial saliency heatmap highlighting influential regions.',
    plain: 'Projects gradient-weighted activation heatmaps over the defect region so engineers can verify model focus.',
  },
  report: {
    id: 'report',
    label: '04 · FastAPI + ReportLab',
    color: '#34d399',
    input: 'Defect predictions, segmentation context, and Grad-CAM overlays.',
    output: 'Structured ReportLab PDF inspection reports and Dashboard UI views.',
    plain: 'Packages findings into structured PDF reports via FastAPI + ReportLab for engineering review.',
  },
};

export const DEFECT_CLASSES = [
  {
    id: 'crack',
    label: 'Crack',
    code: 'CRACK',
    note: 'Illustrative branching linear fracture along the concrete pier face.',
  },
  {
    id: 'spallation',
    label: 'Spallation',
    code: 'SPALLATION',
    note: 'Illustrative delaminated concrete cavity exposing rough inner aggregate.',
  },
  {
    id: 'efflorescence',
    label: 'Efflorescence',
    code: 'EFFLORESCENCE',
    note: 'Illustrative crystalline salt deposits left by moisture migration.',
  },
  {
    id: 'exposed-bars',
    label: 'Exposed Bars',
    code: 'EXPOSED BARS',
    note: 'Illustrative corroded reinforcement steel grid visible through spalled cover.',
  },
];
