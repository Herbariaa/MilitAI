<script setup lang="ts">
import { computed, ref } from 'vue';
import { tr } from '../i18n';

type BenchKey = 'cuda' | 'tensorrt' | 'rag' | 'vllm';

interface BenchRow {
  key: BenchKey;
  label: string;
  sub: string;
  productionEn: string;
  productionZh: string;
  productionNoteEn: string;
  productionNoteZh: string;
  syntheticEn: string;
  syntheticZh: string;
  syntheticNoteEn: string;
  syntheticNoteZh: string;
  accent: string;
}

const rows: BenchRow[] = [
  {
    key: 'cuda',
    label: 'CUDA',
    sub: 'ASSET BACKTEST',
    productionEn: '15min → 2min',
    productionZh: '15min → 2min',
    productionNoteEn: '7.5× · RTX 4090 24GB · 100k-asset batch · VRAM 18GB→9GB · relative error <1e-6',
    productionNoteZh: '7.5× · RTX 4090 24GB · 10 万级资产 · 显存 18GB→9GB · 相对误差 <1e-6',
    syntheticEn: '69.80× / 190.77×',
    syntheticZh: '69.80× / 190.77×',
    syntheticNoteEn:
      'RTX 3070 8GB 69.80× (CPU 412.17ms → CUDA 5.905ms, max_abs_diff 4.17e-6) · RTX 4090 190.77× (CPU 655.61ms → 3.4367ms)',
    syntheticNoteZh:
      'RTX 3070 8GB 69.80×（CPU 412.17ms → CUDA 5.905ms，max_abs_diff 4.17e-6）· RTX 4090 190.77×（CPU 655.61ms → 3.4367ms）',
    accent: '#38bdf8',
  },
  {
    key: 'tensorrt',
    label: 'TensorRT',
    sub: 'FP16 RISK MLP',
    productionEn: '8.5ms → 4.2ms',
    productionZh: '8.5ms → 4.2ms',
    productionNoteEn: '≈2.0× · 64-dim risk-scoring MLP · batch 32 · AUC 0.892→0.891',
    productionNoteZh: '≈2.0× · 64 维风险评分 MLP · batch 32 · AUC 0.892→0.891',
    syntheticEn: '1.0014×',
    syntheticZh: '1.0014×',
    syntheticNoteEn:
      'Tiny 64→128→64→1 MLP · RTX 3070: AUC 0.890829 unchanged, kernel-launch bound · RTX 4090 FP16 p50 0.022656ms, AUC 0.890902→0.890907',
    syntheticNoteZh:
      '小型 64→128→64→1 MLP · RTX 3070：AUC 0.890829 不变，kernel launch 开销主导 · RTX 4090 FP16 p50 0.022656ms，AUC 0.890902→0.890907',
    accent: '#34d399',
  },
  {
    key: 'rag',
    label: 'RAG',
    sub: 'RERANK EVALUATION',
    productionEn: 'Recall@5 0.72 → 0.86',
    productionZh: 'Recall@5 0.72 → 0.86',
    productionNoteEn: '+0.14 · 200 human-labeled queries · P99 180ms',
    productionNoteZh: '+0.14 · 200 条人工标注查询 · P99 180ms',
    syntheticEn: '+0.070',
    syntheticZh: '+0.070',
    syntheticNoteEn:
      'Recall@5 0.885→0.955 · 200 synthetic queries · 95% CI [0.035, 0.110] · McNemar p=0.00052 · P50 +~90ms',
    syntheticNoteZh: 'Recall@5 0.885→0.955 · 200 条合成查询 · 95% CI [0.035, 0.110] · McNemar p=0.00052 · P50 +约 90ms',
    accent: '#818cf8',
  },
  {
    key: 'vllm',
    label: 'vLLM',
    sub: 'SERVING MEASURED',
    productionEn: 'POC stage',
    productionZh: 'POC 阶段',
    productionNoteEn:
      'vLLM + Agent microservices, K8s, Prometheus / Grafana load tests and a latency / throughput / resource baseline report',
    productionNoteZh: 'vLLM + Agent 微服务、K8s、Prometheus / Grafana 压测与延迟/吞吐/资源基线报告',
    syntheticEn: '1,882.3 tok/s',
    syntheticZh: '1,882.3 tok/s',
    syntheticNoteEn:
      'RTX 3070 8GB · Qwen2.5-0.5B-Instruct · concurrency 1→8: 265.8→1,882.3 tok/s · TTFT p50 25.60ms · peak VRAM 4,132 MiB · no failures',
    syntheticNoteZh:
      'RTX 3070 8GB · Qwen2.5-0.5B-Instruct · 并发 1→8：265.8→1,882.3 tok/s · TTFT p50 25.60ms · 峰值显存 4,132 MiB · 无失败请求',
    accent: '#c084fc',
  },
];

const activeKey = ref<BenchKey>('cuda');
const active = computed(() => rows.find((row) => row.key === activeKey.value) ?? rows[0]);
</script>

