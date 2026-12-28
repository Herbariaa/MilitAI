<script setup lang="ts">
import ProjectCover from './ProjectCover.vue';
import type { Project } from '../data/projects';
import { tr } from '../i18n';

defineProps<{
  project: Project;
}>();
</script>

<template>
  <router-link
    :to="`/projects/${project.slug}`"
    class="group flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-slate-700/40 bg-[#091020]/90 text-inherit no-underline shadow-[0_30px_80px_-46px_rgba(0,0,0,0.95)] transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-[0_34px_90px_-40px_rgba(56,189,248,0.35)]"
    :aria-label="`${tr('View project:', '查看项目：')} ${project.name} — ${project.tagline}`"
  >
    <div class="p-3 pb-0 sm:p-4 sm:pb-0">
      <ProjectCover :project="project" />
    </div>

    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <div class="flex items-center justify-between gap-3">
        <span class="font-mono text-[10px] tracking-[0.22em] text-slate-500"
          >{{ project.index }} / {{ project.slug }}</span
        >
        <span class="font-mono text-[10px] tracking-[0.12em] text-cyan-200/80">{{ project.categoryZh }}</span>
      </div>

      <h3 class="mt-3 text-2xl font-bold tracking-[-0.03em] text-white transition group-hover:text-cyan-100">
        {{ project.name }}
      </h3>
      <p class="mt-2 text-[15px] leading-7 text-slate-300">{{ project.tagline }}</p>
      <p class="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{{ project.summary }}</p>

      <div class="mt-5 grid grid-cols-3 gap-2 border-t border-slate-700/35 pt-4">
        <div v-for="metric in project.metrics" :key="metric.label" class="min-w-0">
          <p class="truncate text-[10px] tracking-[0.08em] text-slate-500">{{ metric.label }}</p>
          <p class="mt-1 break-words font-mono text-[11px] font-semibold leading-4 text-slate-100">
            {{ metric.value }}
          </p>
        </div>
      </div>

      <div class="mt-5 flex flex-wrap gap-1.5">
        <span v-for="item in project.stack.slice(0, 4)" :key="item" class="chip">{{ item }}</span>
      </div>

      <div class="mt-6 flex items-center justify-between border-t border-slate-700/35 pt-4">
        <span class="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200">
          {{ tr('Enter project', '进入项目') }}
          <span class="transition group-hover:translate-x-1" aria-hidden="true">→</span>
        </span>
        <span class="font-mono text-[10px] text-slate-500">OPEN ↗</span>
      </div>
    </div>
  </router-link>
</template>
