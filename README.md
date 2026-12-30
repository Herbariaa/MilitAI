# MilitAI | Militate against the odds

[![ci](https://github.com/Herbariaa/MilitAI/actions/workflows/ci.yml/badge.svg)](https://github.com/Herbariaa/MilitAI/actions/workflows/ci.yml)
![Vue 3](https://img.shields.io/badge/Vue-3-42b883)
![Vite](https://img.shields.io/badge/Vite-8-646cff)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)
![License](https://img.shields.io/badge/license-MIT-22c55e)

> 把 AI 做成能被运行、评测与复现的系统。

**MilitAI** 是 Herbariaa 的开源项目集合。这里放文档工具、优化引擎、Agent 运行时和推理基准：一个暗色项目矩阵、八个项目子页、四个浏览器内 Demo，以及一份把生产参考与公开合成基准分开写的性能记录。网站默认英文，右上角 `EN / 中` 可随时切换中文。

在线地址：**[www.militai.top](https://www.militai.top/)**

![MilitAI 首页预览](./docs/home-preview.png)

---

## 从这里开始

| 入口     | 链接                                                         | 你会看到                                 |
| -------- | ------------------------------------------------------------ | ---------------------------------------- |
| 项目矩阵 | [www.militai.top/projects](https://www.militai.top/projects) | 8 个项目的卡片索引与状态筛选             |
| 首页     | [www.militai.top](https://www.militai.top/)                  | 卡片滑动切换、能力链路、精选写作         |
| 关于我们 | [www.militai.top/about](https://www.militai.top/about)       | 发起人、维护状态、做项目的习惯与伙伴计划 |
| GitHub   | [github.com/Herbariaa](https://github.com/Herbariaa)         | 源码、issues、benchmark 原始数据         |

旧版 Hash 链接（如 `/#/tools/docrag`）仍会在浏览器中重定向到新路径；无需改收藏夹。

> **Brand**：网页 header/footer 使用由原 `icon-64x64.png` 重绘的 `Milit` 字标 SVG（保留青蓝→紫渐变，并把深灰的 `lit` 调整为适合深色背景的浅色）。Favicon 是同一字标的深色圆角方块版本。

---

## 项目矩阵

| #   | 项目                                                                    | 现场               | 状态         | 核心证据                                                                                      |
| --- | ----------------------------------------------------------------------- | ------------------ | ------------ | --------------------------------------------------------------------------------------------- |
| 01  | [Any2MD](https://www.militai.top/projects/any2md)                       | 浏览器内转换       | `LIVE DEMO`  | DOCX / PDF 文本层 / 图片 OCR；文件不上传                                                      |
| 02  | [docrag](https://www.militai.top/projects/docrag)                       | 实时检索与评测     | `LIVE DEMO`  | v0.6.0；54 tests；困难集 R@3 0.8333 → 0.9167；可选 Milvus 与 PDF 页码 / bbox 引用             |
| 03  | [invest-opt-engine](https://www.militai.top/projects/invest-opt-engine) | 实时优化与前沿图   | `LIVE DEMO`  | v0.3.0；51 tests；OSQP 行业 / 换手上限；Python → C++ 6.31×（8 资产示例）                      |
| 04  | [agent-guard](https://www.militai.top/projects/agent-guard)             | 审批与 trace 回放  | `LIVE DEMO`  | v0.3.0；74 tests；异步硬超时、幂等重试、fail-closed 审批与 LangGraph 示例                     |
| 05  | [ai-prod-bench](https://www.militai.top/projects/ai-prod-bench)         | Benchmark 控制台   | `BENCHMARK`  | RTX 3070 / 4090 合成实测；vLLM 并发 8 达 1,882.3 tok/s；RAG +0.070；生产参考与合成分列        |
| 06  | [militai-gateway](https://www.militai.top/projects/militai-gateway)     | Runbook 与构建状态 | `BUILDING`   | Spring Boot 3.3 / Java 17；v0.4.0；20 tests；代理、鉴权与 Prometheus / Grafana 可观测性已实现 |
| 07  | [finetune-lab](https://www.militai.top/projects/finetune-lab)           | Runbook 与实验状态 | `EXPERIMENT` | v0.2.0；32 tests；AutoDL RTX 4090 真实 smoke 已入库；RTX 3070（Issue #1）仍待跑               |
| 08  | [Herbaria's Blog](https://www.militai.top/projects/herbariaa-blog)      | 精选文章入口       | `LIVE SITE`  | 74 篇文章；项目复盘 400–408                                                                   |

### 口径边界

- **在线 Demo**：浏览器内运行，不上传文件；演示数据为合成或虚构内容。
- **生产参考**：来自公司项目，代码与数据不公开，不能在站点上复现；CUDA 15min→2min、TensorRT 8.5→4.2ms、RAG Recall@5 0.72→0.86 属于这一类。
- **公开合成基准**：ai-prod-bench 中的 RTX 3070 / 4090 与 M4 Pro 实测，使用与生产不同的合成负载；两套数字不合并、不互证，也不是生产 SLA。
- **in progress**：gallery 与 about 页面明确标注 `BUILDING` / `EXPERIMENT` / 待跑，不把 roadmap 写成已完成。

---

## 当前实现

```text
浏览器
  └─ Vue 3 + Vue Router 4 + Vite 8 + TypeScript 5.9 + Tailwind CSS 4
        ├─ /                       项目矩阵首页（卡片滑动、能力链路、写作）
        ├─ /projects               项目索引（按状态筛选）
        ├─ /projects/:slug         项目详情 + 在线 Demo / Runbook / 基准控制台
        ├─ /about                  关于我们、发起人与伙伴计划
        ├─ Any2MD  /projects/any2md
        │     └─ src/lib/convert.ts → mammoth + Turndown + pdf.js + Tesseract.js
        │        DOCX / PDF 文本层 / 图片 OCR 全部在浏览器内处理
        ├─ docrag  /projects/docrag
        │     └─ src/lib/rag.ts（BM25 / 特征哈希 / RRF / 重排 / 抽取式回答 / 评测）
        ├─ invest-opt-engine /projects/invest-opt-engine
        │     └─ src/lib/optimizer.ts（箱约束投影 / 幂迭代 / FISTA / 有效前沿）
        └─ agent-guard /projects/agent-guard
              └─ src/lib/agentDemo.ts（与 Python 示例对应的确定性回放）
```

- **没有后端、数据库或用户系统。** 当前主站是纯静态 SPA；所有在线交互在浏览器内完成。
- **Any2MD 不再依赖 Render。** 在线页面处理 DOCX、PDF 文本层与图片 OCR；音频 / 视频转写仍由独立 Python 项目与本地安装包提供。
- **首次图片 OCR** 会在浏览器内加载 Tesseract.js 的中英文模型（需联网下载模型）；文件本身不上传。
- **路由**使用 `createWebHistory()`；`public/_redirects` 为 Cloudflare Pages 提供 SPA fallback，`src/router.ts` 兼容旧 Hash 路径。
- **双语**：默认 `en`，`src/i18n/index.ts` 提供 `locale` / `tr(en, zh)` / `toggleLocale()`；语言偏好写入 `localStorage`，切换时同步 `<html lang>` 与页面标题。

### Any2MD 在线边界

| 能力            | 在线页面                              | 本地 Any2MD                        |
| --------------- | ------------------------------------- | ---------------------------------- |
| DOCX → Markdown | 支持（保留标题 / 列表 / 表格 / 链接） | 支持                               |
| PDF → Markdown  | 提取文本层；扫描页提示改用本地 OCR    | 文本层 + RapidOCR                  |
| 图片 OCR        | Tesseract.js（chi_sim + eng）         | RapidOCR                           |
| 音频 / 视频     | 不提供                                | faster-whisper + ffmpeg + 抽帧 OCR |
| 文件离开设备    | 不离开                                | 不离开                             |

---

## 本地开发

要求：Node.js 24（见 `.nvmrc`）与 pnpm 12.30.1。

```bash
pnpm install
pnpm dev              # http://127.0.0.1:5173

pnpm verify           # 核对浏览器端算法与 Python 参考结果
pnpm typecheck        # vue-tsc
pnpm lint             # ESLint
pnpm format           # Prettier write
pnpm format:check     # Prettier check
pnpm build            # 类型检查 + 生产构建（输出 dist/）
pnpm check            # verify + typecheck + lint + format:check + build
```

### 浏览器冒烟测试

`pnpm e2e` 需要本地浏览器与一个正在运行的 `dist/`：

```bash
pnpm build
pnpm preview --host 127.0.0.1 --port 4173
# 另开终端
pnpm e2e
```

它覆盖：新品牌标题与原字标、默认英文、EN/中切换、顶部无 Writing 入口、8 张卡片轮播与点击、旧 Hash 路由重定向、docrag 的检索与评测、invest-opt-engine 的预设与滑杆、agent-guard 的审批分支、Any2MD 的本地 DOCX 转换（并断言不请求 Render）、benchmark 标签切换、项目筛选与关于页。可用 `BASE_URL` / `BROWSER_PATH` 覆盖默认值。E2E 目前是本地可选检查，不在 CI 中运行。

### `pnpm verify`

`scripts/verify.ts` 保留跨语言数值契约：8 篇语料切分为 40 个 chunk；抽取式回答与重排行为；8 资产优化示例的权重、迭代和目标值；Agent 回放的事件序号。修改算法时必须先解释为什么改动契约，不能为了让测试通过而放宽期望。

### 数据生成

`src/data/*.json` 中的语料、查询与组合预设由 `scripts/generate_data.py` 从同级开源仓库生成；`src/data/projects.ts` 与 `src/data/posts.ts` 是手写的内容清单。不要手改生成的 JSON。

---

## 部署（Cloudflare Pages）

| 配置项            | 值                                        |
| ----------------- | ----------------------------------------- |
| Production branch | `main`                                    |
| Root directory    | 留空（仓库根目录）                        |
| Build command     | `pnpm verify && pnpm build`               |
| Output directory  | `dist`                                    |
| Environment       | `NODE_VERSION=24`、`PNPM_VERSION=12.30.1` |
| 自定义域名        | `www.militai.top`                         |

`dist/` 由构建生成、不提交到 Git。SPA 的深层链接由 `public/_redirects` 回退到 `index.html`。

### 可选：通过 militai-gateway 调用工具

站点默认保持纯静态：docrag 与投资组合 demo 的算法在浏览器内运行，不依赖后端。需要把这两个 JSON 调用切到网关时，在构建环境设置：

| 变量                   | 说明                                                                 |
| ---------------------- | -------------------------------------------------------------------- |
| `VITE_GATEWAY_URL`     | 例如 `https://gateway.example.com`（无末尾 `/`）；留空即关闭网关模式 |
| `VITE_GATEWAY_API_KEY` | 可选；网关开启鉴权时自动作为 `X-API-Key` 发送                        |

开启后，docrag demo 经 `POST {VITE_GATEWAY_URL}/api/tools/docrag/invoke` 调用上游 `/v1/qa`（`use_llm: false`），投资组合 demo 经 `POST {VITE_GATEWAY_URL}/api/tools/invest-opt-engine/invoke` 调用 `/v1/optimize`；请求头带 `X-Action`、本地生成的 `X-Caller`（网关关闭鉴权时的回退身份），配置了 `VITE_GATEWAY_API_KEY` 时还会带 `X-API-Key`。网关负责鉴权、记录调用、限流与错误映射。Any2MD 浏览器转换、agent-guard 回放与评测表仍留在本地。该开关在未配置时完全不发请求。

---

## 项目结构

```text
.
├── index.html                 # 新品牌 head、OG / SEO、noscript fallback
├── public/
│   ├── _redirects             # Cloudflare Pages SPA fallback
│   ├── samples/sample.docx    # Any2MD 示例文件
│   └── assets/brand/          # 原字标重绘 SVG、深色 favicon / OG 封面
├── src/
│   ├── App.vue                # 全局 header / footer / mobile nav
│   ├── router.ts              # history 路由 + 旧 hash 兼容
│   ├── style.css              # 暗色主题、卡片、轮播、终端与 tool-shell 适配
│   ├── i18n/index.ts          # 默认英文、中文切换、tr(en, zh) 与 localStorage
│   ├── data/
│   │   ├── projects.ts        # 8 个项目的事实、指标、资源与状态
│   │   ├── projectsEn.ts      # 项目英文文案 overlay
│   │   ├── localize.ts        # 项目 / 文章本地化选择器
│   │   ├── posts.ts           # 6 篇精选文章（中英）
│   │   ├── partners.ts        # 经本人确认的伙伴资料
│   │   └── *.json             # 生成的数据（不要手改）
│   ├── components/
│   │   ├── LanguageToggle.vue # EN / 中 切换按钮
│   │   ├── ProjectCarousel.vue
│   │   ├── ProjectCard.vue
│   │   ├── ProjectCover.vue
│   │   ├── BenchmarkPanel.vue
│   │   ├── RunbookPanel.vue
│   │   ├── BlogPanel.vue
│   │   └── DemoLoader.vue
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── ProjectsView.vue
│   │   ├── ProjectDetailView.vue
│   │   ├── AboutView.vue
│   │   ├── Word2MdView.vue    # 浏览器版 Any2MD
│   │   ├── DocragView.vue
│   │   ├── PortfolioView.vue
│   │   └── AgentGuardView.vue
│   └── lib/
│       ├── convert.ts         # DOCX / PDF / image → Markdown
│       ├── rag.ts
│       ├── optimizer.ts
│       └── agentDemo.ts
├── scripts/
│   ├── verify.ts              # 跨语言数值契约
│   ├── e2e.mjs                # Playwright smoke test
│   └── generate_data.py
├── docs/
│   ├── ROADMAP.md
│   └── …                      # 贡献、发布与边界说明
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── CHANGELOG.md
└── .github/                   # CI、PR 与 issue 模板
```

---

## 设计原则

1. **可运行 > 可讲述**：能力要有可点开的现场。
2. **可复现 > 只截图**：数据、脚本、口径与失败分析一起公开；生产与合成不混写。
3. **长期维护 > 一次性发布**：内容有版本，接口有 contract，贡献有流程。

视觉上使用暗色实验室、终端与网格语言，与 [GitHub 主页](https://github.com/Herbariaa) 的工程展示保持同一套气质。品牌字标来自原 icon，按深色场景重绘为 SVG；2026-12 起 favicon 改为更醒目的渐变 M 标记。页面上的姓名与个人经历只放在“关于我们”，首页保持项目公共叙事。语言默认英文，切换按钮在顶部导航中替代了旧的写作入口；写作入口保留在页脚与首页 Field Notes。

---

## 协作与长期维护

MilitAI 由 [Herbariaa](https://github.com/Herbariaa) 发起并维护，欢迎愿意长期参与的伙伴一起分担项目、文档、设计与基础设施。已加入的伙伴会列在 About 的伙伴区；参与方式见 [About](https://www.militai.top/about) 与 [CONTRIBUTING.md](./CONTRIBUTING.md)。

- 提交前：`pnpm check` + `pnpm e2e`（涉及 UI 时）
- 认领任务：GitHub Issues，优先选择有明确范围与验收标准的小任务
- 贡献方式：项目维护、评测/基准、文档/翻译、设计/无障碍、Issue triage
- 行为准则：[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
- 路线图：[docs/ROADMAP.md](./docs/ROADMAP.md)
- 版本记录：[CHANGELOG.md](./CHANGELOG.md)

### 为什么没有把课程项目搬上来

工作区里的 SGG 项目来自培训课程，代码、讲义与部分数据版权归课程方；直接开源会带来版权风险，也可能稀释“自己实现的原创作品”的可信度。本站只展示原创项目与可公开验证的实现；课程方向只作为学习轨迹保留在本地知识库中。

---

## 许可

[MIT](./LICENSE) © 2026 Herbariaa