<template>
  <div class="tool-shell space-y-5">
    <div
      class="card overflow-hidden p-6 sm:p-8"
      :style="{ '--accent': active.accent }"
      role="tabpanel"
      :aria-label="`${active.label} ${tr('benchmark results', '基准结果')}`"
    >
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="font-mono text-[10px] tracking-[0.2em] text-slate-500">BENCHMARK CONSOLE / {{ active.sub }}</p>
          <h2 class="mt-2 text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
            {{ active.label }}
            <span class="ml-2 font-mono text-[11px] font-normal tracking-normal text-slate-500"
              >production ↔ synthetic</span
            >
          </h2>
        </div>
        <div
          class="flex flex-wrap gap-1.5 rounded-full border border-slate-700/50 bg-slate-900/50 p-1"
          role="tablist"
          :aria-label="tr('Choose a benchmark', '选择基准')"
        >
          <button
            v-for="row in rows"
            :key="row.key"
            type="button"
            role="tab"
            :aria-selected="activeKey === row.key"
            class="rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.06em] transition"
            :class="activeKey === row.key ? 'bg-slate-100 text-slate-950' : 'text-slate-400 hover:text-slate-100'"
            @click="activeKey = row.key"
          >
            {{ row.label }}
          </button>
        </div>
      </div>

      <div class="mt-7 grid gap-4 lg:grid-cols-2">
        <section class="rounded-2xl border border-slate-700/40 bg-[#060b17]/70 p-5 sm:p-6">
          <div class="flex items-center gap-2">
            <span class="h-1.5 w-1.5 rounded-full bg-amber-300"></span>
            <p class="font-mono text-[10px] tracking-[0.16em] text-amber-200/80">PRODUCTION REFERENCE</p>
          </div>
          <p class="mt-5 font-mono text-[11px] leading-6 text-slate-500">
            private company project · production reference
          </p>
          <p class="mt-2 text-2xl font-bold tracking-[-0.03em] text-slate-100 sm:text-3xl">
            {{ tr(active.productionEn, active.productionZh) }}
          </p>
          <p class="mt-3 text-sm leading-7 text-slate-400">
            {{ tr(active.productionNoteEn, active.productionNoteZh) }}
          </p>
          <p class="mt-5 border-t border-slate-800/70 pt-4 text-xs leading-6 text-slate-500">
            {{
              tr(
                'Code and data are private and cannot be reproduced here; these numbers stand only as production references.',
                '代码与数据不公开，无法在这个页面复现；这里的数字只作为生产经历参考。'
              )
            }}
          </p>
        </section>

        <section class="rounded-2xl border border-slate-700/40 bg-[#060b17]/70 p-5 sm:p-6">
          <div class="flex items-center gap-2">
            <span class="h-1.5 w-1.5 rounded-full" :style="{ backgroundColor: active.accent }"></span>
            <p class="font-mono text-[10px] tracking-[0.16em]" :style="{ color: active.accent }">
              PUBLIC SYNTHETIC BENCHMARK
            </p>
          </div>
          <p class="mt-5 font-mono text-[11px] leading-6 text-slate-500">github.com/Herbariaa/ai-prod-bench</p>
          <p class="mt-2 text-2xl font-bold tracking-[-0.03em] text-slate-100 sm:text-3xl">
            {{ tr(active.syntheticEn, active.syntheticZh) }}
          </p>
          <p class="mt-3 text-sm leading-7 text-slate-400">{{ tr(active.syntheticNoteEn, active.syntheticNoteZh) }}</p>
          <p class="mt-5 border-t border-slate-800/70 pt-4 text-xs leading-6 text-slate-500">
            {{
              tr(
                'Fixed workloads, scripts and JSON in the public repo are reproducible. They use a different synthetic dataset, not a copy of the company workload.',
                '公开仓库中的固定负载、脚本与 JSON 可复现；它用的是另一套合成数据，不是公司 workload 的复制品。'
              )
            }}
          </p>
        </section>
      </div>

      <div
        class="mt-5 flex flex-col gap-2 rounded-xl border px-4 py-3 text-xs leading-6 sm:flex-row sm:items-center sm:justify-between"
        :style="{ borderColor: 'color-mix(in srgb, ' + active.accent + ' 28%, transparent)' }"
      >
        <p class="text-slate-400">
          <span class="font-medium text-slate-200">{{ tr('Scope note:', '口径提醒：') }}</span>
          {{
            tr(
              'Production references and public synthetic measurements are not directly comparable. A higher public speedup does not mean the production system is faster.',
              '生产参考与公开合成实测不可直接比较；“公开测出更高的加速比”不等于生产系统更快。'
            )
          }}
        </p>
        <a
          href="https://github.com/Herbariaa/ai-prod-bench/blob/master/docs/methodology.md"
          target="_blank"
          rel="noopener"
          class="shrink-0 font-mono text-[10px] tracking-[0.08em] text-cyan-200 hover:text-cyan-100"
          >METHODOLOGY ↗</a
        >
      </div>
    </div>

    <p class="px-1 text-xs leading-6 text-slate-500">
      {{
        tr(
          'Public synthetic numbers are now checked in for RTX 3070 / 4090 CUDA, TensorRT, RAG and RTX 3070 vLLM serving. Production references remain private and are not comparable; synthetic results are not production SLAs.',
          '公开合成实测已入库：RTX 3070 / 4090 的 CUDA、TensorRT、RAG 与 RTX 3070 vLLM serving。生产参考仍然私有且不可直接比较；合成结果不是生产 SLA。'
        )
      }}
    </p>
  </div>
</template>
