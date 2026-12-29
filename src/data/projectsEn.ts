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
      'An evaluable, citation-first Chinese RAG toolkit v0.6.0: heading-aware chunking, ablatable BM25 / vectors / RRF / lexical rerank, optional BGE, FAISS and Milvus, plus PDF citations with page numbers and bboxes.',
    description:
      'docrag turns retrieval quality into an ablation experiment: heading-aware chunking, BM25 and TF-IDF hashed vectors, RRF fusion, lexical reranking, cited answers, and Recall@K / MRR on shared qrels. v0.6.0 adds an optional Milvus vector index, JSON persistence, and optional PyMuPDF layout parsing that emits heading paths, Markdown / JSON tables, separate figure and table chunks, and citations with page, bbox, block type and caption. PDF parsing is a heuristic baseline without OCR.',
    statusNote: 'Live in-browser retrieval and evaluation; the corpus is 8 synthetic investment-research documents.',
    resources: [
      { label: 'Implementation notes', href: 'https://herbaria.blog/posts/400-docrag-rag-evaluation/', kind: 'ARTICLE' },
      { label: 'Corpus and qrels', href: 'https://github.com/Herbariaa/docrag/tree/main/data', kind: 'DATA' },
      { label: 'Repository README', href: 'https://github.com/Herbariaa/docrag#readme', kind: 'DOCS' },
    ],
    metrics: [
      { label: 'Corpus', value: '8 docs / 40 chunks', note: 'Heading-aware chunks with heading paths preserved' },
      { label: 'Hard-set R@3', value: '0.8333 → 0.9167', note: 'hybrid → hybrid + lexical rerank' },
      { label: 'Automated tests', value: '54 tests', note: 'Passing · 1 FAISS test skipped when not installed' },
    ],
    notes: [
      'The hard set has only 12 queries and reranking adds one extra hit. Treat the gap as directional, not statistically significant.',
      'Reranking raises mean retrieval latency from 0.080ms to 1.288ms; lexical reranking stays the default while BGE cross-encoder is an optional A/B.',
      'BGE, FAISS, Milvus and PDF layout parsing are optional dependencies. The Milvus adapter is unit-tested with a fake client only; no recall or latency numbers from a real Milvus service are published.',
      'PDF parsing has no OCR or multi-column reflow, and tables must be bordered grids. Scanned PDFs need OCR first. BM25 + hashed vectors still run without a GPU or an API key.',
    ],
  },
  'invest-opt-engine': {
    categoryZh: 'OPTIMIZATION',
    tagline: 'Write the business goal as an objective, then ship that objective as a service.',
    summary:
      'A constrained mean-variance optimizer v0.3.0: budget and box constraints use FISTA with Python/C++ parity, sector and turnover caps use OSQP, plus covariance shrinkage, a risk-aversion frontier and a vectorized walk-forward backtest.',
    description:
      'invest-opt-engine connects the whole algorithm-engineering chain. With only budget and box constraints, the smooth objective uses FISTA with adaptive restart, and a Python reference is cross-checked against a C++17 core through ctypes. Sector exposure ceilings and a total L1 turnover cap route through an OSQP backend. v0.3.0 adds covariance shrinkage, a risk-aversion frontier scan, constraint-aware backtesting and constrained FastAPI endpoints.',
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
      { label: 'Automated tests', value: '51 tests', note: 'OSQP constraints, API, backtest and native parity' },
      { label: 'Example speedup', value: '6.31×', note: 'Python 1.116ms → C++ 0.177ms, median on M4 Pro' },
      { label: 'KKT residual', value: '< 1e-9', note: 'Random-scale FISTA parity and convergence certificate' },
    ],
    notes: [
      'Budget and box constraints use the FISTA Python / C++ path; sector exposure ceilings and a total L1 turnover cap use OSQP, and the native backend rejects general linear constraints. Sector floors, per-asset turnover caps and multi-period costs are not implemented.',
      'Across 60 random-scale FISTA parity problems the weights differ by at most 2.22e-16. The 6.31× median is from 300 solves of the 8-asset example on one M4 Pro machine, including validation and eigenvalue estimation; it is not universal.',
      'The backtest uses a simplified linear cost model: no market impact, slippage, lot sizing or tax. Synthetic data is not investment advice.',
    ],
  },
  'agent-guard': {
    categoryZh: 'AGENT RUNTIME',
    tagline: 'Give every Agent tool call an auditable boundary.',
    summary:
      'Runtime guardrails for tool-calling agents v0.3.0: risk tiers, fail-closed approval, budgets, async hard timeouts, idempotent retries and redacted JSONL traces.',
    description:
      'agent-guard enforces permissions, budgets and approvals in code instead of prompting the model to behave. Every tool call goes through the registry, policy, argument validation, approval and budget before execution; every attempt lands in a redacted audit trace. v0.3.0 adds per-tool hard timeouts to the sync and async runtimes and lets tools that explicitly opt into retries with an idempotency key deduplicate across attempts. A LangGraph interrupt approval example ships with the repo.',
    statusNote: 'Deterministic offline replay; company and evidence are fictional.',
    resources: [
      { label: 'Design notes', href: 'https://herbaria.blog/posts/402-agent-guard-tool-calling/', kind: 'ARTICLE' },
      {
        label: 'Due-diligence demo script',
        href: 'https://github.com/Herbariaa/agent-guard/blob/main/examples/due_diligence_demo.py',
        kind: 'CODE',
      },
      {
        label: 'LangGraph approval example',
        href: 'https://github.com/Herbariaa/agent-guard/blob/main/examples/langgraph_approval_demo.py',
        kind: 'CODE',
      },
      { label: 'Repository README', href: 'https://github.com/Herbariaa/agent-guard#readme', kind: 'DOCS' },
    ],
    metrics: [
      { label: 'Automated tests', value: '74 tests', note: '17 skipped when LangGraph is not installed' },
      { label: 'Replay events', value: '30 / 32', note: 'Trace length on denial / approval' },
      { label: 'Approval semantics', value: 'fail-closed', note: 'Missing handler, rejection or error → denied' },
    ],
    notes: [
      'A missing, rejecting or throwing approver always means denial; the approver only sees redacted arguments.',
      'Write tools are never retried automatically. Only tools explicitly marked retryable=True with an idempotency key retry: same-key / same-argument calls replay the cached result without a second approval, same-key / different-argument calls raise a conflict, and every real attempt counts against the budget.',
      'The default store is the in-process InMemoryIdempotencyStore with TTL and max-entry eviction; multi-instance deployments need shared storage. Persistent approval queues, cross-process budgets and real-LLM end-to-end evals are not implemented.',
    ],
  },
  'ai-prod-bench': {
    categoryZh: 'PERFORMANCE',
    tagline: 'Cannot publish production numbers? Publish the method.',
    summary:
      'Reproducible synthetic benchmarks for CUDA backtesting, TensorRT FP16, Chinese RAG reranking and vLLM serving; RTX 3070 / 4090 results are checked in and production references stay separate.',
    description:
      'ai-prod-bench breaks production AI metrics into reproducible synthetic benchmarks: a fused CUDA kernel against a single-thread C++ CPU reference, TensorRT FP16 MLP latency and AUC regression, Chinese RAG with paired evaluation and confidence intervals, and an OpenAI-compatible TTFT / TPOT / throughput harness. RTX 3070 vLLM serving and an RTX 4090 CUDA / TensorRT rerun are checked in. It does not claim to reproduce production numbers; it reproduces the method.',
    statusNote: 'Synthetic RTX 3070 / 4090 CUDA, TensorRT and RAG results plus RTX 3070 vLLM serving are checked in; none is a production SLA.',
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
      {
        label: 'vLLM results JSON',
        href: 'https://raw.githubusercontent.com/Herbariaa/ai-prod-bench/master/results/serving_results.json',
        kind: 'DATA',
      },
      {
        label: 'RTX 4090 rerun results',
        href: 'https://github.com/Herbariaa/ai-prod-bench/tree/master/results',
        kind: 'DATA',
      },
      { label: 'Methodology', href: 'https://github.com/Herbariaa/ai-prod-bench/blob/master/docs/methodology.md', kind: 'DOCS' },
      { label: 'CUDA article', href: 'https://herbaria.blog/posts/403-cuda-backtest-benchmark/', kind: 'ARTICLE' },
      { label: 'RAG article', href: 'https://herbaria.blog/posts/405-rag-recall-evaluation/', kind: 'ARTICLE' },
    ],
    metrics: [
      { label: 'CUDA synthetic', value: '69.80× / 190.77×', note: 'RTX 3070 / RTX 4090 · single-thread CPU vs fused kernel' },
      { label: 'vLLM serving measured', value: '1,882.3 tok/s', note: 'RTX 3070 · concurrency 8 · TTFT p50 25.60ms' },
      { label: 'RAG rerank gain', value: '+0.070', note: 'Recall@5, 95% CI [0.035, 0.110]' },
    ],
    notes: [
      'Production references come from a company environment and cannot be publicly reproduced: CUDA 15min→2min (7.5×), TensorRT 8.5→4.2ms, RAG Recall@5 0.72→0.86.',
      'The public measurements use a different synthetic workload: RTX 3070 CUDA 69.80×, TensorRT 1.0014×, RAG Recall@5 0.885→0.955 (+0.070), and vLLM output throughput 265.8→1,882.3 tok/s from concurrency 1→8. On RTX 4090, CUDA is 190.77× (CPU 655.61ms→3.4367ms), TensorRT FP16 p50 is 0.022656ms and AUC moves 0.890902→0.890907. Never mix the two sets.',
      'TensorRT’s tiny MLP is dominated by kernel-launch overhead; this result validates the measurement pipeline, not large-model speedups.',
      'The vLLM run serves Qwen2.5-0.5B-Instruct with synthetic requests on one RTX 3070. It does not represent a production model, online SLA or H100 performance.',
    ],
  },
  'militai-gateway': {
    categoryZh: 'PLATFORM',
    tagline: 'Many tools, one governed entry point.',
    summary:
      'Spring Boot 3.3 gateway v0.4.0: tool registry, call records, Redis / in-memory rate limiting, tool proxying with timeouts, retries and upstream error mapping, API key / JWT auth, plus Prometheus metrics and a Grafana dashboard.',
    description:
      'militai-gateway is the governed entry point for multiple AI tools: register tools, authenticate callers, record calls, rate-limit traffic and proxy requests in one place. v0.4.0 ships a tool registry, MySQL call records, Redis / in-memory fixed-window rate limiting, POST /api/tools/{id}/invoke forwarding with timeout / retry / upstream error mapping, API key plus HS256 JWT auth with per-key tool and operation whitelists, and Prometheus metrics with a provisioned Grafana dashboard (HTTP request rate and p95 latency, rate-limit rejections, tool outcomes, JVM heap), backed by 20 tests. The MilitAI frontend can opt in via VITE_GATEWAY_URL; the default site stays fully static.',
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
      { label: 'Current version', value: 'v0.4.0', note: 'Proxy, auth and observability shipped' },
      { label: 'Integration tests', value: '20 tests', note: 'MockMvc · H2 · MockWebServer' },
      { label: 'Rate window', value: '60 req / 60s', note: 'Authenticated principal when auth is on; caller / IP fallback otherwise' },
    ],
    notes: [
      'Implemented: tool registry and proxy, MySQL call records, Redis / in-memory rate limiting, API key / HS256 JWT whitelist auth, and Prometheus metrics with a provisioned Grafana dashboard, covered by 20 tests.',
      'Not implemented: Kubernetes manifests, alerting rules, key rotation / revocation, OIDC / JWKS and per-user RBAC. The frontend gateway switch defaults off, and the public static site does not route through the gateway.',
      'With auth enabled, rate limits and call records key on the authenticated principal. Only with AUTH_ENABLED=false does it fall back to self-reported caller / X-Caller / IP, which is not a security boundary. Redis rate-limit failures still fall back to allow and need alerting and a stricter production policy.',
    ],
    commandTitle: 'run the gateway locally',
    steps: [
      { title: 'Tool registry', detail: 'Any2MD / docrag / invest-opt-engine / agent-guard', status: 'done' },
      { title: 'Call records', detail: 'JPA + MySQL, latest 50 calls and aggregate stats', status: 'done' },
      { title: 'Rate limiting', detail: 'Redis and in-memory fixed-window implementations', status: 'done' },
      { title: 'Tool proxy', detail: '/api/tools/{id}/invoke with timeouts, retries and status records', status: 'done' },
      { title: 'Authentication', detail: 'API key / HS256 JWT, tool whitelists and principal-based limits', status: 'done' },
      { title: 'Observability', detail: 'Prometheus metrics and Grafana dashboard', status: 'done' },
      { title: 'Deployment', detail: 'Kubernetes manifests and alerting rules not implemented', status: 'pending' },
    ],
  },
  'finetune-lab': {
    categoryZh: 'MODEL LAB',
    tagline: 'Small-model fine-tuning: make the training loop reproducible first.',
    summary:
      'A QLoRA lab for Qwen2.5-0.5B-Instruct v0.2.0: public-data adapters, contamination checks, EM / Token F1, optional BERTScore / LLM-as-judge and a completed RTX 4090 smoke run.',
    description:
      'finetune-lab is a small, real LoRA / QLoRA lab: a loop from config and data formatting through 4-bit training to adapter evaluation. v0.2.0 adds local Alpaca / Dolly adapters, exact-overlap and character n-gram Jaccard contamination checks, optional BERTScore and an LLM-judge interface, and a real training plus generation-evaluation smoke run on 16 synthetic examples on an AutoDL RTX 4090 24GB. That is not an RTX 3070 reproduction.',
    statusNote: 'v0.2.0: 32 tests and a real AutoDL RTX 4090 training / generation-eval smoke are checked in; RTX 3070 remains pending and is not replaced by the 4090 result.',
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
      { label: 'Automated tests', value: '32 tests', note: '31 pass · 1 real BERTScore integration test skipped by default' },
      { label: 'RTX 4090 real smoke', value: 'Completed', note: 'AutoDL 24GB · QLoRA + generation eval · not a 3070 result' },
    ],
    notes: [
      'Default model: Qwen2.5-0.5B-Instruct, max_seq_len=512; loss is computed on answers only.',
      'The 16 synthetic instructions only validate the training loop; the 4090 smoke eval scores say nothing about model capability. No real-weight BERTScore score is committed, and LLM-judge is validated only with fakes / mocks.',
      'RTX 3070 training and evaluation remain open in Issue #1. Public Alpaca / Dolly adapters read local files only; raw datasets are not bundled.',
    ],
    commandTitle: 'plan and train',
    steps: [
      { title: 'Config', detail: 'QLoRA hyperparameter validation and JSON loading', status: 'done' },
      { title: 'Data and checks', detail: 'Public adapters, contamination checks and deterministic splits', status: 'done' },
      { title: 'Training', detail: '4-bit NF4 + LoRA + answer-only loss, code and CPU tests', status: 'done' },
      { title: 'Evaluation', detail: 'EM / Token F1, optional BERTScore / LLM-judge interfaces', status: 'done' },
      { title: 'RTX 4090 real smoke', detail: 'AutoDL 24GB · real QLoRA training and generation eval', status: 'done' },
      { title: 'RTX 3070 reproduction', detail: 'Issue #1 remains open; the 4090 result is not a substitute', status: 'pending' },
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
