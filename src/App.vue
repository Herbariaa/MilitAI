<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { projects } from './data/projects';

const route = useRoute();
const menuOpen = ref(false);

const featured = projects.slice(0, 4);

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
  }
);

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}
</script>

<template>
  <div class="relative min-h-screen overflow-x-clip">
    <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div class="hero-blob left-[-12rem] top-[-8rem] h-[24rem] w-[24rem] bg-indigo-500/60"></div>
      <div class="hero-blob delay-1 right-[-10rem] top-[22rem] h-[22rem] w-[22rem] bg-cyan-400/50"></div>
      <div class="hero-blob delay-2 bottom-[-12rem] left-[30%] h-[20rem] w-[20rem] bg-fuchsia-500/30"></div>
      <div class="bg-grid absolute inset-0 opacity-70"></div>
    </div>

    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-300 focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >跳到主要内容</a
    >

    <header class="site-header">
      <div class="mx-auto flex h-[4.25rem] w-full max-w-7xl items-center justify-between gap-4 px-5">
        <router-link to="/" class="group flex items-center gap-3 text-inherit no-underline" aria-label="MilitAI 首页">
          <span class="brand-mark transition group-hover:rotate-[-4deg]">M</span>
          <span class="leading-none">
            <span class="block text-[1.06rem] font-bold tracking-[-0.02em] text-white">MilitAI</span>
            <span class="mt-1 hidden font-mono text-[8px] tracking-[0.2em] text-slate-500 sm:block"
              >MILITATE AGAINST THE ODDS</span
            >
          </span>
        </router-link>

        <nav class="hidden items-center gap-1 md:flex" aria-label="主导航">
          <router-link to="/" class="nav-link" exact-active-class="router-link-exact-active">首页</router-link>
          <router-link to="/projects" class="nav-link" :class="{ 'is-current': route.path.startsWith('/projects') }"
            >项目</router-link
          >
          <router-link to="/about" class="nav-link" exact-active-class="router-link-exact-active">关于我们</router-link>
          <a href="https://herbaria.blog" target="_blank" rel="noopener" class="nav-link">写作 ↗</a>
          <span class="mx-2 h-4 w-px bg-slate-700/70" aria-hidden="true"></span>
          <a
            href="https://github.com/Herbariaa"
            target="_blank"
            rel="noopener"
            class="btn btn-secondary btn-sm"
            aria-label="打开 GitHub 主页"
          >
            <svg viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
              <path
                d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55v-2.13c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.35.78 1.05.78 2.12v3.14c0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
              />
            </svg>
            GitHub
          </a>
        </nav>

        <button
          type="button"
          class="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-700/60 bg-slate-900/50 px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300 md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav"
          @click="toggleMenu"
        >
          {{ menuOpen ? 'CLOSE' : 'MENU' }}
          <span class="flex flex-col gap-1" aria-hidden="true">
            <span class="block h-px w-4 bg-current"></span>
            <span class="block h-px w-4 bg-current"></span>
          </span>
        </button>
      </div>

      <div
        v-show="menuOpen"
        id="mobile-nav"
        class="border-t border-slate-700/30 bg-[#050914]/95 px-5 py-4 backdrop-blur-xl md:hidden"
      >
        <nav class="flex flex-col gap-1" aria-label="移动端导航">
          <router-link to="/" class="nav-link">首页</router-link>
          <router-link to="/projects" class="nav-link">项目</router-link>
          <router-link to="/about" class="nav-link">关于我们</router-link>
          <a href="https://herbaria.blog" target="_blank" rel="noopener" class="nav-link">写作 ↗</a>
          <a href="https://github.com/Herbariaa" target="_blank" rel="noopener" class="nav-link">GitHub ↗</a>
        </nav>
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
          <router-link to="/" class="flex items-center gap-3 text-inherit no-underline">
            <span class="brand-mark">M</span>
            <span>
              <span class="block text-lg font-bold tracking-[-0.02em] text-white">MilitAI</span>
              <span class="mt-1 block font-mono text-[9px] tracking-[0.2em] text-slate-500"
                >MILITATE AGAINST THE ODDS</span
              >
            </span>
          </router-link>
          <p class="mt-5 text-sm leading-7 text-slate-500">
            一个长期主义的开源 AI 工程实验室。把数学模型、算法工程与 LLM 应用做成可运行、可评测、可复现的作品。
          </p>
          <a
            href="mailto:dclls@foxmail.com"
            class="mt-4 inline-block font-mono text-xs text-cyan-200/80 hover:text-cyan-100"
            >dclls@foxmail.com</a
          >
        </div>

        <div>
          <p class="font-mono text-[10px] tracking-[0.2em] text-slate-500">EXPLORE</p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li><router-link to="/" class="text-slate-400 transition hover:text-white">首页</router-link></li>
            <li>
              <router-link to="/projects" class="text-slate-400 transition hover:text-white">全部项目</router-link>
            </li>
            <li><router-link to="/about" class="text-slate-400 transition hover:text-white">关于我们</router-link></li>
            <li>
              <a
                href="https://herbaria.blog"
                target="_blank"
                rel="noopener"
                class="text-slate-400 transition hover:text-white"
                >技术写作 ↗</a
              >
            </li>
          </ul>
        </div>

        <div>
          <p class="font-mono text-[10px] tracking-[0.2em] text-slate-500">FEATURED</p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li v-for="project in featured" :key="project.slug">
              <router-link :to="`/projects/${project.slug}`" class="text-slate-400 transition hover:text-white">{{
                project.name
              }}</router-link>
            </li>
          </ul>
        </div>

        <div>
          <p class="font-mono text-[10px] tracking-[0.2em] text-slate-500">OPEN SOURCE</p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href="https://github.com/Herbariaa"
                target="_blank"
                rel="noopener"
                class="text-slate-400 transition hover:text-white"
                >GitHub 主页 ↗</a
              >
            </li>
            <li>
              <a
                href="https://github.com/Herbariaa/MilitAI"
                target="_blank"
                rel="noopener"
                class="text-slate-400 transition hover:text-white"
                >本站源码 ↗</a
              >
            </li>
            <li>
              <a
                href="https://github.com/Herbariaa/MilitAI/blob/main/CONTRIBUTING.md"
                target="_blank"
                rel="noopener"
                class="text-slate-400 transition hover:text-white"
                >参与贡献 ↗</a
              >
            </li>
            <li>
              <a
                href="https://github.com/Herbariaa/MilitAI/issues"
                target="_blank"
                rel="noopener"
                class="text-slate-400 transition hover:text-white"
                >Issue / Roadmap ↗</a
              >
            </li>
          </ul>
        </div>
      </div>
      <div class="border-t border-slate-800/60">
        <div
          class="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-5 font-mono text-[10px] tracking-[0.06em] text-slate-600 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>© 2026 MilitAI · v0.3 “Against the odds”</span>
          <span>Built in the open. Demos use synthetic data.</span>
        </div>
      </div>
    </footer>
  </div>
</template>
