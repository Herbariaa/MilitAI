<script setup lang="ts">
const links = [
  { label: 'GitHub', value: 'github.com/Herbariaa', href: 'https://github.com/Herbariaa', meta: 'CODE / ISSUES' },
  { label: 'Email', value: 'dclls@foxmail.com', href: 'mailto:dclls@foxmail.com', meta: 'CONTACT' },
  { label: 'Blog', value: 'herbaria.blog', href: 'https://herbaria.blog', meta: 'FIELD NOTES' },
];

const stack = [
  'Python',
  'C++',
  'CUDA',
  'TensorRT',
  'vLLM',
  'FastAPI',
  'Spring Boot',
  'Vue 3',
  'MySQL',
  'Redis',
  'Elasticsearch',
  'RAG',
  'LLM Agents',
  'PyTorch',
];

const principles = [
  {
    no: '01',
    title: '可运行 > 可讲述',
    body: '每个能力都应该有一个能点开的现场：Demo、Runbook 或可下载资源，而不是只出现在一页 PPT 上。',
  },
  {
    no: '02',
    title: '可复现 > 只截图',
    body: '把数据、脚本、测试口径和失败分析一起放出来。生产数字与合成基准分开写，不用后者冒充前者。',
  },
  {
    no: '03',
    title: '长期维护 > 一次性发布',
    body: 'MilitAI 是一个持续演进的实验室。欢迎伙伴一起认领模块、维护项目、把 roadmap 变成 release。',
  },
];

const now = [
  { label: 'SHIPPING', text: '项目矩阵重构、Any2MD 浏览器版、统一项目详情页。' },
  { label: 'IN PROGRESS', text: 'militai-gateway 的代理转发与鉴权；finetune-lab 的 GPU 训练结果。' },
  { label: 'NEXT', text: 'vLLM serving 实测、更多可下载实验包、伙伴维护机制。' },
];
</script>

