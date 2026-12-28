# Changelog

本项目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 的格式，版本号使用语义化版本。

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
