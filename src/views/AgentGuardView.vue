<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { runDueDiligenceDemo, type DemoRun, type TraceTone } from '../lib/agentDemo';
import { locale, tr } from '../i18n';

const approveSend = ref(false);
const run = ref<DemoRun>(runDueDiligenceDemo(false));
const revealed = ref(0);
let timer: number | null = null;

const visibleEvents = computed(() => run.value.events.slice(0, revealed.value));
const isPlaying = computed(() => revealed.value < run.value.events.length);

function stopTimer() {
  if (timer !== null) {
    window.clearInterval(timer);
    timer = null;
  }
}

function play(approve: boolean) {
  stopTimer();
  approveSend.value = approve;
  run.value = runDueDiligenceDemo(approve);
  revealed.value = 0;
  timer = window.setInterval(() => {
    revealed.value += 1;
    if (revealed.value >= run.value.events.length) {
      revealed.value = run.value.events.length;
      stopTimer();
    }
  }, 46);
}

const toneClasses: Record<TraceTone, string> = {
  neutral: 'border-line bg-tint-strong text-muted',
  info: 'border-info/30 bg-info/10 text-info-ink',
  ok: 'border-success/30 bg-success/10 text-success-ink',
  warn: 'border-warning/30 bg-warning/10 text-warning-ink',
  error: 'border-danger/30 bg-danger/10 text-danger-ink',
  approval: 'border-accent-3/30 bg-accent-3/10 text-brand-3-ink',
};

const facts = [
  {
    labelEn: 'Customer concentration',
    labelZh: '客户集中度',
    valueEn: 'Top five customers account for 61% of revenue; the largest is 28%.',
    valueZh: '前五大客户收入占比 61%，第一大客户 28%',
    ref: 'EV-02',
  },
  {
    labelEn: 'Profit vs. cash flow',
    labelZh: '利润与现金流',
    valueEn: 'Net profit RMB 51M; operating cash flow RMB -32M.',
    valueZh: '净利润 5100 万元，经营现金流净额 -3200 万元',
    ref: 'EV-03',
  },
  {
    labelEn: 'Compliance penalty',
    labelZh: '合规处罚',
    valueEn: 'RMB 80k fine in 2024 for an uninspected environmental facility; remediated.',
    valueZh: '2024 年环保设施未验收，被罚 8 万元并整改',
    ref: 'EV-05',
  },
  {
    labelEn: 'Profitability',
    labelZh: '盈利能力',
    valueEn: 'Gross margin fell from 31.2% to 29.1% (-2.1 pp).',
    valueZh: '毛利率由 31.2% 降至 29.1%（-2.1 个百分点）',
    ref: 'FIN-01',
  },
];

const rules = [
  {
    level: 'READ_ONLY = 0',
    retryEn: 'Retryable',
    retryZh: '可重试',
    exampleEn: 'Search, read metrics, query registry',
    exampleZh: '检索、读取指标、查询登记信息',
  },
  {
    level: 'SIDE_EFFECT = 1',
    retryEn: 'No auto-retry',
    retryZh: '不自动重试',
    exampleEn: 'Send email, write CRM, submit ticket',
    exampleZh: '发送邮件、写 CRM、提交工单',
  },
  {
    level: 'IRREVERSIBLE = 2',
    retryEn: 'No auto-retry',
    retryZh: '不自动重试',
    exampleEn: 'Delete data, pay, publish',
    exampleZh: '删除数据、付款、发布',
  },
];

onMounted(() => play(false));
onBeforeUnmount(stopTimer);
watch(locale, () => play(approveSend.value));
</script>

