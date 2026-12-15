// I = alpha * E^beta, alpha = 2.3e-3, beta = 0.73. Source: L4 §1.1.
const ALPHA = 2.3e-3;
const BETA = 0.73;

export const scalingLawParams = {
  alpha: ALPHA,
  alpha_uncertainty: 0.4e-3,
  beta: BETA,
  beta_uncertainty: 0.08,
  citation_key: 'L4.S1.1',
} as const;
