<script setup lang="ts">
import { computed } from 'vue';
import ProjectCarousel from '../components/ProjectCarousel.vue';
import { liveCount, projects as sourceProjects } from '../data/projects';
import { localizedProjects, localizedWritingPieces, writingExcerpt, writingTitle } from '../data/localize';
import { tr } from '../i18n';

const projects = computed(() => localizedProjects());
const testedRepos = 7;
const articles = 74;

const stats = [
  {
    value: String(sourceProjects.length).padStart(2, '0'),
    labelEn: 'Open-source builds',
    labelZh: '开源作品',
    note: 'OPEN-SOURCE BUILDS',
  },
  { value: String(liveCount).padStart(2, '0'), labelEn: 'Live demos', labelZh: '在线工具', note: 'LIVE DEMOS' },
  { value: String(testedRepos).padStart(2, '0'), labelEn: 'Tested repos', labelZh: '测试仓库', note: 'TESTED + CI' },
  { value: String(articles).padStart(2, '0'), labelEn: 'Field notes', labelZh: '技术文章', note: 'FIELD NOTES' },
];

const tokens = [
  'MATHEMATICAL OPTIMIZATION',
  'RAG',
  'CUDA',
  'TENSORRT',
  'VLLM',
  'LLM AGENTS',
  'FASTAPI',
  'SPRING BOOT',
  'VUE 3',
  'DOCUMENT INTELLIGENCE',
  'EVALUATION',
  'OPEN SOURCE',
];

const capabilities = [
  {
    no: '01',
    en: 'INGEST',
    subEn: 'Data ingest',
    subZh: '数据入口',
    titleEn: 'Turn unstructured documents into searchable Markdown.',
    titleZh: '把非结构化文档，变成可检索的 Markdown。',
    bodyEn:
      'DOCX keeps headings, tables and paragraphs; PDF extracts its text layer; images are OCRed. Use it online or self-host the full pipeline.',
    bodyZh: 'DOCX 保留标题、表格与段落结构；PDF 提取文本层；图片做 OCR。在线即用，也能本地私有化。',
    to: '/projects/any2md',
    tags: ['Any2MD', 'Browser-native', 'Local OCR'],
    accent: '#22d3ee',
  },
  {
    no: '02',
    en: 'RETRIEVE',
    subEn: 'Retrieval & evaluation',
    subZh: '检索与评测',
    titleEn: 'Make every RAG layer an ablation you can run.',
    titleZh: '把 RAG 的每一层，变成可消融的实验。',
    bodyEn:
      'Chunking, BM25, vectors, RRF, reranking and cited answers can be toggled; Recall@K / MRR and latency are reported together.',
    bodyZh: '分块、BM25、向量、RRF、重排和引用回答全部可开关；Recall@K / MRR 与延迟一起报告。',
    to: '/projects/docrag',
    tags: ['docrag', 'ai-prod-bench', 'BM25 + RRF'],
    accent: '#818cf8',
  },
  {
    no: '03',
    en: 'OPTIMIZE',
    subEn: 'Optimization & acceleration',
    subZh: '数值优化与加速',
    titleEn: 'From an objective to a shippable C++ / CUDA implementation.',
    titleZh: '从目标函数，到 C++ / CUDA 的可交付实现。',
    bodyEn:
      'Box-constrained projection, FISTA, Python/C++ parity, and a clean line between production references and synthetic benchmarks.',
    bodyZh: '箱约束投影、FISTA、Python/C++ 对拍，以及生产参考与合成 benchmark 的清晰边界。',
    to: '/projects/invest-opt-engine',
    tags: ['invest-opt-engine', 'ai-prod-bench', 'FISTA'],
    accent: '#34d399',
  },
  {
    no: '04',
    en: 'GOVERN',
    subEn: 'Runtime governance',
    subZh: '运行时治理',
    titleEn: 'Give every Agent action an auditable boundary.',
    titleZh: '让 Agent 的每个动作，都留下可审计的边界。',
    bodyEn:
      'Risk tiers, fail-closed approval, budgets, transient-only retries and redacted JSONL traces — enforced in code, not in prompts.',
    bodyZh: '风险分级、fail-closed 审批、预算、仅瞬时错误可重试，以及脱敏 JSONL 轨迹。',
    to: '/projects/agent-guard',
    tags: ['agent-guard', 'militai-gateway', 'Human-in-the-loop'],
    accent: '#fb7185',
  },
];

