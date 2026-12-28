<script setup lang="ts">
import { tr } from '../i18n';
</script>

<template>
  <div class="tool-shell card overflow-hidden p-6" aria-live="polite" aria-busy="true">
    <div class="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-cyan-200/70">
      <span class="pulse-soft h-1.5 w-1.5 rounded-full bg-cyan-300"></span>
      {{ tr('BOOTING DEMO RUNTIME', '正在启动演示运行时') }}
    </div>
    <div class="mt-5 animate-pulse space-y-3">
      <div class="h-4 w-1/3 rounded bg-slate-700/50"></div>
      <div class="h-20 rounded-xl bg-slate-800/50"></div>
      <div class="h-40 rounded-xl bg-slate-800/40"></div>
    </div>
  </div>
</template>
