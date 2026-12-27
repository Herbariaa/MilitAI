/**
 * Deterministic, browser-side replay of agent-guard's due-diligence demo.
 * Mirrors examples/due_diligence_demo.py: same steps, tool calls and trace kinds.
 */
export type TraceKind =
  | 'run_started'
  | 'tool_call_requested'
  | 'tool_attempt'
  | 'tool_error'
  | 'approval_requested'
  | 'approval_resolved'
  | 'tool_result'
  | 'observation'
  | 'run_finished';

export type TraceTone = 'neutral' | 'info' | 'ok' | 'warn' | 'error' | 'approval';

export interface TraceEvent {
  seq: number;
  kind: TraceKind;
  tool?: string;
  attempt?: number;
  approved?: boolean;
  reason?: string;
  title: string;
  detail: string;
  tone: TraceTone;
}

export interface DemoRun {
  approvedSend: boolean;
  status: 'completed';
  steps: number;
  toolCalls: number;
  outbox: number;
  memo: string;
  delivery: string;
  events: TraceEvent[];
  outboxMessage: { messageId: string; recipient: string; subject: string } | null;
}

const MEMO_LINES = [
  '【星河精密尽调资料核查摘要（演示）】',
  '1. 客户与收入集中度：2025 年前五大客户收入占比 61%，其中第一大客户占比 28%。 [EV-02]',
  '2. 利润与现金流匹配：2025 年营业收入 4.2 亿元，同比增长 18%；净利润 5100 万元，经营活动现金流净额 -3200 万元。 [EV-03]',
  '3. 合规处罚：2024 年因环保设施未验收受到行政处罚 8 万元，已于当年完成整改。 [EV-05]',
  '4. 盈利能力：毛利率由 31.2% 降至 29.1%，下降 2.1 个百分点 [FIN-01]。',
  '5. 登记状态：星河精密 存续，上市辅导阶段为辅导备案 [REG-01]。',
  '说明：以上每条结论均来自带编号的底稿/指标；未做核实的事项没有写入。',
];

const TRACE_LABELS: Record<TraceKind, string> = {
  run_started: 'run_started',
  tool_call_requested: 'tool_call_requested',
  tool_attempt: 'tool_attempt',
  tool_error: 'tool_error',
  approval_requested: 'approval_requested',
  approval_resolved: 'approval_resolved',
  tool_result: 'tool_result',
  observation: 'observation',
  run_finished: 'run_finished',
};

