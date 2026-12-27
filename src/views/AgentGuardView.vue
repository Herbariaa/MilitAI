<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import ToolHeader from '../components/ToolHeader.vue';
import { runDueDiligenceDemo, type DemoRun, type TraceTone } from '../lib/agentDemo';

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
  neutral: 'border-slate-200 bg-slate-50 text-slate-600',
  info: 'border-sky-200 bg-sky-50 text-sky-700',
  ok: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  warn: 'border-amber-200 bg-amber-50 text-amber-700',
  error: 'border-rose-200 bg-rose-50 text-rose-700',
  approval: 'border-violet-200 bg-violet-50 text-violet-700',
};

const facts = [
  { label: '客户集中度', value: '前五大客户收入占比 61%，第一大客户 28%', ref: 'EV-02' },
  { label: '利润与现金流', value: '净利润 5100 万元，经营现金流净额 -3200 万元', ref: 'EV-03' },
  { label: '合规处罚', value: '2024 年环保设施未验收，被罚 8 万元并整改', ref: 'EV-05' },
  { label: '盈利能力', value: '毛利率由 31.2% 降至 29.1%（-2.1 个百分点）', ref: 'FIN-01' },
];

const rules = [
  { level: 'READ_ONLY = 0', retry: '可重试', example: '检索、读取指标、查询登记信息' },
  { level: 'SIDE_EFFECT = 1', retry: '不自动重试', example: '发送邮件、写 CRM、提交工单' },
  { level: 'IRREVERSIBLE = 2', retry: '不自动重试', example: '删除数据、付款、发布' },
];

onMounted(() => play(false));
onBeforeUnmount(stopTimer);
</script>