<template>
  <div class="mx-auto w-full max-w-7xl px-5 pb-8 pt-12 sm:pt-16">
    <section
      class="relative overflow-hidden rounded-[1.75rem] border border-slate-800/60 bg-[#070d1b]/70 px-6 py-10 sm:px-10 sm:py-14"
    >
      <div
        class="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl"
      ></div>
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50"></div>
      <div class="relative max-w-4xl">
        <p class="eyebrow">ABOUT / 关于我们</p>
        <h1 class="display mt-6 text-4xl leading-[0.98] text-white sm:text-6xl">
          Build in the open.<br />
          <span class="gradient-text">Stay against the odds.</span>
        </h1>
        <p class="mt-6 max-w-2xl text-[15px] leading-8 text-slate-400">
          MilitAI 从一个朴素的问题开始：如果大多数 AI 项目停留在
          PPT、截图和无法验证的指标上，能不能做一个长期维护的开源实验室，让每一项能力都能被运行、评测、复现？
        </p>
      </div>
    </section>

    <section class="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div class="card overflow-hidden p-6 sm:p-8">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="eyebrow">FOUNDER / MAINTAINER</p>
            <h2 class="mt-4 text-3xl font-bold tracking-[-0.04em] text-white">杜成林</h2>
            <p class="mt-1 font-mono text-[11px] tracking-[0.06em] text-slate-500">Chenglin Du · @Herbariaa</p>
          </div>
          <div class="brand-mark h-14 w-14 rounded-2xl text-xl">杜</div>
        </div>

        <div class="mt-6 flex flex-wrap gap-2">
          <span class="chip chip-ok"
            ><span class="h-1.5 w-1.5 rounded-full bg-current"></span>求职意向：全栈 AI 工程师</span
          >
          <span class="chip">LLM 应用 / 算法工程化</span>
        </div>

        <p class="mt-5 text-sm leading-8 text-slate-300">
          数学与应用数学背景，做金融资管系统的全栈开发，也做算法工程化。关注如何把业务目标写成目标函数与约束，再把原型做成
          C++ / CUDA / TensorRT / FastAPI 的可交付服务；同时把 RAG、Agent 与文档解析放进真实业务流程，而不是停在 Demo。
        </p>

        <div class="mt-6 rounded-2xl border border-slate-800/70 bg-slate-950/30 p-4">
          <p class="font-mono text-[10px] tracking-[0.16em] text-slate-500">OPEN TO</p>
          <p class="mt-2 text-sm leading-7 text-slate-300">
            全栈 AI 工程师（LLM 应用 / 算法工程化）方向的机会。欢迎通过邮件或 GitHub 联系；完整简历可通过邮件索取。
          </p>
        </div>

        <div class="mt-6 grid gap-3 text-sm">
          <div class="grid gap-1 border-b border-slate-800/60 pb-3 text-xs leading-6 sm:grid-cols-[7rem_1fr] sm:gap-4">
            <span class="font-mono text-[10px] tracking-[0.1em] text-slate-600">EDUCATION</span>
            <span class="text-slate-400">西安电子科技大学 · 数学与应用数学（信息科学英才班） · 本科</span>
          </div>
          <div class="grid gap-1 border-b border-slate-800/60 pb-3 text-xs leading-6 sm:grid-cols-[7rem_1fr] sm:gap-4">
            <span class="font-mono text-[10px] tracking-[0.1em] text-slate-600">EXPERIENCE</span>
            <span class="text-slate-400"
              >2024.06–2026.12 苏州梓川信息科技有限公司 · 开发工程师；2023.09–2024.05 江苏鲸准数科 ·
              开发工程师（实习）</span
            >
          </div>
          <div class="grid gap-1 text-xs leading-6 sm:grid-cols-[7rem_1fr] sm:gap-4">
            <span class="font-mono text-[10px] tracking-[0.1em] text-slate-600">FOCUS</span>
            <span class="text-slate-400">数值优化、推理加速、RAG / Agent、文档智能与全栈交付</span>
          </div>
        </div>

        <div class="mt-6 flex flex-wrap gap-3">
          <a href="mailto:dclls@foxmail.com" class="btn btn-primary btn-sm">Email</a>
          <a href="https://github.com/Herbariaa" target="_blank" rel="noopener" class="btn btn-secondary btn-sm"
            >GitHub ↗</a
          >
          <a href="https://herbaria.blog" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Blog ↗</a>
        </div>
      </div>

      <div class="space-y-6">
        <div class="card p-6 sm:p-8">
          <p class="eyebrow">WHY MILITAI</p>
          <h2 class="mt-4 text-2xl font-bold tracking-[-0.03em] text-white">从个人作品集，到开源实验室。</h2>
          <p class="mt-4 text-sm leading-8 text-slate-400">
            MilitAI
            起初是杜成林整理自己项目的作品集，但长期目标不止于此：它要有稳定的信息架构、可参与的项目、统一的口径和可追溯的工程记录。一个项目可以被替换，一套可信的工程方法应该留下来。
          </p>
          <div
            class="mt-6 grid gap-px overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-800/50 sm:grid-cols-3"
          >
            <div class="bg-slate-950/30 p-4">
              <p class="font-mono text-2xl text-slate-100">08</p>
              <p class="mt-1 text-xs text-slate-500">开源作品</p>
            </div>
            <div class="bg-slate-950/30 p-4">
              <p class="font-mono text-2xl text-slate-100">04</p>
              <p class="mt-1 text-xs text-slate-500">在线工具</p>
            </div>
            <div class="bg-slate-950/30 p-4">
              <p class="font-mono text-2xl text-slate-100">74</p>
              <p class="mt-1 text-xs text-slate-500">技术文章</p>
            </div>
          </div>
        </div>

        <div class="card p-6 sm:p-8">
          <p class="eyebrow">STACK / 工具带</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <span v-for="item in stack" :key="item" class="chip">{{ item }}</span>
          </div>
          <p class="mt-4 text-xs leading-6 text-slate-500">
            工具只是手段。真正想长期积累的是：把问题抽象清楚、把实现做对、把边界写明白、把结果交给别人验证。
          </p>
        </div>
      </div>
    </section>

    <section class="mt-16">
      <div class="max-w-2xl">
        <p class="eyebrow">HOW WE WORK / 工作方式</p>
        <h2 class="display mt-5 text-4xl text-white sm:text-5xl">三件不妥协的事。</h2>
      </div>
      <div
        class="mt-8 grid gap-px overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-800/50 md:grid-cols-3"
      >
        <div v-for="principle in principles" :key="principle.no" class="bg-[#08101f]/85 p-6 sm:p-8">
          <p class="font-mono text-[10px] tracking-[0.18em] text-slate-600">{{ principle.no }}</p>
          <h3 class="mt-5 text-xl font-semibold tracking-[-0.02em] text-slate-100">{{ principle.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-slate-400">{{ principle.body }}</p>
        </div>
      </div>
    </section>

    <section class="mt-16 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div class="card p-6 sm:p-8">
        <p class="eyebrow">PARTNERS / 一起维护</p>
        <h2 class="mt-4 text-2xl font-bold tracking-[-0.03em] text-white">伙伴计划：现在不虚构成员，未来一起署名。</h2>
        <p class="mt-4 text-sm leading-8 text-slate-400">
          MilitAI
          会从个人项目走向多人维护。下一阶段会邀请几位长期伙伴，共同负责项目维护、内容、设计与工程基础设施。在这里不会提前列出不存在的成员；但协作机制从现在开始就准备好。
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <a
            href="https://github.com/Herbariaa/MilitAI/blob/main/CONTRIBUTING.md"
            target="_blank"
            rel="noopener"
            class="btn btn-primary btn-sm"
            >阅读贡献指南 ↗</a
          >
          <a
            href="https://github.com/Herbariaa/MilitAI/issues"
            target="_blank"
            rel="noopener"
            class="btn btn-secondary btn-sm"
            >认领一个 issue ↗</a
          >
        </div>
      </div>

      <div class="card p-6 sm:p-8">
        <p class="eyebrow">NOW / 正在发生</p>
        <ul class="mt-5 space-y-4">
          <li
            v-for="item in now"
            :key="item.label"
            class="grid gap-1 border-b border-slate-800/60 pb-4 last:border-0 last:pb-0 sm:grid-cols-[6.5rem_1fr] sm:gap-4"
          >
            <span class="font-mono text-[9px] tracking-[0.12em] text-cyan-200/70">{{ item.label }}</span>
            <span class="text-sm leading-6 text-slate-400">{{ item.text }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="mt-16">
      <div class="card grid gap-6 p-6 sm:p-8 lg:grid-cols-3">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          :target="link.href.startsWith('http') ? '_blank' : undefined"
          rel="noopener"
          class="group rounded-2xl border border-slate-800/70 bg-slate-950/25 p-5 no-underline transition hover:border-cyan-300/30 hover:bg-slate-950/45"
        >
          <p class="font-mono text-[9px] tracking-[0.16em] text-slate-600">{{ link.meta }}</p>
          <p class="mt-3 text-sm font-semibold text-slate-200 transition group-hover:text-white">{{ link.label }}</p>
          <p class="mt-1 break-all font-mono text-xs text-slate-500">{{ link.value }}</p>
        </a>
      </div>
    </section>
  </div>
</template>
