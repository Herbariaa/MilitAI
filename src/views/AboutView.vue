<script setup lang="ts">
import { locale, tr } from '../i18n';
import { partners } from '../data/partners';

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
    titleEn: 'Runnable > talkable',
    titleZh: '可运行 > 可讲述',
    bodyEn:
      'Every capability should have a page you can open: a demo, a runbook or a downloadable resource — not just a slide.',
    bodyZh: '每个能力都应该有一个能点开的现场：Demo、Runbook 或可下载资源，而不是只出现在一页 PPT 上。',
  },
  {
    no: '02',
    titleEn: 'Reproducible > screenshot-only',
    titleZh: '可复现 > 只截图',
    bodyEn:
      'Publish the data, scripts, test protocol and failure analysis together. Keep production numbers separate from synthetic benchmarks.',
    bodyZh: '把数据、脚本、测试口径和失败分析一起放出来。生产数字与合成基准分开写，不用后者冒充前者。',
  },
  {
    no: '03',
    titleEn: 'Long-term maintenance > one-off launch',
    titleZh: '长期维护 > 一次性发布',
    bodyEn:
      'MilitAI is a lab that keeps evolving. Partners can claim a module, maintain a project and turn the roadmap into releases.',
    bodyZh: 'MilitAI 是一个持续演进的实验室。欢迎伙伴一起认领模块、维护项目、把 roadmap 变成 release。',
  },
];

