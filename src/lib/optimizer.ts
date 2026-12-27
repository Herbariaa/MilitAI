/**
 * Browser port of invest-opt-engine's FISTA solver for
 *   min 0.5 w^T Σ w - λ μ^T w   s.t. sum(w)=1, lower <= w <= upper.
 */
export interface OptimizationResult {
  weights: number[];
  objective: number;
  expectedReturn: number;
  volatility: number;
  sharpe: number | null;
  riskAversion: number;
  iterations: number;
  converged: boolean;
  kktResidual: number;
}

export interface SolveOptions {
  riskAversion?: number;
  lower?: number[];
  upper?: number[];
  maxIter?: number;
  tol?: number;
}

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

export function projectBoxSimplex(v: number[], lower: number[], upper: number[]): number[] {
  const n = v.length;
  let lo = Infinity;
  let hi = -Infinity;
  for (let i = 0; i < n; i++) {
    lo = Math.min(lo, v[i] - upper[i]);
    hi = Math.max(hi, v[i] - lower[i]);
  }
  lo -= 1;
  hi += 1;
  for (let iter = 0; iter < 100; iter++) {
    const mid = 0.5 * (lo + hi);
    let total = 0;
    for (let i = 0; i < n; i++) total += clamp(v[i] - mid, lower[i], upper[i]);
    if (total > 1) lo = mid;
    else hi = mid;
  }
  return v.map((x, i) => clamp(x - hi, lower[i], upper[i]));
}

export function maxEigenvalue(cov: number[][], maxIter = 200, tol = 1e-10): number {
  const n = cov.length;
  let vector = new Array(n).fill(1 / Math.sqrt(n));
  let eigenvalue = 0;
  for (let iter = 0; iter < maxIter; iter++) {
    const product = matVec(cov, vector);
    let norm = 0;
    for (const x of product) norm += x * x;
    norm = Math.sqrt(norm);
    if (norm <= 1e-15) return 0;
    vector = product.map((x) => x / norm);
    const newEigenvalue = dot(vector, matVec(cov, vector));
    if (Math.abs(newEigenvalue - eigenvalue) <= tol * Math.max(1, newEigenvalue)) {
      eigenvalue = newEigenvalue;
      break;
    }
    eigenvalue = newEigenvalue;
  }
  return Math.max(eigenvalue, 0);
}

function dot(a: number[], b: number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += a[i] * b[i];
  return sum;
}

function matVec(matrix: number[][], vector: number[]): number[] {
  return matrix.map((row) => dot(row, vector));
}

function objective(w: number[], mu: number[], cov: number[][], riskAversion: number): number {
  return 0.5 * dot(w, matVec(cov, w)) - riskAversion * dot(mu, w);
}

export function validateProblem(
  mu: number[],
  cov: number[][],
  lower: number[],
  upper: number[],
  riskAversion: number
): string | null {
  const n = mu.length;
  if (!n) return 'mu 不能为空';
  if (cov.length !== n || cov.some((row) => row.length !== n)) return 'cov 必须是 n×n 矩阵';
  if (![...mu, ...cov.flat()].every(Number.isFinite)) return '存在非有限数值';
  if (!Number.isFinite(riskAversion) || riskAversion < 0) return 'risk_aversion 必须为非负有限数';
  for (let i = 0; i < n; i++) {
    if (lower[i] > upper[i]) return `lower[${i}] 大于 upper[${i}]`;
    for (let j = i + 1; j < n; j++) {
      if (Math.abs(cov[i][j] - cov[j][i]) > 1e-8 * Math.max(1, Math.abs(cov[i][j]))) return 'cov 必须对称';
    }
  }
  const sumLower = lower.reduce((a, b) => a + b, 0);
  const sumUpper = upper.reduce((a, b) => a + b, 0);
  if (sumLower > 1 + 1e-9 || sumUpper < 1 - 1e-9) return '约束不可行：需要 sum(lower) ≤ 1 ≤ sum(upper)';
  return null;
}

