<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue';
import { useRoute } from 'vue-router';
import DemoLoader from '../components/DemoLoader.vue';
import ProjectCover from '../components/ProjectCover.vue';
import { localizedProjectBySlug } from '../data/localize';
import { projects as sourceProjects, type ProjectDemo } from '../data/projects';
import { tr } from '../i18n';

const route = useRoute();

const project = computed(() => localizedProjectBySlug(String(route.params.slug ?? '')));

const currentIndex = computed(() => {
  if (!project.value) return 0;
  return sourceProjects.findIndex((item) => item.slug === project.value?.slug);
});
const previousProject = computed(
  () => sourceProjects[(currentIndex.value - 1 + sourceProjects.length) % sourceProjects.length]
);
const nextProject = computed(() => sourceProjects[(currentIndex.value + 1) % sourceProjects.length]);

function demoCopyFor(demo: ProjectDemo) {
  switch (demo) {
    case 'any2md':
      return {
        eyebrow: 'LIVE SURFACE / 01',
        title: tr('Turn files into Markdown, right in the browser.', '在浏览器里，把文件变成 Markdown。'),
        description: tr(
          'Pick a DOCX / PDF / image file to convert locally; nothing is uploaded. Image OCR downloads its recognition model on first use.',
          '选择一个 DOCX / PDF / 图片文件即可转换；全部在本地完成，不上传服务器。首次使用图片 OCR 会下载识别模型。'
        ),
      };
    case 'docrag':
      return {
        eyebrow: 'LIVE SURFACE / 02',
        title: tr('Switch retrieval modes and watch recall change.', '切换检索模式，看 recall 怎么变。'),
        description: tr(
          'The corpus, qrels and evaluation code are public. Change a query, switch retrieval modes, toggle reranking — results and eval tables update live.',
          '语料、qrels 与评测代码全部公开。改一个问题、切换检索模式、开关重排，结果和评测表会即时变化。'
        ),
      };
    case 'optimizer':
      return {
        eyebrow: 'LIVE SURFACE / 03',
        title: tr('Drag the parameters. Watch weights and the efficient frontier.', '拖动参数，看权重与有效前沿。'),
        description: tr(
          'Runs the TypeScript port in your browser and matches the Python / C++ reference. Synthetic data only; not investment advice.',
          '在浏览器里运行 TypeScript 移植版；结果与 Python / C++ 参考实现一致，示例只用合成数据，不构成投资建议。'
        ),
      };
    case 'agent-guard':
      return {
        eyebrow: 'LIVE SURFACE / 04',
        title: tr('Toggle approval and watch the trace fork.', '切换审批，看 trace 的分叉。'),
        description: tr(
          'A fictional due-diligence assistant: read-only queries can retry; write operations need approval. Denial or approval changes outbox and trace.',
          '一个虚构公司的尽调助手：只读查询可重试，写操作进入审批；拒绝或通过，会改变 outbox 与 trace。'
        ),
      };
    case 'benchmark':
      return {
        eyebrow: 'BENCHMARK CONSOLE / 05',
        title: tr('Read the numbers. Read the caveats.', '看数字，也看口径。'),
        description: tr(
          'Production references and public synthetic benchmarks sit side by side, explicitly not comparable. We reproduce methods, not a company workload.',
          '生产参考与公开合成 benchmark 并排展示，且明确不可直接比较。这里只复现方法，不冒充复现公司 workload。'
        ),
      };
    case 'runbook':
      return {
        eyebrow: 'RUNBOOK / REPRODUCE',
        title: tr('Run the experiment, then write down what it proves.', '把实验跑起来，再把结论写下来。'),
        description: tr(
          'No fake clickable API. Real local commands, resource files and build states: DONE where it works, PENDING where it has not run yet.',
          '这里没有伪造的可点击假 API。给出真实的本机命令、资源文件与实现状态；能跑的部分标 DONE，没跑的部分标 PENDING。'
        ),
      };
    case 'blog':
      return {
        eyebrow: 'FIELD NOTES / 08',
        title: tr('Keep asking questions through the writing.', '从文字继续追问。'),
        description: tr(
          'Six deep dives, one per project. After reading, go back to the repo to verify conclusions, limits and failure analysis.',
          '六篇与项目一一对应的深潜文章。读完之后，再回到仓库验证结论、边界与失败分析。'
        ),
      };
  }
}

