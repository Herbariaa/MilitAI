<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import corpusData from '../data/corpus.json';
import queriesStandard from '../data/queries_standard.json';
import queriesHard from '../data/queries_hard.json';
import { gatewayEnabled, invokeGateway } from '../lib/gateway';
import {
  RagPipeline,
  evaluateRetrieval,
  type AnswerResult,
  type EvalQuery,
  type RagDocument,
  type RetrievalEval,
  type RetrievalMode,
} from '../lib/rag';
import { tr } from '../i18n';

const corpus = corpusData as RagDocument[];
const pipeline = new RagPipeline(5);
const chunkCount = pipeline.index(corpus);
const chunks = pipeline.chunks;

const query = ref('最大回撤如何计算？');
const mode = ref<RetrievalMode>('hybrid');
const rerank = ref(true);
const topK = ref(5);

const examples = [
  {
    labelEn: 'Max drawdown',
    labelZh: '最大回撤怎么算',
    query: '最大回撤如何计算？',
    mode: 'hybrid' as RetrievalMode,
    rerank: true,
  },
  {
    labelEn: 'TAM / SAM / SOM',
    labelZh: 'TAM / SAM / SOM',
    query: 'TAM、SAM、SOM 分别是什么意思？',
    mode: 'hybrid' as RetrievalMode,
    rerank: true,
  },
  {
    labelEn: 'Cooling-off period',
    labelZh: '冷静期',
    query: '签完基金合同后投资者多久内可以反悔不买？',
    mode: 'hybrid' as RetrievalMode,
    rerank: false,
  },
  {
    labelEn: 'Sortino ratio',
    labelZh: '索提诺比率',
    query: '索提诺比率的分母用的是什么？',
    mode: 'hybrid' as RetrievalMode,
    rerank: true,
  },
  {
    labelEn: 'Profit vs. cash flow',
    labelZh: '利润与现金流背离',
    query: '公司账上利润不少但经营现金一直流出说明什么？',
    mode: 'hybrid' as RetrievalMode,
    rerank: true,
  },
];

const localResult = computed(() =>
  pipeline.answer(query.value, {
    topK: topK.value,
    mode: mode.value,
    rerank: mode.value === 'hybrid' ? rerank.value : false,
  })
);

// ---------------------------------------------------------------- gateway mode
interface GatewayCitation {
  index: number;
  chunk_id: string;
  doc_id: string;
  title: string;
  heading_path: string;
  score: number;
  text: string;
}

interface GatewayAnswer {
  answer: string;
  mode: string;
  citations: GatewayCitation[];
  latency_ms?: number | null;
}

const emptyResult: AnswerResult = { answer: '', mode: 'no-answer', hits: [] };
const remoteResult = ref<AnswerResult | null>(null);
const remoteLoading = ref(false);
const remoteError = ref('');
let requestSeq = 0;
let debounceTimer: ReturnType<typeof setTimeout> | undefined;

const result = computed(() => (gatewayEnabled ? (remoteResult.value ?? emptyResult) : localResult.value));

function toAnswer(data: GatewayAnswer): AnswerResult {
  return {
    answer: data.answer,
    mode: data.mode === 'no-answer' ? 'no-answer' : 'extractive',
    hits: data.citations.map((citation) => ({
      chunk: {
        chunk_id: citation.chunk_id,
        doc_id: citation.doc_id,
        title: citation.title,
        heading_path: citation.heading_path,
        text: citation.text,
        ordinal: citation.index,
      },
      score: citation.score,
    })),
  };
}

async function loadRemoteAnswer() {
  const seq = ++requestSeq;
  remoteLoading.value = true;
  remoteError.value = '';
  try {
    const data = await invokeGateway<GatewayAnswer>('docrag', 'qa', {
      query: query.value,
      top_k: topK.value,
      mode: mode.value,
      rerank: mode.value === 'hybrid' ? rerank.value : false,
      use_llm: false,
    });
    if (seq !== requestSeq) return;
    remoteResult.value = toAnswer(data);
  } catch (error) {
    if (seq !== requestSeq) return;
    remoteResult.value = null;
    remoteError.value = error instanceof Error ? error.message : String(error);
  } finally {
    if (seq === requestSeq) remoteLoading.value = false;
  }
}

