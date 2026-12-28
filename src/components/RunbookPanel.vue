<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Project } from '../data/projects';
import { tr } from '../i18n';

const props = defineProps<{
  project: Project;
}>();

const copied = ref(false);
const command = computed(() => props.project.command ?? '');
const steps = computed(() => props.project.steps ?? []);

async function copyCommand() {
  try {
    await navigator.clipboard.writeText(command.value);
    copied.value = true;
    window.setTimeout(() => (copied.value = false), 1600);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <div class="tool-shell grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
    <section class="terminal overflow-hidden">
      <div class="terminal-bar">
        <span class="terminal-dot bg-danger/80"></span>
        <span class="terminal-dot bg-warning/80"></span>
        <span class="terminal-dot bg-success/80"></span>
        <span class="ml-2 font-mono text-[10px] text-faint">{{
          project.commandTitle ?? tr('run locally', '本地运行')
        }}</span>
        <button
          type="button"
          class="ml-auto rounded-md border border-line px-2 py-1 font-mono text-[9px] tracking-[0.1em] text-muted transition hover:border-brand/40 hover:text-brand-ink"
          @click="copyCommand"
        >
          {{ copied ? 'COPIED' : 'COPY' }}
        </button>
      </div>
      <div class="p-5 font-mono text-[12px] leading-7 text-ink-soft sm:p-7">
        <p v-for="(line, index) in command.split('\n')" :key="index" class="break-words">
          <span v-if="index === 0" class="text-brand-ink">$ </span>
          <span>{{ line }}</span>
        </p>
        <p class="mt-4 text-muted"># {{ project.statusNote }}</p>
      </div>
    </section>

    <section class="card p-6 sm:p-7">
      <div class="flex items-center justify-between gap-3">
        <div>
          <p class="font-mono text-[10px] tracking-[0.18em] text-faint">BUILD STATE</p>
          <h2 class="mt-2 text-lg font-bold tracking-[-0.02em] text-ink-strong">
            {{ tr('How far is it built?', '实现到哪一步了') }}
          </h2>
        </div>
        <span class="chip" :class="project.status === 'building' ? 'chip-warn' : 'chip-brand'">{{
          project.statusLabel
        }}</span>
      </div>
      <ol class="mt-5 space-y-3">
        <li
          v-for="(step, index) in steps"
          :key="step.title"
          class="flex gap-3 rounded-xl border border-line-soft bg-sunken px-3.5 py-3"
        >
          <span
            class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[10px]"
            :class="
              step.status === 'done'
                ? 'border-success/30 bg-success/10 text-success-ink'
                : 'border-warning/30 bg-warning/10 text-warning-ink'
            "
            >{{ step.status === 'done' ? '✓' : index + 1 }}</span
          >
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <p class="text-sm font-medium text-ink">{{ step.title }}</p>
              <span
                class="font-mono text-[9px] tracking-[0.1em]"
                :class="step.status === 'done' ? 'text-success-ink/75' : 'text-warning-ink/75'"
                >{{ step.status === 'done' ? 'DONE' : 'PENDING' }}</span
              >
            </div>
            <p class="mt-1 text-xs leading-5 text-faint">{{ step.detail }}</p>
          </div>
        </li>
      </ol>
    </section>
  </div>
</template>
