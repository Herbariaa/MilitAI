import { ref } from 'vue';

export type Theme = 'light' | 'dark';

// Keep this key in sync with the boot script in index.html.
export const THEME_STORAGE_KEY = 'militai.theme';

const mediaQuery =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

function systemTheme(): Theme {
  return mediaQuery?.matches ? 'dark' : 'light';
}

function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    return null;
  }
}

function initialTheme(): Theme {
  if (typeof document !== 'undefined') {
    const booted = document.documentElement.dataset.theme;
    if (booted === 'light' || booted === 'dark') return booted;
  }
  return systemTheme();
}

export const theme = ref<Theme>(initialTheme());

let manualTheme: Theme | null = readStoredTheme();
let initialized = false;

function applyTheme(next: Theme) {
  theme.value = next;
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.theme = next;
  root.style.colorScheme = next;
  root.style.backgroundColor = next === 'light' ? '#e7e4de' : '#05070f';
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = next === 'light' ? '#e7e4de' : '#05070f';
}

function applySystemTheme() {
  if (manualTheme === null) applyTheme(systemTheme());
}

function handleStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== THEME_STORAGE_KEY) return;
  manualTheme = readStoredTheme();
  applyTheme(manualTheme ?? systemTheme());
}

export function initTheme() {
  if (initialized) return;
  initialized = true;
  manualTheme = readStoredTheme();
  applyTheme(manualTheme ?? systemTheme());
  mediaQuery?.addEventListener('change', applySystemTheme);
  window.addEventListener('storage', handleStorage);
}

export function toggleTheme() {
  const next: Theme = theme.value === 'dark' ? 'light' : 'dark';
  manualTheme = next;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Storage can be unavailable in private or locked-down contexts; the session still switches.
  }
  applyTheme(next);
}
