<script setup lang="ts">
import { tr } from '../i18n';
import { partners } from '../data/partners';

const links = [
  { label: 'GitHub', value: 'github.com/Herbariaa', href: 'https://github.com/Herbariaa', meta: 'CODE / ISSUES' },
  { label: 'Email', value: 'dclls@foxmail.com', href: 'mailto:dclls@foxmail.com', meta: 'CONTACT' },
  { label: 'Blog', value: 'herbaria.blog', href: 'https://herbaria.blog', meta: 'FIELD NOTES' },
];

const stackGroups = [
  {
    labelEn: 'MODELS / INFERENCE',
    labelZh: '模型与推理',
    items: ['PyTorch', 'TensorRT', 'vLLM', 'CUDA', 'C++'],
  },
  {
    labelEn: 'SERVICES / DATA',
    labelZh: '服务与数据',
    items: ['Python', 'FastAPI', 'Spring Boot', 'MySQL', 'Redis', 'Elasticsearch'],
  },
  {
    labelEn: 'APPS / RETRIEVAL',
    labelZh: '应用与检索',
    items: ['Vue 3', 'RAG', 'LLM Agents'],
  },
  {
    labelEn: 'RUNTIME / OPS',
    labelZh: '运行与运维',
    items: ['Docker', 'GitHub Actions', 'Prometheus', 'Grafana', 'Linux', 'AutoDL'],
  },
  {
    labelEn: 'FOCUS / DOMAINS',
    labelZh: '关注方向',
    items: ['Numerical Optimization', 'Inference Serving', 'Document AI', 'Agent Runtime', 'Evaluation'],
  },
];

const principles = [
  {
    no: '01',
    titleEn: 'Make it run first',
    titleZh: '先跑起来',
    bodyEn:
      'A project should have something you can open and try: a demo, a runbook or a downloadable file. A slide is not enough.',
    bodyZh: '项目至少要有能打开、能试的东西：Demo、Runbook 或可下载的文件。只有一页 PPT 不算完成。',
  },
  {
    no: '02',
    titleEn: 'Keep the receipts',
    titleZh: '把数据和脚本留下',
    bodyEn:
      'Publish the data, scripts, test setup and things that failed. Keep real production numbers separate from synthetic benchmarks.',
    bodyZh: '把数据、脚本、测试口径和踩过的坑一起放出来。生产数字与合成基准分开写，不混在一起。',
  },
  {
    no: '03',
    titleEn: 'Keep it alive',
    titleZh: '做完还要接着维护',
    bodyEn:
      'Projects get updated, issues get answered and docs get revised. It is fine to move slowly as long as it does not stop.',
    bodyZh: '项目会继续更新，issue 会回，文档也会改。慢一点没关系，别停就好。',
  },
];

const now = [
  {
    label: 'SHIPPING',
    en: 'docrag v0.6.0: hybrid retrieval, reranking and cited answers.',
    zh: 'docrag v0.6.0：混合检索、重排与引用回答。',
  },
  {
    label: 'SHIPPING',
    en: 'invest-opt-engine v0.3.0: OSQP constraints and C++ parity.',
    zh: 'invest-opt-engine v0.3.0：OSQP 约束与 C++ 对拍。',
  },
  {
    label: 'SHIPPING',
    en: 'agent-guard v0.3.0: async hard timeouts, retries and fail-closed approvals.',
    zh: 'agent-guard v0.3.0：异步硬超时、幂等重试与 fail-closed 审批。',
  },
  {
    label: 'SHIPPING',
    en: 'militai-gateway v0.4.0: proxy, auth and Prometheus / Grafana observability.',
    zh: 'militai-gateway v0.4.0：代理、鉴权与 Prometheus / Grafana 可观测性。',
  },
  {
    label: 'SHIPPING',
    en: 'finetune-lab: QLoRA smoke run on an RTX 4090.',
    zh: 'finetune-lab：RTX 4090 上的 QLoRA smoke。',
  },
  {
    label: 'SHIPPING',
    en: 'ai-prod-bench: vLLM serving results on RTX 3070 / 4090.',
    zh: 'ai-prod-bench：RTX 3070 / 4090 的 vLLM 服务实测。',
  },
  {
    label: 'IN PROGRESS',
    en: 'finetune-lab: RTX 3070 reproduction.',
    zh: 'finetune-lab：RTX 3070 复现。',
  },
  {
    label: 'IN PROGRESS',
    en: 'militai-gateway: Kubernetes manifests and alerting rules.',
    zh: 'militai-gateway：Kubernetes manifests 与告警规则。',
  },
  {
    label: 'NEXT',
    en: 'More downloadable starter packs and the partner maintainer program.',
    zh: '更多可下载实验包、伙伴维护机制。',
  },
];

