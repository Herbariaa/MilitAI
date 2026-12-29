<script setup lang="ts">
import { computed } from 'vue';
import { theme, toggleTheme } from '../lib/theme';
import { tr } from '../i18n';

const label = computed(() =>
  theme.value === 'dark' ? tr('Switch to light theme', '切换到亮色主题') : tr('Switch to dark theme', '切换到暗色主题')
);
</script>

<template>
  <button type="button" class="theme-toggle" :aria-label="label" :title="label" @click="toggleTheme">
    <span class="theme-options" aria-hidden="true">
      <span class="theme-opt" :class="{ 'is-on': theme === 'light' }">
        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.6">
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
            stroke-linecap="round"
          />
        </svg>
      </span>
      <span class="theme-opt" :class="{ 'is-on': theme === 'dark' }">
        <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="1.6">
          <path
            d="M20.6 14.4A8.5 8.5 0 0 1 9.6 3.4a8.5 8.5 0 1 0 11 11Z"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </span>
    <span class="sr-only">{{ label }}</span>
  </button>
</template>
