<script setup lang="ts">
import { computed, ref, watch, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import LanguageToggle from './components/LanguageToggle.vue';
import ThemeToggle from './components/ThemeToggle.vue';
import { localizedProjectBySlug, localizedProjects } from './data/localize';
import { theme } from './lib/theme';
import { tr } from './i18n';

const route = useRoute();
const menuOpen = ref(false);

const featured = computed(() => localizedProjects().slice(0, 4));
const brandName = 'MilitAI | Militate against the odds';

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
  }
);

watchEffect(() => {
  if (route.name === 'projects') {
    document.title = `${tr('Projects', '项目矩阵')} · ${brandName}`;
  } else if (route.name === 'about') {
    document.title = `${tr('About', '关于我们')} · ${brandName}`;
  } else if (route.name === 'project') {
    const project = localizedProjectBySlug(String(route.params.slug));
    document.title = `${project?.name ?? tr('Project', '项目')} · ${brandName}`;
  } else {
    document.title = brandName;
  }
});

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}
</script>

<template>
  <div class="relative min-h-screen overflow-x-clip">
    <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div class="hero-blob hero-blob-a left-[-12rem] top-[-8rem] h-[24rem] w-[24rem]"></div>
      <div class="hero-blob hero-blob-b delay-1 right-[-10rem] top-[22rem] h-[22rem] w-[22rem]"></div>
      <div class="hero-blob hero-blob-c delay-2 bottom-[-12rem] left-[30%] h-[20rem] w-[20rem]"></div>
      <div class="bg-grid absolute inset-0 opacity-70"></div>
    </div>

    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-brand"
      >{{ tr('Skip to main content', '跳到主要内容') }}</a
    >

    <header class="site-header">
      <div class="mx-auto flex h-[4.25rem] w-full max-w-7xl items-center justify-between gap-4 px-5">
        <router-link
          to="/"
          class="group flex items-center gap-2.5 text-inherit no-underline"
          :aria-label="tr('MilitAI home', 'MilitAI 首页')"
        >
          <img
            :src="theme === 'light' ? '/assets/brand/militai-wordmark-light.svg' : '/assets/brand/militai-wordmark.svg'"
            alt="Milit"
            class="wordmark-img h-[1.55rem] w-auto sm:h-[1.75rem]"
          />
          <span class="brand-ai" aria-hidden="true">AI</span>
        </router-link>

        <nav class="hidden items-center gap-1 md:flex" :aria-label="tr('Main navigation', '主导航')">
          <router-link to="/" class="nav-link" exact-active-class="router-link-exact-active">{{
            tr('Home', '首页')
          }}</router-link>
          <router-link to="/projects" class="nav-link" :class="{ 'is-current': route.path.startsWith('/projects') }">{{
            tr('Projects', '项目')
          }}</router-link>
          <router-link to="/about" class="nav-link" exact-active-class="router-link-exact-active">{{
            tr('About us', '关于我们')
          }}</router-link>
          <LanguageToggle class="ml-1" />
          <ThemeToggle class="ml-1" />
          <span class="mx-2 h-4 w-px bg-line-strong" aria-hidden="true"></span>
          <a
            href="https://github.com/Herbariaa"
            target="_blank"
            rel="noopener"
            class="btn btn-secondary btn-sm"
            :aria-label="tr('Open GitHub profile', '打开 GitHub 主页')"
          >
            <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
              <path
                d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55v-2.13c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.35.78 1.05.78 2.12v3.14c0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
              />
            </svg>
            GitHub
          </a>
        </nav>

        <div class="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            class="inline-flex h-9 items-center gap-2 rounded-lg border border-line-strong bg-raised px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft"
            :aria-expanded="menuOpen"
            aria-controls="mobile-nav"
            @click="toggleMenu"
          >
            {{ menuOpen ? tr('CLOSE', '关闭') : tr('MENU', '菜单') }}
            <span class="flex flex-col gap-1" aria-hidden="true">
              <span class="block h-px w-4 bg-current"></span>
              <span class="block h-px w-4 bg-current"></span>
            </span>
          </button>
        </div>
      </div>

      <div
        v-show="menuOpen"
        id="mobile-nav"
        class="border-t border-line-soft bg-canvas/95 px-5 py-4 backdrop-blur-xl md:hidden"
      >
        <nav class="flex flex-col gap-1" :aria-label="tr('Mobile navigation', '移动端导航')">
          <router-link to="/" class="nav-link">{{ tr('Home', '首页') }}</router-link>
          <router-link to="/projects" class="nav-link">{{ tr('Projects', '项目') }}</router-link>
          <router-link to="/about" class="nav-link">{{ tr('About us', '关于我们') }}</router-link>
          <a href="https://github.com/Herbariaa" target="_blank" rel="noopener" class="nav-link">GitHub ↗</a>
        </nav>
        <div class="mt-2 flex items-center justify-between border-t border-line-soft pt-3">
          <span class="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">{{ tr('Theme', '主题') }}</span>
          <ThemeToggle />
        </div>
      </div>
    </header>

    <main id="main" class="relative z-10">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <footer class="site-footer relative z-10 mt-20">
      <div class="mx-auto grid w-full max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.25fr_0.75fr_0.75fr_0.75fr]">
        <div class="max-w-sm">
          <router-link to="/" class="flex items-center gap-2.5 text-inherit no-underline">
            <img
              :src="
                theme === 'light' ? '/assets/brand/militai-wordmark-light.svg' : '/assets/brand/militai-wordmark.svg'
              "
              alt="Milit"
              class="wordmark-img h-7 w-auto"
            />
            <span class="brand-ai" aria-hidden="true">AI</span>
          </router-link>
          <p class="mt-3 font-mono text-[9px] tracking-[0.2em] text-faint">MILITATE AGAINST THE ODDS</p>
          <p class="mt-5 text-sm leading-7 text-faint">
            {{
              tr(
                'Open-source projects by Herbariaa: document tools, optimization engines, Agent runtimes and inference benchmarks. Some are live demos; others include data, scripts and notes.',
                'Herbariaa 的开源项目集合：文档工具、优化引擎、Agent 运行时和推理基准。有些能在线试，有些附数据、脚本和记录。'
              )
            }}
          </p>
          <a
            href="mailto:dclls@foxmail.com"
            class="mt-4 inline-block font-mono text-xs text-brand-ink/80 hover:text-brand-ink"
            >dclls@foxmail.com</a
          >
        </div>

        <div>
          <p class="font-mono text-[10px] tracking-[0.2em] text-faint">{{ tr('EXPLORE', '探索') }}</p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li>
              <router-link to="/" class="text-muted transition hover:text-ink-strong">{{
                tr('Home', '首页')
              }}</router-link>
            </li>
            <li>
              <router-link to="/projects" class="text-muted transition hover:text-ink-strong">{{
                tr('All projects', '全部项目')
              }}</router-link>
            </li>
            <li>
              <router-link to="/about" class="text-muted transition hover:text-ink-strong">{{
                tr('About us', '关于我们')
              }}</router-link>
            </li>
            <li>
              <a
                href="https://herbaria.blog"
                target="_blank"
                rel="noopener"
                class="text-muted transition hover:text-ink-strong"
                >{{ tr('Technical writing', '技术写作') }} ↗</a
              >
            </li>
          </ul>
        </div>

        <div>
          <p class="font-mono text-[10px] tracking-[0.2em] text-faint">{{ tr('FEATURED', '精选') }}</p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li v-for="project in featured" :key="project.slug">
              <router-link :to="`/projects/${project.slug}`" class="text-muted transition hover:text-ink-strong">{{
                project.name
              }}</router-link>
            </li>
          </ul>
        </div>

        <div>
          <p class="font-mono text-[10px] tracking-[0.2em] text-faint">{{ tr('OPEN SOURCE', '开源') }}</p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href="https://github.com/Herbariaa"
                target="_blank"
                rel="noopener"
                class="text-muted transition hover:text-ink-strong"
                >{{ tr('GitHub profile', 'GitHub 主页') }} ↗</a
              >
            </li>
            <li>
              <a
                href="https://github.com/Herbariaa/MilitAI"
                target="_blank"
                rel="noopener"
                class="text-muted transition hover:text-ink-strong"
                >{{ tr('Site source', '本站源码') }} ↗</a
              >
            </li>
            <li>
              <a
                href="https://github.com/Herbariaa/MilitAI/blob/main/CONTRIBUTING.md"
                target="_blank"
                rel="noopener"
                class="text-muted transition hover:text-ink-strong"
                >{{ tr('Contribute', '参与贡献') }} ↗</a
              >
            </li>
            <li>
              <a
                href="https://github.com/Herbariaa/MilitAI/issues"
                target="_blank"
                rel="noopener"
                class="text-muted transition hover:text-ink-strong"
                >Issue / Roadmap ↗</a
              >
            </li>
          </ul>
        </div>
      </div>
      <div class="border-t border-line-soft">
        <div
          class="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-5 font-mono text-[10px] tracking-[0.06em] text-dim sm:flex-row sm:items-center sm:justify-between"
        >
          <span>© 2026 MilitAI · v0.4 “Against the odds”</span>
          <span>{{ tr('Built in the open. Demos use synthetic data.', '公开构建。演示数据均为合成内容。') }}</span>
        </div>
      </div>
    </footer>
  </div>
</template>
