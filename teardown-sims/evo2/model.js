// Pure biological & conceptual model for Evo2 + AlphaGenome 3D Teardown.
// No Three.js here. All values are explicitly illustrative for educational use;
// verified institutional metrics are stored separately in VERIFIED_METRICS.

export const COMPLEMENT = { A: 'T', T: 'A', G: 'C', C: 'G' };

export const BASE_COLORS = {
  A: '#22d3ee', // Cyan
  T: '#c5a059', // Gold
  G: '#34d399', // Emerald
  C: '#e05368', // Crimson
};

export const BASE_NAMES = {
  A: 'Adenine',
  T: 'Thymine',
  G: 'Guanine',
  C: 'Cytosine',
};

// Illustrative 12-bp DNA segment (educational example, not a clinical BRCA1/TP53 call)
export const SEQUENCE = ['A', 'T', 'G', 'C', 'G', 'A', 'T', 'C', 'G', 'A', 'T', 'G'];

// Conceptual educational scores (clearly labelled illustrative, not live Evo2/AlphaGenome)
const CONCEPTUAL_EFFECTS = {
  0: { A: 0.0, C: -1.4, G: -0.6, T: -1.8, expr: 0.18, chrom: 0.22, tf: 0.15 },
  1: { T: 0.0, A: -1.1, C: -0.8, G: -1.5, expr: 0.14, chrom: 0.19, tf: 0.12 },
  2: { G: 0.0, A: -2.3, C: -2.6, T: -2.1, expr: 0.62, chrom: 0.58, tf: 0.71 },
  3: { C: 0.0, A: -1.9, G: -1.3, T: -0.4, expr: 0.44, chrom: 0.51, tf: 0.39 },
  4: { G: 0.0, A: -0.5, C: -1.7, T: -2.0, expr: 0.31, chrom: 0.42, tf: 0.28 },
  5: { A: 0.0, C: -2.4, G: -0.9, T: -2.2, expr: 0.74, chrom: 0.68, tf: 0.79 },
  6: { T: 0.0, A: -1.6, C: -0.7, G: -1.9, expr: 0.36, chrom: 0.40, tf: 0.33 },
  7: { C: 0.0, A: -2.1, G: -1.8, T: -0.3, expr: 0.55, chrom: 0.49, tf: 0.61 },
  8: { G: 0.0, A: -0.4, C: -1.5, T: -1.7, expr: 0.25, chrom: 0.30, tf: 0.22 },
  9: { A: 0.0, C: -1.2, G: 0.15, T: -1.4, expr: 0.19, chrom: 0.24, tf: 0.17 },
  10: { T: 0.0, A: -1.5, C: -0.9, G: -2.0, expr: 0.41, chrom: 0.46, tf: 0.38 },
  11: { G: 0.0, A: -0.8, C: -1.6, T: -1.3, expr: 0.29, chrom: 0.35, tf: 0.26 },
};

export function evaluateVariant(posIndex, altBase) {
  const idx = Math.max(0, Math.min(SEQUENCE.length - 1, posIndex));
  const ref = SEQUENCE[idx];
  const alt = altBase || ref;
  const isMutated = alt !== ref;
  const entry = CONCEPTUAL_EFFECTS[idx];
  const deltaLL = isMutated ? entry[alt] : 0.0;

  // Conceptual regulatory track shifts when mutated
  const scale = isMutated ? Math.min(1, Math.abs(deltaLL) / 2.4) : 0.12;
  const tracks = {
    expression: +(entry.expr * scale).toFixed(2),
    chromatin: +(entry.chrom * scale).toFixed(2),
    tfBinding: +(entry.tf * scale).toFixed(2),
  };

  let interpretation = 'Reference allele (ΔLL = 0.00): baseline sequence likelihood.';
  if (isMutated && deltaLL <= -1.5) {
    interpretation = 'Negative ΔLL (illustrative): lower alternate-sequence likelihood — potentially disruptive context.';
  } else if (isMutated && deltaLL < 0) {
    interpretation = 'Mildly negative ΔLL (illustrative): modest reduction in sequence likelihood.';
  } else if (isMutated && deltaLL >= 0) {
    interpretation = 'Near-zero / positive ΔLL (illustrative): sequence context well tolerated by the model.';
  }

  return {
    posIndex: idx,
    position: idx + 1,
    ref,
    alt,
    refComp: COMPLEMENT[ref],
    altComp: COMPLEMENT[alt],
    isMutated,
    deltaLL,
    tracks,
    interpretation,
  };
}

export const VERIFIED_METRICS = [
  { label: 'ClinVar–COSMIC Intersection', value: '~8,400', note: 'Benchmarking + Spearman correlation' },
  { label: 'ClinVar LightGBM Set', value: '~25,000', note: 'Evo2 embedding-difference classifier' },
  { label: 'HPC Reproducibility', value: 'r > 0.998', note: 'Pearson across 720 variants (Evo2 7B)' },
];
