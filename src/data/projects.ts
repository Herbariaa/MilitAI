export type ProjectStatus = 'live' | 'research' | 'building' | 'writing';

export type ProjectDemo = 'any2md' | 'docrag' | 'optimizer' | 'agent-guard' | 'benchmark' | 'runbook' | 'blog';

export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export interface ProjectResource {
  label: string;
  href: string;
  kind: string;
}

export interface ProjectStep {
  title: string;
  detail: string;
  status: 'done' | 'pending';
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  category: string;
  categoryZh: string;
  mark: string;
  coverNote: string;
  coverCommand: string;
  tagline: string;
  summary: string;
  description: string;
  stack: string[];
  status: ProjectStatus;
  statusLabel: string;
  statusNote: string;
  demo?: ProjectDemo;
  repo: string;
  post?: string;
  resources: ProjectResource[];
  metrics: ProjectMetric[];
  notes: string[];
  accent: string;
  accent2: string;
  commandTitle?: string;
  command?: string;
  steps?: ProjectStep[];
}

const posts = {
  docrag: 'https://herbaria.blog/posts/400-docrag-rag-evaluation/',
  invest: 'https://herbaria.blog/posts/401-invest-opt-engine-python-cpp/',
  guard: 'https://herbaria.blog/posts/402-agent-guard-tool-calling/',
  cuda: 'https://herbaria.blog/posts/403-cuda-backtest-benchmark/',
  tensorrt: 'https://herbaria.blog/posts/404-tensorrt-fp16-accuracy-regression/',
  rag: 'https://herbaria.blog/posts/405-rag-recall-evaluation/',
  any2md: 'https://herbaria.blog/posts/407-any2md-multimodal-conversion/',
  progress: 'https://herbaria.blog/posts/408-vllm-qlora-gateway-progress/',
};

