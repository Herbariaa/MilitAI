<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import presetsData from '../data/portfolio_presets.json';
import { gatewayEnabled, invokeGateway } from '../lib/gateway';
import { solveMeanVariance, traceFrontier, type OptimizationResult } from '../lib/optimizer';
import { locale, tr } from '../i18n';

interface Preset {
  name: string;
  description: string;
  assets: string[];
  mu: number[];
  cov: number[][];
  shrinkage_delta: number;
  default_risk_aversion: number;
  default_upper: number;
  synthetic: boolean;
}

const presets = presetsData as unknown as Record<'demo8' | 'lowvol5', Preset>;
const presetKey = ref<'demo8' | 'lowvol5'>('demo8');
const preset = computed(() => presets[presetKey.value]);
const riskAversion = ref(preset.value.default_risk_aversion);
const upper = ref(preset.value.default_upper);

const presetMeta: Record<string, { nameEn: string; nameZh: string; descEn: string; descZh: string }> = {
  demo8: {
    nameEn: '8 assets · one-factor sample',
    nameZh: '8 资产 · 一因子示例',
    descEn:
      'Same as invest-opt-engine examples/demo.py: seed=2026, 1,000 periods of synthetic returns, annualized shrunk covariance.',
    descZh: '与 invest-opt-engine 的 examples/demo.py 相同：seed=2026，1000 期合成收益，收缩协方差年化。',
  },
  lowvol5: {
    nameEn: '5 assets · low-volatility sample',
    nameZh: '5 资产 · 低波动示例',
    descEn:
      'seed=2025 with lower factor volatility and fewer assets, for comparing allocations under different risk preferences.',
    descZh: 'seed=2025，因子波动更低、资产数更少的合成收益，用于对比不同风险偏好下的配置。',
  },
};

function presetName(key: string) {
  const meta = presetMeta[key];
  return meta ? tr(meta.nameEn, meta.nameZh) : key;
}

function presetDescription(key: string) {
  const meta = presetMeta[key];
  return meta ? tr(meta.descEn, meta.descZh) : '';
}

function assetLabel(name: string) {
  return locale.value === 'zh' ? name : name.replace(/^资产\s*/, 'Asset ');
}

watch(presetKey, () => {
  riskAversion.value = preset.value.default_risk_aversion;
  upper.value = preset.value.default_upper;
});

const lower = computed(() => preset.value.assets.map(() => 0));
const upperVector = computed(() => preset.value.assets.map(() => upper.value));

const localResult = computed<OptimizationResult | null>(() => {
  try {
    return solveMeanVariance(preset.value.mu, preset.value.cov, {
      riskAversion: riskAversion.value,
      lower: lower.value,
      upper: upperVector.value,
    });
  } catch {
    return null;
  }
});

// ---------------------------------------------------------------- gateway mode
interface GatewayOptimizeResponse {
  weights: number[];
  objective: number;
  expected_return: number;
  volatility: number;
  sharpe: number | null;
  risk_aversion: number;
  iterations: number;
  converged: boolean;
  kkt_residual: number;
}

const remoteResult = ref<OptimizationResult | null>(null);
const remoteLoading = ref(false);
const remoteError = ref('');
let requestSeq = 0;
let debounceTimer: ReturnType<typeof setTimeout> | undefined;

const result = computed<OptimizationResult | null>(() => (gatewayEnabled ? remoteResult.value : localResult.value));

async function loadRemoteResult() {
  const seq = ++requestSeq;
  remoteLoading.value = true;
  remoteError.value = '';
  try {
    const data = await invokeGateway<GatewayOptimizeResponse>('invest-opt-engine', 'optimize', {
      mu: preset.value.mu,
      cov: preset.value.cov,
      risk_aversion: riskAversion.value,
      lower: lower.value,
      upper: upperVector.value,
    });
    if (seq !== requestSeq) return;
    remoteResult.value = {
      weights: data.weights,
      objective: data.objective,
      expectedReturn: data.expected_return,
      volatility: data.volatility,
      sharpe: data.sharpe,
      riskAversion: data.risk_aversion,
      iterations: data.iterations,
      converged: data.converged,
      kktResidual: data.kkt_residual,
    };
  } catch (error) {
    if (seq !== requestSeq) return;
    remoteResult.value = null;
    remoteError.value = error instanceof Error ? error.message : String(error);
  } finally {
    if (seq === requestSeq) remoteLoading.value = false;
  }
}

