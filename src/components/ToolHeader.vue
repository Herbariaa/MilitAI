<script setup lang="ts">
defineProps<{
  index: string;
  title: string;
  subtitle: string;
  description: string;
  repo: string;
  post?: string;
  tags?: string[];
}>();
</script>

<template>
  <header class="mb-8">
    <div class="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
      <router-link to="/" class="transition hover:text-indigo-600">MilitAI</router-link>
      <span class="text-slate-300">/</span>
      <span>Tool {{ index }}</span>
    </div>
    <div class="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div class="max-w-3xl">
        <h1 class="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          {{ title }}
          <span class="ml-2 align-middle font-mono text-sm font-medium tracking-normal text-slate-400">{{
            subtitle
          }}</span>
        </h1>
        <p class="mt-3 text-[15px] leading-7 text-slate-600">{{ description }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <a :href="repo" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">GitHub 源码 ↗</a>
        <a v-if="post" :href="post" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">实现说明 ↗</a>
      </div>
    </div>
    <div v-if="tags?.length" class="mt-4 flex flex-wrap gap-2">
      <span v-for="tag in tags" :key="tag" class="chip">{{ tag }}</span>
    </div>
  </header>
</template>