const writing = computed(() => localizedWritingPieces());
const featuredWriting = computed(() => writing.value[0]);
const moreWriting = computed(() => writing.value.slice(1));
const marqueeTokens = [...tokens, ...tokens];
</script>

<template>
  <div class="overflow-hidden">
    <section class="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-14 sm:pt-20 lg:pb-24 lg:pt-24">
      <div class="relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div class="relative z-10">
          <p class="eyebrow rise">OPEN-SOURCE AI ENGINEERING LAB / EST. 2026</p>
          <h1
            class="display rise mt-7 text-[3.3rem] text-ink-strong sm:text-[4.8rem] lg:text-[5.7rem]"
            style="animation-delay: 60ms"
          >
            <span class="block">Militate against</span>
            <span class="gradient-text block">the odds.</span>
          </h1>
          <p
            class="rise mt-7 max-w-xl text-xl font-medium leading-9 text-ink sm:text-2xl"
            style="animation-delay: 120ms"
          >
            {{
              tr('Build AI systems that can be run, measured and reproduced.', '把 AI 做成能被运行、评测与复现的系统。')
            }}
          </p>
          <p class="rise mt-4 max-w-xl text-[15px] leading-8 text-muted" style="animation-delay: 180ms">
            {{
              tr(
                'MilitAI is where I keep my open-source projects: document tools, optimization engines, Agent runtimes and inference benchmarks. Some are demos you can try in the browser; others come with data, scripts and notes about what failed.',
                'MilitAI 是我放开源项目的地方：文档工具、优化引擎、Agent 运行时和推理基准。有些是能直接在浏览器里试的 Demo，有些带着数据、脚本和踩坑记录。'
              )
            }}
          </p>

          <div class="rise mt-9 flex flex-wrap items-center gap-3" style="animation-delay: 240ms">
            <a href="#matrix" class="btn btn-primary">
              {{ tr('Explore the matrix', '探索项目矩阵') }}
              <span aria-hidden="true">↓</span>
            </a>
            <router-link to="/about" class="btn btn-secondary">{{ tr('Meet MilitAI', '认识 MilitAI') }}</router-link>
            <a href="https://github.com/Herbariaa" target="_blank" rel="noopener" class="btn btn-ghost">
              GitHub
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div
            class="rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] tracking-[0.12em] text-faint"
            style="animation-delay: 300ms"
          >
            <span class="inline-flex items-center gap-2"
              ><span class="h-1.5 w-1.5 rounded-full bg-success"></span
              >{{ tr('ALL DEMOS RUN IN YOUR BROWSER', '所有演示均在浏览器内运行') }}</span
            >
            <span class="hidden h-3 w-px bg-tint sm:block"></span>
            <span>{{ tr('NO LOGIN. NO TRACKING. SYNTHETIC DATA.', '无需登录 · 不追踪 · 合成数据') }}</span>
          </div>
        </div>

        <div class="rise relative mx-auto w-full max-w-[35rem]" style="animation-delay: 160ms">
          <div
            class="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[25rem] w-[25rem] -translate-x-1/2 -translate-y-1/2"
          >
            <div class="hero-orbit inset-0"></div>
            <div class="hero-orbit hero-orbit--inner inset-[12%]"></div>
          </div>
          <div class="terminal">
            <div class="terminal-bar">
              <span class="terminal-dot bg-danger/80"></span>
              <span class="terminal-dot bg-warning/80"></span>
              <span class="terminal-dot bg-success/80"></span>
              <span class="ml-2 font-mono text-[10px] text-faint">militai@projects — ~/projects</span>
              <span class="ml-auto font-mono text-[9px] tracking-[0.16em] text-brand-ink/70">● ONLINE</span>
            </div>
            <div class="space-y-4 p-5 font-mono text-[12px] leading-6 sm:p-7 sm:text-[13px]">
              <div>
                <p><span class="text-brand-ink">$</span> <span class="text-ink">whoami</span></p>
                <p class="mt-1 pl-4 text-muted">MilitAI · open-source projects by Herbariaa</p>
              </div>
              <div>
                <p><span class="text-brand-ink">$</span> <span class="text-ink">cat principles.txt</span></p>
                <p class="mt-1 pl-4 text-muted">run it. measure it. write down the boundary.</p>
              </div>
              <div>
                <p><span class="text-brand-ink">$</span> <span class="text-ink">ls --live</span></p>
                <div class="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 pl-4 text-[11px] sm:grid-cols-4 sm:text-[11px]">
                  <span class="text-brand-ink">any2md</span>
                  <span class="text-brand-2-ink">docrag</span>
                  <span class="text-success-ink">opt-engine</span>
                  <span class="text-danger-ink">agent-guard</span>
                </div>
              </div>
              <div class="border-t border-line pt-4">
                <p class="text-faint"><span class="text-brand-ink">$</span> status --short</p>
                <p class="mt-2 pl-4 text-ink-soft">
                  <span class="text-success-ink">●</span> {{ liveCount }} live demos
                  <span class="mx-2 text-ink-soft">/</span>
                  <span class="text-brand-2-ink">●</span> {{ testedRepos }} tested repos
                  <span class="mx-2 text-ink-soft">/</span>
                  <span class="text-brand-3-ink">●</span> {{ articles }} field notes
                </p>
                <p class="mt-4">
                  <span class="text-brand-ink">$</span>
                  <span class="cursor-blink ml-2" aria-hidden="true"></span>
                </p>
              </div>
            </div>
          </div>
          <div
            class="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-full border border-brand/20 bg-panel-strong/90 px-3 py-2 font-mono text-[9px] tracking-[0.18em] text-brand-ink/80 shadow-[0_0_40px_-12px_var(--primary-shadow)] backdrop-blur sm:flex"
          >
            <span class="pulse-soft h-1.5 w-1.5 rounded-full bg-brand"></span>
            RUNNING AGAINST THE ODDS
          </div>
        </div>
      </div>
    </section>

    <div class="marquee py-4" aria-hidden="true">
      <div class="marquee-track">
        <template v-for="(token, index) in marqueeTokens" :key="`${token}-${index}`">
          <span class="mx-6 font-mono text-[10px] tracking-[0.22em] text-faint/80">{{ token }}</span>
          <span class="self-center text-brand-ink/50">✦</span>
        </template>
      </div>
    </div>

    <section
      :aria-label="tr('MilitAI at a glance', 'MilitAI 数据概览')"
      class="mx-auto w-full max-w-7xl px-5 py-10 sm:py-14"
    >
      <div class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line-soft bg-tint sm:grid-cols-4">
        <div v-for="stat in stats" :key="stat.note" class="bg-panel-strong/80 px-5 py-6 sm:px-7">
          <p class="font-mono text-3xl font-semibold tracking-[-0.05em] text-ink-strong">{{ stat.value }}</p>
          <p class="mt-2 text-sm text-ink-soft">{{ tr(stat.labelEn, stat.labelZh) }}</p>
          <p class="mt-1 font-mono text-[9px] tracking-[0.16em] text-dim">{{ stat.note }}</p>
        </div>
      </div>
    </section>

    <section id="matrix" class="scroll-mt-24 py-16 sm:py-24">
      <div class="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-2xl">
          <p class="eyebrow">01 / PROJECT MATRIX</p>
          <h2 class="display mt-5 text-4xl text-ink-strong sm:text-5xl">{{ tr('Project Matrix', '项目矩阵') }}</h2>
          <p class="mt-4 text-[15px] leading-7 text-muted">
            {{
              tr(
                'From document ingest and retrieval to optimization, Agent runtime and performance benchmarks. Swipe through and open any card to try the demo or read the build notes.',
                '从文档入口、检索与优化，到 Agent 运行时与性能基准。滑动切换，点开任意卡片就能试 Demo 或看实现记录。'
              )
            }}
          </p>
        </div>
        <div class="flex items-center gap-3">
          <span class="hidden font-mono text-[10px] tracking-[0.12em] text-faint sm:inline">DRAG / SWIPE / ← →</span>
          <router-link to="/projects" class="btn btn-secondary btn-sm"
            >{{ tr('All projects', '全部项目索引') }} ↗</router-link
          >
        </div>
      </div>

      <div class="mt-8 sm:mt-10">
        <ProjectCarousel :projects="projects" />
      </div>
    </section>

    <section class="border-y border-line-soft bg-sunken py-16 sm:py-24">
      <div class="mx-auto w-full max-w-7xl px-5">
        <div class="max-w-2xl">
          <p class="eyebrow">02 / CAPABILITIES</p>
          <h2 class="display mt-5 text-4xl text-ink-strong sm:text-5xl">
            {{ tr('One pipeline. Four capabilities.', '一条链路，四种能力。') }}
          </h2>
          <p class="mt-4 text-[15px] leading-7 text-muted">
            {{
              tr(
                'Four parts of the same pipeline: ingest documents, retrieve evidence, make a decision, and keep the runtime under control.',
                '同一条链路上的四个环节：读文档、检索证据、做决策，以及管住运行时。'
              )
            }}
          </p>
        </div>
        <div
          class="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line-soft bg-tint md:grid-cols-2 xl:grid-cols-4"
        >
          <router-link
            v-for="cap in capabilities"
            :key="cap.no"
            :to="cap.to"
            class="group relative bg-panel-strong/85 p-6 no-underline transition duration-300 hover:bg-raised sm:p-7"
            :style="{ '--accent': cap.accent }"
          >
            <div class="flex items-center justify-between">
              <span class="font-mono text-[10px] tracking-[0.2em] text-dim">{{ cap.no }} / {{ cap.en }}</span>
              <span class="accent-fill h-1.5 w-1.5 rounded-full opacity-70"></span>
            </div>
            <p class="mt-6 text-xs font-medium tracking-[0.12em] text-faint">{{ tr(cap.subEn, cap.subZh) }}</p>
            <h3 class="mt-2 text-lg font-semibold leading-7 text-ink-strong transition group-hover:text-ink-strong">
              {{ tr(cap.titleEn, cap.titleZh) }}
            </h3>
            <p class="mt-3 text-sm leading-6 text-faint">{{ tr(cap.bodyEn, cap.bodyZh) }}</p>
            <div class="mt-5 flex flex-wrap gap-1.5">
              <span v-for="tag in cap.tags" :key="tag" class="chip">{{ tag }}</span>
            </div>
            <span class="accent-text mt-6 inline-flex items-center gap-2 text-xs font-medium">
              {{ tr('Open project', '查看项目') }}
              <span class="transition group-hover:translate-x-1" aria-hidden="true">→</span>
            </span>
          </router-link>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-24">
      <div class="mx-auto w-full max-w-7xl px-5">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div class="max-w-xl">
            <p class="eyebrow">03 / FIELD NOTES</p>
            <h2 class="display mt-5 text-4xl text-ink-strong sm:text-5xl">
              {{ tr('Written in the open.', '把过程写下来。') }}
            </h2>
            <p class="mt-4 text-[15px] leading-7 text-muted">
              {{
                tr(
                  'I write down how a project was built, what the numbers mean, and what did not work. It makes it easier to check the work later.',
                  '我会把项目怎么搭、指标怎么测、哪里没做成写下来，方便以后回头查。'
                )
              }}
            </p>
          </div>
          <a
            href="https://herbaria.blog"
            target="_blank"
            rel="noopener"
            class="btn btn-secondary btn-sm self-start sm:self-auto"
          >
            {{ tr(`All ${articles} essays`, `全部 ${articles} 篇`) }} ↗
          </a>
        </div>

        <div class="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <a
            :href="featuredWriting.href"
            target="_blank"
            rel="noopener"
            class="card card-hover group relative flex min-h-[21rem] flex-col justify-between overflow-hidden p-7 no-underline sm:p-9"
            :style="{ '--accent': featuredWriting.accent }"
          >
            <div
              class="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-line-soft opacity-60"
            ></div>
            <div
              class="pointer-events-none absolute -right-4 -top-8 h-40 w-40 rounded-full border border-dashed border-line-soft opacity-70"
            ></div>
            <div>
              <div class="flex items-center justify-between gap-3">
                <span class="font-mono text-[10px] tracking-[0.18em] text-faint">POST / {{ featuredWriting.no }}</span>
                <span class="accent-text font-mono text-[10px] tracking-[0.14em]">{{ featuredWriting.category }}</span>
              </div>
              <h3
                class="mt-8 max-w-xl text-2xl font-bold leading-[1.24] tracking-[-0.02em] text-ink-strong transition group-hover:text-ink-strong sm:text-3xl"
              >
                {{ writingTitle(featuredWriting) }}
              </h3>
              <p class="mt-4 max-w-lg text-sm leading-7 text-muted">{{ writingExcerpt(featuredWriting) }}</p>
            </div>
            <div class="mt-8 flex items-center justify-between">
              <span class="accent-text text-sm font-medium">{{ tr('Read the essay', '阅读全文') }}</span>
              <span class="font-mono text-[11px] text-faint transition group-hover:translate-x-1" aria-hidden="true"
                >↗</span
              >
            </div>
          </a>

          <div class="card overflow-hidden px-6 sm:px-8">
            <a
              v-for="piece in moreWriting"
              :key="piece.no"
              :href="piece.href"
              target="_blank"
              rel="noopener"
              class="group flex items-center gap-4 border-b border-line-soft py-5 no-underline last:border-0 sm:gap-6"
            >
              <span class="font-mono text-xs text-dim">{{ piece.no }}</span>
              <div class="min-w-0 flex-1">
                <p class="font-mono text-[9px] tracking-[0.16em] text-dim">{{ piece.category }}</p>
                <h3
                  class="mt-1.5 text-[15px] font-semibold leading-6 text-ink-soft transition group-hover:text-ink-strong"
                >
                  {{ writingTitle(piece) }}
                </h3>
              </div>
              <span
                class="shrink-0 font-mono text-sm text-dim transition group-hover:translate-x-1 group-hover:text-brand-ink"
                aria-hidden="true"
                >↗</span
              >
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="pb-16 sm:pb-24">
      <div class="mx-auto w-full max-w-7xl px-5">
        <div
          class="relative overflow-hidden rounded-[1.75rem] border border-line bg-panel-strong/85 px-6 py-10 sm:px-10 sm:py-14 lg:px-14"
        >
          <div class="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-brand/10 blur-3xl"></div>
          <div
            class="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-brand-2/10 blur-3xl"
          ></div>
          <div class="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p class="eyebrow">04 / HOW I WORK</p>
              <p class="display mt-6 max-w-3xl text-4xl leading-[1.04] text-ink-strong sm:text-5xl lg:text-6xl">
                If it runs, you can try it.<br />
                <span class="gradient-text">If I measured it, you can check it.</span>
              </p>
              <p class="mt-6 max-w-xl text-[15px] leading-8 text-muted">
                {{
                  tr(
                    'I try to keep projects small enough to understand, and document the setup, the results and the parts that did not work. Demos are demos, benchmarks are benchmarks, and the difference is written down.',
                    '项目尽量做到能看懂、能跑起来，也会把测试口径、结果和没做成的部分写下来。Demo 是 Demo，基准是基准，区别会标清楚。'
                  )
                }}
              </p>
            </div>
            <div class="grid gap-3">
              <div class="flex items-start gap-3 border-b border-line-soft pb-3">
                <span class="font-mono text-[10px] text-brand-ink/70">01</span>
                <p class="text-sm text-muted">
                  <span class="text-ink">{{ tr('Working demo', '能跑的 Demo') }}</span> &gt;
                  {{ tr('Slide deck', '一页 PPT') }}
                </p>
              </div>
              <div class="flex items-start gap-3 border-b border-line-soft pb-3">
                <span class="font-mono text-[10px] text-brand-2-ink/70">02</span>
                <p class="text-sm text-muted">
                  <span class="text-ink">{{ tr('Data + scripts', '数据和脚本') }}</span> &gt;
                  {{ tr('Screenshot only', '只放截图') }}
                </p>
              </div>
              <div class="flex items-start gap-3">
                <span class="font-mono text-[10px] text-brand-3-ink/70">03</span>
                <p class="text-sm text-muted">
                  <span class="text-ink">{{ tr('Known limits', '写清边界') }}</span> &gt;
                  {{ tr('Overpromises', '过度承诺') }}
                </p>
              </div>
              <div class="mt-4 flex flex-wrap gap-3">
                <a href="https://github.com/Herbariaa" target="_blank" rel="noopener" class="btn btn-primary btn-sm"
                  >GitHub ↗</a
                >
                <a href="mailto:dclls@foxmail.com" class="btn btn-secondary btn-sm">{{
                  tr('Talk about a project', '聊聊项目')
                }}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