export const projects: Project[] = [
  {
    slug: 'any2md',
    index: '01',
    name: 'Any2MD',
    category: 'DOCUMENT INTELLIGENCE',
    categoryZh: '文档智能',
    mark: 'A2M',
    coverNote: 'unstructured → markdown',
    coverCommand: 'docx / pdf / image → .md',
    tagline: '任意文档，变成可检索的 Markdown。',
    summary:
      '浏览器内的 DOCX / PDF / 图片转换。把非结构化材料接到 RAG 之前的最后一公里；音频与视频转写由本地安装包提供。',
    description:
      'Any2MD（原 Word2MD）是一个文档转换工具与服务。在线页面会把 DOCX 的标题、表格与段落结构映射为 Markdown，提取 PDF 文本层，并用 OCR 识别图片文字；所有处理都在浏览器内完成，不把文件发送到服务器。完整的 OCR、版面解析、Whisper 音频转写与视频抽帧仍在开源 Python 项目中，并提供本地安装包。',
    stack: ['Vue 3', 'TypeScript', 'mammoth', 'pdf.js', 'Tesseract.js', 'FastAPI'],
    status: 'live',
    statusLabel: 'LIVE DEMO',
    statusNote: '在线转换在浏览器内完成；音视频请下载本地安装包。',
    demo: 'any2md',
    repo: 'https://github.com/Herbariaa/any2md',
    post: posts.any2md,
    resources: [
      {
        label: '本地安装包',
        href: 'https://github.com/Herbariaa/any2md/releases/latest',
        kind: 'DOWNLOAD',
      },
      {
        label: '本地安装指南',
        href: 'https://github.com/Herbariaa/any2md/blob/main/LOCAL_INSTALL.md',
        kind: 'RUNBOOK',
      },
      { label: '实现说明', href: posts.any2md, kind: 'ARTICLE' },
    ],
    metrics: [
      { label: '在线处理', value: '浏览器内', note: '文件不上传，不保存' },
      { label: '在线格式', value: 'DOCX · PDF · 图片', note: '图片 OCR 首次会加载模型' },
      { label: '本地媒体', value: '音频 · 视频', note: 'faster-whisper + ffmpeg' },
    ],
    notes: [
      '在线演示是本仓库 TypeScript 实现的浏览器版，DOCX / PDF / 图片在本地处理，不依赖外部转换服务。',
      'PDF 在线版提取文本层；扫描版 PDF 的 OCR 由本地 Any2MD 的 RapidOCR 流程处理。',
      '音频与视频转写不在线处理，请从 Releases 下载本地安装包。',
    ],
    accent: '#22d3ee',
    accent2: '#3b82f6',
  },
  {
    slug: 'docrag',
    index: '02',
    name: 'docrag',
    category: 'RETRIEVAL / RAG',
    categoryZh: '检索增强',
    mark: 'RAG',
    coverNote: 'retrieval, measured',
    coverCommand: 'bm25 + vector → rrf → rerank',
    tagline: '把 RAG 的“感觉不错”，变成可测量的 Recall。',
    summary:
      '可评测、可溯源的中文 RAG 工具包 v0.6.0：标题层级分块、BM25 / 向量 / RRF / 词面重排可消融，支持 BGE、FAISS、Milvus 与带页码及 bbox 的 PDF 引用。',
    description:
      'docrag 把「检索质量」做成可消融的实验：标题层级分块、BM25 与 TF-IDF 特征哈希向量、RRF 融合、词面重排、引用式回答，以及统一 qrels 上的 Recall@K / MRR 评测。v0.6.0 新增可选 Milvus 向量索引与 JSON 持久化，并可通过 PyMuPDF 解析 PDF 版面，输出标题、表格 Markdown / JSON、图表独立 chunk 及页码 / bbox 引用；PDF 解析是启发式基线，不含 OCR。',
    stack: ['Python', 'BM25', 'RRF', 'FastAPI', 'FAISS', 'Milvus', 'PyMuPDF', 'pytest'],
    status: 'live',
    statusLabel: 'LIVE DEMO',
    statusNote: '浏览器内实时检索与评测；语料为合成的 8 篇投研示例文档。',
    demo: 'docrag',
    repo: 'https://github.com/Herbariaa/docrag',
    post: posts.docrag,
    resources: [
      { label: '实现说明', href: posts.docrag, kind: 'ARTICLE' },
      {
        label: '语料与 qrels',
        href: 'https://github.com/Herbariaa/docrag/tree/main/data',
        kind: 'DATA',
      },
      {
        label: '仓库 README',
        href: 'https://github.com/Herbariaa/docrag#readme',
        kind: 'DOCS',
      },
    ],
    metrics: [
      { label: '语料切分', value: '8 docs / 40 chunks', note: '结构感知分块，保留 heading path' },
      { label: '困难集 R@3', value: '0.8333 → 0.9167', note: 'hybrid → hybrid + 词面重排' },
      { label: '自动化测试', value: '54 tests', note: '通过 · 1 个 FAISS 用例在未安装时跳过' },
    ],
    notes: [
      '困难集只有 12 条查询，重排多命中 1 条，结果只作方向性参考，不能做显著性结论。',
      '重排把平均检索耗时从 0.080ms 提到 1.288ms；默认保留词面重排，BGE cross-encoder 作为可选 A/B。',
      'BGE、FAISS、Milvus 与 PDF 版面解析均为可选依赖；Milvus 适配器目前只经 fake client 单测，未发布真实 Milvus 服务的召回或延迟数字。',
      'PDF 解析不含 OCR、多栏重排，表格只支持有框线网格；扫描件需要先做 OCR。无 GPU、无 Key 仍可运行 BM25 + 哈希向量路径。',
    ],
    accent: '#818cf8',
    accent2: '#c084fc',
  },
  {
    slug: 'invest-opt-engine',
    index: '03',
    name: 'invest-opt-engine',
    category: 'QUANT / OPTIMIZATION',
    categoryZh: '数值优化',
    mark: 'Σ',
    coverNote: 'math → executable',
    coverCommand: 'min ½wᵀΣw − λμᵀw',
    tagline: '把业务目标写成目标函数，再把目标函数写成可交付的服务。',
    summary:
      '约束均值-方差组合优化引擎 v0.3.0：预算与箱约束走 FISTA / C++ 对拍，行业上限与换手上限走 OSQP，附收缩协方差、风险厌恶前沿与向量化滚动回测。',
    description:
      'invest-opt-engine 把一条完整的算法工程化链路串起来：仅预算 + 箱约束时，光滑目标用 FISTA 与自适应重启求解，Python 参考实现与 C++17 核心库通过 ctypes 对拍；需要行业暴露上限或 L1 总换手上限时改走 OSQP 后端。v0.3.0 新增收缩协方差、风险厌恶前沿扫描、约束感知回测与 FastAPI 约束接口。',
    stack: ['Python', 'C++17', 'ctypes', 'FISTA', 'OSQP', 'FastAPI', 'pytest'],
    status: 'live',
    statusLabel: 'LIVE DEMO',
    statusNote: '浏览器内实时求解 FISTA 与约束模型；8 资产示例为固定随机种子的合成数据。',
    demo: 'optimizer',
    repo: 'https://github.com/Herbariaa/invest-opt-engine',
    post: posts.invest,
    resources: [
      { label: '设计文章', href: posts.invest, kind: 'ARTICLE' },
      {
        label: '求解器基准 JSON',
        href: 'https://raw.githubusercontent.com/Herbariaa/invest-opt-engine/main/results/qp_solver_benchmark.json',
        kind: 'DATA',
      },
      {
        label: '仓库 README',
        href: 'https://github.com/Herbariaa/invest-opt-engine#readme',
        kind: 'DOCS',
      },
    ],
    metrics: [
      { label: '自动化测试', value: '51 tests', note: '含 OSQP 约束、API、回测与原生对拍' },
      { label: '示例加速', value: '6.31×', note: 'Python 1.116ms → C++ 0.177ms，M4 Pro 中位数' },
      { label: 'KKT 残差', value: '< 1e-9', note: '随机规模 FISTA 对拍与收敛证书' },
    ],
    notes: [
      '预算 + 箱约束走 FISTA 的 Python / C++ 路径；行业暴露上限与 L1 总换手上限走 OSQP，native 后端不接受一般线性约束。行业下限、单资产换手上限与多期成本尚未实现。',
      '60 组随机规模 FISTA 对拍的权重最大差 2.22e-16；6.31× 是单机 8 资产、300 次求解的中位数（含参数校验与特征值估计），不是普适加速比。',
      '回测是简化线性成本模型：不建模冲击成本、滑点、整手约束与税费；合成数据不构成投资建议。',
    ],
    accent: '#34d399',
    accent2: '#0d9488',
  },
  {
    slug: 'agent-guard',
    index: '04',
    name: 'agent-guard',
    category: 'AGENT RUNTIME',
    categoryZh: 'Agent 运行时',
    mark: 'AG',
    coverNote: 'trust, enforced',
    coverCommand: 'policy → approval → budget → trace',
    tagline: '让 Agent 的每一次工具调用，都留下可审计的边界。',
    summary:
      '工具调用型 Agent 的运行时护栏 v0.3.0：风险分级、fail-closed 审批、预算、异步硬超时、幂等重试与脱敏 JSONL 轨迹。',
    description:
      'agent-guard 把权限、预算、审批放进代码层强制执行，而不是写在提示词里。所有工具调用都经过注册表、策略、参数校验、审批与预算，然后才执行；每次尝试都进入脱敏审计轨迹。v0.3.0 为同步 / 异步运行时加上单工具硬超时，并允许显式声明可重试且带幂等键的工具跨重试去重；随仓库提供 LangGraph interrupt 审批示例。',
    stack: ['Python', 'asyncio', 'JSONL', 'LangGraph', 'pytest'],
    status: 'live',
    statusLabel: 'LIVE DEMO',
    statusNote: '离线确定性回放；公司名与证据均为虚构内容。',
    demo: 'agent-guard',
    repo: 'https://github.com/Herbariaa/agent-guard',
    post: posts.guard,
    resources: [
      { label: '设计文章', href: posts.guard, kind: 'ARTICLE' },
      {
        label: '尽调演示脚本',
        href: 'https://github.com/Herbariaa/agent-guard/blob/main/examples/due_diligence_demo.py',
        kind: 'CODE',
      },
      {
        label: 'LangGraph 审批示例',
        href: 'https://github.com/Herbariaa/agent-guard/blob/main/examples/langgraph_approval_demo.py',
        kind: 'CODE',
      },
      { label: '仓库 README', href: 'https://github.com/Herbariaa/agent-guard#readme', kind: 'DOCS' },
    ],
    metrics: [
      { label: '自动化测试', value: '74 tests', note: '未安装 LangGraph 时 17 项自动跳过' },
      { label: '回放事件', value: '30 / 32', note: '审批拒绝 / 通过时的 trace 条数' },
      { label: '审批语义', value: 'fail-closed', note: '无 handler、拒绝、异常 → 拒绝' },
    ],
    notes: [
      '审批器缺失、拒绝或抛异常时一律按拒绝处理；审批人只看到脱敏参数。',
      '写操作默认不自动重试；显式 retryable=True 且声明幂等键的工具才会重试。同键同参重放缓存结果且不二次审批，同键异参直接冲突，每次真实尝试都计入预算。',
      '默认幂等存储是进程内 InMemoryIdempotencyStore（带 TTL 与容量淘汰），跨实例部署需要共享存储。尚未实现持久化审批队列、跨进程预算与真实 LLM 端到端评测。',
    ],
    accent: '#fb7185',
    accent2: '#f97316',
  },
  {
    slug: 'ai-prod-bench',
    index: '05',
    name: 'ai-prod-bench',
    category: 'PERFORMANCE LAB',
    categoryZh: '性能基准',
    mark: 'BENCH',
    coverNote: 'production ↔ synthetic',
    coverCommand: 'cuda · tensorrt · rag · vllm',
    tagline: '生产指标不能公开复现？至少把方法复现出来。',
    summary:
      'CUDA 回测、TensorRT FP16、中文 RAG 重排与 vLLM serving 的可复现合成基准；RTX 3070 / 4090 实测已入库，严格区分生产参考与公开实测。',
    description:
      'ai-prod-bench 把生产 AI 指标拆成可复现的合成 benchmark：融合 CUDA kernel 对单线程 C++ CPU 参考、TensorRT FP16 MLP 的延迟与 AUC 回归、中文 RAG 的配对评测与置信区间，以及 OpenAI 兼容服务的 TTFT / TPOT / 吞吐压测。RTX 3070 的 vLLM 服务结果与 RTX 4090 的 CUDA / TensorRT 复测均已入库；它不声称复现了生产数字，只复现方法。',
    stack: ['Python', 'CUDA', 'TensorRT', 'vLLM', 'BGE', 'RAG', 'McNemar'],
    status: 'research',
    statusLabel: 'BENCHMARK',
    statusNote: 'RTX 3070 / 4090 的 CUDA、TensorRT、RAG 与 RTX 3070 vLLM serving 合成实测已入库；全部不是生产 SLA。',
    demo: 'benchmark',
    repo: 'https://github.com/Herbariaa/ai-prod-bench',
    post: posts.cuda,
    resources: [
      {
        label: 'CUDA 结果 JSON',
        href: 'https://raw.githubusercontent.com/Herbariaa/ai-prod-bench/master/results/cuda_results.json',
        kind: 'DATA',
      },
      {
        label: 'RAG 结果 JSON',
        href: 'https://raw.githubusercontent.com/Herbariaa/ai-prod-bench/master/results/rag_results.json',
        kind: 'DATA',
      },
      {
        label: 'TensorRT 结果 JSON',
        href: 'https://raw.githubusercontent.com/Herbariaa/ai-prod-bench/master/results/tensorrt_results.json',
        kind: 'DATA',
      },
      {
        label: 'vLLM 结果 JSON',
        href: 'https://raw.githubusercontent.com/Herbariaa/ai-prod-bench/master/results/serving_results.json',
        kind: 'DATA',
      },
      {
        label: 'RTX 4090 复测结果',
        href: 'https://github.com/Herbariaa/ai-prod-bench/tree/master/results',
        kind: 'DATA',
      },
      {
        label: 'Methodology',
        href: 'https://github.com/Herbariaa/ai-prod-bench/blob/master/docs/methodology.md',
        kind: 'DOCS',
      },
      { label: 'CUDA 文章', href: posts.cuda, kind: 'ARTICLE' },
      { label: 'RAG 文章', href: posts.rag, kind: 'ARTICLE' },
    ],
    metrics: [
      { label: 'CUDA 合成实测', value: '69.80× / 190.77×', note: 'RTX 3070 / RTX 4090 · 单线程 CPU vs 融合 kernel' },
      { label: 'vLLM 服务实测', value: '1,882.3 tok/s', note: 'RTX 3070 · 并发 8 · TTFT p50 25.60ms' },
      { label: 'RAG 重排增益', value: '+0.070', note: 'Recall@5，95% CI [0.035, 0.110]' },
    ],
    notes: [
      '生产参考来自公司环境且不可公开复现：CUDA 15min→2min（7.5×）、TensorRT 8.5→4.2ms、RAG Recall@5 0.72→0.86。',
      '公开实测是另一套合成负载：RTX 3070 上 CUDA 69.80×、TensorRT 1.0014×、RAG Recall@5 0.885→0.955（+0.070）、vLLM 并发 1→8 输出吞吐 265.8→1,882.3 tok/s；RTX 4090 上 CUDA 190.77×（CPU 655.61ms→3.4367ms）、TensorRT FP16 p50 0.022656ms、AUC 0.890902→0.890907。不要把两套数字混写。',
      'TensorRT 的极小 MLP 被 kernel launch 开销主导；这个结果能证明测量流程，不能证明大模型加速。',
      'vLLM 结果是 Qwen2.5-0.5B-Instruct 与合成请求在 RTX 3070 上的单机测量，不代表生产模型、线上 SLA 或 H100 性能。',
    ],
    accent: '#38bdf8',
    accent2: '#2563eb',
  },
  {
    slug: 'militai-gateway',
    index: '06',
    name: 'militai-gateway',
    category: 'PLATFORM / GATEWAY',
    categoryZh: '平台网关',
    mark: 'GW',
    coverNote: 'many tools, one gate',
    coverCommand: 'spring boot · mysql · redis',
    tagline: '把分散的工具，收进一个可治理的入口。',
    summary:
      'Spring Boot 3.3 网关 v0.4.0：工具注册表、调用记录、Redis / 内存限流、超时/重试/错误映射的工具代理、API Key / JWT 鉴权，以及 Prometheus 指标与 Grafana 看板。',
    description:
      'militai-gateway 是多个 AI 工具的统一注册、鉴权、调用记录、限流与代理入口。v0.4.0 已实现工具注册表、MySQL 调用记录、Redis / 内存固定窗口限流、/api/tools/{id}/invoke 代理转发、超时重试与上游错误映射、带工具/操作白名单的 API Key 与 HS256 JWT 鉴权，以及 Prometheus 指标和预置 Grafana 看板（HTTP 请求速率与 p95 延迟、限流拒绝、工具调用结果、JVM 堆），共有 20 个测试；MilitAI 前端可通过 VITE_GATEWAY_URL 按需开启网关模式，默认仍完全静态。',
    stack: ['Java 17', 'Spring Boot 3.3', 'MySQL', 'Redis', 'JPA', 'Maven', 'Prometheus', 'Grafana'],
    status: 'building',
    statusLabel: 'BUILDING',
    statusNote: 'v0.4.0 鉴权、代理转发与 Prometheus / Grafana 可观测性已就绪；K8s 清单与告警规则未实现，默认站点不经过网关。',
    demo: 'runbook',
    repo: 'https://github.com/Herbariaa/militai-gateway',
    post: posts.progress,
    resources: [
      {
        label: 'docker-compose.yml',
        href: 'https://raw.githubusercontent.com/Herbariaa/militai-gateway/main/docker-compose.yml',
        kind: 'DOWNLOAD',
      },
      { label: '仓库 README', href: 'https://github.com/Herbariaa/militai-gateway#readme', kind: 'DOCS' },
      { label: '进度文章', href: posts.progress, kind: 'ARTICLE' },
    ],
    metrics: [
      { label: '当前版本', value: 'v0.4.0', note: '代理、鉴权与可观测性已实现' },
      { label: '集成测试', value: '20 tests', note: 'MockMvc · H2 · MockWebServer' },
      { label: '限流窗口', value: '60 req / 60s', note: '鉴权后按认证主体；未启用回退 caller / IP' },
    ],
    notes: [
      '已实现：工具注册表与代理、MySQL 调用记录、Redis / 内存限流、API Key / HS256 JWT 白名单鉴权，以及 Prometheus 指标与预置 Grafana 看板，共 20 个测试。',
      '未实现：Kubernetes manifests、告警规则，以及密钥轮换 / 撤销、OIDC / JWKS、按用户 RBAC；前端网关模式默认关闭，线上静态站默认不经过网关。',
      '鉴权开启后限流与调用记录使用认证主体；AUTH_ENABLED=false 时才回退到客户端自报的 caller / X-Caller / IP，它不能作为安全边界。Redis 限流故障时仍降级放行，生产需要额外告警与更严格策略。',
    ],
    accent: '#fbbf24',
    accent2: '#f97316',
    commandTitle: 'run the gateway locally',
    command: 'docker compose up --build\ncurl http://127.0.0.1:8080/api/health',
    steps: [
      { title: '工具注册表', detail: 'Any2MD / docrag / invest-opt-engine / agent-guard', status: 'done' },
      { title: '调用记录', detail: 'JPA + MySQL，最近 50 条与聚合统计', status: 'done' },
      { title: '限流', detail: 'Redis 与内存两种固定窗口实现', status: 'done' },
      { title: '工具代理', detail: '/api/tools/{id}/invoke，超时/重试/状态记录', status: 'done' },
      { title: '鉴权', detail: 'API Key / HS256 JWT、工具白名单与主体限流', status: 'done' },
      { title: '可观测性', detail: 'Prometheus 指标与 Grafana 看板', status: 'done' },
      { title: '部署', detail: 'K8s manifests 与告警规则未实现', status: 'pending' },
    ],
  },
  {
    slug: 'finetune-lab',
    index: '07',
    name: 'finetune-lab',
    category: 'MODEL LAB',
    categoryZh: '模型实验',
    mark: 'FT',
    coverNote: 'small model, real loop',
    coverCommand: 'qlora → train → eval',
    tagline: '小模型微调，先把训练链路做成可复现实验。',
    summary:
      'Qwen2.5-0.5B-Instruct 的 QLoRA 训练与评测实验 v0.2.0：公开数据适配、污染检查、EM / Token F1、可选 BERTScore / LLM-as-judge，已完成 RTX 4090 真实 smoke。',
    description:
      'finetune-lab 是一个小而真实的 LoRA / QLoRA 实验项目：从配置、数据格式化、4-bit 训练到适配器评测的闭环。v0.2.0 提供本地 Alpaca / Dolly 适配器、精确重叠与字符 n-gram Jaccard 污染检查、可选 BERTScore 与 LLM-judge 接口，并在 AutoDL RTX 4090 24GB 上完成 16 条合成数据的真实训练与生成评测 smoke；这不是 RTX 3070 的复现结果。',
    stack: ['PyTorch', 'PEFT', 'Transformers', 'bitsandbytes', 'QLoRA', 'BERTScore', 'pytest'],
    status: 'research',
    statusLabel: 'EXPERIMENT',
    statusNote: 'v0.2.0：32 项测试与 AutoDL RTX 4090 真实训练 / 生成评测已入库；RTX 3070 仍待跑，不使用 4090 结果替代。',
    demo: 'runbook',
    repo: 'https://github.com/Herbariaa/finetune-lab',
    post: posts.progress,
    resources: [
      {
        label: 'RTX 3070 Runbook',
        href: 'https://raw.githubusercontent.com/Herbariaa/finetune-lab/main/docs/RTX3070_QLORA_RUNBOOK.md',
        kind: 'RUNBOOK',
      },
      {
        label: 'QLoRA 配置',
        href: 'https://raw.githubusercontent.com/Herbariaa/finetune-lab/main/configs/qlora_qwen05b.json',
        kind: 'DOWNLOAD',
      },
      { label: '仓库 README', href: 'https://github.com/Herbariaa/finetune-lab#readme', kind: 'DOCS' },
      { label: '进度文章', href: posts.progress, kind: 'ARTICLE' },
    ],
    metrics: [
      { label: '默认方法', value: '4-bit NF4', note: 'QLoRA · r=8 · alpha=16' },
      { label: '自动化测试', value: '32 tests', note: '31 通过 · 1 项真实 BERTScore 集成测试默认跳过' },
      { label: 'RTX 4090 真实 smoke', value: '已跑', note: 'AutoDL 24GB · QLoRA + 生成评测 · 非 3070 结果' },
    ],
    notes: [
      '默认模型 Qwen2.5-0.5B-Instruct，max_seq_len=512；仅对 answer 计算 loss。',
      '16 条合成指令只验证训练链路，4090 smoke 的评测分数不能推断模型能力。BERTScore 真实权重未跑，仓库没有真实 BERTScore 分数；LLM-judge 仅经 fake / mock 验证。',
      'RTX 3070 训练与评测仍待提交（Issue #1 保持开放）；公开 Alpaca / Dolly 适配器只读取本地文件，不附带原始数据。',
    ],
    accent: '#f472b6',
    accent2: '#a855f7',
    commandTitle: 'plan and train',
    command: 'finetune-lab plan\npython -m finetune_lab.train_qlora --config configs/qlora_qwen05b.json',
    steps: [
      { title: '配置', detail: 'QLoRA 超参数校验与 JSON 加载', status: 'done' },
      { title: '数据与检查', detail: '公开集适配、污染检查与确定性切分', status: 'done' },
      { title: '训练', detail: '4-bit NF4 + LoRA + answer-only loss，代码与 CPU 测试', status: 'done' },
      { title: '评测', detail: 'EM / Token F1，BERTScore / LLM-judge 可选接口', status: 'done' },
      { title: '4090 真实 smoke', detail: 'AutoDL 24GB · 真实 QLoRA 训练与生成评测', status: 'done' },
      { title: 'RTX 3070 复现', detail: 'Issue #1 仍开放，不使用 4090 结果替代', status: 'pending' },
    ],
  },
  {
    slug: 'herbariaa-blog',
    index: '08',
    name: "Herbaria's Blog",
    category: 'KNOWLEDGE BASE',
    categoryZh: '技术写作',
    mark: 'LOG',
    coverNote: 'thinking, in public',
    coverCommand: '74 posts · astro · pagefind',
    tagline: '把实现过程写下来，让结论变得可追问。',
    summary:
      '74 篇技术文章，覆盖 LLM 应用、推理加速、后端存储与项目复盘。项目深潜 400–408 是理解每条工程取舍的第二入口。',
    description:
      "Herbaria's Blog 是 Chenglin Du 的长期技术写作空间，使用 Astro 7 + Firefly 主题 + Pagefind 构建并部署在 Cloudflare Workers。项目复盘与工程笔记并存，既有通过公开测试的结论，也有尚未完成的假设。",
    stack: ['Astro 7', 'TypeScript', 'Svelte', 'Pagefind', 'Cloudflare Workers'],
    status: 'writing',
    statusLabel: 'LIVE SITE',
    statusNote: '内容与 Obsidian 同步；这里只收录精选，全部文章在 herbaria.blog。',
    demo: 'blog',
    repo: 'https://github.com/Herbariaa/Herbariaa_blog',
    resources: [
      { label: '打开博客', href: 'https://herbaria.blog/', kind: 'SITE' },
      { label: '项目复盘 400–408', href: 'https://herbaria.blog/categories/', kind: 'INDEX' },
      { label: '博客仓库', href: 'https://github.com/Herbariaa/Herbariaa_blog', kind: 'REPO' },
    ],
    metrics: [
      { label: '已发布文章', value: '74 posts', note: '项目复盘、LLM、推理加速等' },
      { label: '内容分类', value: '8 categories', note: '从数学优化到工程基础' },
      { label: '站点栈', value: 'Astro 7', note: 'Pagefind 搜索 · Cloudflare Workers' },
    ],
    notes: [
      '博客是长期知识库，不是新闻流；项目复盘 400–408 与开源仓库一一对应。',
      '部分文章是学习笔记，部分是可复现实验；边界会写在文中。',
      '对想快速核对项目的读者，建议从 403、404、405 三篇开始。',
    ],
    accent: '#a78bfa',
    accent2: '#ec4899',
  },
];

export const projectBySlug = new Map(projects.map((project) => [project.slug, project]));

export const liveCount = projects.filter((project) => project.status === 'live').length;
