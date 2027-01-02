<script setup lang="ts">
import type { Project } from '../data/projects';
import ProjectCoverArt from './ProjectCoverArt.vue';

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
    <div class="project-cover-art">
      <ProjectCoverArt :slug="project.slug" />
    </div>
    <div class="relative z-10 flex h-full flex-col justify-between p-4 sm:p-5">
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-2">
          <span
            class="rounded-full border border-line-soft bg-panel/20 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-ink-soft"
          >
            {{ project.index }}
          </span>
          <span class="font-mono text-[10px] tracking-[0.18em] text-muted">{{ project.category }}</span>
        </div>
        <span class="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-ink-soft/80">
          <span class="accent-fill h-1.5 w-1.5 rounded-full"></span>
          {{ project.statusLabel }}
        </span>
      </div>

      <div class="relative flex flex-1 items-center">
        <div class="relative">
          <p class="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">{{ project.coverNote }}</p>
          <p class="cover-mark mt-2 text-[4.3rem] leading-none sm:text-[6rem]">{{ project.mark }}</p>
        </div>
      </div>

      <div class="flex items-end justify-between gap-3">
        <p class="max-w-[72%] truncate font-mono text-[10px] text-muted">$ {{ project.coverCommand }}</p>
        <span class="hidden h-1 w-16 rounded-full bg-gradient-to-r from-transparent to-ink/50 sm:block"></span>
      </div>
    </div>
  </div>
</template>