watch(
  [query, mode, rerank, topK],
  () => {
    if (!gatewayEnabled) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(loadRemoteAnswer, 250);
  },
  { immediate: true }
);

onBeforeUnmount(() => {
  if (debounceTimer) clearTimeout(debounceTimer);
});

function pickExample(example: (typeof examples)[number]) {
  query.value = example.query;
  mode.value = example.mode;
  rerank.value = example.rerank;
}

function selectConfig(nextMode: RetrievalMode, nextRerank: boolean) {
  mode.value = nextMode;
  rerank.value = nextRerank;
}

const configButtons: Array<{
  key: string;
  labelEn: string;
  labelZh: string;
  mode: RetrievalMode;
  rerank: boolean;
}> = [
  { key: 'bm25', labelEn: 'BM25', labelZh: 'BM25', mode: 'bm25', rerank: false },
  { key: 'vector', labelEn: 'Vector', labelZh: '向量', mode: 'vector', rerank: false },
  { key: 'hybrid', labelEn: 'Hybrid RRF', labelZh: '混合 RRF', mode: 'hybrid', rerank: false },
  { key: 'hybrid-rerank', labelEn: 'Hybrid + rerank', labelZh: '混合 + 重排', mode: 'hybrid', rerank: true },
];

function isActive(button: (typeof configButtons)[number]) {
  return mode.value === button.mode && (button.mode !== 'hybrid' || rerank.value === button.rerank);
}

// ------------------------------------------------------------- evaluation
const evalKey = ref<'hard' | 'standard'>('hard');
const evalCache = new Map<string, RetrievalEval[]>();
const evalLabels: Record<string, { en: string; zh: string }> = {
  bm25: { en: 'BM25', zh: 'BM25' },
  vector: { en: 'Vector (hashed)', zh: 'Vector（哈希）' },
  hybrid: { en: 'Hybrid (RRF)', zh: 'Hybrid（RRF）' },
  'hybrid+rerank': { en: 'Hybrid + rerank', zh: 'Hybrid + 重排' },
};

function computeEval(key: 'hard' | 'standard'): RetrievalEval[] {
  if (evalCache.has(key)) return evalCache.get(key)!;
  const samples = (key === 'hard' ? queriesHard : queriesStandard) as EvalQuery[];
  const rows = [
    evaluateRetrieval(pipeline, samples, 'bm25', false),
    evaluateRetrieval(pipeline, samples, 'vector', false),
    evaluateRetrieval(pipeline, samples, 'hybrid', false),
    evaluateRetrieval(pipeline, samples, 'hybrid', true),
  ];
  evalCache.set(key, rows);
  return rows;
}

const evalRows = computed(() => computeEval(evalKey.value));

function fmt(value: number, digits = 4) {
  return value.toFixed(digits);
}

function fmtScore(value: number | undefined) {
  if (value === undefined) return '—';
  return value.toFixed(4);
}

const openChunkDoc = ref('');
const docTitles = [...new Set(chunks.map((chunk) => chunk.doc_id))];
const visibleChunks = computed(() =>
  openChunkDoc.value ? chunks.filter((chunk) => chunk.doc_id === openChunkDoc.value) : chunks
);
</script>

