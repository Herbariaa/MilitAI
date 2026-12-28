import type { Project } from './projects';

/**
 * English copy for the project matrix. The Chinese source of truth lives in
 * projects.ts; facts, links, metrics and statuses stay structurally identical.
 */
export const projectsEn: Record<string, Partial<Project>> = {
  any2md: {
    categoryZh: 'DOCUMENT AI',
    tagline: 'Turn any document into searchable Markdown.',
    summary:
      'Browser-native DOCX / PDF / image conversion. The last mile before RAG — with audio and video handled by the local installer.',
    description:
      'Any2MD (formerly Word2MD) converts documents into Markdown. In the browser, DOCX headings, tables and paragraphs are mapped to Markdown, PDF text layers are extracted, and images are OCRed locally; files never leave your device. The full Python project adds layout parsing, Whisper audio transcription and video frame extraction, and ships as a local installer.',
    statusNote: 'Online conversion runs in your browser; use the local installer for audio and video.',
    resources: [
      { label: 'Local installer', href: 'https://github.com/Herbariaa/any2md/releases/latest', kind: 'DOWNLOAD' },
      {
        label: 'Local install guide',
        href: 'https://github.com/Herbariaa/any2md/blob/main/LOCAL_INSTALL.md',
        kind: 'RUNBOOK',
      },
      { label: 'Implementation notes', href: 'https://herbaria.blog/posts/407-any2md-multimodal-conversion/', kind: 'ARTICLE' },
    ],
    metrics: [
      { label: 'Online processing', value: 'In browser', note: 'Files stay on device; nothing is uploaded' },
      { label: 'Online formats', value: 'DOCX · PDF · Images', note: 'Image OCR loads a model on first use' },
      { label: 'Local media', value: 'Audio · Video', note: 'faster-whisper + ffmpeg' },
    ],
    notes: [
      'The live demo is a browser implementation: DOCX / PDF / images are processed locally with no external conversion service.',
      'Online PDF handling extracts the text layer; scanned PDFs are routed to the local Any2MD RapidOCR pipeline.',
      'Audio and video are not processed online. Download the local installer from Releases.',
    ],
  },
  docrag: {
    categoryZh: 'RETRIEVAL',
    tagline: 'Turn “it feels better” into a measurable Recall.',
    summary:
      'An evaluable, citation-first Chinese RAG toolkit. Chunking, BM25, vectors, RRF, reranking and cited answers can each be toggled and ablated.',
    description:
      'docrag turns retrieval quality into an ablation experiment: heading-aware chunking, BM25 and TF-IDF hashed vectors, RRF fusion, lexical reranking, cited answers, and Recall@K / MRR on shared qrels. With an LLM, it generates answers with [n] citations; without one, or if the call fails, it falls back to extractive answers that still keep citations.',
    statusNote: 'Live in-browser retrieval and evaluation; the corpus is 8 synthetic investment-research documents.',
    resources: [
      { label: 'Implementation notes', href: 'https://herbaria.blog/posts/400-docrag-rag-evaluation/', kind: 'ARTICLE' },
      { label: 'Corpus and qrels', href: 'https://github.com/Herbariaa/docrag/tree/main/data', kind: 'DATA' },
      { label: 'Repository README', href: 'https://github.com/Herbariaa/docrag#readme', kind: 'DOCS' },
    ],
    metrics: [
      { label: 'Corpus', value: '8 docs / 40 chunks', note: 'Heading-aware chunks with heading paths preserved' },
      { label: 'Hard-set R@3', value: '0.8333 → 0.9167', note: 'hybrid → hybrid + lexical rerank' },
      { label: 'Automated tests', value: '16 tests', note: 'CI passing · Python 3.12' },
    ],
    notes: [
      'The hard set has only 12 queries and reranking adds one extra hit. Treat the gap as directional, not statistically significant.',
      'Reranking raises mean retrieval latency from 0.080ms to 1.288ms; lexical reranking stays the default while BGE cross-encoder is an optional A/B.',
      'BGE + FAISS are optional dependencies; BM25 + hashed vectors run without a GPU or an API key.',
    ],
  },
  'invest-opt-engine': {
    categoryZh: 'OPTIMIZATION',
    tagline: 'Write the business goal as an objective, then ship that objective as a service.',
    summary:
      'A constrained mean-variance portfolio optimizer. Exact projection, FISTA with adaptive restart, Python/C++ parity checks, and a reproducible walk-forward backtest.',
    description:
      'invest-opt-engine connects the whole algorithm-engineering chain: box constraints are handled by exact projection, the smooth objective is solved with FISTA and adaptive restart, a Python reference and a C++17 core are cross-checked through ctypes, and FastAPI exposes the service. It does not depend on a general QP solver and does not pretend to be one.',
    statusNote: 'Live in-browser optimization; the 8-asset example is synthetic data with a fixed seed.',
    resources: [
      { label: 'Design notes', href: 'https://herbaria.blog/posts/401-invest-opt-engine-python-cpp/', kind: 'ARTICLE' },
      {
        label: 'Solver benchmark JSON',
        href: 'https://raw.githubusercontent.com/Herbariaa/invest-opt-engine/main/results/qp_solver_benchmark.json',
        kind: 'DATA',
      },
      { label: 'Repository README', href: 'https://github.com/Herbariaa/invest-opt-engine#readme', kind: 'DOCS' },
    ],
    metrics: [
      { label: 'Automated tests', value: '23 tests', note: 'API, backtest and native-backend parity' },
      { label: 'Example speedup', value: '6.41×', note: 'Python 1.310ms → C++ 0.204ms, M4 Pro' },
      { label: 'KKT residual', value: '< 1e-9', note: 'Random-scale parity and convergence certificate' },
    ],
    notes: [
      'Only budget and box constraints are supported; sector exposure, factor neutrality and turnover caps are out of scope.',
      'Across 60 random-scale problems the two backends differ by at most 2.22e-16 in weights. The 6.41× gap applies only to the 8-asset example, not universally.',
      'The backtest is simplified: linear turnover cost, no market impact, slippage, lot sizing or tax. Synthetic data is not investment advice.',
    ],
  },
  'agent-guard': {
    categoryZh: 'AGENT RUNTIME',
    tagline: 'Give every Agent tool call an auditable boundary.',
    summary:
      'A runtime guardrail for tool-calling agents: risk tiers, fail-closed human approval, budgets, transient-only retries and redacted JSONL traces.',
    description:
      'agent-guard enforces permissions, budgets and approvals in code instead of prompting the model to behave. Every tool call goes through the registry, policy, argument validation, approval and budget before execution; every attempt lands in a redacted audit trace. Write tools are never retried automatically, and a missing, rejecting or failing approver means denial.',
    statusNote: 'Deterministic offline replay; company and evidence are fictional.',
    resources: [
      { label: 'Design notes', href: 'https://herbaria.blog/posts/402-agent-guard-tool-calling/', kind: 'ARTICLE' },
      {
        label: 'Due-diligence demo script',
        href: 'https://github.com/Herbariaa/agent-guard/blob/main/examples/due_diligence_demo.py',
        kind: 'CODE',
      },
      { label: 'Repository README', href: 'https://github.com/Herbariaa/agent-guard#readme', kind: 'DOCS' },
    ],
    metrics: [
      { label: 'Automated tests', value: '27 tests', note: 'Approval, budgets, retries and audit traces' },
      { label: 'Replay events', value: '30 / 32', note: 'Trace length on denial / approval' },
      { label: 'Approval semantics', value: 'fail-closed', note: 'Missing handler, rejection or error → denied' },
    ],
    notes: [
      'A missing, rejecting or throwing approver always means denial; the approver only sees redacted arguments.',
      'Write tools are never retried automatically; only transient errors on retryable tools retry, and every attempt counts against the budget.',
      'Async runtime, cross-process budgets, idempotency keys, approval queues and real-LLM end-to-end evals are not implemented yet.',
    ],
  },
  'ai-prod-bench': {
    categoryZh: 'PERFORMANCE',
    tagline: 'Cannot publish production numbers? Publish the method.',
    summary:
      'Reproducible synthetic benchmarks for CUDA backtesting, TensorRT FP16, Chinese RAG reranking and vLLM serving; production references and public measurements stay separate.',
    description:
      'ai-prod-bench breaks three production AI metrics into reproducible synthetic benchmarks: a fused CUDA kernel against a C++ CPU reference, TensorRT FP16 MLP latency and AUC regression, Chinese RAG with paired evaluation and confidence intervals, and an OpenAI-compatible TTFT / TPOT / throughput harness. It does not claim to reproduce production numbers; it reproduces the method.',
    statusNote: 'Public synthetic measurements are checked in; RTX 3070 results for vLLM serving are still pending.',
    resources: [
      {
        label: 'CUDA results JSON',
        href: 'https://raw.githubusercontent.com/Herbariaa/ai-prod-bench/master/results/cuda_results.json',
        kind: 'DATA',
      },
      {
        label: 'RAG results JSON',
        href: 'https://raw.githubusercontent.com/Herbariaa/ai-prod-bench/master/results/rag_results.json',
        kind: 'DATA',
      },
      {
        label: 'TensorRT results JSON',
        href: 'https://raw.githubusercontent.com/Herbariaa/ai-prod-bench/master/results/tensorrt_results.json',
        kind: 'DATA',
      },
      { label: 'Methodology', href: 'https://github.com/Herbariaa/ai-prod-bench/blob/master/docs/methodology.md', kind: 'DOCS' },
      { label: 'CUDA article', href: 'https://herbaria.blog/posts/403-cuda-backtest-benchmark/', kind: 'ARTICLE' },
      { label: 'RAG article', href: 'https://herbaria.blog/posts/405-rag-recall-evaluation/', kind: 'ARTICLE' },
    ],
    metrics: [
      { label: 'CUDA synthetic', value: '69.80×', note: 'RTX 3070, single-thread CPU vs fused kernel' },
      { label: 'RAG rerank gain', value: '+0.070', note: 'Recall@5, 95% CI [0.035, 0.110]' },
      { label: 'vLLM serving', value: 'Pending', note: 'Harness and mock tests are ready' },
    ],
    notes: [
      'Production references come from a company environment and cannot be publicly reproduced: CUDA 15min→2min (7.5×), TensorRT 8.5→4.2ms, RAG Recall@5 0.72→0.86.',
      'The public measurements use a different synthetic workload: RTX 3070 CUDA 69.80×, TensorRT 1.0014×, RAG Recall@5 0.885→0.955 (+0.070). Never mix the two sets of numbers.',
      'TensorRT’s tiny MLP is dominated by kernel-launch overhead; this result validates the measurement pipeline, not large-model speedups.',
    ],
  },
  'militai-gateway': {
    categoryZh: 'PLATFORM',
    tagline: 'Many tools, one governed entry point.',
    summary:
      'Spring Boot 3.3 gateway v0.4.0: tool registry, call records, Redis / in-memory rate limiting, tool proxying with timeouts, retries and upstream error mapping, API key / JWT auth, plus Prometheus metrics and a Grafana dashboard.',
    description:
      'militai-gateway is the Phase 2 component of MilitAI: one place to register tools, authenticate callers, record calls, rate-limit traffic and proxy requests. v0.4.0 ships a tool registry, MySQL call records, Redis / in-memory fixed-window rate limiting, POST /api/tools/{id}/invoke forwarding with timeout / retry / upstream error mapping, API key plus HS256 JWT auth with per-key tool and operation whitelists, and Prometheus metrics with a provisioned Grafana dashboard (HTTP request rate and p95 latency, rate-limit rejections, tool outcomes, JVM heap), backed by 20 tests. The MilitAI frontend can opt in via VITE_GATEWAY_URL; the default site stays fully static.',
    statusNote: 'v0.4.0 auth, proxy forwarding and Prometheus / Grafana observability are ready; Kubernetes manifests and alerting rules are not implemented, and the default site does not route through the gateway.',
    resources: [
      {
        label: 'docker-compose.yml',
        href: 'https://raw.githubusercontent.com/Herbariaa/militai-gateway/main/docker-compose.yml',
        kind: 'DOWNLOAD',
      },
      { label: 'Repository README', href: 'https://github.com/Herbariaa/militai-gateway#readme', kind: 'DOCS' },
      { label: 'Progress notes', href: 'https://herbaria.blog/posts/408-vllm-qlora-gateway-progress/', kind: 'ARTICLE' },
    ],
    metrics: [
      { label: 'Current version', value: 'v0.2.0', note: 'API, persistence, rate limiting and proxy work' },
      { label: 'Integration tests', value: '11 tests', note: 'MockMvc · H2 · MockWebServer' },
      { label: 'Rate window', value: '60 req / 60s', note: 'Keyed by caller or client IP' },
    ],
    notes: [
      'Implemented: GET /api/tools, POST /api/calls, GET /api/calls/stats, POST /api/tools/{id}/invoke, MySQL persistence, Redis / in-memory rate limiting, timeout / retry handling and upstream error mapping.',
      'Not implemented: API-key / JWT auth, Prometheus metrics and Kubernetes manifests. The frontend switch defaults off, so the static site is unaffected.',
      'caller is self-reported and not a security boundary; Redis rate-limiting failures currently fall back to allow.',
    ],
    commandTitle: 'run the gateway locally',
    steps: [
      { title: 'Tool registry', detail: 'Any2MD / docrag / invest-opt-engine / agent-guard', status: 'done' },
      { title: 'Call records', detail: 'JPA + MySQL, latest 50 calls and aggregate stats', status: 'done' },
      { title: 'Rate limiting', detail: 'Redis and in-memory fixed-window implementations', status: 'done' },
      { title: 'Tool proxy', detail: '/api/tools/{id}/invoke with timeouts, retries and status records', status: 'done' },
      { title: 'Authentication', detail: 'API key / JWT bound to caller identity', status: 'pending' },
    ],
  },
  'finetune-lab': {
    categoryZh: 'MODEL LAB',
    tagline: 'Small-model fine-tuning: make the training loop reproducible first.',
    summary:
      'A QLoRA lab for Qwen2.5-0.5B-Instruct: configs, data, answer-only loss, EM / Token F1 and an RTX 3070 runbook are ready.',
    description:
      'finetune-lab is a small, real LoRA / QLoRA lab: a consumer-GPU loop from config and data formatting through 4-bit training to adapter evaluation. Code and 5 CPU tests are ready; the real GPU run on an RTX 3070 is still pending.',
    statusNote: 'Training and eval code is ready; real GPU results are pending and are never pre-filled.',
    resources: [
      {
        label: 'RTX 3070 runbook',
        href: 'https://raw.githubusercontent.com/Herbariaa/finetune-lab/main/docs/RTX3070_QLORA_RUNBOOK.md',
        kind: 'RUNBOOK',
      },
      {
        label: 'QLoRA config',
        href: 'https://raw.githubusercontent.com/Herbariaa/finetune-lab/main/configs/qlora_qwen05b.json',
        kind: 'DOWNLOAD',
      },
      { label: 'Repository README', href: 'https://github.com/Herbariaa/finetune-lab#readme', kind: 'DOCS' },
      { label: 'Progress notes', href: 'https://herbaria.blog/posts/408-vllm-qlora-gateway-progress/', kind: 'ARTICLE' },
    ],
    metrics: [
      { label: 'Default method', value: '4-bit NF4', note: 'QLoRA · r=8 · alpha=16' },
      { label: 'CPU tests', value: '5 tests', note: 'Config, data, metrics, CLI and scoring' },
      { label: 'GPU results', value: 'Pending', note: 'No training metrics are pre-filled' },
    ],
    notes: [
      'Default model: Qwen2.5-0.5B-Instruct, max_seq_len=512; loss is computed on answers only.',
      'The 16 synthetic instructions only validate the training loop and say nothing about model capability.',
      'Real GPU training and evaluation results have not been committed yet. Available now: config checks, data validation, dry-run, CPU tests and scoring.',
    ],
    commandTitle: 'plan and train',
    steps: [
      { title: 'Config', detail: 'QLoRA hyperparameter validation and JSON loading', status: 'done' },
      { title: 'Data', detail: 'Synthetic instructions, chat template and deterministic split', status: 'done' },
      { title: 'Training', detail: '4-bit NF4 + LoRA + answer-only loss', status: 'done' },
      { title: 'Evaluation', detail: 'Exact Match / Token F1 and generation script', status: 'done' },
      { title: 'GPU results', detail: 'RTX 3070 training and evaluation still pending', status: 'pending' },
    ],
  },
  'herbariaa-blog': {
    categoryZh: 'WRITING',
    tagline: 'Write the process down so conclusions can be questioned.',
    summary:
      '74 technical essays across LLM applications, inference acceleration, backend storage and project retrospectives. Deep dives 400–408 are the second entry point to every engineering trade-off.',
    description:
      "Herbaria's Blog is Chenglin Du’s long-running technical writing space, built with Astro 7 + Firefly + Pagefind and deployed on Cloudflare Workers. It pairs project retrospectives with engineering notes: tested conclusions sit next to hypotheses that are still open.",
    statusNote: 'Synced with Obsidian; only selected essays live here. Read all 74 on herbaria.blog.',
    resources: [
      { label: 'Open the blog', href: 'https://herbaria.blog/', kind: 'SITE' },
      { label: 'Project retrospectives 400–408', href: 'https://herbaria.blog/categories/', kind: 'INDEX' },
      { label: 'Blog repository', href: 'https://github.com/Herbariaa/Herbariaa_blog', kind: 'REPO' },
    ],
    metrics: [
      { label: 'Published essays', value: '74 posts', note: 'Retrospectives, LLM, inference and more' },
      { label: 'Topics', value: '8 categories', note: 'From mathematical optimization to engineering basics' },
      { label: 'Stack', value: 'Astro 7', note: 'Pagefind search · Cloudflare Workers' },
    ],
    notes: [
      'The blog is a long-term knowledge base, not a news feed; retrospectives 400–408 map directly to open-source repositories.',
      'Some posts are study notes, others are reproducible experiments; each states its scope.',
      'Start with 403, 404 and 405 if you want the fastest audit trail.',
    ],
  },
};