const demoComponent = computed(() => {
  switch (project.value?.demo) {
    case 'any2md':
      return defineAsyncComponent({
        loader: () => import('./Word2MdView.vue'),
        loadingComponent: DemoLoader,
        delay: 100,
        timeout: 30000,
      });
    case 'docrag':
      return defineAsyncComponent({
        loader: () => import('./DocragView.vue'),
        loadingComponent: DemoLoader,
        delay: 100,
        timeout: 30000,
      });
    case 'optimizer':
      return defineAsyncComponent({
        loader: () => import('./PortfolioView.vue'),
        loadingComponent: DemoLoader,
        delay: 100,
        timeout: 30000,
      });
    case 'agent-guard':
      return defineAsyncComponent({
        loader: () => import('./AgentGuardView.vue'),
        loadingComponent: DemoLoader,
        delay: 100,
        timeout: 30000,
      });
    case 'benchmark':
      return defineAsyncComponent({
        loader: () => import('../components/BenchmarkPanel.vue'),
        loadingComponent: DemoLoader,
        delay: 100,
        timeout: 30000,
      });
    case 'runbook':
      return defineAsyncComponent({
        loader: () => import('../components/RunbookPanel.vue'),
        loadingComponent: DemoLoader,
        delay: 100,
        timeout: 30000,
      });
    case 'blog':
      return defineAsyncComponent({
        loader: () => import('../components/BlogPanel.vue'),
        loadingComponent: DemoLoader,
        delay: 100,
        timeout: 30000,
      });
    default:
      return null;
  }
});

const demoProps = computed(() =>
  project.value?.demo === 'runbook' && project.value ? { project: project.value } : {}
);
const demoHeader = computed(() => (project.value?.demo ? demoCopyFor(project.value.demo) : null));
</script>