<template>
  <div class="tool-shell space-y-6">
    <div
      v-if="gatewayEnabled"
      class="flex flex-wrap items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/60 px-4 py-3 text-xs text-slate-700"
      data-testid="gateway-status"
    >
      <span class="chip chip-brand">GATEWAY</span>
      <span v-if="remoteLoading">{{
        tr('Querying docrag /v1/qa through the gateway…', '正在通过网关调用 docrag /v1/qa…')
      }}</span>
      <span v-else-if="remoteError" class="text-rose-600">{{ remoteError }}</span>
      <span v-else>{{
        tr(
          'docrag /v1/qa via gateway; eval tables stay in-browser.',
          'docrag /v1/qa 经网关调用；评测表仍在浏览器内计算。'
        )
      }}</span>
    </div>
    <div class="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
      <div class="space-y-6">
        <!-- Search -->
        <section class="card p-6 sm:p-7">
          <label class="label" for="docrag-query">{{ tr('Question', '问题') }}</label>
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div class="min-w-0 flex-1">
              <input
                id="docrag-query"
                v-model="query"
                class="field"
                type="text"
                :placeholder="tr('e.g. How is max drawdown calculated?', '例如：最大回撤如何计算？')"
                autocomplete="off"
              />
            </div>
            <select v-model.number="topK" class="field shrink-0" style="width: 7rem" aria-label="top_k">
              <option :value="3">top 3</option>
              <option :value="5">top 5</option>
              <option :value="8">top 8</option>
            </select>
          </div>

          <div class="mt-4 flex flex-wrap items-center gap-2">
            <span class="text-xs font-medium text-slate-500">{{ tr('Examples:', '示例：') }}</span>
            <button
              v-for="example in examples"
              :key="example.labelEn"
              type="button"
              class="chip transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              @click="pickExample(example)"
            >
              {{ tr(example.labelEn, example.labelZh) }}
            </button>
          </div>

          <div class="mt-5 flex flex-wrap items-center gap-2">
            <span class="text-xs font-medium text-slate-500">{{ tr('Retrieval:', '检索配置：') }}</span>
            <div class="inline-flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1">
              <button
                v-for="button in configButtons"
                :key="button.key"
                type="button"
                class="rounded-lg px-3 py-1.5 text-xs font-medium transition"
                :class="isActive(button) ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'"
                @click="selectConfig(button.mode, button.rerank)"
              >
                {{ tr(button.labelEn, button.labelZh) }}
              </button>
            </div>
          </div>

          <div
            class="mt-5 rounded-xl border border-indigo-100 bg-indigo-50/60 px-4 py-3 text-sm leading-6 text-slate-700"
          >
            <span class="mr-2 rounded-md bg-white px-1.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-600"
              >extractive</span
            >
            {{
              gatewayEnabled && remoteLoading
                ? tr('Querying docrag through the gateway…', '正在通过网关查询 docrag…')
                : gatewayEnabled && remoteError
                  ? remoteError
                  : result.answer
            }}
          </div>
          <p class="mt-2 text-xs leading-5 text-slate-500">
            <template v-if="gatewayEnabled">
              {{
                tr(
                  'Gateway mode: answer and citations come from the configured docrag backend with LLM generation disabled; the gateway records caller, latency and status.',
                  '网关模式：回答与引用来自已配置的 docrag 后端，关闭 LLM 生成；网关自动记录调用方、延迟与状态。'
                )
              }}
            </template>
            <template v-else>
              {{
                tr(
                  'Offline extractive answer: picks the sentence with the highest query-term overlap from the top-3 chunks and attaches citation numbers. No LLM call.',
                  '这是离线抽取式回答：从 top-3 片段中挑选与问题词项重合度最高的句子，并附上引用编号，没有调用 LLM。'
                )
              }}
            </template>
          </p>
        </section>

        <!-- Hits -->
        <section class="space-y-3">
          <div class="flex items-center justify-between px-1">
            <h2 class="text-sm font-semibold text-slate-800">{{ tr('Retrieved chunks', '召回片段') }}</h2>
            <span class="text-xs text-slate-500"
              >{{ result.hits.length }} {{ tr('hits', '条') }} · {{ chunkCount }} chunks</span
            >
          </div>

          <article v-for="(hit, index) in result.hits" :key="hit.chunk.chunk_id" class="card p-5">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <span
                    class="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-indigo-600 px-1.5 text-xs font-semibold text-white"
                    >[{{ index + 1 }}]</span
                  >
                  <h3 class="truncate text-sm font-semibold text-slate-900">
                    {{ hit.chunk.title }}
                    <span v-if="hit.chunk.heading_path" class="font-normal text-slate-500">
                      · {{ hit.chunk.heading_path }}</span
                    >
                  </h3>
                </div>
                <p class="mt-1.5 font-mono text-[11px] text-slate-400">{{ hit.chunk.chunk_id }}</p>
              </div>
              <div class="flex flex-wrap gap-1.5 font-mono text-[11px]">
                <span v-if="hit.bm25 !== undefined" class="chip">bm25 {{ fmtScore(hit.bm25) }}</span>
                <span v-if="hit.vector !== undefined" class="chip">vector {{ fmtScore(hit.vector) }}</span>
                <span class="chip">{{ gatewayEnabled ? 'score' : 'rrf' }} {{ hit.score.toFixed(4) }}</span>
                <span v-if="hit.rerankScore !== undefined" class="chip chip-brand"
                  >rerank {{ hit.rerankScore.toFixed(4) }}</span
                >
              </div>
            </div>
            <p class="mt-3 text-sm leading-7 text-slate-600">{{ hit.chunk.text }}</p>
          </article>
        </section>
      </div>

      <!-- Sidebar -->
      <aside class="space-y-5">
        <!-- Evaluation -->
        <section class="card p-6">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h2 class="text-base font-bold tracking-tight text-slate-950">
                {{ tr('Retrieval evaluation', '检索评测') }}
              </h2>
              <p class="mt-1 text-xs leading-5 text-slate-500">
                {{
                  tr(
                    'Recomputed in-browser; qrels are labeled at document + section level.',
                    '浏览器内实时重跑，qrels 标到「文档 + 章节」。'
                  )
                }}
              </p>
            </div>
            <div class="inline-flex shrink-0 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                class="rounded-md px-2.5 py-1 text-[11px] font-medium transition"
                :class="evalKey === 'hard' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500'"
                @click="evalKey = 'hard'"
              >
                {{ tr('Rewritten 12', '改写 12') }}
              </button>
              <button
                type="button"
                class="rounded-md px-2.5 py-1 text-[11px] font-medium transition"
                :class="evalKey === 'standard' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500'"
                @click="evalKey = 'standard'"
              >
                {{ tr('Standard 26', '标准 26') }}
              </button>
            </div>
          </div>

          <div class="mt-4 overflow-x-auto">
            <table class="w-full min-w-[320px] text-left text-xs">
              <thead class="text-[11px] uppercase tracking-wide text-slate-400">
                <tr class="border-b border-slate-100">
                  <th class="py-2 pr-2 font-medium">{{ tr('Config', '配置') }}</th>
                  <th class="px-1.5 py-2 text-right font-medium">R@1</th>
                  <th class="px-1.5 py-2 text-right font-medium">R@3</th>
                  <th class="px-1.5 py-2 text-right font-medium">R@5</th>
                  <th class="px-1.5 py-2 text-right font-medium">MRR</th>
                  <th class="py-2 pl-1.5 text-right font-medium">ms</th>
                </tr>
              </thead>
              <tbody class="tabular text-slate-700">
                <tr v-for="row in evalRows" :key="row.key" class="border-b border-slate-50 last:border-0">
                  <td class="py-2 pr-2 font-medium text-slate-800">
                    {{ evalLabels[row.key] ? tr(evalLabels[row.key].en, evalLabels[row.key].zh) : row.key }}
                  </td>
                  <td class="px-1.5 py-2 text-right">{{ fmt(row.recall1) }}</td>
                  <td class="px-1.5 py-2 text-right">{{ fmt(row.recall3) }}</td>
                  <td class="px-1.5 py-2 text-right">{{ fmt(row.recall5) }}</td>
                  <td class="px-1.5 py-2 text-right">{{ fmt(row.mrr) }}</td>
                  <td class="py-2 pl-1.5 text-right text-slate-500">{{ row.avgLatencyMs.toFixed(3) }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p class="mt-3 text-xs leading-5 text-slate-500">
            {{
              tr(
                'The table is computed live and matches the Python repo’s offline evaluation. Latency is the mean single query in this browser, not server performance. On the rewritten set, reranking lifts hybrid R@3 from 0.8333 to 0.9167 (one extra hit); the sample is small, so treat it as directional.',
                '上表由本页面即时计算，数值与 Python 仓库离线评测一致；耗时是本机浏览器内的单次查询均值，不代表服务器性能。改写集上重排使 hybrid 的 R@3 从 0.8333 提高到 0.9167（多命中 1 条），样本量小，仅作参考。'
              )
            }}
          </p>
        </section>

        <!-- Corpus -->
        <section class="card p-6">
          <div class="flex items-center justify-between gap-3">
            <h2 class="text-base font-bold tracking-tight text-slate-950">{{ tr('Corpus chunks', '语料分块') }}</h2>
            <span class="chip">{{ chunkCount }} chunks</span>
          </div>
          <select
            v-model="openChunkDoc"
            class="field mt-3 text-xs"
            :aria-label="tr('Filter by document', '按文档筛选')"
          >
            <option value="">{{ tr('All documents', '全部文档') }}</option>
            <option v-for="docId in docTitles" :key="docId" :value="docId">{{ docId }}</option>
          </select>
          <div class="scroll-thin mt-3 max-h-72 space-y-2 overflow-auto pr-1">
            <div
              v-for="chunk in visibleChunks"
              :key="chunk.chunk_id"
              class="rounded-lg border border-slate-100 bg-slate-50/60 px-3 py-2"
            >
              <p class="font-mono text-[10px] text-slate-400">{{ chunk.chunk_id }}</p>
              <p class="mt-0.5 text-xs font-medium text-slate-700">
                {{ chunk.title }}<span v-if="chunk.heading_path"> · {{ chunk.heading_path }}</span>
              </p>
              <p class="mt-1 line-clamp-2 text-[11px] leading-5 text-slate-500">{{ chunk.text }}</p>
            </div>
          </div>
        </section>

        <section class="card p-6">
          <h3 class="text-sm font-semibold text-slate-900">{{ tr('Implementation notes', '实现说明') }}</h3>
          <ul class="mt-3 space-y-2 text-xs leading-5 text-slate-600">
            <li>
              ·
              {{
                tr(
                  'Chunking: split by Markdown headings, keep heading_path, slide by sentence at overflow.',
                  '分块：按 Markdown 标题层级切分，保留 heading_path，超长章节按句子边界滑窗。'
                )
              }}
            </li>
            <li>
              ·
              {{
                tr(
                  'Retrieval: BM25 + 2048-dim TF-IDF hashed vectors, fused with RRF; reranking is a lexical baseline.',
                  '检索：BM25 + 2048 维 TF-IDF 特征哈希向量，经 RRF 融合；重排为词面特征基线。'
                )
              }}
            </li>
            <li>
              ·
              {{
                tr(
                  'The vector channel only captures lexical overlap, not semantics; swap in BGE and rerun on the same eval set.',
                  '向量通道只捕捉词面重叠，不是语义模型；替换为 BGE 等 embedding 后需在同一评测集上重跑。'
                )
              }}
            </li>
          </ul>
          <div class="mt-4 flex flex-wrap gap-2">
            <a
              href="https://github.com/Herbariaa/docrag"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >{{ tr('Repository source', '仓库源码') }} ↗</a
            >
            <a
              href="https://herbaria.blog/posts/400-docrag-rag-evaluation/"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >{{ tr('Implementation notes', '实现文章') }} ↗</a
            >
          </div>
        </section>
      </aside>
    </div>
  </div>
</template>
