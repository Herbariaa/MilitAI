<script setup lang="ts">
import { locale, toggleLocale, tr } from '../i18n';

function label() {
  return tr('Switch language to 中文', '切换语言为 English');
}
</script>

<template>
  <button type="button" class="lang-toggle" :aria-label="label()" :title="label()" @click="toggleLocale">
    <span class="lang-globe" aria-hidden="true">
      <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.6 2.6 4 5.6 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.6-4-9s1.4-6.4 4-9Z" stroke-linecap="round" />
      </svg>
    </span>
    <span class="lang-options" aria-hidden="true">
      <span class="lang-opt" :class="{ 'is-on': locale === 'en' }">EN</span>
      <span class="lang-sep"></span>
      <span class="lang-opt" :class="{ 'is-on': locale === 'zh' }">中</span>
    </span>
    <span class="sr-only">{{ label() }}</span>
  </button>
</template>
