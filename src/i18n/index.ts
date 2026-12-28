import { computed, ref } from 'vue';

export type Locale = 'en' | 'zh';

const STORAGE_KEY = 'militai.locale';

function readStoredLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'zh' ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

export const locale = ref<Locale>(readStoredLocale());
export const isChinese = computed(() => locale.value === 'zh');

export function setLocale(next: Locale) {
  locale.value = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage can be unavailable in private / hardened contexts */
    }
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
  }
}

export function toggleLocale() {
  setLocale(locale.value === 'zh' ? 'en' : 'zh');
}

/** English-first inline translator: tr('English copy', '中文文案'). */
export function tr(en: string, zh: string): string {
  return locale.value === 'zh' ? zh : en;
}

if (typeof document !== 'undefined') {
  document.documentElement.lang = locale.value === 'zh' ? 'zh-CN' : 'en';
}
