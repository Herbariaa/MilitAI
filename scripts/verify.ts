import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chunkDocuments, RagPipeline, type RagDocument } from '../src/lib/rag';
import { solveMeanVariance, traceFrontier } from '../src/lib/optimizer';
import { runDueDiligenceDemo } from '../src/lib/agentDemo';

const root = process.cwd();
const readJson = (p: string) => JSON.parse(readFileSync(resolve(root, p), 'utf-8'));

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`FAILED: ${message}`);
  console.log(`ok  ${message}`);
}
function close(a: number, b: number, eps: number) {
  return Math.abs(a - b) <= eps;
}

// ---------------------------------------------------------------- docrag
const corpus = readJson('src/data/corpus.json') as RagDocument[];
const chunks = chunkDocuments(corpus);
assert(chunks.length === 40, `chunk count = 40 (got ${chunks.length})`);
assert(chunks[0].chunk_id === '01_dd_process#000', 'first chunk id matches Python order');
const pipeline = new RagPipeline(5);
pipeline.index(corpus);
const answer = pipeline.answer('最大回撤怎么衡量', { mode: 'hybrid', rerank: true });
assert(answer.mode === 'extractive', 'answer mode is extractive');
assert(
  answer.answer === '根据资料：最大回撤衡量样本区间内资产净值从历史高点到随后低点的最大跌幅。 [1]',
  'extractive answer matches Python'
);
assert(
  answer.hits[0].chunk.chunk_id === '03_risk_metrics#001',
  `top hit matches Python (${answer.hits[0].chunk.chunk_id})`
);

const hardQuery = '签完基金合同后投资者多久内可以反悔不买？';
const hybridNoRerank = pipeline.search(hardQuery, { mode: 'hybrid', rerank: false });
assert(
  hybridNoRerank[0].chunk.chunk_id === '04_compliance#001',
  'hard query (no rerank) top hit matches Python = 04_compliance#001'
);
const hard = pipeline.search(hardQuery, { mode: 'hybrid', rerank: true });
assert(
  hard[0].chunk.chunk_id === '04_compliance#003',
  'hard query (rerank) top hit matches Python = 04_compliance#003'
);
assert(
  hard.slice(0, 3).some((h) => h.chunk.chunk_id === '04_compliance#001'),
  'hard query relevant chunk still in top 3 after rerank'
);
console.log(
  '    note: lexical rerank demotes the relevant chunk 1 -> 2 on this query, same as the Python implementation'
);

// ------------------------------------------------------------- optimizer
const presets = readJson('src/data/portfolio_presets.json');
const demo = presets.demo8;
const res = solveMeanVariance(demo.mu, demo.cov, {
  riskAversion: demo.default_risk_aversion,
  lower: new Array(demo.assets.length).fill(0),
  upper: new Array(demo.assets.length).fill(demo.default_upper),
});
console.log('    weights:', res.weights.map((w: number) => w.toFixed(6)).join(', '));
assert(res.converged, 'demo8 converged');
assert(res.iterations === 6, `demo8 iterations = 6 (got ${res.iterations})`);
const expectedWeights = [0, 0, 0, 0.35, 0, 0.3, 0, 0.35];
assert(
  res.weights.every((w: number, i: number) => close(w, expectedWeights[i], 1e-6)),
  'demo8 weights match Python demo'
);
assert(close(res.objective, -0.40988063, 1e-6), `demo8 objective ≈ -0.40988063 (got ${res.objective})`);
assert(
  close(res.expectedReturn, 0.2152, 1e-4) && close(res.volatility, 0.2023, 1e-4),
  'demo8 return/vol match Python demo'
);
assert(res.kktResidual < 1e-6, `demo8 KKT residual < 1e-6 (got ${res.kktResidual.toExponential(2)})`);

const low = presets.lowvol5;
const lowRes = solveMeanVariance(low.mu, low.cov, {
  riskAversion: low.default_risk_aversion,
  lower: new Array(low.assets.length).fill(0),
  upper: new Array(low.assets.length).fill(low.default_upper),
});
assert(
  lowRes.converged && Math.abs(lowRes.weights.reduce((a: number, b: number) => a + b, 0) - 1) < 1e-8,
  'lowvol5 converged and sums to 1'
);
const frontier = traceFrontier(demo.mu, demo.cov, {
  nPoints: 8,
  lower: new Array(demo.assets.length).fill(0),
  upper: new Array(demo.assets.length).fill(demo.default_upper),
});
assert(frontier.length === 8 && frontier.every((p) => p.converged), 'frontier: 8 converged points');
assert(
  frontier.every((p, i) => i === 0 || p.volatility >= frontier[i - 1].volatility - 1e-6),
  'frontier volatility non-decreasing'
);

// ------------------------------------------------------------ agent guard
const denied = runDueDiligenceDemo(false);
const approved = runDueDiligenceDemo(true);
assert(denied.steps === 7 && denied.toolCalls === 7 && denied.outbox === 0, 'denied run: steps=7 toolCalls=7 outbox=0');
assert(
  approved.steps === 7 && approved.toolCalls === 8 && approved.outbox === 1,
  'approved run: steps=7 toolCalls=8 outbox=1'
);
assert(denied.events.filter((e) => e.kind === 'tool_error').length === 2, 'two transient registry errors');
assert(denied.events.filter((e) => e.kind === 'tool_attempt').length === 7, 'denied run has 7 attempts');
assert(approved.events.filter((e) => e.kind === 'tool_attempt').length === 8, 'approved run has 8 attempts');
const approval = denied.events.find((e) => e.kind === 'approval_resolved');
assert(
  approval?.approved === false && approval?.reason === 'rejected_by_approver',
  'denied run records rejected_by_approver'
);
assert(
  denied.events[0].kind === 'run_started' && denied.events.at(-1)?.kind === 'run_finished',
  'trace starts and ends correctly'
);
const registryAttempts = denied.events.filter((e) => e.kind === 'tool_attempt' && e.tool === 'query_registry');
assert(registryAttempts.length === 3, 'registry attempted 3 times');
const registrySeq = registryAttempts.map((e) => e.seq);
assert(
  JSON.stringify(registrySeq) === JSON.stringify([19, 21, 23]),
  `registry attempt seq matches Python trace (${registrySeq})`
);

console.log('\nAll checks passed.');