export function runDueDiligenceDemo(approveSend: boolean): DemoRun {
  const events: TraceEvent[] = [];
  let seq = 0;
  const push = (event: Omit<TraceEvent, 'seq' | 'title'>) => {
    events.push({ ...event, seq: ++seq, title: TRACE_LABELS[event.kind] });
  };

  push({
    kind: 'run_started',
    detail: 'goal = 核查星河精密的客户集中度、现金流、处罚、毛利率和上市辅导状态，并生成尽调备忘录。',
    tone: 'info',
  });

  const searches: Array<[string, string, string]> = [
    ['客户集中度', 'EV-02', '2025 年前五大客户收入占比 61%，其中第一大客户占比 28%。'],
    ['经营现金流', 'EV-03', '净利润 5100 万元，经营活动现金流净额 -3200 万元。'],
    ['行政处罚', 'EV-05', '2024 年因环保设施未验收受到行政处罚 8 万元，已整改。'],
  ];
  for (const [query, id, snippet] of searches) {
    push({
      kind: 'tool_call_requested',
      tool: 'search_evidence',
      detail: `args = { query: "${query}", limit: 2 }`,
      tone: 'info',
    });
    push({ kind: 'tool_attempt', tool: 'search_evidence', attempt: 1, detail: 'READ_ONLY · 可重试', tone: 'neutral' });
    push({
      kind: 'tool_result',
      tool: 'search_evidence',
      attempt: 1,
      detail: `命中 ${id}：${snippet}`,
      tone: 'ok',
    });
    push({ kind: 'observation', tool: 'search_evidence', detail: `ok = true · ${id}`, tone: 'ok' });
  }

  push({
    kind: 'tool_call_requested',
    tool: 'get_financial_ratio',
    detail: 'args = { metric: "gross_margin" }',
    tone: 'info',
  });
  push({
    kind: 'tool_attempt',
    tool: 'get_financial_ratio',
    attempt: 1,
    detail: 'READ_ONLY · 可重试',
    tone: 'neutral',
  });
  push({
    kind: 'tool_result',
    tool: 'get_financial_ratio',
    attempt: 1,
    detail: '毛利率：2024 年 31.2% → 2025 年 29.1%',
    tone: 'ok',
  });
  push({ kind: 'observation', tool: 'get_financial_ratio', detail: 'ok = true · FIN-01', tone: 'ok' });

  push({ kind: 'tool_call_requested', tool: 'query_registry', detail: 'args = { company: "星河精密" }', tone: 'info' });
  push({ kind: 'tool_attempt', tool: 'query_registry', attempt: 1, detail: 'READ_ONLY · 可重试', tone: 'neutral' });
  push({
    kind: 'tool_error',
    tool: 'query_registry',
    attempt: 1,
    detail: 'TransientToolError: registry timeout (attempt 1)',
    tone: 'error',
  });
  push({ kind: 'tool_attempt', tool: 'query_registry', attempt: 2, detail: '指数退避后重试', tone: 'neutral' });
  push({
    kind: 'tool_error',
    tool: 'query_registry',
    attempt: 2,
    detail: 'TransientToolError: registry timeout (attempt 2)',
    tone: 'error',
  });
  push({ kind: 'tool_attempt', tool: 'query_registry', attempt: 3, detail: '最后一次重试', tone: 'neutral' });
  push({
    kind: 'tool_result',
    tool: 'query_registry',
    attempt: 3,
    detail: '登记状态：存续；上市辅导阶段：辅导备案（REG-01）',
    tone: 'ok',
  });
  push({ kind: 'observation', tool: 'query_registry', detail: 'ok = true · 3 次尝试', tone: 'ok' });

  push({
    kind: 'tool_call_requested',
    tool: 'send_memo',
    detail: 'args = { recipient: "investment-committee@example.com", subject: "星河精密尽调资料核查摘要（演示）" }',
    tone: 'info',
  });
  push({
    kind: 'approval_requested',
    tool: 'send_memo',
    detail: 'SIDE_EFFECT · 发送邮件需要人工批准（审批参数已脱敏）',
    tone: 'approval',
  });
  push({
    kind: 'approval_resolved',
    tool: 'send_memo',
    approved: approveSend,
    reason: approveSend ? 'approved' : 'rejected_by_approver',
    detail: approveSend ? '审批通过：允许执行 send_memo' : '审批拒绝：send_memo 不会执行',
    tone: approveSend ? 'approval' : 'warn',
  });

  let outbox = 0;
  let outboxMessage: DemoRun['outboxMessage'] = null;
  if (approveSend) {
    push({ kind: 'tool_attempt', tool: 'send_memo', attempt: 1, detail: 'SIDE_EFFECT · 不自动重试', tone: 'neutral' });
    outbox = 1;
    outboxMessage = {
      messageId: 'MSG-001',
      recipient: 'investment-committee@example.com',
      subject: '星河精密尽调资料核查摘要（演示）',
    };
    push({
      kind: 'tool_result',
      tool: 'send_memo',
      attempt: 1,
      detail: 'sent = true · message_id = MSG-001 · recipient = investment-committee@example.com',
      tone: 'ok',
    });
    push({ kind: 'observation', tool: 'send_memo', detail: 'ok = true', tone: 'ok' });
  } else {
    push({
      kind: 'observation',
      tool: 'send_memo',
      detail: 'ok = false · error_code = approval_denied · 备忘录仅保留在本地',
      tone: 'warn',
    });
  }

  push({
    kind: 'run_finished',
    detail: approveSend
      ? 'status = completed · steps = 7 · tool_calls = 8 · outbox = 1'
      : 'status = completed · steps = 7 · tool_calls = 7 · outbox = 0',
    tone: 'ok',
  });

  const memo = MEMO_LINES.join('\n');
  const delivery = approveSend
    ? '发送状态：已通过审批并发送（message_id=MSG-001）。'
    : '发送状态：未发送（approval_denied），备忘录仅保留在本地。';

  return {
    approvedSend: approveSend,
    status: 'completed',
    steps: 7,
    toolCalls: approveSend ? 8 : 7,
    outbox,
    memo,
    delivery,
    events,
    outboxMessage,
  };
}