<template>
  <div v-if="project" class="mx-auto w-full max-w-7xl px-5 pb-6 pt-8 sm:pt-12">
    <nav
      class="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-slate-600"
      :aria-label="tr('Breadcrumb', '面包屑')"
    >
      <router-link to="/" class="transition hover:text-slate-300">HOME</router-link>
      <span>/</span>
      <router-link to="/projects" class="transition hover:text-slate-300">PROJECTS</router-link>
      <span>/</span>
      <span class="text-slate-400">{{ project.index }} · {{ project.name }}</span>
    </nav>

    <section class="mt-6 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
      <div>
        <p class="eyebrow" :style="{ color: project.accent }">{{ project.category }} / {{ project.index }}</p>
        <h1 class="display mt-5 break-words text-4xl text-white sm:text-5xl lg:text-6xl">{{ project.name }}</h1>
        <p class="mt-5 max-w-2xl text-xl font-medium leading-8 text-slate-200 sm:text-2xl">{{ project.tagline }}</p>
        <p class="mt-5 max-w-2xl text-[15px] leading-8 text-slate-400">{{ project.summary }}</p>

        <div class="mt-6 flex flex-wrap items-center gap-2">
          <span
            class="chip"
            :class="project.status === 'live' ? 'chip-ok' : project.status === 'building' ? 'chip-warn' : 'chip-brand'"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-current"></span>{{ project.statusLabel }}
          </span>
          <span v-for="item in project.stack" :key="item" class="chip">{{ item }}</span>
        </div>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a :href="project.repo" target="_blank" rel="noopener" class="btn btn-primary">
            {{ tr('View source', '查看源码') }}
            <span aria-hidden="true">↗</span>
          </a>
          <a v-if="project.post" :href="project.post" target="_blank" rel="noopener" class="btn btn-secondary">
            {{ tr('Read implementation notes', '阅读实现说明') }}
            <span aria-hidden="true">↗</span>
          </a>
          <router-link to="/projects" class="btn btn-ghost">← {{ tr('Back to projects', '返回项目矩阵') }}</router-link>
        </div>
      </div>

      <div class="relative">
        <div
          class="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-50 blur-3xl"
          :style="{ background: project.accent }"
        ></div>
        <ProjectCover :project="project" class="shadow-[0_36px_100px_-44px_rgba(0,0,0,0.95)]" />
        <div class="mt-4 flex items-start gap-3 rounded-2xl border border-slate-700/40 bg-[#080f1e]/80 px-4 py-3">
          <span class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full" :style="{ backgroundColor: project.accent }"></span>
          <p class="text-xs leading-6 text-slate-400">{{ project.statusNote }}</p>
        </div>
      </div>
    </section>

    <section :aria-label="tr('Key metrics', '关键数据')" class="mt-10 grid gap-3 sm:grid-cols-3">
      <div v-for="metric in project.metrics" :key="metric.label" class="card p-5 sm:p-6">
        <p class="font-mono text-[10px] tracking-[0.12em] text-slate-500">{{ metric.label }}</p>
        <p class="mt-2 break-words font-mono text-xl font-semibold tracking-[-0.03em] text-slate-100 sm:text-2xl">
          {{ metric.value }}
        </p>
        <p class="mt-2 text-xs leading-6 text-slate-500">{{ metric.note }}</p>
      </div>
    </section>

    <section v-if="demoHeader" id="live" class="mt-16 scroll-mt-24">
      <div class="flex flex-col gap-4 border-b border-slate-800/60 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-2xl">
          <p class="eyebrow">{{ demoHeader.eyebrow }}</p>
          <h2 class="mt-4 text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl">{{ demoHeader.title }}</h2>
          <p class="mt-3 text-sm leading-7 text-slate-400">{{ demoHeader.description }}</p>
        </div>
        <span class="font-mono text-[10px] tracking-[0.12em] text-slate-600">{{ project.slug }} / interactive</span>
      </div>
      <div class="mt-6" :aria-busy="!demoComponent">
        <component :is="demoComponent" v-bind="demoProps" />
      </div>
    </section>

    <section class="mt-16 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div class="card p-6 sm:p-8">
        <p class="eyebrow">{{ tr('SCOPE / BOUNDARIES', 'SCOPE / 边界') }}</p>
        <h2 class="mt-4 text-xl font-bold tracking-[-0.02em] text-white">
          {{ tr('What it proves — and what it admits.', '它证明了什么，也承认什么') }}
        </h2>
        <p class="mt-3 text-sm leading-7 text-slate-400">{{ project.description }}</p>
        <ul class="mt-5 space-y-3">
          <li v-for="note in project.notes" :key="note" class="flex gap-3 text-sm leading-7 text-slate-400">
            <span class="mt-2 h-1 w-4 shrink-0 rounded-full" :style="{ backgroundColor: project.accent }"></span>
            <span>{{ note }}</span>
          </li>
        </ul>
      </div>

      <div class="card p-6 sm:p-8">
        <p class="eyebrow">{{ tr('RESOURCES / DOWNLOAD & VERIFY', 'RESOURCES / 资源') }}</p>
        <h2 class="mt-4 text-xl font-bold tracking-[-0.02em] text-white">
          {{ tr('Download. Run. Verify.', '下载、运行、核对') }}
        </h2>
        <div class="mt-5 grid gap-2">
          <a
            v-for="resource in project.resources"
            :key="resource.href"
            :href="resource.href"
            target="_blank"
            rel="noopener"
            class="group flex items-center justify-between gap-4 rounded-xl border border-slate-800/60 bg-slate-950/25 px-4 py-3.5 no-underline transition hover:border-cyan-300/30 hover:bg-slate-900/35"
          >
            <span class="min-w-0">
              <span class="block font-mono text-[9px] tracking-[0.14em] text-slate-600">{{ resource.kind }}</span>
              <span class="mt-1 block truncate text-sm font-medium text-slate-200">{{ resource.label }}</span>
            </span>
            <span
              class="font-mono text-sm text-slate-600 transition group-hover:translate-x-1 group-hover:text-cyan-200"
              aria-hidden="true"
              >↗</span
            >
          </a>
        </div>
        <div class="mt-5 flex flex-wrap gap-2">
          <a :href="project.repo" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">GitHub ↗</a>
          <a v-if="project.post" :href="project.post" target="_blank" rel="noopener" class="btn btn-secondary btn-sm"
            >{{ tr('Implementation notes', '实现文章') }} ↗</a
          >
        </div>
      </div>
    </section>

    <nav
      class="mt-14 flex items-center justify-between gap-4 border-t border-slate-800/60 pt-6"
      :aria-label="tr('Project navigation', '项目切换')"
    >
      <router-link :to="`/projects/${previousProject.slug}`" class="group flex min-w-0 flex-col gap-1 no-underline">
        <span class="font-mono text-[9px] tracking-[0.16em] text-slate-600">← PREVIOUS</span>
        <span class="truncate text-sm font-medium text-slate-400 transition group-hover:text-cyan-100">{{
          previousProject.name
        }}</span>
      </router-link>
      <router-link
        :to="`/projects/${nextProject.slug}`"
        class="group flex min-w-0 flex-col items-end gap-1 text-right no-underline"
      >
        <span class="font-mono text-[9px] tracking-[0.16em] text-slate-600">NEXT →</span>
        <span class="truncate text-sm font-medium text-slate-400 transition group-hover:text-cyan-100">{{
          nextProject.name
        }}</span>
      </router-link>
    </nav>
  </div>

  <div v-else class="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-start justify-center px-5">
    <p class="eyebrow">404 / PROJECT NOT FOUND</p>
    <h1 class="display mt-5 text-5xl text-white">{{ tr('This page has not been built.', '这一页还没被构建。') }}</h1>
    <p class="mt-4 max-w-xl text-sm leading-7 text-slate-400">
      {{
        tr(
          'The project you requested is not in the current matrix. Go back to the index, or check what already exists on GitHub.',
          '你访问的项目不在当前矩阵里。回到项目索引，或者直接去 GitHub 看看现在已有的实现。'
        )
      }}
    </p>
    <div class="mt-7 flex flex-wrap gap-3">
      <router-link to="/projects" class="btn btn-primary">{{ tr('Back to projects', '返回项目矩阵') }}</router-link>
      <a href="https://github.com/Herbariaa" target="_blank" rel="noopener" class="btn btn-secondary">GitHub ↗</a>
    </div>
  </div>
</template>
