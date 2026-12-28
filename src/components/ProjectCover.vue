<script setup lang="ts">
import type { Project } from '../data/projects';

defineProps<{
  project: Project;
  compact?: boolean;
}>();
</script>

<template>
  <div
    class="project-cover group/cover"
    :class="compact ? 'aspect-[16/8]' : ''"
    :style="{ '--accent': project.accent, '--accent-2': project.accent2 }"
    aria-hidden="true"
  >
    <div class="relative z-10 flex h-full flex-col justify-between p-4 sm:p-5">
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-2">
          <span
            class="rounded-full border border-white/10 bg-black/20 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-slate-300"
          >
            {{ project.index }}
          </span>
          <span class="font-mono text-[10px] tracking-[0.18em] text-slate-400">{{ project.category }}</span>
        </div>
        <span class="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-slate-300/80">
          <span class="h-1.5 w-1.5 rounded-full bg-current" :style="{ color: project.accent }"></span>
          {{ project.statusLabel }}
        </span>
      </div>

      <div class="relative flex flex-1 items-center">
        <div
          class="pointer-events-none absolute right-[-1.2rem] top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border opacity-60 sm:h-48 sm:w-48"
          :style="{ borderColor: project.accent }"
        ></div>
        <div
          class="pointer-events-none absolute right-[6%] top-1/2 h-24 w-24 -translate-y-1/2 rounded-full border border-dashed opacity-40 sm:h-32 sm:w-32"
          :style="{ borderColor: project.accent }"
        ></div>
        <div class="relative">
          <p class="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-400">{{ project.coverNote }}</p>
          <p class="cover-mark mt-2 text-[4.3rem] leading-none sm:text-[6rem]">{{ project.mark }}</p>
        </div>
      </div>

      <div class="flex items-end justify-between gap-3">
        <p class="max-w-[72%] truncate font-mono text-[10px] text-slate-400">$ {{ project.coverCommand }}</p>
        <span class="hidden h-1 w-16 rounded-full bg-gradient-to-r from-transparent to-white/50 sm:block"></span>
      </div>
    </div>
  </div>
</template>
