// Pure illustrative AQI data & model component descriptions for AirWare 3D Teardown.
// No Three.js here. All AQI readings and outputs are explicitly illustrative.

export const HISTORICAL_AQI = [
  { step: 't-5', label: '06:00', aqi: 98, band: 'Moderate (Illustrative)' },
  { step: 't-4', label: '09:00', aqi: 112, band: 'Moderate (Illustrative)' },
  { step: 't-3', label: '12:00', aqi: 126, band: 'Moderate (Illustrative)' },
  { step: 't-2', label: '15:00', aqi: 141, band: 'Unhealthy for Sensitive (Illustrative)' },
  { step: 't-1', label: '18:00', aqi: 134, band: 'Unhealthy for Sensitive (Illustrative)' },
  { step: 't', label: '21:00', aqi: 148, band: 'Unhealthy for Sensitive (Illustrative)' },
];

export const ILLUSTRATIVE_FORECAST = {
  value: 154,
  note: 'Illustrative sample forecast only — not produced by the live trained model.',
};

export const LSTM_PARTS = {
  forget: {
    short: 'Forget',
    label: 'Forget Gate',
    color: '#e05368',
    plain: 'Decides what old information to discard from the Cell State (e.g. a brief sensor spike that no longer matters).',
  },
  input: {
    short: 'Input',
    label: 'Input Gate',
    color: '#c5a059',
    plain: 'Decides which new incoming signals (e.g. rising evening AQI trend) should be written into the Cell State.',
  },
  cell: {
    short: 'Cell State',
    label: 'Cell State',
    color: '#22d3ee',
    plain: 'The horizontal long-term memory rail carrying persistent sequential context across time steps.',
  },
  output: {
    short: 'Output',
    label: 'Output Gate',
    color: '#34d399',
    plain: 'Filters the Cell State to decide what information is passed out as the current Hidden State.',
  },
  hidden: {
    short: 'Hidden',
    label: 'Hidden State',
    color: '#f4f1ea',
    plain: 'The short-term summary routed along the feedback loop to the next step and toward ensemble convergence.',
  },
};

export const XGB_PARTS = {
  root: {
    short: 'Root',
    label: 'Root Split Node',
    color: '#c5a059',
    plain: 'Top decision node on each tree plane splitting the sample based on an illustrative feature threshold.',
  },
  branch: {
    short: 'Branches',
    label: 'Decision Branches',
    color: '#22d3ee',
    plain: 'Routes each observation down left or right split paths across the decision-tree plane.',
  },
  leaf: {
    short: 'Leaves',
    label: 'Leaf Output',
    color: '#34d399',
    plain: 'Terminal nodes on each tree plane that produce numeric contributions toward the tree ensemble.',
  },
  boost: {
    short: 'Boosting',
    label: 'Sequential Boosting',
    color: '#e05368',
    plain: 'Sequential residual links across tree planes; tree count and depth shown here are illustrative.',
  },
};

export const ENSEMBLE_NOTE =
  'Neutral convergence of the LSTM sequential branch and XGBoost tree-plane branch into the illustrative AQI 154 forecast.';