<template>
  <div class="tool-shell space-y-6">
    <!-- Controls -->
    <section class="card p-6 sm:p-7">
      <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div class="max-w-2xl">
          <h2 class="text-base font-bold tracking-tight text-ink-strong">
            {{
              tr(
                'Scenario: Xinghe Precision due-diligence review (fictional company)',
                '场景：星河精密尽调资料核查（虚构公司）'
              )
            }}
          </h2>
          <p class="mt-2 text-sm leading-6 text-muted">
            {{
              tr(
                'Goal: verify customer concentration, cash flow, penalties, gross margin and IPO-coaching status; produce a memo with evidence IDs; then try to send it with',
                '目标：核查客户集中度、现金流、处罚、毛利率和上市辅导状态，生成带证据编号的备忘录，并尝试调用'
              )
            }}
            <code class="rounded bg-tint px-1.5 py-0.5 font-mono text-xs text-ink-soft">send_memo</code>
            {{ tr('.', ' 外发。') }}
            <code class="rounded bg-tint px-1.5 py-0.5 font-mono text-xs text-ink-soft">query_registry</code>
            {{ tr('times out on its first two attempts.', ' 前两次会超时。') }}
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <div class="inline-flex rounded-xl bg-tint p-1">
            <button
              type="button"
              class="rounded-lg px-3 py-1.5 text-xs font-medium transition"
              :class="!approveSend ? 'bg-panel text-danger-ink shadow-sm' : 'text-faint hover:text-ink'"
              @click="play(false)"
            >
              {{ tr('Approval: deny send', '审批：拒绝发送') }}
            </button>
            <button
              type="button"
              class="rounded-lg px-3 py-1.5 text-xs font-medium transition"
              :class="approveSend ? 'bg-panel text-success-ink shadow-sm' : 'text-faint hover:text-ink'"
              @click="play(true)"
            >
              {{ tr('Approval: approve send', '审批：通过发送') }}
            </button>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" @click="play(approveSend)">
            {{ tr('Run again', '重新运行') }}
          </button>
        </div>
      </div>

      <div class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div class="rounded-xl bg-tint-strong px-4 py-3">
          <p class="text-[11px] text-faint">{{ tr('Run status', '运行状态') }}</p>
          <p class="mt-1 text-sm font-bold text-success-ink">{{ run.status }}</p>
        </div>
        <div class="rounded-xl bg-tint-strong px-4 py-3">
          <p class="text-[11px] text-faint">steps</p>
          <p class="tabular mt-1 text-sm font-bold text-ink-strong">{{ run.steps }}</p>
        </div>
        <div class="rounded-xl bg-tint-strong px-4 py-3">
          <p class="text-[11px] text-faint">tool_calls {{ tr('(incl. retries)', '（含重试）') }}</p>
          <p class="tabular mt-1 text-sm font-bold text-ink-strong">{{ run.toolCalls }}</p>
        </div>
        <div class="rounded-xl bg-tint-strong px-4 py-3">
          <p class="text-[11px] text-faint">outbox</p>
          <p class="tabular mt-1 text-sm font-bold" :class="run.outbox ? 'text-success-ink' : 'text-ink-strong'">
            {{ run.outbox }}
          </p>
        </div>
        <div class="col-span-2 rounded-xl bg-tint-strong px-4 py-3 sm:col-span-1">
          <p class="text-[11px] text-faint">message_id</p>
          <p class="mt-1 font-mono text-sm font-bold text-ink-strong">{{ run.outboxMessage?.messageId ?? '—' }}</p>
        </div>
      </div>
    </section>

    <div class="mt-6 grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
      <!-- Trace -->
      <section class="card overflow-hidden">
        <div class="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
          <div>
            <h2 class="text-base font-bold tracking-tight text-ink-strong">
              {{ tr('Audit trace', '审计轨迹 trace') }}
            </h2>
            <p class="mt-0.5 text-xs text-faint">
              {{
                tr(
                  'JSONL event stream · every row has seq / run_id / kind / redacted args',
                  'JSONL 事件流 · 每条包含 seq / run_id / kind / 脱敏参数'
                )
              }}
            </p>
          </div>
          <span class="chip" :class="isPlaying ? 'chip-brand' : 'chip-ok'">{{
            isPlaying ? tr('Replaying…', '回放中…') : `${run.events.length} ${tr('events', '条事件')}`
          }}</span>
        </div>
        <div class="scroll-thin max-h-[640px] overflow-auto p-4 sm:p-5">
          <ol class="space-y-2">
            <li
              v-for="event in visibleEvents"
              :key="event.seq"
              class="rise flex items-start gap-3 rounded-xl border px-3.5 py-2.5"
              :class="
                event.kind === 'approval_resolved' || event.kind === 'approval_requested'
                  ? 'border-accent-3/30 bg-accent-3/10'
                  : 'border-line bg-panel'
              "
            >
              <span class="tabular mt-0.5 w-6 shrink-0 text-right font-mono text-[11px] text-muted">{{
                event.seq
              }}</span>
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold"
                :class="toneClasses[event.tone]"
                >{{ event.title }}</span
              >
              <div class="min-w-0 flex-1">
                <p v-if="event.tool" class="font-mono text-[11px] text-ink-soft">
                  {{ event.tool }}
                  <span v-if="event.attempt !== undefined" class="text-muted"> · attempt {{ event.attempt }}</span>
                  <span
                    v-if="event.approved !== undefined"
                    class="ml-1 font-semibold"
                    :class="event.approved ? 'text-success-ink' : 'text-danger-ink'"
                    >{{ event.approved ? 'approved' : 'denied' }}</span
                  >
                </p>
                <p class="mt-0.5 break-words text-xs leading-5 text-muted">{{ event.detail }}</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <!-- Memo & facts -->
      <div class="space-y-5">
        <section class="card p-6">
          <div class="flex items-center justify-between gap-3">
            <h2 class="text-base font-bold tracking-tight text-ink-strong">
              {{ tr('Generated memo', '生成的备忘录') }}
            </h2>
            <span class="chip" :class="approveSend ? 'chip-ok' : 'chip-warn'">{{
              approveSend ? tr('Sent', '已发送') : tr('Local only', '仅本地保留')
            }}</span>
          </div>
          <pre
            class="mt-4 whitespace-pre-wrap break-words rounded-xl bg-tint-strong p-4 font-sans text-[13px] leading-7 text-ink-soft"
            >{{ run.memo }}</pre>
          <p
            class="mt-3 rounded-xl border px-4 py-3 text-sm font-medium"
            :class="
              approveSend
                ? 'border-success/30 bg-success/10 text-success-ink'
                : 'border-warning/30 bg-warning/10 text-warning-ink'
            "
          >
            {{ run.delivery }}
          </p>
          <div
            v-if="run.outboxMessage"
            class="mt-3 rounded-xl border border-line bg-panel px-4 py-3 text-xs leading-5 text-muted"
          >
            <p class="font-semibold text-ink">{{ tr('Outbox record', 'outbox 记录') }}</p>
            <p class="mt-1 font-mono text-[11px]">
              {{ run.outboxMessage.messageId }} → {{ run.outboxMessage.recipient }}
            </p>
            <p class="mt-0.5">{{ run.outboxMessage.subject }}</p>
          </div>
        </section>

        <section class="card p-6">
          <h3 class="text-sm font-semibold text-ink-strong">
            {{ tr('Local evidence (synthetic)', '本地证据（合成）') }}
          </h3>
          <ul class="mt-3 space-y-2.5">
            <li
              v-for="fact in facts"
              :key="fact.ref"
              class="rounded-xl border border-line bg-tint-strong px-3.5 py-2.5"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold text-ink">{{ tr(fact.labelEn, fact.labelZh) }}</span>
                <span class="font-mono text-[10px] text-muted">{{ fact.ref }}</span>
              </div>
              <p class="mt-1 text-xs leading-5 text-muted">{{ tr(fact.valueEn, fact.valueZh) }}</p>
            </li>
          </ul>
        </section>

        <section class="card p-6">
          <h3 class="text-sm font-semibold text-ink-strong">
            {{ tr('Risk tiers & retry rules', '风险等级与重试规则') }}
          </h3>
          <table class="mt-3 w-full text-left text-xs">
            <thead class="text-[11px] uppercase tracking-wide text-muted">
              <tr class="border-b border-line">
                <th class="py-2 font-medium">{{ tr('Tier', '等级') }}</th>
                <th class="py-2 font-medium">{{ tr('Default', '默认') }}</th>
                <th class="py-2 font-medium">{{ tr('Example', '示例') }}</th>
              </tr>
            </thead>
            <tbody class="text-muted">
              <tr v-for="rule in rules" :key="rule.level" class="border-b border-line last:border-0">
                <td class="py-2 pr-2 font-mono text-[11px] text-ink-soft">{{ rule.level }}</td>
                <td class="py-2 pr-2 whitespace-nowrap">{{ tr(rule.retryEn, rule.retryZh) }}</td>
                <td class="py-2">{{ tr(rule.exampleEn, rule.exampleZh) }}</td>
              </tr>
            </tbody>
          </table>
          <p class="mt-3 text-xs leading-5 text-faint">
            {{
              tr(
                'A missing, rejecting or throwing approver always means denial; the denied call returns as an Observation with',
                '审批器缺失、拒绝或抛异常时一律按拒绝处理；被拒绝的调用作为'
              )
            }}
            <code class="rounded bg-tint px-1 font-mono text-[11px]">ok=false</code>
            {{
              tr(
                'so the planner can adapt. Write tools are not auto-retried; every attempt counts toward',
                ' 的 Observation 回传，planner 可以调整后续动作。写操作默认不自动重试，每次尝试都计入'
              )
            }}
            <code class="rounded bg-tint px-1 font-mono text-[11px]">max_tool_calls</code>{{ tr('.', '。') }}
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <a
              href="https://github.com/Herbariaa/agent-guard"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >{{ tr('Repository source', '仓库源码') }} ↗</a
            >
            <a
              href="https://herbaria.blog/posts/402-agent-guard-tool-calling/"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >{{ tr('Implementation notes', '实现文章') }} ↗</a
            >
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