<template>
  <div class="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
    <ToolHeader
      index="04"
      title="Agent 护栏演练"
      subtitle="agent-guard"
      description="回放一个离线尽调助手：只读检索、外部登记接口瞬时失败后重试、写操作 send_memo 触发人工审批。切换审批结果，观察工具调用、预算计数和审计轨迹的变化。"
      repo="https://github.com/Herbariaa/agent-guard"
      post="https://herbaria.blog/posts/402-agent-guard-tool-calling/"
      :tags="['Agent 工具调用', '人工审批 fail-closed', '运行预算', '瞬时重试', '脱敏审计轨迹']"
    />

    <!-- Controls -->
    <section class="card p-6 sm:p-7">
      <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div class="max-w-2xl">
          <h2 class="text-base font-bold tracking-tight text-slate-950">场景：星河精密尽调资料核查（虚构公司）</h2>
          <p class="mt-2 text-sm leading-6 text-slate-600">
            目标：核查客户集中度、现金流、处罚、毛利率和上市辅导状态，生成带证据编号的备忘录，并尝试调用
            <code class="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-700">send_memo</code> 外发。
            <code class="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-700">query_registry</code>
            前两次会超时。
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <div class="inline-flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              class="rounded-lg px-3 py-1.5 text-xs font-medium transition"
              :class="!approveSend ? 'bg-white text-rose-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'"
              @click="play(false)"
            >
              审批：拒绝发送
            </button>
            <button
              type="button"
              class="rounded-lg px-3 py-1.5 text-xs font-medium transition"
              :class="approveSend ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'"
              @click="play(true)"
            >
              审批：通过发送
            </button>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" @click="play(approveSend)">重新运行</button>
        </div>
      </div>

      <div class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div class="rounded-xl bg-slate-50 px-4 py-3">
          <p class="text-[11px] text-slate-500">运行状态</p>
          <p class="mt-1 text-sm font-bold text-emerald-700">{{ run.status }}</p>
        </div>
        <div class="rounded-xl bg-slate-50 px-4 py-3">
          <p class="text-[11px] text-slate-500">steps</p>
          <p class="tabular mt-1 text-sm font-bold text-slate-900">{{ run.steps }}</p>
        </div>
        <div class="rounded-xl bg-slate-50 px-4 py-3">
          <p class="text-[11px] text-slate-500">tool_calls（含重试）</p>
          <p class="tabular mt-1 text-sm font-bold text-slate-900">{{ run.toolCalls }}</p>
        </div>
        <div class="rounded-xl bg-slate-50 px-4 py-3">
          <p class="text-[11px] text-slate-500">outbox</p>
          <p class="tabular mt-1 text-sm font-bold" :class="run.outbox ? 'text-emerald-700' : 'text-slate-900'">
            {{ run.outbox }}
          </p>
        </div>
        <div class="col-span-2 rounded-xl bg-slate-50 px-4 py-3 sm:col-span-1">
          <p class="text-[11px] text-slate-500">message_id</p>
          <p class="mt-1 font-mono text-sm font-bold text-slate-900">{{ run.outboxMessage?.messageId ?? '—' }}</p>
        </div>
      </div>
    </section>

    <div class="mt-6 grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
      <!-- Trace -->
      <section class="card overflow-hidden">
        <div class="flex items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
          <div>
            <h2 class="text-base font-bold tracking-tight text-slate-950">审计轨迹 trace</h2>
            <p class="mt-0.5 text-xs text-slate-500">JSONL 事件流 · 每条包含 seq / run_id / kind / 脱敏参数</p>
          </div>
          <span class="chip" :class="isPlaying ? 'chip-brand' : 'chip-ok'">{{
            isPlaying ? '回放中…' : `${run.events.length} 条事件`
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
                  ? 'border-violet-200 bg-violet-50/50'
                  : 'border-slate-100 bg-white'
              "
            >
              <span class="tabular mt-0.5 w-6 shrink-0 text-right font-mono text-[11px] text-slate-400">{{
                event.seq
              }}</span>
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold"
                :class="toneClasses[event.tone]"
                >{{ event.title }}</span
              >
              <div class="min-w-0 flex-1">
                <p v-if="event.tool" class="font-mono text-[11px] text-slate-700">
                  {{ event.tool }}
                  <span v-if="event.attempt !== undefined" class="text-slate-400"> · attempt {{ event.attempt }}</span>
                  <span
                    v-if="event.approved !== undefined"
                    class="ml-1 font-semibold"
                    :class="event.approved ? 'text-emerald-600' : 'text-rose-600'"
                    >{{ event.approved ? 'approved' : 'denied' }}</span
                  >
                </p>
                <p class="mt-0.5 break-words text-xs leading-5 text-slate-600">{{ event.detail }}</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <!-- Memo & facts -->
      <div class="space-y-5">
        <section class="card p-6">
          <div class="flex items-center justify-between gap-3">
            <h2 class="text-base font-bold tracking-tight text-slate-950">生成的备忘录</h2>
            <span class="chip" :class="approveSend ? 'chip-ok' : 'chip-warn'">{{
              approveSend ? '已发送' : '仅本地保留'
            }}</span>
          </div>
          <pre
            class="mt-4 whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-4 font-sans text-[13px] leading-7 text-slate-700"
            >{{ run.memo }}</pre>
          <p
            class="mt-3 rounded-xl border px-4 py-3 text-sm font-medium"
            :class="
              approveSend
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-amber-200 bg-amber-50 text-amber-700'
            "
          >
            {{ run.delivery }}
          </p>
          <div
            v-if="run.outboxMessage"
            class="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs leading-5 text-slate-600"
          >
            <p class="font-semibold text-slate-800">outbox 记录</p>
            <p class="mt-1 font-mono text-[11px]">
              {{ run.outboxMessage.messageId }} → {{ run.outboxMessage.recipient }}
            </p>
            <p class="mt-0.5">{{ run.outboxMessage.subject }}</p>
          </div>
        </section>

        <section class="card p-6">
          <h3 class="text-sm font-semibold text-slate-900">本地证据（合成）</h3>
          <ul class="mt-3 space-y-2.5">
            <li
              v-for="fact in facts"
              :key="fact.ref"
              class="rounded-xl border border-slate-100 bg-slate-50/60 px-3.5 py-2.5"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold text-slate-800">{{ fact.label }}</span>
                <span class="font-mono text-[10px] text-slate-400">{{ fact.ref }}</span>
              </div>
              <p class="mt-1 text-xs leading-5 text-slate-600">{{ fact.value }}</p>
            </li>
          </ul>
        </section>

        <section class="card p-6">
          <h3 class="text-sm font-semibold text-slate-900">风险等级与重试规则</h3>
          <table class="mt-3 w-full text-left text-xs">
            <thead class="text-[11px] uppercase tracking-wide text-slate-400">
              <tr class="border-b border-slate-100">
                <th class="py-2 font-medium">等级</th>
                <th class="py-2 font-medium">默认</th>
                <th class="py-2 font-medium">示例</th>
              </tr>
            </thead>
            <tbody class="text-slate-600">
              <tr v-for="rule in rules" :key="rule.level" class="border-b border-slate-50 last:border-0">
                <td class="py-2 pr-2 font-mono text-[11px] text-slate-700">{{ rule.level }}</td>
                <td class="py-2 pr-2 whitespace-nowrap">{{ rule.retry }}</td>
                <td class="py-2">{{ rule.example }}</td>
              </tr>
            </tbody>
          </table>
          <p class="mt-3 text-xs leading-5 text-slate-500">
            审批器缺失、拒绝或抛异常时一律按拒绝处理；被拒绝的调用作为
            <code class="rounded bg-slate-100 px-1 font-mono text-[11px]">ok=false</code> 的 Observation 回传，planner
            可以调整后续动作。写操作默认不自动重试，每次尝试都计入
            <code class="rounded bg-slate-100 px-1 font-mono text-[11px]">max_tool_calls</code>。
          </p>
          <div class="mt-4 flex flex-wrap gap-2">
            <a
              href="https://github.com/Herbariaa/agent-guard"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >仓库源码 ↗</a
            >
            <a
              href="https://herbaria.blog/posts/402-agent-guard-tool-calling/"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary btn-sm"
              >实现文章 ↗</a
            >
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