watch(
  [presetKey, riskAversion, upper],
  () => {
    if (!gatewayEnabled) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(loadRemoteResult, 250);
  },
  { immediate: true }
);

onBeforeUnmount(() => {
  if (debounceTimer) clearTimeout(debounceTimer);
});

const frontier = computed(() => {
  try {
    return traceFrontier(preset.value.mu, preset.value.cov, {
      nPoints: 9,
      lower: lower.value,
      upper: upperVector.value,
    });
  } catch {
    return [];
  }
});

const assetRows = computed(() => {
  const r = result.value;
  return preset.value.assets.map((name, index) => ({
    name: assetLabel(name),
    mu: preset.value.mu[index],
    vol: Math.sqrt(Math.max(0, preset.value.cov[index][index])),
    weight: r ? r.weights[index] : 0,
  }));
});

const maxWeight = computed(() => Math.max(0.0001, ...assetRows.value.map((row) => row.weight)));

function fmtPct(value: number, digits = 2) {
  return `${(value * 100).toFixed(digits)}%`;
}

// ------------------------------------------------------------------ chart
const chart = computed(() => {
  const points = frontier.value;
  const current = result.value;
  if (!points.length || !current) return null;
  const W = 560;
  const H = 300;
  const padL = 54;
  const padR = 18;
  const padT = 18;
  const padB = 42;
  const xs = points.map((p) => p.volatility);
  const ys = points.map((p) => p.expectedReturn);
  let minX = Math.min(...xs);
  let maxX = Math.max(...xs);
  let minY = Math.min(...ys);
  let maxY = Math.max(...ys);
  if (maxX - minX < 1e-4) {
    minX -= 0.01;
    maxX += 0.01;
  }
  if (maxY - minY < 1e-4) {
    minY -= 0.01;
    maxY += 0.01;
  }
  const padX = (maxX - minX) * 0.08;
  const padY = (maxY - minY) * 0.14;
  minX -= padX;
  maxX += padX;
  minY -= padY;
  maxY += padY;
  const x = (v: number) => padL + ((v - minX) / (maxX - minX)) * (W - padL - padR);
  const y = (v: number) => H - padB - ((v - minY) / (maxY - minY)) * (H - padT - padB);
  const line = points.map((p) => `${x(p.volatility).toFixed(1)},${y(p.expectedReturn).toFixed(1)}`).join(' ');
  const dots = points.map((p) => ({ cx: x(p.volatility), cy: y(p.expectedReturn) }));
  const ticksX = Array.from({ length: 4 }, (_, i) => {
    const value = minX + ((maxX - minX) * i) / 3;
    return { value, x: x(value), label: `${(value * 100).toFixed(0)}%` };
  });
  const ticksY = Array.from({ length: 4 }, (_, i) => {
    const value = minY + ((maxY - minY) * i) / 3;
    return { value, y: y(value), label: `${(value * 100).toFixed(0)}%` };
  });
  return {
    W,
    H,
    padL,
    padR,
    padT,
    padB,
    line,
    dots,
    ticksX,
    ticksY,
    current: { cx: x(current.volatility), cy: y(current.expectedReturn) },
  };
});
</script>

