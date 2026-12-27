<script setup lang="ts">
const links = [
  { label: 'GitHub', value: 'github.com/Herbariaa', href: 'https://github.com/Herbariaa' },
  { label: '技术博客', value: 'herbaria.blog', href: 'https://herbaria.blog' },
  { label: 'Email', value: 'dclls@foxmail.com', href: 'mailto:dclls@foxmail.com' },
];

const repos = [
  {
    name: 'docrag',
    desc: '可评测的中文 RAG：分块、BM25 + 哈希向量 RRF、词面重排、引用式回答与 FastAPI 服务。',
    href: 'https://github.com/Herbariaa/docrag',
  },
  {
    name: 'invest-opt-engine',
    desc: '带箱约束的均值-方差 QP：精确投影、FISTA、Python 与 C++ 双实现、滚动回测。',
    href: 'https://github.com/Herbariaa/invest-opt-engine',
  },
  {
    name: 'agent-guard',
    desc: '工具调用型 Agent 的运行时检查：策略、人工审批、预算、重试与 JSONL 审计轨迹。',
    href: 'https://github.com/Herbariaa/agent-guard',
  },
  {
    name: 'any2md',
    desc: 'Any2MD（原 Word2MD）：DOCX / PDF / 图片 / 音视频转 Markdown，支持在线与本地安装包。',
    href: 'https://github.com/Herbariaa/any2md',
  },
  {
    name: 'militai-gateway',
    desc: 'Spring Boot 网关 v0.1.0：工具注册表、MySQL 调用记录、Redis / 内存限流；工具代理与鉴权在 roadmap。',
    href: 'https://github.com/Herbariaa/militai-gateway',
  },
];

const roadmap = [
  {
    stage: '已完成',
    items: ['静态站点与四个在线工具', '检索 / 优化 / 护栏算法浏览器内实现', '与 Python 仓库的数值与指标核对'],
    done: true,
  },
  {
    stage: '第二阶段',
    items: [
      'Spring Boot 网关 v0.1.0：工具注册、限流与调用记录（工具代理与鉴权进行中）',
      'MySQL 存调用日志，Redis / 内存做限流（已接入 docker-compose）',
      'FastAPI 工具服务容器化，Docker Compose 本地编排',
    ],
    done: false,
  },
  {
    stage: '后续',
    items: [
      'Kubernetes 部署与 Prometheus / Grafana 监控',
      'OCR / 版面解析工具（docparse）',
      'LLM 工具采用用户自带 Key 或每日限额',
    ],
    done: false,
  },
];
</script>

<template>
  <div class="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
    <div class="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">About</p>
        <h1 class="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">关于 MilitAI</h1>
        <p class="mt-5 max-w-2xl text-[15px] leading-8 text-slate-600">
          MilitAI 是杜成林的开源 AI 工具集。这里把做过的项目整理成可以直接试用的工具：文档转换、检索问答、投资组合优化和
          Agent 护栏。 每个工具都附源码、实现说明和实测数据，方便核对，也方便继续改进。
        </p>

        <section class="card mt-8 p-6 sm:p-7">
          <h2 class="text-lg font-bold tracking-tight text-slate-950">关于作者</h2>
          <p class="mt-3 text-sm leading-7 text-slate-600">
            杜成林，全栈 AI 工程师，关注 LLM
            应用与算法工程化。本科毕业于西安电子科技大学数学与应用数学（信息科学英才班），
            曾在苏州梓川信息科技、江苏鲸准数科参与资产管理与投资管理系统的全栈开发，负责过资产配置、投资组合、风险监控与收益分析等模块。
          </p>
          <div class="mt-4 grid gap-2 sm:grid-cols-3">
            <a
              v-for="link in links"
              :key="link.label"
              :href="link.href"
              target="_blank"
              rel="noopener"
              class="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition hover:border-indigo-200 hover:bg-indigo-50/50"
            >
              <p class="text-[11px] text-slate-400">{{ link.label }}</p>
              <p class="mt-0.5 truncate text-sm font-medium text-slate-800">{{ link.value }}</p>
            </a>
          </div>
        </section>

        <section class="mt-8">
          <h2 class="text-lg font-bold tracking-tight text-slate-950">配套开源仓库</h2>
          <div class="mt-4 grid gap-3 sm:grid-cols-2">
            <a
              v-for="repo in repos"
              :key="repo.name"
              :href="repo.href"
              target="_blank"
              rel="noopener"
              class="card block p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/60"
            >
              <p class="font-mono text-sm font-semibold text-indigo-700">{{ repo.name }} ↗</p>
              <p class="mt-2 text-xs leading-6 text-slate-600">{{ repo.desc }}</p>
            </a>
          </div>
        </section>
      </div>

      <aside class="space-y-5">
        <section class="card p-6">
          <h2 class="text-base font-bold tracking-tight text-slate-950">路线图</h2>
          <div class="mt-4 space-y-5">
            <div v-for="stage in roadmap" :key="stage.stage">
              <div class="flex items-center gap-2">
                <span class="h-2 w-2 rounded-full" :class="stage.done ? 'bg-emerald-500' : 'bg-amber-400'"></span>
                <p class="text-sm font-semibold text-slate-800">{{ stage.stage }}</p>
                <span class="chip" :class="stage.done ? 'chip-ok' : 'chip-warn'">{{
                  stage.done ? '已上线' : '规划中'
                }}</span>
              </div>
              <ul class="mt-2 space-y-1.5 pl-4 text-xs leading-5 text-slate-600">
                <li v-for="item in stage.items" :key="item">· {{ item }}</li>
              </ul>
            </div>
          </div>
        </section>

        <section class="card p-6">
          <h3 class="text-sm font-semibold text-slate-900">说明</h3>
          <ul class="mt-3 space-y-2 text-xs leading-5 text-slate-600">
            <li>· 所有演示数据均为合成或虚构内容，不来自真实机构或客户。</li>
            <li>· 投资组合优化页面仅用于演示算法，不构成任何投资建议。</li>
            <li>· 本站源码与各工具仓库均使用 MIT 协议；Any2MD 的转换由独立服务完成。</li>
            <li>· 当前为纯静态站点，检索、优化与护栏算法在浏览器内运行，不收集或保存用户输入。</li>
          </ul>
        </section>
      </aside>
    </div>
  </div>
</template>
