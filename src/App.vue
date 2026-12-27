<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

function goTools() {
  const scroll = () => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (route.path !== '/') {
    router.push('/').then(() => window.setTimeout(scroll, 80));
  } else {
    scroll();
  }
}

const toolLinks = [
  { label: 'Word2MD · Word 转 Markdown', to: '/tools/word2md' },
  { label: '文档检索问答 · docrag', to: '/tools/docrag' },
  { label: '投资组合优化 · invest-opt-engine', to: '/tools/portfolio' },
  { label: 'Agent 护栏演练 · agent-guard', to: '/tools/agent-guard' },
];
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <router-link to="/" class="flex items-center gap-2.5" aria-label="MilitAI 首页">
          <span
            class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-sm font-black text-white shadow-sm"
            >M</span
          >
          <span class="text-[19px] font-bold tracking-tight text-slate-950">MilitAI</span>
          <span
            class="hidden rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-indigo-600 sm:inline"
            >AI 工程工具集</span
          >
        </router-link>
        <nav class="flex items-center gap-0.5 sm:gap-1" aria-label="主导航">
          <router-link to="/" class="nav-link">首页</router-link>
          <button type="button" class="nav-link" @click="goTools">工具</button>
          <router-link to="/about" class="nav-link">关于</router-link>
          <div class="ml-1 hidden items-center gap-1.5 sm:flex">
            <a href="https://github.com/Herbariaa" target="_blank" rel="noopener" class="btn btn-secondary btn-sm"
              >GitHub ↗</a
            >
            <a href="https://herbaria.blog" target="_blank" rel="noopener" class="btn btn-primary btn-sm">博客 ↗</a>
          </div>
        </nav>
      </div>
    </header>

    <main class="flex-1">
      <router-view />
    </main>

    <footer class="mt-20 bg-[#0b1020] text-slate-300">
      <div class="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div class="flex items-center gap-2.5">
            <span
              class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-sm font-black text-white"
              >M</span
            >
            <span class="text-lg font-bold text-white">MilitAI</span>
            <span class="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-slate-400"
              >AI 工程工具集</span
            >
          </div>
          <p class="mt-4 max-w-md text-sm leading-7 text-slate-400">
            杜成林的开源 AI 工具集：文档转换、检索问答、组合优化和 Agent
            护栏。每个工具都可以在线试用，并附源码、实测数据与实现说明。
          </p>
          <div class="mt-5 flex flex-wrap gap-3 text-sm">
            <a
              href="https://github.com/Herbariaa"
              target="_blank"
              rel="noopener"
              class="text-slate-300 underline decoration-slate-600 underline-offset-4 transition hover:text-white"
              >GitHub</a
            >
            <a
              href="https://herbaria.blog"
              target="_blank"
              rel="noopener"
              class="text-slate-300 underline decoration-slate-600 underline-offset-4 transition hover:text-white"
              >技术博客</a
            >
            <a
              href="mailto:dclls@foxmail.com"
              class="text-slate-300 underline decoration-slate-600 underline-offset-4 transition hover:text-white"
              >dclls@foxmail.com</a
            >
          </div>
        </div>
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">工具</p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li v-for="item in toolLinks" :key="item.to">
              <router-link :to="item.to" class="text-slate-300 transition hover:text-white">{{
                item.label
              }}</router-link>
            </li>
          </ul>
        </div>
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">资源</p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href="https://github.com/Herbariaa/docrag"
                target="_blank"
                rel="noopener"
                class="text-slate-300 transition hover:text-white"
                >docrag 源码</a
              >
            </li>
            <li>
              <a
                href="https://github.com/Herbariaa/invest-opt-engine"
                target="_blank"
                rel="noopener"
                class="text-slate-300 transition hover:text-white"
                >invest-opt-engine 源码</a
              >
            </li>
            <li>
              <a
                href="https://github.com/Herbariaa/agent-guard"
                target="_blank"
                rel="noopener"
                class="text-slate-300 transition hover:text-white"
                >agent-guard 源码</a
              >
            </li>
            <li><router-link to="/about" class="text-slate-300 transition hover:text-white">关于本站</router-link></li>
          </ul>
        </div>
      </div>
      <div class="border-t border-white/10">
        <div
          class="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>© 2026 Chenglin Du · MIT License</span>
          <span>演示数据均为合成内容，不构成投资建议</span>
        </div>
      </div>
    </footer>
  </div>
</template>
