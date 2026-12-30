# Changelog

本项目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 的格式，版本号使用语义化版本。

## [Unreleased]

### Added

- 可选的网关模式：配置 `VITE_GATEWAY_URL` 后，docrag demo 经 `/api/tools/docrag/invoke` 调用 `/v1/qa`，投资组合 demo 经 `/api/tools/invest-opt-engine/invoke` 调用 `/v1/optimize`；请求带 `X-Action` / `X-Caller`，由网关记录调用与映射错误。
- `src/lib/gateway.ts` 网关客户端与 `src/env.d.ts` 环境变量类型；未配置开关时完全保持原有浏览器内计算。
- 同步更新 militai-gateway 项目文案与状态到 v0.2.0（代理转发已完成，11 个测试）。
- 网关鉴权适配：`VITE_GATEWAY_API_KEY` 可选并自动作为 `X-API-Key` 发送；项目文案同步 gateway v0.3.0（API Key / JWT 鉴权与 17 个测试）。
- 项目文案同步 gateway v0.4.0：Prometheus 指标（限流拒绝、工具调用结果、HTTP/JVM）与预置 Grafana 看板，20 个测试。
- 全站公开材料事实同步（2026-12-29）：docrag v0.6.0（54 tests、Milvus / PDF 版面引用）、invest-opt-engine v0.3.0（51 tests、OSQP 约束、6.31×）、agent-guard v0.3.0（74 tests、异步硬超时、幂等重试、LangGraph 示例）、ai-prod-bench（RTX 3070 vLLM 与 RTX 4090 复测）、finetune-lab v0.2.0（32 tests、RTX 4090 真实 smoke；RTX 3070 仍待跑）；同步更新中英文项目数据、Benchmark / Portfolio / About 组件、README、ROADMAP 与网关 README。
- About 页新增 Linox 伙伴资料：四川大学计算机科学与技术本科在读，附博客与 GitHub 链接。
- 站点、项目文案与仓库文档中的个人真实姓名统一改为化名：Herbariaa；新增伙伴使用 Linox。

### Changed

- About 页改版：个人区保持原高度，左侧简介与右侧 WHY / STACK 卡片改为内置滚动并上下对齐；技能按「模型与推理 / 服务与数据 / 应用与检索 / 运行与运维」分组；「正在发生」改为可滚动清单。
- About 与站内文案去掉求职导向和口号式表达，改为说明已有全职工作、业余继续维护 MilitAI；同步清理 README / CONTRIBUTING / ROADMAP / AGENTS 中的旧口径。
- favicon 与 PNG 图标改为高饱和渐变底 + 白色粗体 M + 黄色星点的标记；About 页发起人标记同步更新。

## [0.4.0] - 2026-12-28

### Added

- 由原 `icon-64x64.png` 重绘的 `Milit` 字标 SVG（青蓝→紫渐变；深灰 `lit` 在深色主题下改为浅色），用于 header / footer、favicon 与 OG 封面。
- 默认英文、可切换中文的双语界面：顶部 `EN / 中` 按钮、`src/i18n/index.ts`、`localStorage` 记忆、`<html lang>` 与页面标题同步。
- `projectsEn.ts` 项目英文文案 overlay、`localize.ts`、`posts.ts` 中英文字段、`partners.ts` 伙伴资料结构。
- About 页伙伴资料区（仅有经本人确认的 profile 时渲染）；给 `@linox1953` 的伙伴介绍征集 issue #14。

### Changed

- 顶部导航移除 Writing / 写作入口，改为语言切换按钮；写作入口保留在首页 Field Notes 与页脚。
- 四个在线 Demo、项目详情、项目索引、About 与页脚全部接入双语；tool 页面的中文语料 / 输入示例保持原文（中文 RAG 语料）、UI chrome 翻译。
- 旧工具页的 ToolHeader 完全删除，统一由项目详情页承载标题。
- agent-guard 回放支持中英文 trace / memo，切换语言时自动重播。

### Fixed

- Any2MD 转换中边框表头提升与单元格压平的问题（上一版修复的延续）。
- 顶部 brand 标识由通用 `M` 方块替换为原品牌字标；favicon 链接与 OG 图同步更新。

## [0.3.0] - 2026-12-28

### Added

- 新品牌与站点定位：`MilitAI | Militate against the odds`，首页改为开源 AI 工程实验室叙事。
- 项目数据层 `src/data/projects.ts`：8 个项目的事实、指标、状态、资源、边界说明。
- 首页 Project Matrix 卡片滑动组件：按钮、键盘 ← →、鼠标拖拽、触控滑动；点击卡片进入项目详情。
- 独立项目索引 `/projects`，支持按状态筛选。
- 动态项目详情页 `/projects/:slug`：指标卡、在线 Demo / Runbook / Benchmark Console、资源下载、边界说明、前后项目导航。
- About 页重做：发起人信息、教育/工作经历、求职意向、工作原则与伙伴计划。
- ai-prod-bench Benchmark Console：CUDA / TensorRT / RAG / vLLM 标签，生产参考与公开合成实测并排。
- `src/lib/convert.ts`：浏览器内 Any2MD（mammoth + Turndown、pdf.js、Tesseract.js）。
- 贡献相关文档：README、CONTRIBUTING、CODE_OF_CONDUCT、ROADMAP、issue 模板。
- `public/_redirects`：Cloudflare Pages SPA fallback。

### Changed

- 路由从 Hash 改为 History；旧 Hash 路径在 `src/router.ts` 启动时兼容重定向。
- Any2MD 在线演示从 Render 外部服务迁移到浏览器内处理；音频/视频明确指向本地安装包。
- 全站视觉由浅色工具站改为暗色、终端/网格/青色-靛蓝的极客风格，与 GitHub 展示页呼应。
- 优化既有工具页的暗色可读性（CSS override + 图表配色）。
- 更新 e2e smoke test，覆盖轮播、详情页、旧链接重定向、Any2MD 本地转换与 benchmark 标签。

### Removed

- 移除 `ToolHeader.vue`（由项目详情页统一承载）。
- 移除线上 Any2MD 对 `word2md-online.onrender.com` 的运行时依赖。

### Fixed

- 首页“3 个仓库 / 66 tests”的旧口径改为 8 个作品 / 4 个在线工具 / 7 个测试仓库 / 74 篇文章。
- Any2MD 首页/详情不再声称在线支持音频、视频与 Whisper；页面明确区分在线能力与本地安装包。
- DOCX 转换中的表格被输出为原始 HTML 的问题：提升首行表头、压平单元格段落，输出 GFM Markdown 表格。

## [0.2.0] - 2026-12-26

- 站点由静态旅行模板迁移为 AI 工具集，包含 Word2MD、docrag、invest-opt-engine、agent-guard 四个工具。
- 检索、优化、护栏算法从 Python 参考实现移植到 TypeScript，并加入 `scripts/verify.ts` 数值契约。
- 初次接入 Cloudflare Pages 与 GitHub Actions CI。
