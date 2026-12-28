export interface WritingPiece {
  no: string;
  category: string;
  title: string;
  excerpt: string;
  href: string;
  accent: string;
}

export const writingPieces: WritingPiece[] = [
  {
    no: '403',
    category: 'PRODUCTION → BENCHMARK',
    title: 'CUDA 回测 15min→2min：把生产指标拆成可复现的 benchmark',
    excerpt: '融合 kernel、合并访存与 CPU/CUDA 对拍；为什么公开仓库不伪造 GPU 数字。',
    href: 'https://herbaria.blog/posts/403-cuda-backtest-benchmark/',
    accent: '#38bdf8',
  },
  {
    no: '404',
    category: 'TENSORRT / FP16',
    title: 'TensorRT FP16 延迟减半，AUC 只降 0.001：精度回归怎么做',
    excerpt: '生产 8.5ms→4.2ms 的另一面，是 AUC 从 0.892 到 0.891 的回归门槛。',
    href: 'https://herbaria.blog/posts/404-tensorrt-fp16-accuracy-regression/',
    accent: '#34d399',
  },
  {
    no: '405',
    category: 'RAG / EVALUATION',
    title: 'RAG Recall@5 0.72→0.86：200 条评测集、重排收益与失败分析',
    excerpt: '同一套评测协议，生产参考与公开合成结果，以及重排的真实延迟代价。',
    href: 'https://herbaria.blog/posts/405-rag-recall-evaluation/',
    accent: '#818cf8',
  },
  {
    no: '402',
    category: 'AGENT RUNTIME',
    title: '工具调用型 Agent 的运行时检查：审批、预算、重试与审计',
    excerpt: '把权限与副作用约束放到模型之外，让 Agent 的动作可追踪、可拒绝。',
    href: 'https://herbaria.blog/posts/402-agent-guard-tool-calling/',
    accent: '#fb7185',
  },
  {
    no: '401',
    category: 'PYTHON × C++',
    title: '用 Python 和 C++ 实现带约束的均值-方差优化',
    excerpt: '投影梯度、FISTA 重启、双实现对拍，以及 6.41× 加速背后的条件。',
    href: 'https://herbaria.blog/posts/401-invest-opt-engine-python-cpp/',
    accent: '#fbbf24',
  },
  {
    no: '400',
    category: 'RAG FROM SCRATCH',
    title: '一个可评测的中文 RAG 实现：分块、RRF 与重排',
    excerpt: '为什么 12 条样本里的一处命中差异值得报告，以及这个实验不能证明什么。',
    href: 'https://herbaria.blog/posts/400-docrag-rag-evaluation/',
    accent: '#c084fc',
  },
];