const selectedWork = [
  { name: 'docrag', en: 'hybrid retrieval, reranking and cited answers.', zh: '混合检索、重排与引用回答。' },
  {
    name: 'agent-guard',
    en: 'async hard timeouts, retries and fail-closed approvals.',
    zh: '异步硬超时、幂等重试与 fail-closed 审批。',
  },
  {
    name: 'invest-opt-engine',
    en: 'OSQP constraints and a C++ reference implementation.',
    zh: 'OSQP 约束与 C++ 参考实现。',
  },
  {
    name: 'ai-prod-bench',
    en: 'vLLM serving results with data, scripts and limits.',
    zh: 'vLLM 服务实测，附数据、脚本与边界说明。',
  },
];
</script>

<template>
  <div class="mx-auto w-full max-w-7xl px-5 pb-8 pt-12 sm:pt-16">
    <section
      class="relative overflow-hidden rounded-[1.75rem] border border-line-soft bg-panel-strong/70 px-6 py-10 sm:px-10 sm:py-14"
    >
      <div class="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-2/15 blur-3xl"></div>
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50"></div>
      <div class="relative max-w-4xl">
        <p class="eyebrow">{{ tr('ABOUT / WHO WE ARE', 'ABOUT / 关于我们') }}</p>
        <h1 class="display mt-6 text-4xl leading-[0.98] text-ink-strong sm:text-6xl">
          Build in the open.<br />
          <span class="gradient-text">Stay against the odds.</span>
        </h1>
        <p class="mt-6 max-w-2xl text-[15px] leading-8 text-muted">
          {{
            tr(
              'MilitAI is where I put the projects I want to keep working on. Some are runnable demos, some are benchmarks with data and scripts, and some are still unfinished — I try to write down which is which.',
              'MilitAI 是我放自己项目的地方。有些是能直接跑的 Demo，有些是带数据和脚本的基准，也有些还没做完——我会尽量写清楚每个项目走到哪一步。'
            )
          }}
        </p>
      </div>
    </section>

    <section class="mt-10 grid gap-6 lg:h-[56rem] lg:grid-cols-[0.95fr_1.05fr]">
      <div class="card flex max-h-[56rem] flex-col overflow-hidden p-0 lg:h-full lg:max-h-none">
        <div
          class="scroll-thin min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8"
          tabindex="0"
          :aria-label="tr('Founder profile', '发起人简介')"
        >
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="eyebrow">FOUNDER / MAINTAINER</p>
              <h2 class="mt-4 text-3xl font-bold tracking-[-0.04em] text-ink-strong">Herbariaa</h2>
              <p class="mt-1 font-mono text-[11px] tracking-[0.06em] text-faint">@Herbariaa</p>
            </div>
            <div class="founder-mark h-16 w-16 rounded-2xl text-3xl font-black" aria-hidden="true">
              <span class="absolute inset-1 rounded-xl border border-white/50"></span>
              <span class="relative">H</span>
              <span
                class="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]"
              ></span>
            </div>
          </div>

          <div class="mt-6 flex flex-wrap gap-2">
            <span class="chip chip-ok"
              ><span class="h-1.5 w-1.5 rounded-full bg-current"></span
              >{{ tr('Open-source maintainer', '开源维护者') }}</span
            >
            <span class="chip">{{ tr('LLM Applications / Algorithm Engineering', 'LLM 应用 / 算法工程化') }}</span>
          </div>

          <p class="mt-5 text-sm leading-8 text-ink-soft">
            {{
              tr(
                'A mathematics graduate working as a full-stack engineer. Outside of work I keep MilitAI and its projects going: numerical optimization, inference acceleration, RAG / Agents and document tools.',
                '数学与应用数学背景，目前做全栈开发。工作之外继续维护 MilitAI 和这里的开源项目，方向包括数值优化、推理加速、RAG / Agent 与文档工具。'
              )
            }}
          </p>

          <div class="mt-6 rounded-2xl border border-line-soft bg-sunken p-4">
            <p class="font-mono text-[10px] tracking-[0.16em] text-faint">
              {{ tr('NOW / MAINTAINING', 'NOW / 现在') }}
            </p>
            <p class="mt-2 text-sm leading-7 text-ink-soft">
              {{
                tr(
                  'I have a full-time job now, and I still want to keep MilitAI going in my own time. Projects, docs and evaluations will keep getting updates when I can. For questions or collaboration, email or GitHub is the best way to reach me.',
                  '现在有全职工作，但还想在业余时间继续维护 MilitAI。项目、文档和评测会尽量持续更新。有问题或想合作，邮件或 GitHub 找我都可以。'
                )
              }}
            </p>
          </div>

          <div class="mt-6 grid gap-3 text-sm">
            <div class="grid gap-1 border-b border-line-soft pb-3 text-xs leading-6 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <span class="font-mono text-[10px] tracking-[0.1em] text-dim">EDUCATION</span>
              <span class="text-muted">{{
                tr(
                  'Xidian University · B.S. in Mathematics and Applied Mathematics (Information Science Elite Class)',
                  '西安电子科技大学 · 数学与应用数学（信息科学英才班） · 本科'
                )
              }}</span>
            </div>
            <div class="grid gap-1 border-b border-line-soft pb-3 text-xs leading-6 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <span class="font-mono text-[10px] tracking-[0.1em] text-dim">EXPERIENCE</span>
              <span class="text-muted">{{
                tr(
                  'Jun 2024–Dec 2026, Suzhou Zichuan Information Technology · Software Engineer; Sep 2023–May 2024, Jiangsu Jingzhun Digital Technology · Software Engineer (Intern)',
                  '2024.06–2026.12 苏州梓川信息科技有限公司 · 开发工程师；2023.09–2024.05 江苏鲸准数科 · 开发工程师（实习）'
                )
              }}</span>
            </div>
            <div class="grid gap-1 border-b border-line-soft pb-3 text-xs leading-6 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <span class="font-mono text-[10px] tracking-[0.1em] text-dim">FOCUS</span>
              <span class="text-muted">{{
                tr(
                  'Numerical optimization, inference acceleration, RAG / Agents, document intelligence and full-stack delivery',
                  '数值优化、推理加速、RAG / Agent、文档智能与全栈交付'
                )
              }}</span>
            </div>
            <div class="grid gap-1 text-xs leading-6 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <span class="font-mono text-[10px] tracking-[0.1em] text-dim">MAINTAINING</span>
              <span class="text-muted">{{
                tr(
                  'MilitAI projects, docs and evaluations — including docrag, agent-guard, invest-opt-engine and ai-prod-bench.',
                  'MilitAI 下的项目、文档与评测，包括 docrag、agent-guard、invest-opt-engine 与 ai-prod-bench。'
                )
              }}</span>
            </div>
          </div>

          <div class="mt-6">
            <p class="font-mono text-[10px] tracking-[0.1em] text-dim">{{ tr('SELECTED WORK', '代表项目') }}</p>
            <ul class="mt-3 space-y-2 text-xs leading-6 text-muted">
              <li v-for="item in selectedWork" :key="item.name">
                <span class="text-ink">{{ item.name }}</span> — {{ tr(item.en, item.zh) }}
              </li>
            </ul>
          </div>

          <div class="mt-6 flex flex-wrap gap-3">
            <a href="mailto:dclls@foxmail.com" class="btn btn-primary btn-sm">Email</a>
            <a href="https://github.com/Herbariaa" target="_blank" rel="noopener" class="btn btn-secondary btn-sm"
              >GitHub ↗</a
            >
            <a href="https://herbaria.blog" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Blog ↗</a>
          </div>
        </div>
      </div>

      <div class="flex min-h-0 flex-col gap-6 lg:h-full">
        <div class="card flex max-h-[30rem] min-h-0 flex-col overflow-hidden p-0 lg:max-h-none lg:flex-1">
          <div
            class="scroll-thin min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8"
            tabindex="0"
            :aria-label="tr('Why MilitAI', '为什么做 MilitAI')"
          >
            <p class="eyebrow">WHY MILITAI</p>
            <h2 class="mt-4 text-2xl font-bold tracking-[-0.03em] text-ink-strong">
              {{ tr('It started as a portfolio. Now I want to keep it going.', '一开始是作品集，现在想长期做下去。') }}
            </h2>
            <p class="mt-4 text-sm leading-8 text-muted">
              {{
                tr(
                  'MilitAI started as a place to put my projects. Now it is something I want to maintain over time: the site, the repos, the docs and the evaluation notes all live in one place. I try to keep the descriptions honest about what is finished and what is still in progress.',
                  'MilitAI 一开始只是放我个人项目的地方。现在想把它长期维护下去：网站、仓库、文档和评测记录都放在一起。项目做到哪一步就写哪一步，没做完的也会标出来。'
                )
              }}
            </p>
            <ul class="mt-4 space-y-1.5 text-xs leading-6 text-faint">
              <li>
                {{
                  tr(
                    '· Projects get updated when there is a new release or a bug fix.',
                    '· 有新版或修 bug 时会更新项目。'
                  )
                }}
              </li>
              <li>
                {{
                  tr(
                    '· Notes include what did not work, not only the final result.',
                    '· 记录里会写没做成的部分，不只放最终结果。'
                  )
                }}
              </li>
              <li>
                {{
                  tr(
                    '· Partner profiles go up only after the person confirms them.',
                    '· 伙伴资料只放本人确认过的内容。'
                  )
                }}
              </li>
              <li>
                {{
                  tr(
                    '· If something is out of date, open an issue — corrections are part of maintenance.',
                    '· 哪里过时了可以直接开 issue，修正也是维护的一部分。'
                  )
                }}
              </li>
            </ul>
            <div class="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line-soft bg-tint sm:grid-cols-3">
              <div class="bg-sunken p-4">
                <p class="font-mono text-2xl text-ink-strong">08</p>
                <p class="mt-1 text-xs text-faint">{{ tr('Open-source builds', '开源作品') }}</p>
              </div>
              <div class="bg-sunken p-4">
                <p class="font-mono text-2xl text-ink-strong">04</p>
                <p class="mt-1 text-xs text-faint">{{ tr('Live tools', '在线工具') }}</p>
              </div>
              <div class="bg-sunken p-4">
                <p class="font-mono text-2xl text-ink-strong">74</p>
                <p class="mt-1 text-xs text-faint">{{ tr('Technical essays', '技术文章') }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="card flex max-h-[30rem] min-h-0 flex-col overflow-hidden p-0 lg:max-h-none lg:flex-1">
          <div
            class="scroll-thin min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8"
            tabindex="0"
            :aria-label="tr('Stack and toolbelt', '常用工具')"
          >
            <p class="eyebrow">{{ tr('STACK / TOOLBELT', 'STACK / 常用工具') }}</p>
            <div class="mt-5 space-y-4">
              <div v-for="group in stackGroups" :key="group.labelEn">
                <p class="font-mono text-[9px] tracking-[0.14em] text-faint">
                  {{ tr(group.labelEn, group.labelZh) }}
                </p>
                <div class="mt-2 flex flex-wrap gap-2">
                  <span v-for="item in group.items" :key="item" class="chip">{{ item }}</span>
                </div>
              </div>
            </div>
            <p class="mt-5 text-xs leading-6 text-faint">
              {{
                tr(
                  'Tools I reach for. They change from project to project; what matters is what fits the problem.',
                  '平时会用到的工具。具体选什么看项目，合适比堆清单重要。'
                )
              }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-16">
      <div class="max-w-2xl">
        <p class="eyebrow">{{ tr('HOW WE WORK / PRINCIPLES', 'HOW WE WORK / 做项目的习惯') }}</p>
        <h2 class="display mt-5 text-4xl text-ink-strong sm:text-5xl">
          {{ tr('A few habits I try to keep.', '做项目时的几个习惯。') }}
        </h2>
      </div>
      <div class="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line-soft bg-tint md:grid-cols-3">
        <div v-for="principle in principles" :key="principle.no" class="bg-panel-strong/85 p-6 sm:p-8">
          <p class="font-mono text-[10px] tracking-[0.18em] text-dim">{{ principle.no }}</p>
          <h3 class="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink-strong">
            {{ tr(principle.titleEn, principle.titleZh) }}
          </h3>
          <p class="mt-3 text-sm leading-7 text-muted">{{ tr(principle.bodyEn, principle.bodyZh) }}</p>
        </div>
      </div>
    </section>

    <section v-if="partners.length" class="mt-16">
      <div class="max-w-2xl">
        <p class="eyebrow">{{ tr('PEOPLE / PARTNERS', 'PEOPLE / 伙伴') }}</p>
        <h2 class="display mt-5 text-4xl text-ink-strong sm:text-5xl">
          {{ tr('People helping maintain MilitAI.', '一起维护 MilitAI 的人。') }}
        </h2>
        <p class="mt-4 text-[15px] leading-7 text-muted">
          {{
            tr(
              'Each profile is confirmed by the person themselves. A pseudonym is fine — no real name or photo needed.',
              '每位伙伴的资料都由本人确认。可以用化名，不需要公开真名或照片。'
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
            <span class="font-mono text-[10px] tracking-[0.1em] text-faint">@{{ partner.handle }}</span>
          </div>
          <span class="accent-fill mt-6 block h-1 w-12 rounded-full"></span>
          <h3 class="mt-4 text-2xl font-bold tracking-[-0.03em] text-ink-strong">
            {{ tr(partner.displayName, partner.displayNameZh || partner.displayName) }}
          </h3>
          <p class="mt-1 text-sm text-brand-ink/80">{{ tr(partner.roleEn, partner.roleZh) }}</p>
          <p class="mt-3 text-xs leading-6 text-faint">{{ tr(partner.affiliationEn, partner.affiliationZh) }}</p>
          <p class="mt-4 text-sm leading-7 text-muted">{{ tr(partner.bioEn, partner.bioZh) }}</p>
          <p class="mt-4 text-xs leading-6 text-faint">{{ tr(partner.focusEn, partner.focusZh) }}</p>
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

    <section class="mt-16 grid gap-6 lg:h-[23.5rem] lg:grid-cols-[1.05fr_0.95fr]">
      <div class="card p-6 sm:p-8">
        <p class="eyebrow">{{ tr('PARTNERS / BUILD TOGETHER', 'PARTNERS / 一起维护') }}</p>
        <h2 class="mt-4 text-2xl font-bold tracking-[-0.03em] text-ink-strong">
          {{ tr('Keep it going together.', '一起把它做下去。') }}
        </h2>
        <p class="mt-4 text-sm leading-8 text-muted">
          {{
            tr(
              'MilitAI is mainly maintained by Herbariaa right now. I would like to find a few people who want to stay involved over time — helping with projects, docs, design and infrastructure. Everyone who joins will be listed in the partners section above. If you want to help, start with the contribution guide or pick up an issue.',
              'MilitAI 目前主要由 Herbariaa 维护。接下来想找几位愿意长期参与的伙伴，一起管项目、写文档、做设计和维护基础设施。加入的人会列在上面的伙伴区。想参与可以先看贡献指南，或者直接认领一个 issue。'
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

      <div class="card flex max-h-[24rem] min-h-0 flex-col overflow-hidden p-0 lg:h-full lg:max-h-none">
        <div
          class="scroll-thin min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8"
          tabindex="0"
          :aria-label="tr('Now / happening', '正在发生')"
        >
          <p class="eyebrow">{{ tr('NOW / HAPPENING', 'NOW / 正在发生') }}</p>
          <ul class="mt-5 space-y-4">
            <li
              v-for="item in now"
              :key="`${item.label}-${item.en}`"
              class="grid gap-1 border-b border-line-soft pb-4 last:border-0 last:pb-0 sm:grid-cols-[6.5rem_1fr] sm:gap-4"
            >
              <span class="font-mono text-[9px] tracking-[0.12em] text-brand-ink/70">{{ item.label }}</span>
              <span class="text-sm leading-6 text-muted">{{ tr(item.en, item.zh) }}</span>
            </li>
          </ul>
        </div>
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
          class="group rounded-2xl border border-line-soft bg-sunken p-5 no-underline transition hover:border-brand/30 hover:bg-sunken-strong"
        >
          <p class="font-mono text-[9px] tracking-[0.16em] text-dim">{{ link.meta }}</p>
          <p class="mt-3 text-sm font-semibold text-ink transition group-hover:text-ink-strong">{{ link.label }}</p>
          <p class="mt-1 break-all font-mono text-xs text-faint">{{ link.value }}</p>
        </a>
      </div>
    </section>
  </div>
</template>