const now = [
  {
    label: 'SHIPPING',
    en: 'docrag v0.6.0, invest-opt-engine v0.3.0, agent-guard v0.3.0, gateway v0.4.0, finetune-lab RTX 4090 smoke and ai-prod-bench vLLM serving results.',
    zh: 'docrag v0.6.0、invest-opt-engine v0.3.0、agent-guard v0.3.0、gateway v0.4.0、finetune-lab RTX 4090 smoke 与 ai-prod-bench vLLM 服务实测。',
  },
  {
    label: 'IN PROGRESS',
    en: 'RTX 3070 reproduction for finetune-lab; Kubernetes manifests and alerting rules for militai-gateway.',
    zh: 'finetune-lab 的 RTX 3070 复现；militai-gateway 的 Kubernetes manifests 与告警规则。',
  },
  {
    label: 'NEXT',
    en: 'More downloadable starter packs and the partner maintainer program.',
    zh: '更多可下载实验包、伙伴维护机制。',
  },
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
        <p class="eyebrow">{{ tr('ABOUT / WHO WE ARE', 'ABOUT / 关于我们') }}</p>
        <h1 class="display mt-6 text-4xl leading-[0.98] text-white sm:text-6xl">
          Build in the open.<br />
          <span class="gradient-text">Stay against the odds.</span>
        </h1>
        <p class="mt-6 max-w-2xl text-[15px] leading-8 text-slate-400">
          {{
            tr(
              'MilitAI began with a simple question: if most AI projects stop at slides, screenshots and unverifiable metrics, can we build a long-running open-source lab where every capability can be run, measured and reproduced?',
              'MilitAI 从一个朴素的问题开始：如果大多数 AI 项目停留在 PPT、截图和无法验证的指标上，能不能做一个长期维护的开源实验室，让每一项能力都能被运行、评测、复现？'
            )
          }}
        </p>
      </div>
    </section>

    <section class="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div class="card overflow-hidden p-6 sm:p-8">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="eyebrow">FOUNDER / MAINTAINER</p>
            <h2 class="mt-4 text-3xl font-bold tracking-[-0.04em] text-white">{{ tr('Chenglin Du', '杜成林') }}</h2>
            <p class="mt-1 font-mono text-[11px] tracking-[0.06em] text-slate-500">Chenglin Du · @Herbariaa</p>
          </div>
          <div class="brand-mark h-14 w-14 rounded-2xl text-xl">{{ locale === 'zh' ? '杜' : 'CD' }}</div>
        </div>

        <div class="mt-6 flex flex-wrap gap-2">
          <span class="chip chip-ok"
            ><span class="h-1.5 w-1.5 rounded-full bg-current"></span
            >{{ tr('Open to: Full-Stack AI Engineer', '求职意向：全栈 AI 工程师') }}</span
          >
          <span class="chip">{{ tr('LLM Applications / Algorithm Engineering', 'LLM 应用 / 算法工程化') }}</span>
        </div>

        <p class="mt-5 text-sm leading-8 text-slate-300">
          {{
            tr(
              'A mathematics graduate who builds full-stack financial asset-management systems and does algorithm engineering. I care about turning business goals into objectives and constraints, then shipping prototypes as C++ / CUDA / TensorRT / FastAPI services; and about putting RAG, Agents and document intelligence into real workflows rather than stopping at a demo.',
              '数学与应用数学背景，做金融资管系统的全栈开发，也做算法工程化。关注如何把业务目标写成目标函数与约束，再把原型做成 C++ / CUDA / TensorRT / FastAPI 的可交付服务；同时把 RAG、Agent 与文档解析放进真实业务流程，而不是停在 Demo。'
            )
          }}
        </p>

        <div class="mt-6 rounded-2xl border border-slate-800/70 bg-slate-950/30 p-4">
          <p class="font-mono text-[10px] tracking-[0.16em] text-slate-500">OPEN TO</p>
          <p class="mt-2 text-sm leading-7 text-slate-300">
            {{
              tr(
                'Opportunities as a Full-Stack AI Engineer (LLM Applications / Algorithm Engineering). Reach out by email or GitHub; the full resume is available on request.',
                '全栈 AI 工程师（LLM 应用 / 算法工程化）方向的机会。欢迎通过邮件或 GitHub 联系；完整简历可通过邮件索取。'
              )
            }}
          </p>
        </div>

        <div class="mt-6 grid gap-3 text-sm">
          <div class="grid gap-1 border-b border-slate-800/60 pb-3 text-xs leading-6 sm:grid-cols-[7rem_1fr] sm:gap-4">
            <span class="font-mono text-[10px] tracking-[0.1em] text-slate-600">EDUCATION</span>
            <span class="text-slate-400">{{
              tr(
                'Xidian University · B.S. in Mathematics and Applied Mathematics (Information Science Elite Class)',
                '西安电子科技大学 · 数学与应用数学（信息科学英才班） · 本科'
              )
            }}</span>
          </div>
          <div class="grid gap-1 border-b border-slate-800/60 pb-3 text-xs leading-6 sm:grid-cols-[7rem_1fr] sm:gap-4">
            <span class="font-mono text-[10px] tracking-[0.1em] text-slate-600">EXPERIENCE</span>
            <span class="text-slate-400">{{
              tr(
                'Jun 2024–Dec 2026, Suzhou Zichuan Information Technology · Software Engineer; Sep 2023–May 2024, Jiangsu Jingzhun Digital Technology · Software Engineer (Intern)',
                '2024.06–2026.12 苏州梓川信息科技有限公司 · 开发工程师；2023.09–2024.05 江苏鲸准数科 · 开发工程师（实习）'
              )
            }}</span>
          </div>
          <div class="grid gap-1 text-xs leading-6 sm:grid-cols-[7rem_1fr] sm:gap-4">
            <span class="font-mono text-[10px] tracking-[0.1em] text-slate-600">FOCUS</span>
            <span class="text-slate-400">{{
              tr(
                'Numerical optimization, inference acceleration, RAG / Agents, document intelligence and full-stack delivery',
                '数值优化、推理加速、RAG / Agent、文档智能与全栈交付'
              )
            }}</span>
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
          <h2 class="mt-4 text-2xl font-bold tracking-[-0.03em] text-white">
            {{ tr('From a personal portfolio to an open-source lab.', '从个人作品集，到开源实验室。') }}
          </h2>
          <p class="mt-4 text-sm leading-8 text-slate-400">
            {{
              tr(
                'MilitAI started as a place to collect Chenglin Du’s projects, but the long-term goal is larger: stable information architecture, projects people can join, shared definitions and a traceable engineering record. A project can be replaced; a trustworthy engineering method should outlast it.',
                'MilitAI 起初是杜成林整理自己项目的作品集，但长期目标不止于此：它要有稳定的信息架构、可参与的项目、统一的口径和可追溯的工程记录。一个项目可以被替换，一套可信的工程方法应该留下来。'
              )
            }}
          </p>
          <div
            class="mt-6 grid gap-px overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-800/50 sm:grid-cols-3"
          >
            <div class="bg-slate-950/30 p-4">
              <p class="font-mono text-2xl text-slate-100">08</p>
              <p class="mt-1 text-xs text-slate-500">{{ tr('Open-source builds', '开源作品') }}</p>
            </div>
            <div class="bg-slate-950/30 p-4">
              <p class="font-mono text-2xl text-slate-100">04</p>
              <p class="mt-1 text-xs text-slate-500">{{ tr('Live tools', '在线工具') }}</p>
            </div>
            <div class="bg-slate-950/30 p-4">
              <p class="font-mono text-2xl text-slate-100">74</p>
              <p class="mt-1 text-xs text-slate-500">{{ tr('Technical essays', '技术文章') }}</p>
            </div>
          </div>
        </div>

        <div class="card p-6 sm:p-8">
          <p class="eyebrow">{{ tr('STACK / TOOLBELT', 'STACK / 工具带') }}</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <span v-for="item in stack" :key="item" class="chip">{{ item }}</span>
          </div>
          <p class="mt-4 text-xs leading-6 text-slate-500">
            {{
              tr(
                'Tools are only a means. What we want to compound is the ability to frame the problem, implement it correctly, write down the boundaries and hand the result to someone else for verification.',
                '工具只是手段。真正想长期积累的是：把问题抽象清楚、把实现做对、把边界写明白、把结果交给别人验证。'
              )
            }}
          </p>
        </div>
      </div>
    </section>

    <section class="mt-16">
      <div class="max-w-2xl">
        <p class="eyebrow">{{ tr('HOW WE WORK / PRINCIPLES', 'HOW WE WORK / 工作方式') }}</p>
        <h2 class="display mt-5 text-4xl text-white sm:text-5xl">
          {{ tr('Three things we do not compromise on.', '三件不妥协的事。') }}
        </h2>
      </div>
      <div
        class="mt-8 grid gap-px overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-800/50 md:grid-cols-3"
      >
        <div v-for="principle in principles" :key="principle.no" class="bg-[#08101f]/85 p-6 sm:p-8">
          <p class="font-mono text-[10px] tracking-[0.18em] text-slate-600">{{ principle.no }}</p>
          <h3 class="mt-5 text-xl font-semibold tracking-[-0.02em] text-slate-100">
            {{ tr(principle.titleEn, principle.titleZh) }}
          </h3>
          <p class="mt-3 text-sm leading-7 text-slate-400">{{ tr(principle.bodyEn, principle.bodyZh) }}</p>
        </div>
      </div>
    </section>

    <section v-if="partners.length" class="mt-16">
      <div class="max-w-2xl">
        <p class="eyebrow">{{ tr('PEOPLE / PARTNERS', 'PEOPLE / 伙伴') }}</p>
        <h2 class="display mt-5 text-4xl text-white sm:text-5xl">
          {{ tr('People behind the lab.', '一起把实验室做起来的人。') }}
        </h2>
        <p class="mt-4 text-[15px] leading-7 text-slate-400">
          {{
            tr(
              'Profiles are written and approved by each person. A pseudonym is always enough — real names and photos are optional.',
              '每份介绍都由本人确认。可以只使用化名，真名与照片都不是必填项。'
            )
          }}
        </p>
      </div>
      <div class="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="partner in partners"
          :key="partner.id"
          class="card p-6 sm:p-8"
          :style="{ '--accent': partner.accent }"
        >
          <div class="flex items-start justify-between gap-4">
            <span class="brand-mark h-14 w-14 rounded-2xl text-lg">{{ partner.initials }}</span>
            <span class="font-mono text-[10px] tracking-[0.1em] text-slate-500">@{{ partner.handle }}</span>
          </div>
          <span class="mt-6 block h-1 w-12 rounded-full" :style="{ backgroundColor: partner.accent }"></span>
          <h3 class="mt-4 text-2xl font-bold tracking-[-0.03em] text-white">
            {{ tr(partner.displayName, partner.displayNameZh || partner.displayName) }}
          </h3>
          <p class="mt-1 text-sm text-cyan-200/80">{{ tr(partner.roleEn, partner.roleZh) }}</p>
          <p class="mt-3 text-xs leading-6 text-slate-500">{{ tr(partner.affiliationEn, partner.affiliationZh) }}</p>
          <p class="mt-4 text-sm leading-7 text-slate-400">{{ tr(partner.bioEn, partner.bioZh) }}</p>
          <p class="mt-4 text-xs leading-6 text-slate-500">{{ tr(partner.focusEn, partner.focusZh) }}</p>
          <div v-if="partner.links?.length" class="mt-5 flex flex-wrap gap-2">
            <a
              v-for="link in partner.links"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >{{ link.label }} ↗</a
            >
          </div>
        </article>
      </div>
    </section>

    <section class="mt-16 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div class="card p-6 sm:p-8">
        <p class="eyebrow">{{ tr('PARTNERS / BUILD TOGETHER', 'PARTNERS / 一起维护') }}</p>
        <h2 class="mt-4 text-2xl font-bold tracking-[-0.03em] text-white">
          {{
            tr(
              'No invented team members. Real co-signers when the work ships.',
              '伙伴计划：现在不虚构成员，未来一起署名。'
            )
          }}
        </h2>
        <p class="mt-4 text-sm leading-8 text-slate-400">
          {{
            tr(
              'MilitAI will grow from a solo project into a multi-maintainer lab. The next stage is inviting a few long-term partners to share project maintenance, content, design and infrastructure. This page will never list people who are not here — but the collaboration process is ready now.',
              'MilitAI 会从个人项目走向多人维护。下一阶段会邀请几位长期伙伴，共同负责项目维护、内容、设计与工程基础设施。在这里不会提前列出不存在的成员；但协作机制从现在开始就准备好。'
            )
          }}
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <a
            href="https://github.com/Herbariaa/MilitAI/blob/main/CONTRIBUTING.md"
            target="_blank"
            rel="noopener"
            class="btn btn-primary btn-sm"
            >{{ tr('Read the contribution guide', '阅读贡献指南') }} ↗</a
          >
          <a
            href="https://github.com/Herbariaa/MilitAI/issues"
            target="_blank"
            rel="noopener"
            class="btn btn-secondary btn-sm"
            >{{ tr('Claim an issue', '认领一个 issue') }} ↗</a
          >
        </div>
      </div>

      <div class="card p-6 sm:p-8">
        <p class="eyebrow">{{ tr('NOW / HAPPENING', 'NOW / 正在发生') }}</p>
        <ul class="mt-5 space-y-4">
          <li
            v-for="item in now"
            :key="item.label"
            class="grid gap-1 border-b border-slate-800/60 pb-4 last:border-0 last:pb-0 sm:grid-cols-[6.5rem_1fr] sm:gap-4"
          >
            <span class="font-mono text-[9px] tracking-[0.12em] text-cyan-200/70">{{ item.label }}</span>
            <span class="text-sm leading-6 text-slate-400">{{ tr(item.en, item.zh) }}</span>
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
