# MilitAI

开源 AI 工具集，在线地址：**https://www.militai.top**

MilitAI 把几个独立项目整理成可以直接在浏览器里试用的工具。当前版本是纯静态站点（Vue 3 + Vite + TypeScript + Tailwind CSS），检索、优化和 Agent 护栏的算法由 Python 仓库移植为 TypeScript，在浏览器内运行；Word2MD 调用现有的转换服务。

> 演示语料、公司与数据均为合成或虚构内容，不来自真实机构；投资组合优化页面仅用于演示算法，不构成投资建议。

## 在线工具

| 工具             | 路由                  | 源码                                                                | 说明                                                                                                                  |
| ---------------- | --------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Word 转 Markdown | `#/tools/word2md`     | [word2md-online](https://github.com/Herbariaa/word2md-online)       | 上传 `.docx`（≤10 MB），保留标题、表格与段落结构，输出 Markdown；图片由原服务上传到图床并替换为链接                   |
| 文档检索问答     | `#/tools/docrag`      | [docrag](https://github.com/Herbariaa/docrag)                       | 8 篇投研示例文档、40 个 chunk；BM25 与特征哈希向量的 RRF 融合检索，可开关词面重排，展示引用片段与两套评测集的实时结果 |
| 投资组合优化     | `#/tools/portfolio`   | [invest-opt-engine](https://github.com/Herbariaa/invest-opt-engine) | 带预算约束与单资产上限的均值-方差优化：箱约束投影 + FISTA，展示权重、有效前沿、KKT 残差与 Python / C++ 基准           |
| Agent 护栏演练   | `#/tools/agent-guard` | [agent-guard](https://github.com/Herbariaa/agent-guard)             | 回放尽调助手：只读检索、外部接口瞬时失败后重试、写操作审批；切换审批结果查看 trace、预算计数与 outbox 变化            |

相关实现说明：

- [一个可评测的中文 RAG 实现：分块、RRF 与重排](https://herbaria.blog/posts/400-docrag-rag-evaluation/)
- [用 Python 和 C++ 实现带约束的均值-方差优化](https://herbaria.blog/posts/401-invest-opt-engine-python-cpp/)
- [工具调用型 Agent 的运行时检查：审批、预算、重试与审计](https://herbaria.blog/posts/402-agent-guard-tool-calling/)

## 当前实现

```text
浏览器
  └─ Vue 3 + Vite + TypeScript + Tailwind CSS 4（Hash 路由，静态托管）
        ├─ Word2MD 页面 → POST https://word2md-online.onrender.com/convert（FastAPI）
        ├─ docrag 页面 → src/lib/rag.ts（BM25 / 哈希向量 / RRF / 词面重排 / 抽取式回答 / 评测）
        ├─ 投资组合页面 → src/lib/optimizer.ts（箱约束投影 / 幂迭代 / FISTA / 有效前沿）
        └─ Agent 护栏页面 → src/lib/agentDemo.ts（与 examples/due_diligence_demo.py 对应的确定性回放）
```

- 构建产物输出到根目录的 `dist/`（不提交到 Git）：`index.html`、`assets/app/*`（带 hash 的 JS/CSS）、`assets/brand/`、`samples/sample.docx`，由 Cloudflare Pages 在构建时生成。
- 构建流程会把 `public/` 拷贝到 `dist/`（品牌图标与示例 docx）。
- 本阶段没有后端、数据库或用户系统；所有检索、优化、护栏逻辑都在浏览器内完成，不收集用户输入。Word2MD 的文件直接发送到 Word2MD 服务，不经过本站服务器。

## 本地开发

```bash
pnpm install
pnpm dev          # http://127.0.0.1:5173

pnpm verify       # 数值与逻辑核对：与 Python 仓库的结果逐项比对
pnpm typecheck    # vue-tsc 类型检查
pnpm lint         # ESLint
pnpm format       # Prettier 格式化
pnpm build        # 类型检查 + 构建，产物写入 dist/
pnpm check        # verify + typecheck + lint + format:check + build
```

可选的端到端冒烟测试（需要本地静态服务器与 Edge / Chromium）：

```bash
pnpm build
pnpm preview --host 127.0.0.1 --port 4173   # 或 python3 -m http.server 4173 --bind 127.0.0.1 -d dist

# 另开终端
pnpm e2e                      # 可用 BROWSER_PATH / BASE_URL 覆盖默认值
```

重新生成演示数据（需要 numpy，并假设 docrag 与 invest-opt-engine 仓库位于同级工作区）：

```bash
python scripts/generate_data.py
```

### 已做的核对

`pnpm verify` 检查以下内容，全部通过：

- 8 篇语料切分为 40 个 chunk，chunk id 顺序与 Python 实现一致；
- 查询「最大回撤怎么衡量」的抽取式回答与引用片段和 Python 实现完全一致；改写查询的命中变化也与 Python 一致（重排会把该条相关的 `04_compliance#001` 从第 1 位降到第 2 位）；
- 8 资产示例（λ=2，上限 0.35）6 次迭代收敛，权重为 `[0, 0, 0, 0.35, 0, 0.3, 0, 0.35]`，目标值 `-0.40988063458789376`，与 Python / C++ 仓库示例一致；
- Agent 演练：审批拒绝时 steps=7、tool_calls=7、outbox=0；审批通过时 steps=7、tool_calls=8、outbox=1；`query_registry` 三次尝试的 seq 为 19 / 21 / 23，与 Python 示例 trace 一致。

浏览器端到端测试覆盖：首页、四个工具的交互（检索模式切换、预设与滑杆、审批切换、Word2MD 上传转换）以及关于页；没有控制台或页面错误。

## 项目结构

```text
.
├── index.html                 # Vite 源码入口
├── package.json               # 根目录依赖与脚本
├── pnpm-lock.yaml
├── eslint.config.mjs          # ESLint 9 flat config
├── .prettierrc.json
├── src/
│   ├── views/                 # Home / Word2MD / docrag / Portfolio / AgentGuard / About
│   ├── lib/                   # rag.ts / optimizer.ts / agentDemo.ts
│   ├── data/                  # 语料、评测查询、组合优化预设（由脚本生成）
│   ├── components/            # ToolHeader
│   └── App.vue · main.ts · router.ts · style.css
├── scripts/
│   ├── generate_data.py       # 从 docrag / invest-opt-engine 生成前端数据
│   ├── verify.ts              # 数值与逻辑核对
│   └── e2e.mjs                # Playwright-core 端到端冒烟测试
├── public/                    # 品牌图标、示例 docx
├── dist/                      # 构建产物（gitignored）
├── vite.config.ts             # outDir 指向 dist
├── tsconfig.json
├── CONTRIBUTING.md            # 分支、PR、提交规范
└── .github/workflows/ci.yml   # pnpm verify / typecheck / lint / format:check / build
```

## 部署（Cloudflare Pages）

站点是纯静态页面，直接由 Cloudflare Pages 托管，不需要 Cloudflare Worker。Pages 项目设置：

- Production branch：`main`
- Root directory：留空（仓库根目录）
- Build command：`pnpm verify && pnpm build`
- Build output directory：`dist`
- 环境变量：`NODE_VERSION=24`、`PNPM_VERSION=12.30.1`
- 自定义域名：`www.militai.top`

构建产物在 Pages 上生成，不再提交到 Git；仓库根目录只保留源码与配置。

## 技术栈

**当前已使用（本仓库）**

- 前端：Vue 3、Vue Router 4、Vite、TypeScript、Tailwind CSS 4
- 算法（TypeScript 移植）：Okapi BM25、TF-IDF 特征哈希、RRF、词面重排、FISTA + 自适应重启、箱约束 + 单纯形投影、Agent 运行时检查
- 配套 Python 仓库：FastAPI、NumPy、C++17、ctypes、pytest、Dockerfile、GitHub Actions

**规划中（尚未实现，不在当前站点中）**

- 第二阶段：Spring Boot 网关（用户、工具注册、限流、调用记录）、MySQL、Redis、Elasticsearch、FastAPI 工具服务容器化、Docker Compose 本地编排
- 后续：Kubernetes、Prometheus / Grafana、对象存储、OCR / 版面解析工具（docparse）、按用户自带 Key 的 LLM 功能

## 历史

MilitAI 最初是一个静态旅行主题落地页，2026-12 起改造为 AI 工具集平台。旧的旅行模板文件已移除。