<template>
  <div class="tool-shell">
    <div
      v-if="gatewayEnabled"
      class="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-brand-2/30 bg-brand-2/10 px-4 py-3 text-xs text-ink-soft"
      data-testid="gateway-status"
    >
      <span class="chip chip-brand">GATEWAY</span>
      <span v-if="remoteLoading">{{
        tr('Solving /v1/optimize through the gateway…', '正在通过网关调用 /v1/optimize…')
      }}</span>
      <span v-else-if="remoteError" class="text-danger-ink">{{ remoteError }}</span>
      <span v-else>{{
        tr(
          'invest-opt-engine /v1/optimize via gateway; the efficient frontier stays in-browser.',
          'invest-opt-engine /v1/optimize 经网关调用；有效前沿仍在浏览器内计算。'
        )
      }}</span>
    </div>
    <div class="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
      <!-- Controls -->
      <aside class="space-y-5">
        <section class="card p-6">
          <h2 class="text-base font-bold tracking-tight text-ink-strong">
            {{ tr('Data & parameters', '数据与参数') }}
          </h2>

          <div class="mt-4 space-y-2">
            <button
              v-for="(item, key) in presets"
              :key="key"
              type="button"
              class="w-full rounded-xl border px-4 py-3 text-left transition"
              :class="
                presetKey === key
                  ? 'border-brand-2/30 bg-brand-2/10 ring-2 ring-brand-2/20'
                  : 'border-line bg-panel hover:border-brand-2/30'
              "
              @click="presetKey = key as 'demo8' | 'lowvol5'"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="text-sm font-semibold text-ink-strong">{{ presetName(key) }}</span>
                <span class="chip" :class="presetKey === key ? 'chip-brand' : ''"
                  >{{ item.assets.length }} {{ tr('assets', '资产') }}</span
                >
              </div>
              <p class="mt-1 text-xs leading-5 text-faint">{{ presetDescription(key) }}</p>
            </button>
          </div>

          <div class="mt-6">
            <div class="flex items-center justify-between">
              <label class="label mb-0" for="risk-aversion">{{ tr('Risk aversion λ', '风险厌恶系数 λ') }}</label>
              <span class="font-mono text-sm font-semibold text-brand-2-ink">{{ riskAversion.toFixed(2) }}</span>
            </div>
            <input
              id="risk-aversion"
              v-model.number="riskAversion"
              type="range"
              min="0.1"
              max="10"
              step="0.1"
              class="mt-3 w-full accent-brand-2"
            />
            <div class="mt-1 flex justify-between text-[11px] text-muted">
              <span>{{ tr('0.1 · risk-averse', '0.1 · 更重风险') }}</span><span>{{
                tr('10 · return-seeking', '10 · 更重收益')
              }}</span>
            </div>
          </div>

          <div class="mt-6">
            <div class="flex items-center justify-between">
              <label class="label mb-0" for="upper-bound">{{ tr('Single-asset weight cap', '单资产权重上限') }}</label>
              <span class="font-mono text-sm font-semibold text-brand-2-ink">{{ Math.round(upper * 100) }}%</span>
            </div>
            <input
              id="upper-bound"
              v-model.number="upper"
              type="range"
              min="0.25"
              max="1"
              step="0.05"
              class="mt-3 w-full accent-brand-2"
            />
            <div class="mt-1 flex justify-between text-[11px] text-muted"><span>25%</span><span>100%</span></div>
          </div>

          <div class="mt-5 rounded-xl bg-tint-strong px-4 py-3 text-xs leading-5 text-faint">
            {{
              tr(
                'Constraint: sum(w) = 1, 0 ≤ wᵢ ≤ ' +
                  Math.round(upper * 100) +
                  '%. Objective: min ½wᵀΣw − λμᵀw. Returns are synthetic with a fixed seed; covariance is shrunk toward the diagonal and annualized (δ = ' +
                  preset.shrinkage_delta.toFixed(4) +
                  ').',
                '约束：sum(w) = 1，0 ≤ wᵢ ≤ ' +
                  Math.round(upper * 100) +
                  '%；目标：min ½wᵀΣw − λμᵀw。数据为固定随机种子生成的合成收益，协方差经向对角线收缩并年化（δ = ' +
                  preset.shrinkage_delta.toFixed(4) +
                  '）。'
              )
            }}
          </div>
        </section>

        <section class="card p-6">
          <h3 class="text-sm font-semibold text-ink-strong">
            {{ tr('Python / C++ benchmark (measured in repo)', 'Python / C++ 基准（仓库实测）') }}
          </h3>
          <table class="mt-3 w-full text-left text-xs">
            <thead class="text-[11px] uppercase tracking-wide text-muted">
              <tr class="border-b border-line">
                <th class="py-2 font-medium">{{ tr('Implementation', '实现') }}</th>
                <th class="py-2 text-right font-medium">{{ tr('Median time', '中位耗时') }}</th>
              </tr>
            </thead>
            <tbody class="tabular text-ink-soft">
              <tr class="border-b border-line">
                <td class="py-2">{{ tr('Python reference', 'Python 参考实现') }}</td>
                <td class="py-2 text-right">1.116 ms</td>
              </tr>
              <tr class="border-b border-line">
                <td class="py-2">C++17（ctypes）</td>
                <td class="py-2 text-right">0.177 ms</td>
              </tr>
              <tr>
                <td class="py-2 font-semibold text-ink-strong">{{ tr('Speedup', '加速比') }}</td>
                <td class="py-2 text-right font-semibold text-brand-2-ink">6.31×</td>
              </tr>
            </tbody>
          </table>
          <p class="mt-2 text-[11px] leading-5 text-faint">
            {{
              tr(
                'Apple M4 Pro, 8-asset example, median of 300 solves; the ratio applies only to this small problem. This page uses the TypeScript port and matches the Python example.',
                'Apple M4 Pro，8 资产示例，300 次求解中位数；该比例只适用于此小规模问题。本页使用 TypeScript 移植版，结果与 Python 示例一致。'
              )
            }}
          </p>
        </section>
      </aside>

      <!-- Results -->
      <div class="space-y-6">
        <section v-if="result" class="card p-6 sm:p-7">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 class="text-base font-bold tracking-tight text-ink-strong">
                {{ tr('Optimal portfolio', '最优组合') }}
              </h2>
              <p class="mt-1 text-xs text-faint">
                {{ presetName(presetKey) }} · λ = {{ riskAversion.toFixed(2) }} · {{ tr('cap', '上限') }}
                {{ Math.round(upper * 100) }}%
              </p>
            </div>
            <span class="chip" :class="result.converged ? 'chip-ok' : 'chip-warn'"
              >{{ result.converged ? tr('Converged', '已收敛') : tr('Not converged', '未收敛') }} ·
              {{ result.iterations }} {{ tr('iterations', '次迭代') }}</span
            >
          </div>

          <div class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div class="rounded-xl bg-tint-strong px-4 py-3">
              <p class="text-[11px] text-faint">{{ tr('Annualized expected return', '年化期望收益') }}</p>
              <p class="tabular mt-1 text-xl font-bold text-ink-strong">{{ fmtPct(result.expectedReturn) }}</p>
            </div>
            <div class="rounded-xl bg-tint-strong px-4 py-3">
              <p class="text-[11px] text-faint">{{ tr('Annualized volatility', '年化波动率') }}</p>
              <p class="tabular mt-1 text-xl font-bold text-ink-strong">{{ fmtPct(result.volatility) }}</p>
            </div>
            <div class="rounded-xl bg-tint-strong px-4 py-3">
              <p class="text-[11px] text-faint">{{ tr('Sharpe (risk-free rate 0)', 'Sharpe（无风险利率 0）') }}</p>
              <p class="tabular mt-1 text-xl font-bold text-ink-strong">
                {{ result.sharpe === null ? '—' : result.sharpe.toFixed(3) }}
              </p>
            </div>
            <div class="rounded-xl bg-tint-strong px-4 py-3">
              <p class="text-[11px] text-faint">{{ tr('KKT residual', 'KKT 残差') }}</p>
              <p class="tabular mt-1 text-xl font-bold text-ink-strong">{{ result.kktResidual.toExponential(1) }}</p>
            </div>
          </div>

          <!-- weights -->
          <h3 class="mt-7 text-sm font-semibold text-ink-strong">{{ tr('Asset weights', '资产权重') }}</h3>
          <div class="mt-3 space-y-3">
            <div v-for="row in assetRows" :key="row.name">
              <div class="flex items-center justify-between text-xs">
                <span class="font-medium text-ink-soft"
                  >{{ row.name }}
                  <span class="ml-1 font-normal text-muted"
                    >μ {{ fmtPct(row.mu, 1) }} · σ {{ fmtPct(row.vol, 1) }}</span
                  ></span
                >
                <span class="tabular font-mono font-semibold text-ink">{{ fmtPct(row.weight, 1) }}</span>
              </div>
              <div class="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-tint">
                <div
                  class="h-full rounded-full bg-gradient-to-r from-brand-2 to-accent-3 transition-all duration-300"
                  :style="{ width: `${Math.max(0, (row.weight / maxWeight) * 100)}%` }"
                ></div>
              </div>
            </div>
          </div>

          <div class="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[11px] text-faint">
            <span>{{ tr('Objective:', '目标函数值：') }} {{ result.objective.toFixed(8) }}</span>
            <span>{{ tr('Weight sum:', '权重和：') }} {{ result.weights.reduce((a, b) => a + b, 0).toFixed(10) }}</span>
            <span
              >{{ tr('Non-negativity:', '非负约束：') }}
              {{ result.weights.every((w) => w >= -1e-9) ? tr('satisfied', '满足') : tr('violated', '违反') }}</span
            >
          </div>
        </section>

        <section class="card p-6 sm:p-7">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 class="text-base font-bold tracking-tight text-ink-strong">
                {{ tr('Efficient frontier', '有效前沿') }}
              </h2>
              <p class="mt-1 text-xs text-faint">
                {{
                  tr(
                    'Risk aversion is sampled at 9 log-spaced points from 0.001 to 100; the dot marks the current portfolio.',
                    '风险厌恶系数在 0.001–100 之间取 9 个对数等距点；圆点为当前参数对应的组合。'
                  )
                }}
              </p>
            </div>
            <div class="flex items-center gap-3 text-[11px] text-faint">
              <span class="inline-flex items-center gap-1.5"
                ><span class="h-2 w-2 rounded-full bg-brand-2"></span>{{ tr('Frontier', '前沿') }}</span
              >
              <span class="inline-flex items-center gap-1.5"
                ><span class="h-2.5 w-2.5 rounded-full border-2 border-danger bg-panel"></span
                >{{ tr('Current', '当前') }}</span
              >
            </div>
          </div>

          <div v-if="chart" class="mt-4">
            <svg
              :viewBox="`0 0 ${chart.W} ${chart.H}`"
              class="h-auto w-full"
              role="img"
              :aria-label="
                tr('Efficient frontier: annualized volatility vs annualized return', '有效前沿：年化波动率与年化收益')
              "
            >
              <!-- grid -->
              <g>
                <template v-for="tick in chart.ticksY" :key="`y-${tick.label}`">
                  <line
                    :x1="chart.padL"
                    :x2="chart.W - chart.padR"
                    :y1="tick.y"
                    :y2="tick.y"
                    class="stroke-line"
                    stroke-width="1"
                  />
                  <text :x="chart.padL - 8" :y="tick.y + 3.5" text-anchor="end" font-size="10" class="fill-muted">
                    {{ tick.label }}
                  </text>
                </template>
                <template v-for="tick in chart.ticksX" :key="`x-${tick.label}`">
                  <line
                    :x1="tick.x"
                    :x2="tick.x"
                    :y1="chart.padT"
                    :y2="chart.H - chart.padB"
                    class="stroke-line"
                    stroke-width="1"
                  />
                  <text
                    :x="tick.x"
                    :y="chart.H - chart.padB + 16"
                    text-anchor="middle"
                    font-size="10"
                    class="fill-muted"
                  >
                    {{ tick.label }}
                  </text>
                </template>
              </g>
              <!-- axes -->
              <line
                :x1="chart.padL"
                :x2="chart.padL"
                :y1="chart.padT"
                :y2="chart.H - chart.padB"
                class="stroke-line-strong"
                stroke-width="1"
              />
              <line
                :x1="chart.padL"
                :x2="chart.W - chart.padR"
                :y1="chart.H - chart.padB"
                :y2="chart.H - chart.padB"
                class="stroke-line-strong"
                stroke-width="1"
              />
              <!-- frontier -->
              <polyline
                :points="chart.line"
                fill="none"
                class="stroke-brand-2"
                stroke-width="2.5"
                stroke-linejoin="round"
                stroke-linecap="round"
              />
              <circle
                v-for="(dot, i) in chart.dots"
                :key="i"
                :cx="dot.cx"
                :cy="dot.cy"
                r="3.2"
                class="fill-panel-strong stroke-brand-2"
                stroke-width="2"
              />
              <!-- current -->
              <circle
                :cx="chart.current.cx"
                :cy="chart.current.cy"
                r="6"
                class="fill-panel-strong stroke-danger"
                stroke-width="3"
              />
              <text :x="chart.padL" :y="chart.H - 6" font-size="10" class="fill-muted">
                {{ tr('Annualized volatility →', '年化波动率 →') }}
              </text>
              <text
                :x="10"
                :y="chart.padT - 4"
                font-size="10"
                class="fill-muted"
                transform="rotate(-90 10 40)"
                text-anchor="end"
              >
                {{ tr('Annualized return ↑', '年化收益 ↑') }}
              </text>
            </svg>
          </div>
        </section>

        <section class="card p-6">
          <h3 class="text-sm font-semibold text-ink-strong">
            {{ tr('Implementation notes & limits', '实现说明与限制') }}
          </h3>
          <ul class="mt-3 space-y-2 text-xs leading-5 text-muted">
            <li>
              ·
              {{
                tr(
                  'Solver: exact box + simplex Euclidean projection (bisection on the shift) + FISTA acceleration + adaptive restart; step size is the reciprocal of Σ’s largest eigenvalue, estimated by power iteration.',
                  '求解器：精确的箱约束 + 单纯形欧氏投影（二分求平移量）+ FISTA 加速 + 自适应重启；步长取 Σ 最大特征值的倒数，用幂迭代估计。'
                )
              }}
            </li>
            <li>
              ·
              {{
                tr(
                  'Convergence uses the KKT residual of the projected-gradient mapping; the sample converges in 6 iterations and matches the Python reference and C++ dynamic library.',
                  '收敛判断使用投影梯度映射的 KKT 残差；示例数据上 6 次迭代收敛，与 Python 参考实现和 C++ 动态库结果一致。'
                )
              }}
            </li>
            <li>
              ·
              {{
                tr(
                  'This in-browser demo solves only budget and box constraints with the TypeScript FISTA port; the Python / C++ repo additionally exposes an OSQP backend for sector exposure ceilings and a total L1 turnover cap. The backtest is simplified and synthetic results cannot judge real-market strategy performance.',
                  '本页浏览器演示只用 TypeScript FISTA 移植版求解预算与箱约束；Python / C++ 仓库另提供 OSQP 后端，可加上行业暴露上限与 L1 总换手上限。回测是简化模型，合成数据上的结果不能用于判断策略在真实市场中的表现。'
                )
              }}
            </li>
          </ul>
          <div class="mt-4 flex flex-wrap gap-2">
            <a
              href="https://github.com/Herbariaa/invest-opt-engine"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >{{ tr('Repository source', '仓库源码') }} ↗</a
            >
            <a
              href="https://herbaria.blog/posts/401-invest-opt-engine-python-cpp/"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >{{ tr('Implementation notes', '实现文章') }} ↗</a
            >
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
