export interface WritingPiece {
  no: string;
  category: string;
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  href: string;
  accent: string;
}

export const writingPieces: WritingPiece[] = [
  {
    no: '403',
    category: 'PRODUCTION → BENCHMARK',
    title: 'CUDA 回测 15min→2min：把生产指标拆成可复现的 benchmark',
    titleEn: 'CUDA backtest 15min→2min: turning a production metric into a reproducible benchmark',
    excerpt: '融合 kernel、合并访存与 CPU/CUDA 对拍；为什么公开仓库不伪造 GPU 数字。',
    excerptEn: 'Fused kernels, coalesced access and CPU/CUDA parity; why the public repo does not invent GPU numbers.',
    href: 'https://herbaria.blog/posts/403-cuda-backtest-benchmark/',
    accent: '#38bdf8',
  },
  {
    no: '404',
    category: 'TENSORRT / FP16',
    title: 'TensorRT FP16 延迟减半，AUC 只降 0.001：精度回归怎么做',
    titleEn: 'TensorRT FP16 halves latency while AUC moves by 0.001',
    excerpt: '生产 8.5ms→4.2ms 的另一面，是 AUC 从 0.892 到 0.891 的回归门槛。',
    excerptEn: 'The other side of 8.5ms→4.2ms production latency is a regression gate at AUC 0.892→0.891.',
    href: 'https://herbaria.blog/posts/404-tensorrt-fp16-accuracy-regression/',
    accent: '#34d399',
  },
  {
    no: '405',
    category: 'RAG / EVALUATION',
    title: 'RAG Recall@5 0.72→0.86：200 条评测集、重排收益与失败分析',
    titleEn: 'RAG Recall@5 0.72→0.86: 200 queries, rerank gains and failure analysis',
    excerpt: '同一套评测协议，生产参考与公开合成结果，以及重排的真实延迟代价。',
    excerptEn:
      'One evaluation protocol, production references versus public synthetic results, and the real latency cost of reranking.',
    href: 'https://herbaria.blog/posts/405-rag-recall-evaluation/',
    accent: '#818cf8',
  },
  {
    no: '402',
    category: 'AGENT RUNTIME',
    title: '工具调用型 Agent 的运行时检查：审批、预算、重试与审计',
    titleEn: 'Runtime checks for tool-calling agents: approval, budgets, retries and traces',
    excerpt: '把权限与副作用约束放到模型之外，让 Agent 的动作可追踪、可拒绝。',
    excerptEn: 'Move permissions and side-effect limits outside the model so every Agent action is traceable and refusable.',
    href: 'https://herbaria.blog/posts/402-agent-guard-tool-calling/',
    accent: '#fb7185',
  },
  {
    no: '401',
    category: 'PYTHON × C++',
    title: '用 Python 和 C++ 实现带约束的均值-方差优化',
    titleEn: 'Constrained mean-variance optimization in Python and C++',
    excerpt: '投影梯度、FISTA 重启、双实现对拍，以及示例加速背后的适用条件。',
    excerptEn:
      'Projected gradients, FISTA restart, cross-language parity and the conditions behind the example speedup.',
    href: 'https://herbaria.blog/posts/401-invest-opt-engine-python-cpp/',
    accent: '#fbbf24',
  },
  {
    no: '400',
    category: 'RAG FROM SCRATCH',
    title: '一个可评测的中文 RAG 实现：分块、RRF 与重排',
    titleEn: 'An evaluable Chinese RAG from scratch: chunking, RRF and reranking',
    excerpt: '为什么 12 条样本里的一处命中差异值得报告，以及这个实验不能证明什么。',
    excerptEn: 'Why one extra hit in 12 queries is worth reporting, and what this experiment cannot prove.',
    href: 'https://herbaria.blog/posts/400-docrag-rag-evaluation/',
    accent: '#c084fc',
  },
];
