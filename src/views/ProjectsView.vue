<script setup lang="ts">
import { computed, ref } from 'vue';
import ProjectCard from '../components/ProjectCard.vue';
import { localizedProjects } from '../data/localize';
import type { ProjectStatus } from '../data/projects';
import { tr } from '../i18n';

type FilterKey = 'all' | ProjectStatus;

const filters: Array<{ key: FilterKey; en: string; zh: string }> = [
  { key: 'all', en: 'ALL', zh: '全部' },
  { key: 'live', en: 'LIVE DEMOS', zh: '在线演示' },
  { key: 'research', en: 'RESEARCH', zh: '研究实验' },
  { key: 'building', en: 'BUILDING', zh: '建设中' },
  { key: 'writing', en: 'WRITING', zh: '写作' },
];

const projects = computed(() => localizedProjects());
const activeFilter = ref<FilterKey>('all');
const visibleProjects = computed(() =>
  activeFilter.value === 'all'
    ? projects.value
    : projects.value.filter((project) => project.status === activeFilter.value)
);

function countBy(key: FilterKey) {
  return key === 'all' ? projects.value.length : projects.value.filter((project) => project.status === key).length;
}
</script>

<template>
  <div class="mx-auto w-full max-w-7xl px-5 pb-8 pt-12 sm:pt-16">
    <div
      class="relative overflow-hidden rounded-[1.75rem] border border-slate-800/60 bg-[#070d1b]/70 px-6 py-10 sm:px-10 sm:py-14"
    >
      <div class="pointer-events-none absolute -right-28 -top-36 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl"></div>
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50"></div>
      <div class="relative">
        <p class="eyebrow">INDEX / {{ String(projects.length).padStart(2, '0') }} BUILDS</p>
        <h1 class="display mt-5 max-w-3xl text-4xl text-white sm:text-6xl">{{ tr('Projects', '项目索引') }}</h1>
        <p class="mt-5 max-w-2xl text-[15px] leading-8 text-slate-400">
          {{
            tr(
              'Every card opens an inspectable site: a live demo, downloadable resources, GitHub source, or an experiment that states plainly what is not done yet.',
              '每一张卡片都对应一个可检查的现场：在线 Demo、可下载资源、GitHub 源码，或者一份明确写出“还没有完成什么”的实验记录。'
            )
          }}
        </p>
      </div>
    </div>

    <div class="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex flex-wrap gap-1.5" role="group" :aria-label="tr('Filter projects by status', '按项目状态筛选')">
        <button
          v-for="filter in filters"
          :key="filter.key"
          type="button"
          class="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10px] tracking-[0.08em] transition"
          :class="
            activeFilter === filter.key
              ? 'border-cyan-300/45 bg-cyan-300/10 text-cyan-100'
              : 'border-slate-700/50 bg-slate-900/30 text-slate-500 hover:border-slate-500/70 hover:text-slate-200'
          "
          :aria-pressed="activeFilter === filter.key"
          @click="activeFilter = filter.key"
        >
          {{ tr(filter.en, filter.zh) }}
          <span class="text-slate-600">{{ countBy(filter.key) }}</span>
        </button>
      </div>
      <p class="font-mono text-[10px] tracking-[0.12em] text-slate-600">
        {{ tr('SHOWING', '显示') }} {{ String(visibleProjects.length).padStart(2, '0') }} /
        {{ String(projects.length).padStart(2, '0') }}
      </p>
    </div>

    <TransitionGroup name="grid" tag="div" class="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      <ProjectCard v-for="project in visibleProjects" :key="project.slug" :project="project" />
    </TransitionGroup>

    <div
      class="mt-10 flex flex-col gap-3 border-t border-slate-800/60 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between"
    >
      <p>
        {{
          tr(
            'The site stays static and auditable; every live demo runs in your browser and never uploads your data.',
            '主站保持静态、可审计；所有在线演示都在浏览器内运行，不上传你的数据。'
          )
        }}
      </p>
      <a
        href="https://github.com/Herbariaa"
        target="_blank"
        rel="noopener"
        class="font-mono text-[10px] tracking-[0.1em] text-cyan-200 hover:text-cyan-100"
        >{{ tr('ALL REPOS ON GITHUB', '全部仓库在 GitHub') }} ↗</a
      >
    </div>
  </div>
</template>
