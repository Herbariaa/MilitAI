# MilitAI Roadmap

> 这是公开路线图，不是承诺清单。状态只在有可验证证据后改变。

## Shipped — 2026-12-29 “Evidence sync”

- [x] **docrag v0.6.0**：54 tests；可选 Milvus 向量索引、JSON 索引持久化与 PyMuPDF 版面解析（页码 / bbox 引用）
- [x] **invest-opt-engine v0.3.0**：51 tests；OSQP 行业上限 / L1 总换手上限、协方差收缩、前沿扫描与向量化滚动回测
- [x] **agent-guard v0.3.0**：74 tests；同步 / 异步硬超时、幂等键去重与 LangGraph interrupt 审批示例
- [x] **ai-prod-bench**：RTX 3070 vLLM serving 与 RTX 4090 CUDA / TensorRT 复测入库
- [x] **militai-gateway v0.4.0**：代理、API Key / HS256 JWT 鉴权、Prometheus / Grafana 与 20 tests
- [x] **finetune-lab v0.2.0**：32 tests；公开数据适配、污染检查、BERTScore / LLM-judge 接口与 AutoDL RTX 4090 真实训练 / 评测 smoke
- [x] 全站中英文项目数据、About、README、GitHub Profile 与网关 README 同步至可验证的最新状态

## Shipped — v0.4.0 “Bilingual / Brand”

- [x] 由原 icon 重绘的 `Milit` 字标 SVG，替换 header / footer / favicon / OG
- [x] 默认英文 + 中文切换；顶部 `EN / 中` 控件取代写作入口
- [x] 项目文案、文章标题、About、项目子页、四个 Demo 的 UI 双语化
- [x] 伙伴资料数据结构；邀请 @linox1953 提交个人介绍（issue #14，可用化名）
- [x] 更新 README / AGENTS / CONTRIBUTING / CHANGELOG / E2E

## Shipped — v0.3.0 “Against the odds”

- [x] 新品牌：`MilitAI | Militate against the odds`
- [x] 暗色实验室风格、响应式 header/footer、终端与网格视觉
- [x] 首页项目矩阵：8 个项目卡片滑动切换（按钮 / 键盘 / 拖拽 / 触控）
- [x] 项目索引页，按 `LIVE DEMOS` / `RESEARCH` / `BUILDING` / `WRITING` 筛选
- [x] 8 个项目详情页：指标、故事、资源、边界、GitHub / 文章链接
- [x] Any2MD 在线版改为浏览器内转换（DOCX / PDF 文本层 / 图片 OCR），移除 Render 依赖
- [x] ai-prod-bench 的 Benchmark Console（生产参考 ↔ 公开合成实测）
- [x] About 页：发起人、教育背景、工作经历、求职意向、伙伴计划
- [x] 历史 Hash 链接兼容；Cloudflare Pages SPA fallback
- [x] README / CONTRIBUTING / CODE_OF_CONDUCT / CHANGELOG / issue 模板

## In progress

- [ ] **finetune-lab**：在 RTX 3070 上复现 QLoRA 训练与评测（Issue #1；当前已有 AutoDL RTX 4090 smoke，不用它替代）
- [ ] **militai-gateway**：Kubernetes manifests 与告警规则（v0.4.0 的代理、鉴权与可观测性已入库）
- [ ] **Any2MD**：为图片 OCR 提供更稳定的模型托管；评估扫描版 PDF 的在线 OCR 边界
- [ ] **CI**：在 Ubuntu runner 中运行 Playwright e2e（当前 e2e 为本地可选）

## Next

- [ ] 邀请第一批长期伙伴，明确项目 owner / reviewer / release 流程
- [ ] 一个项目一个“可下载 starter pack”（runbook、配置、样例数据）
- [ ] 更完整的内容索引：按主题、难度和证据类型组织 74 篇 field notes
- [ ] 真实用户反馈驱动的修复：记录哪些页面/演示被使用，而不是只追新项目

## Non-goals / guardrails

- 不把培训课程代码与数据直接搬进公开仓库。
- 不把生产公司数据、客户名、权重或私有指标放上站点。
- 不把未跑出的训练/基准数字预填成“结果”。
- 不为了数量堆 Demo；每个新增项目必须先说明它证明了什么、如何复现、边界在哪里。
- 不在首页放个人求职叙事；保持“开源实验室”的公共定位，求职信息只在 About。
