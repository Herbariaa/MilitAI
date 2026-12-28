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
      '可评测、可溯源的中文 RAG 工具包。分块、BM25、向量、RRF、重排与引用回答全部可开关，每一层都能单独消融。',
    description:
      'docrag 把「检索质量」做成可消融的实验：标题层级分块、BM25 与 TF-IDF 特征哈希向量、RRF 融合、词面重排、引用式回答，以及统一 qrels 上的 Recall@K / MRR 评测。有 LLM 时生成带 [n] 引用的回答；无 LLM 或调用失败时降级为抽取式回答，仍然保留引用。',
    stack: ['Python', 'BM25', 'RRF', 'FastAPI', 'FAISS', 'pytest'],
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
      { label: '自动化测试', value: '16 tests', note: 'CI 通过 · Python 3.12' },
    ],
    notes: [
      '困难集只有 12 条查询，重排多命中 1 条，结果只作方向性参考，不能做显著性结论。',
      '重排把平均检索耗时从 0.080ms 提到 1.288ms；默认保留词面重排，BGE cross-encoder 作为可选 A/B。',
      'BGE + FAISS 为可选依赖；无 GPU、无 Key 也能运行 BM25 + 哈希向量路径。',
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
      '带箱约束的均值-方差组合优化引擎。精确投影、FISTA 自适应重启、Python / C++ 双实现对拍，以及可复现的滚动回测。',
    description:
      'invest-opt-engine 把一条完整的算法工程化链路串起来：业务约束用箱约束 + 单纯形投影处理，光滑目标用 FISTA 与自适应重启求解，Python 参考实现与 C++17 核心库通过 ctypes 对拍，FastAPI 暴露服务接口。它不依赖通用 QP 求解器，也不假装是通用求解器。',
    stack: ['Python', 'C++17', 'ctypes', 'FISTA', 'FastAPI', 'pytest'],
    status: 'live',
    statusLabel: 'LIVE DEMO',
    statusNote: '浏览器内实时求解；8 资产示例为固定随机种子的合成数据。',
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
      { label: '自动化测试', value: '23 tests', note: '含 API、回测、原生后端对拍' },
      { label: '示例加速', value: '6.41×', note: 'Python 1.310ms → C++ 0.204ms，M4 Pro' },
      { label: 'KKT 残差', value: '< 1e-9', note: '随机规模对拍与收敛证书' },
    ],
    notes: [
      '只支持预算约束与箱约束；行业暴露、因子中性、换手上限不在当前实现内。',
      '60 组随机规模问题中双后端权重最大差 2.22e-16；6.41× 仅适用于 8 资产示例，不是普适加速比。',
      '回测是简化模型：按换手线性收费，不建模冲击成本、滑点、整手约束与税费；合成数据不构成投资建议。',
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
      '给工具调用型 Agent 加一层运行时护栏：风险分级、fail-closed 人工审批、预算、仅瞬时错误可重试、脱敏 JSONL 轨迹。',
    description:
      'agent-guard 把权限、预算、审批放进代码层强制执行，而不是写在提示词里。所有工具调用都经过注册表、策略、参数校验、审批与预算，然后才执行；每次尝试都进入脱敏审计轨迹。写操作默认不重试，审批器缺失、拒绝或异常时一律拒绝。',
    stack: ['Python', 'JSONL', 'Human-in-the-loop', 'Runtime Policy', 'pytest'],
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
      { label: '仓库 README', href: 'https://github.com/Herbariaa/agent-guard#readme', kind: 'DOCS' },
    ],
    metrics: [
      { label: '自动化测试', value: '27 tests', note: '审批、预算、重试、审计全覆盖' },
      { label: '回放事件', value: '30 / 32', note: '审批拒绝 / 通过时的 trace 条数' },
      { label: '审批语义', value: 'fail-closed', note: '无 handler、拒绝、异常 → 拒绝' },
    ],
    notes: [
      '审批器缺失、拒绝或抛异常时一律按拒绝处理；审批人只看到脱敏参数。',
      '写操作默认不自动重试；只有带 retryable 标记的瞬时错误才重试，且每次尝试都计入预算。',
      '尚未实现异步 runtime、跨进程预算、幂等键存储、审批队列与真实 LLM 端到端评测。',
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
      'CUDA 回测、TensorRT FP16、中文 RAG 重排与 vLLM serving 的可复现合成基准；严格区分生产参考与公开实测。',
    description:
      'ai-prod-bench 把三类生产 AI 指标拆成可复现的合成 benchmark：融合 CUDA kernel 对 C++ CPU 参考、TensorRT FP16 MLP 的延迟与 AUC 回归、中文 RAG 的配对评测与置信区间，以及 OpenAI 兼容服务的 TTFT / TPOT / 吞吐压测。它不声称复现了生产数字，只复现方法。',
    stack: ['Python', 'CUDA', 'TensorRT', 'BGE', 'RAG', 'McNemar'],
    status: 'research',
    statusLabel: 'BENCHMARK',
    statusNote: '公开合成实测已入库；vLLM serving 的 RTX 3070 结果待跑。',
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
        label: 'Methodology',
        href: 'https://github.com/Herbariaa/ai-prod-bench/blob/master/docs/methodology.md',
        kind: 'DOCS',
      },
      { label: 'CUDA 文章', href: posts.cuda, kind: 'ARTICLE' },
      { label: 'RAG 文章', href: posts.rag, kind: 'ARTICLE' },
    ],
    metrics: [
      { label: 'CUDA 合成实测', value: '69.80×', note: 'RTX 3070，单线程 CPU vs 融合 kernel' },
      { label: 'RAG 重排增益', value: '+0.070', note: 'Recall@5，95% CI [0.035, 0.110]' },
      { label: 'vLLM serving', value: '待跑', note: 'harness 与 mock 测试已就绪' },
    ],
    notes: [
      '生产参考来自公司环境且不可公开复现：CUDA 15min→2min（7.5×）、TensorRT 8.5→4.2ms、RAG Recall@5 0.72→0.86。',
      '公开实测是另一套合成负载：RTX 3070 上 CUDA 69.80×、TensorRT 1.0014×、RAG Recall@5 0.885→0.955（+0.070）。不要把两套数字混写。',
      'TensorRT 的极小 MLP 被 kernel launch 开销主导；这个结果能证明测量流程，不能证明大模型加速。',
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
      'militai-gateway 是 MilitAI 的第二阶段组件：为多个 AI 工具提供统一的注册、鉴权、调用记录、限流与代理入口。v0.4.0 已实现工具注册表、MySQL 调用记录、Redis / 内存固定窗口限流、/api/tools/{id}/invoke 代理转发、超时重试与上游错误映射、带工具/操作白名单的 API Key 与 HS256 JWT 鉴权，以及 Prometheus 指标和预置 Grafana 看板（HTTP 请求速率与 p95 延迟、限流拒绝、工具调用结果、JVM 堆），共有 20 个测试；MilitAI 前端可通过 VITE_GATEWAY_URL 按需开启网关模式，默认仍完全静态。',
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
      { label: '当前版本', value: 'v0.2.0', note: 'API、持久化、限流与代理可用' },
      { label: '集成测试', value: '11 tests', note: 'MockMvc · H2 · MockWebServer' },
      { label: '限流窗口', value: '60 req / 60s', note: '按 caller 或客户端 IP' },
    ],
    notes: [
      '已实现：GET /api/tools、POST /api/calls、GET /api/calls/stats、POST /api/tools/{id}/invoke，以及 MySQL 持久化、Redis / 内存限流、超时重试与错误映射。',
      '未实现：API Key / JWT 鉴权、Prometheus 指标与 K8s manifests；代理默认关闭前端开关，不改变纯静态行为。',
      'caller 是客户端自报字段，不能作为安全边界；Redis 限流故障时当前降级为放行。',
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
      { title: '鉴权', detail: 'API Key / JWT 与 caller 身份绑定', status: 'pending' },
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
      'Qwen2.5-0.5B-Instruct 的 QLoRA 训练与评测实验：配置、数据、answer-only loss、EM / Token F1 与 RTX 3070 Runbook 已就绪。',
    description:
      'finetune-lab 是一个小而真实的 LoRA / QLoRA 实验项目：在消费级 GPU 上完成从配置、数据格式化、4-bit 训练到适配器评测的闭环。代码和 5 个 CPU 测试已经就绪，真实 GPU 训练结果仍待 RTX 3070 运行后提交。',
    stack: ['PyTorch', 'PEFT', 'Transformers', 'bitsandbytes', 'QLoRA', 'pytest'],
    status: 'research',
    statusLabel: 'EXPERIMENT',
    statusNote: '训练与评测代码就绪；真实 GPU 结果待跑，不预填指标。',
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
      { label: 'CPU 测试', value: '5 tests', note: '配置、数据、指标、CLI 与打分' },
      { label: 'GPU 结果', value: '待跑', note: '拒绝预填任何训练指标' },
    ],
    notes: [
      '默认模型 Qwen2.5-0.5B-Instruct，max_seq_len=512；仅对 answer 计算 loss。',
      '16 条合成指令数据只验证训练链路，不能推断模型能力。',
      '真实 GPU 训练与评测结果尚未提交；目前能做的是配置检查、数据验证、dry-run、CPU 测试与打分。',
    ],
    accent: '#f472b6',
    accent2: '#a855f7',
    commandTitle: 'plan and train',
    command: 'finetune-lab plan\npython -m finetune_lab.train_qlora --config configs/qlora_qwen05b.json',
    steps: [
      { title: '配置', detail: 'QLoRA 超参数校验与 JSON 加载', status: 'done' },
      { title: '数据', detail: '合成指令数据、chat 模板、确定性切分', status: 'done' },
      { title: '训练', detail: '4-bit NF4 + LoRA + answer-only loss', status: 'done' },
      { title: '评测', detail: 'Exact Match / Token F1 与生成脚本', status: 'done' },
      { title: 'GPU 结果', detail: 'RTX 3070 训练与评测结果待提交', status: 'pending' },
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
