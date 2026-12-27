<script setup lang="ts">
function scrollToTools() {
  document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

interface ToolCard {
  no: string;
  name: string;
  en: string;
  desc: string;
  tags: string[];
  path: string;
  repo: string;
  post?: string;
  mark: string;
  accent: string;
}

const tools: ToolCard[] = [
  {
    no: '01',
    name: '任意文件转 Markdown',
    en: 'Any2MD',
    desc: '上传 DOCX / PDF / 图片 / 音频 / 视频，输出可继续处理的 Markdown。支持 OCR 与语音转写，并提供本地安装包。',
    tags: ['Python', 'FastAPI', 'OCR', 'faster-whisper'],
    path: '/tools/word2md',
    repo: 'https://github.com/Herbariaa/any2md',
    mark: 'A',
    accent: 'from-sky-500 to-blue-600',
  },
  {
    no: '02',
    name: '文档检索问答',
    en: 'docrag',
    desc: '在 8 篇投研示例文档里做 BM25 与特征哈希向量的 RRF 融合检索，可开关重排，查看引用片段和两套评测集的结果。',
    tags: ['BM25', '向量检索', 'RRF', '重排'],
    path: '/tools/docrag',
    repo: 'https://github.com/Herbariaa/docrag',
    post: 'https://herbaria.blog/posts/400-docrag-rag-evaluation/',
    mark: 'R',
    accent: 'from-indigo-500 to-violet-600',
  },
  {
    no: '03',
    name: '投资组合优化',
    en: 'invest-opt-engine',
    desc: '调整风险厌恶系数和单资产权重上限，用 FISTA 求解带约束的均值-方差模型，查看资产权重、有效前沿和收敛指标。',
    tags: ['FISTA', '凸优化', 'NumPy', 'C++'],
    path: '/tools/portfolio',
    repo: 'https://github.com/Herbariaa/invest-opt-engine',
    post: 'https://herbaria.blog/posts/401-invest-opt-engine-python-cpp/',
    mark: 'Σ',
    accent: 'from-emerald-500 to-teal-600',
  },
  {
    no: '04',
    name: 'Agent 护栏演练',
    en: 'agent-guard',
    desc: '回放「星河精密」尽调助手：切换审批通过或拒绝，观察工具调用、外部接口重试、预算计数与脱敏审计轨迹。',
    tags: ['Agent', '工具调用', '人工审批', '审计轨迹'],
    path: '/tools/agent-guard',
    repo: 'https://github.com/Herbariaa/agent-guard',
    post: 'https://herbaria.blog/posts/402-agent-guard-tool-calling/',
    mark: 'A',
    accent: 'from-orange-500 to-rose-500',
  },
];

const currentStack = ['Vue 3', 'Vite', 'TypeScript', 'Tailwind CSS 4', 'BM25 + RRF', 'FISTA', 'Guardrails'];
const repoStack = ['Python', 'FastAPI', 'NumPy', 'C++17', 'ctypes', 'pytest', 'Dockerfile', 'GitHub Actions'];
const nextStack = [
  'Spring Boot 网关',
  'MySQL',
  'Redis',
  'Elasticsearch',
  'Docker Compose / K8s',
  'Prometheus / Grafana',
  'OCR / 版面解析',
  'CUDA / TensorRT / vLLM',
];

const posts = [
  {
    title: '一个可评测的中文 RAG 实现：分块、RRF 与重排',
    desc: '8 篇合成文档、38 条查询，两种检索模式的对照结果与已知限制。',
    url: 'https://herbaria.blog/posts/400-docrag-rag-evaluation/',
  },
  {
    title: '用 Python 和 C++ 实现带约束的均值-方差优化',
    desc: '投影梯度、FISTA 重启、双实现对拍，以及 6.41× 加速背后的条件。',
    url: 'https://herbaria.blog/posts/401-invest-opt-engine-python-cpp/',
  },
  {
    title: '工具调用型 Agent 的运行时检查：审批、预算、重试与审计',
    desc: '把权限、审批、预算和重试做成模型之外的代码层。',
    url: 'https://herbaria.blog/posts/402-agent-guard-tool-calling/',
  },
];
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden border-b border-slate-200/70 bg-[#f7f8fc]">
      <div class="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true"></div>
      <div class="hero-blob left-[-10%] top-[-18%] h-80 w-80 bg-indigo-300/60" aria-hidden="true"></div>
      <div class="hero-blob right-[-6%] top-[10%] h-96 w-96 bg-cyan-200/70" aria-hidden="true"></div>
      <div
        class="pointer-events-none absolute bottom-[-25%] left-[35%] h-72 w-72 rounded-full bg-violet-200/60 blur-[90px]"
        aria-hidden="true"
      ></div>

      <div
        class="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24 lg:pt-24"
      >
        <div class="rise">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/85 px-3 py-1 text-xs font-medium text-indigo-600 shadow-sm"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
            开源 · 可复现 · 浏览器内运行
          </div>
          <h1 class="mt-6 text-4xl font-bold leading-[1.14] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.4rem]">
            把 AI 工程做成<br />
            <span class="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent"
              >可以直接上手的工具</span
            >
          </h1>
          <p class="mt-6 max-w-xl text-[15px] leading-8 text-slate-600 sm:text-base">
            MilitAI 是杜成林的开源 AI 工具集：文档转换、检索问答、组合优化和 Agent
            护栏。每个工具都可以在线试用，并附源码、实测数据与实现说明。
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" class="btn btn-primary" @click="scrollToTools">
              浏览工具
              <span aria-hidden="true">↓</span>
            </button>
            <a href="https://github.com/Herbariaa" target="_blank" rel="noopener" class="btn btn-secondary"
              >GitHub 主页 ↗</a
            >
            <a href="https://herbaria.blog" target="_blank" rel="noopener" class="btn btn-ghost">技术博客 ↗</a>
          </div>
        </div>

        <div class="rise" style="animation-delay: 90ms">
          <div class="code-panel overflow-hidden shadow-2xl shadow-indigo-200/60">
            <div class="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span class="h-2.5 w-2.5 rounded-full bg-rose-400/80"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-amber-300/80"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-emerald-400/80"></span>
              <span class="ml-2 font-mono text-[11px] text-slate-400">militai — tools</span>
            </div>
            <div class="space-y-1 p-5 font-mono text-[13px] leading-7">
              <p><span class="text-cyan-400">$</span> <span class="text-slate-100">militai tools --list</span></p>
              <div
                v-for="tool in tools"
                :key="tool.no"
                class="flex items-center justify-between gap-4 border-b border-white/5 py-1.5 last:border-0"
              >
                <span class="truncate">
                  <span class="text-slate-500">{{ tool.no }}</span>
                  <span class="ml-2 text-slate-200">{{ tool.en }}</span>
                </span>
                <span class="shrink-0 text-[11px] text-emerald-400">● online</span>
              </div>
              <p class="pt-3">
                <span class="text-cyan-400">$</span> <span class="text-slate-100">militai stack --current</span>
              </p>
              <p class="text-slate-400">vue3 · vite · typescript · tailwind</p>
              <p class="text-slate-500">+ bm25 / rrf / fista / guardrails</p>
              <p class="pt-2">
                <span class="text-cyan-400">$</span>
                <span class="inline-block h-4 w-2 animate-pulse bg-cyan-300/80 align-middle"></span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="border-b border-slate-200/70 bg-white">
      <div
        class="mx-auto grid w-full max-w-6xl grid-cols-2 divide-x divide-y divide-slate-100 px-5 sm:grid-cols-4 sm:divide-y-0"
      >
        <div class="px-2 py-6 sm:px-6">
          <p class="text-2xl font-bold tracking-tight text-slate-950">4</p>
          <p class="mt-1 text-xs text-slate-500">个在线工具</p>
        </div>
        <div class="px-2 py-6 sm:px-6">
          <p class="text-2xl font-bold tracking-tight text-slate-950">66</p>
          <p class="mt-1 text-xs text-slate-500">个仓库自动化测试</p>
        </div>
        <div class="px-2 py-6 sm:px-6">
          <p class="text-2xl font-bold tracking-tight text-slate-950">3</p>
          <p class="mt-1 text-xs text-slate-500">个配套开源仓库</p>
        </div>
        <div class="px-2 py-6 sm:px-6">
          <p class="text-2xl font-bold tracking-tight text-slate-950">MIT</p>
          <p class="mt-1 text-xs text-slate-500">开源协议</p>
        </div>
      </div>
    </section>

    <!-- Tools -->
    <section id="tools" class="scroll-mt-24 py-20">
      <div class="mx-auto w-full max-w-6xl px-5">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Tools</p>
          <h2 class="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">四个工具，四种 AI 工程能力</h2>
          <p class="mt-4 text-[15px] leading-7 text-slate-600">
            全部可以直接打开使用，不需要注册。检索、优化和护栏演示在浏览器内计算；Any2MD 调用现有的转换服务。
          </p>
        </div>

        <div class="mt-10 grid gap-5 md:grid-cols-2">
          <article
            v-for="tool in tools"
            :key="tool.no"
            class="card group flex flex-col p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/70"
          >
            <div class="flex items-start justify-between gap-4">
              <div class="flex items-center gap-3">
                <div
                  class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-lg font-bold text-white shadow-md"
                  :class="tool.accent"
                >
                  {{ tool.mark }}
                </div>
                <div>
                  <h3 class="text-lg font-bold tracking-tight text-slate-950">{{ tool.name }}</h3>
                  <p class="font-mono text-[11px] text-slate-400">{{ tool.en }}</p>
                </div>
              </div>
              <span class="chip chip-ok">可在线使用</span>
            </div>

            <p class="mt-4 flex-1 text-sm leading-6 text-slate-600">{{ tool.desc }}</p>

            <div class="mt-5 flex flex-wrap gap-1.5">
              <span v-for="tag in tool.tags" :key="tag" class="chip">{{ tag }}</span>
            </div>

            <div class="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <router-link
                :to="tool.path"
                class="text-sm font-semibold text-indigo-600 transition group-hover:text-indigo-700"
              >
                打开工具 <span aria-hidden="true">→</span>
              </router-link>
              <div class="flex items-center gap-3 text-xs text-slate-400">
                <a :href="tool.repo" target="_blank" rel="noopener" class="transition hover:text-slate-700">源码 ↗</a>
                <a
                  v-if="tool.post"
                  :href="tool.post"
                  target="_blank"
                  rel="noopener"
                  class="transition hover:text-slate-700"
                  >文章 ↗</a
                >
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Stack & architecture -->
    <section id="stack" class="scroll-mt-24 border-y border-slate-200/70 bg-white py-20">
      <div class="mx-auto w-full max-w-6xl px-5">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Engineering</p>
          <h2 class="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">实现边界与技术栈</h2>
          <p class="mt-4 text-[15px] leading-7 text-slate-600">
            这一版先做纯静态前端和浏览器内算法，部署成本为零，也不需要 API
            Key。后端网关与基础设施是下一步，不在这里冒充已完成。
          </p>
        </div>

        <div class="mt-10 grid gap-5 lg:grid-cols-3">
          <div class="card p-6">
            <div class="flex items-center justify-between">
              <h3 class="font-semibold text-slate-950">当前在线演示</h3>
              <span class="chip chip-ok">已上线</span>
            </div>
            <p class="mt-3 text-sm leading-6 text-slate-600">
              Vue 3 静态站；检索、优化与护栏逻辑由 Python 仓库移植为 TypeScript，在浏览器内运行。
            </p>
            <div class="mt-4 flex flex-wrap gap-1.5">
              <span v-for="item in currentStack" :key="item" class="chip">{{ item }}</span>
            </div>
          </div>
          <div class="card p-6">
            <div class="flex items-center justify-between">
              <h3 class="font-semibold text-slate-950">三个配套开源仓库</h3>
              <span class="chip chip-brand">Python / C++</span>
            </div>
            <p class="mt-3 text-sm leading-6 text-slate-600">
              docrag、invest-opt-engine、agent-guard 自带测试、Dockerfile 与 GitHub Actions。
            </p>
            <div class="mt-4 flex flex-wrap gap-1.5">
              <span v-for="item in repoStack" :key="item" class="chip">{{ item }}</span>
            </div>
          </div>
          <div class="card p-6">
            <div class="flex items-center justify-between">
              <h3 class="font-semibold text-slate-950">下一步规划</h3>
              <span class="chip chip-warn">未实现</span>
            </div>
            <p class="mt-3 text-sm leading-6 text-slate-600">
              网关、用户、配额与可观测性放到第二阶段；需要 GPU 的实验单独评估。
            </p>
            <div class="mt-4 flex flex-wrap gap-1.5">
              <span v-for="item in nextStack" :key="item" class="chip">{{ item }}</span>
            </div>
          </div>
        </div>

        <div class="card mt-5 overflow-hidden">
          <div class="grid gap-0 md:grid-cols-2">
            <div class="border-b border-slate-100 p-6 md:border-b-0 md:border-r">
              <p class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> 当前架构
              </p>
              <div class="mt-4 space-y-2 font-mono text-[12px] leading-6 text-slate-600">
                <p class="rounded-lg bg-slate-50 px-3 py-2">浏览器（Vue 3 / Vite / TS）</p>
                <p class="pl-2 text-slate-400">↓ 检索 · 优化 · 护栏（浏览器内计算）</p>
                <p class="rounded-lg bg-slate-50 px-3 py-2">Any2MD 转换服务（FastAPI）</p>
                <p class="rounded-lg bg-slate-50 px-3 py-2">GitHub 仓库 · 博客文章</p>
              </div>
            </div>
            <div class="p-6">
              <p class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                <span class="h-1.5 w-1.5 rounded-full bg-amber-400"></span> 第二阶段架构（网关基础版已实现）
              </p>
              <div class="mt-4 space-y-2 font-mono text-[12px] leading-6 text-slate-500">
                <p class="rounded-lg border border-dashed border-slate-200 px-3 py-2">
                  浏览器 → Spring Boot 网关（用户 / 限流 / 调用记录）
                </p>
                <p class="pl-2 text-slate-400">↓</p>
                <p class="rounded-lg border border-dashed border-slate-200 px-3 py-2">
                  FastAPI 工具服务（any2md / docrag / opt / guard）
                </p>
                <p class="pl-2 text-slate-400">↓</p>
                <p class="rounded-lg border border-dashed border-slate-200 px-3 py-2">
                  MySQL · Redis · Elasticsearch · 对象存储
                </p>
                <p class="rounded-lg border border-dashed border-slate-200 px-3 py-2">
                  Docker Compose → K8s · Prometheus / Grafana
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Writing -->
    <section class="py-20">
      <div class="mx-auto w-full max-w-6xl px-5">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Writing</p>
            <h2 class="mt-3 text-3xl font-bold tracking-tight text-slate-950">实现说明</h2>
          </div>
          <a
            href="https://herbaria.blog"
            target="_blank"
            rel="noopener"
            class="text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
            >全部文章 ↗</a
          >
        </div>
        <div class="mt-8 grid gap-4 md:grid-cols-3">
          <a
            v-for="post in posts"
            :key="post.url"
            :href="post.url"
            target="_blank"
            rel="noopener"
            class="card group p-5 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/60"
          >
            <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">herbaria.blog</p>
            <h3 class="mt-3 text-[15px] font-semibold leading-6 text-slate-900 transition group-hover:text-indigo-700">
              {{ post.title }}
            </h3>
            <p class="mt-2 text-sm leading-6 text-slate-500">{{ post.desc }}</p>
            <span class="mt-4 inline-block text-sm font-medium text-indigo-600"
              >阅读 <span aria-hidden="true">↗</span></span
            >
          </a>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="pb-4">
      <div class="mx-auto w-full max-w-6xl px-5">
        <div class="relative overflow-hidden rounded-3xl bg-[#0b1020] px-6 py-12 text-white sm:px-10">
          <div
            class="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-indigo-500/30 blur-3xl"
            aria-hidden="true"
          ></div>
          <div
            class="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl"
            aria-hidden="true"
          ></div>
          <div class="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div class="max-w-xl">
              <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">看代码，或者直接上手</h2>
              <p class="mt-3 text-sm leading-7 text-slate-400">
                三个开源仓库的源码、测试与评测脚本都在 GitHub；实现过程和限制写在技术博客里。
              </p>
            </div>
            <div class="flex flex-wrap gap-3">
              <a href="https://github.com/Herbariaa" target="_blank" rel="noopener" class="btn btn-primary">GitHub ↗</a>
              <a
                href="https://herbaria.blog"
                target="_blank"
                rel="noopener"
                class="btn border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                >技术博客 ↗</a
              >
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
