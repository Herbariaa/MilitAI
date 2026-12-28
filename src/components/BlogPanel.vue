<script setup lang="ts">
import { writingPieces } from '../data/posts';
import { writingExcerpt, writingTitle } from '../data/localize';
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2">
    <a
      v-for="piece in writingPieces"
      :key="piece.no"
      :href="piece.href"
      target="_blank"
      rel="noopener"
      class="card card-hover group flex flex-col p-5 no-underline sm:p-6"
      :style="{ '--accent': piece.accent }"
    >
      <div class="flex items-center justify-between gap-3">
        <span class="font-mono text-[10px] tracking-[0.16em] text-slate-500">POST / {{ piece.no }}</span>
        <span class="font-mono text-[9px] tracking-[0.12em]" :style="{ color: piece.accent }">{{
          piece.category
        }}</span>
      </div>
      <h3
        class="mt-4 text-lg font-semibold leading-7 tracking-[-0.01em] text-slate-100 transition group-hover:text-white"
      >
        {{ writingTitle(piece) }}
      </h3>
      <p class="mt-2 flex-1 text-sm leading-6 text-slate-400">{{ writingExcerpt(piece) }}</p>
      <span
        class="mt-5 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em]"
        :style="{ color: piece.accent }"
        >READ ON HERBARIA.BLOG <span class="transition group-hover:translate-x-1" aria-hidden="true">↗</span></span
      >
    </a>
  </div>
</template>