export function solveMeanVariance(mu: number[], cov: number[][], options: SolveOptions = {}): OptimizationResult {
  const n = mu.length;
  const riskAversion = options.riskAversion ?? 1;
  const lower = options.lower ?? new Array(n).fill(0);
  const upper = options.upper ?? new Array(n).fill(1);
  const maxIter = options.maxIter ?? 5000;
  const tol = options.tol ?? 1e-9;
  const error = validateProblem(mu, cov, lower, upper, riskAversion);
  if (error) throw new Error(error);

  const lipschitz = maxEigenvalue(cov);
  const step = lipschitz > 1e-15 ? 1 / lipschitz : 1;
  let w = projectBoxSimplex(new Array(n).fill(1 / n), lower, upper);
  let y = [...w];
  let momentum = 1;
  let previousObjective = objective(w, mu, cov, riskAversion);
  let iterations = 0;
  let converged = false;

  for (let iteration = 1; iteration <= maxIter; iteration++) {
    iterations = iteration;
    let gradient = matVec(cov, y).map((g, i) => g - riskAversion * mu[i]);
    let candidate = projectBoxSimplex(
      y.map((yi, i) => yi - step * gradient[i]),
      lower,
      upper
    );
    let candidateObjective = objective(candidate, mu, cov, riskAversion);
    if (candidateObjective > previousObjective + 1e-12) {
      y = [...w];
      momentum = 1;
      gradient = matVec(cov, y).map((g, i) => g - riskAversion * mu[i]);
      candidate = projectBoxSimplex(
        y.map((yi, i) => yi - step * gradient[i]),
        lower,
        upper
      );
      candidateObjective = objective(candidate, mu, cov, riskAversion);
    }
    let diff = 0;
    let dotProduct = 0;
    for (let i = 0; i < n; i++) {
      diff = Math.max(diff, Math.abs(candidate[i] - w[i]));
      dotProduct += (y[i] - candidate[i]) * (candidate[i] - w[i]);
    }
    if (dotProduct > 0) {
      momentum = 1;
      y = [...candidate];
    } else {
      const nextMomentum = 0.5 * (1 + Math.sqrt(1 + 4 * momentum * momentum));
      const coefficient = (momentum - 1) / nextMomentum;
      y = candidate.map((c, i) => c + coefficient * (c - w[i]));
      momentum = nextMomentum;
    }
    w = candidate;
    previousObjective = candidateObjective;
    if (diff < tol) {
      converged = true;
      break;
    }
  }

  const gradient = matVec(cov, w).map((g, i) => g - riskAversion * mu[i]);
  const projected = projectBoxSimplex(
    w.map((wi, i) => wi - step * gradient[i]),
    lower,
    upper
  );
  let kkt = 0;
  for (let i = 0; i < n; i++) kkt = Math.max(kkt, Math.abs(w[i] - projected[i]) / step);
  const expectedReturn = dot(mu, w);
  const volatility = Math.sqrt(Math.max(0, dot(w, matVec(cov, w))));
  return {
    weights: w,
    objective: objective(w, mu, cov, riskAversion),
    expectedReturn,
    volatility,
    sharpe: volatility > 1e-12 ? expectedReturn / volatility : null,
    riskAversion,
    iterations,
    converged,
    kktResidual: kkt,
  };
}

export function traceFrontier(
  mu: number[],
  cov: number[][],
  options: SolveOptions & { nPoints?: number; minRiskAversion?: number; maxRiskAversion?: number } = {}
): OptimizationResult[] {
  const nPoints = options.nPoints ?? 8;
  const min = options.minRiskAversion ?? 1e-3;
  const max = options.maxRiskAversion ?? 1e2;
  const points: OptimizationResult[] = [];
  for (let i = 0; i < nPoints; i++) {
    const ratio = nPoints === 1 ? 0 : i / (nPoints - 1);
    const lam = min * Math.pow(max / min, ratio);
    points.push(solveMeanVariance(mu, cov, { ...options, riskAversion: lam }));
  }
  return points;
}
