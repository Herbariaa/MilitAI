# 参与贡献

MilitAI 是 Herbariaa 维护的开源项目集合。欢迎认领一个小而完整的任务，也欢迎先开 issue 讨论方向。

## 开始之前

- 读一遍 [README](./README.md) 的「口径边界」和 [docs/ROADMAP.md](./docs/ROADMAP.md)。
- 不要在公开仓库里放公司代码、真实客户数据、私有指标或未脱敏配置。
- 不确定某个项目能不能公开时，先开 issue；尤其是课程项目、训练数据、模型权重与第三方素材。
- 伙伴资料只写本人确认过的内容；真名、照片、联系方式都不是必填项，允许使用化名。
- 行为准则见 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)。

## 环境

- Node.js 24（见 `.nvmrc`），pnpm 12.30.1（见 `package.json` 的 `packageManager`）。
- 在仓库根目录执行 `pnpm install`。

## 分支与提交

- `main` 保持可发布状态，禁止直接推送。
- 一个任务一个短生命周期分支：`feat/...`、`fix/...`、`docs/...`、`chore/...`。
- 提交信息使用 Conventional Commits，例如 `feat(projects): add benchmark detail`。
- 分支落后于 `main` 时使用 rebase，不要 merge：

```bash
git fetch origin --prune
git rebase origin/main
git push --force-with-lease
```

## 提交 PR 前

```bash
pnpm check
```

`pnpm check` 依次执行数值核对、类型检查、Lint、格式检查和构建。涉及界面改动时，再运行 `pnpm e2e`（需要本地 Edge / Chromium 与已构建的站点；Any2MD 用例现在完全在浏览器内运行，不再依赖 Render）。

```bash
pnpm build
pnpm preview --host 127.0.0.1 --port 4173
# 另开终端
pnpm e2e
```

## PR 与合并

- PR 至少 1 人 review，CI 全部通过。
- 使用 **Squash and merge**，PR 标题作为最终提交信息。
- 仓库开启 **Require linear history**，禁止 merge commit。
- 合并后自动删除功能分支。

## 目录约定

- 源码直接位于仓库根目录（`src/`、`public/`、`scripts/`）；不要提交 `dist/`、`node_modules/`、环境变量文件等生成物或本地配置。
- 生成数据 `src/data/*.json` 由 `scripts/generate_data.py` 生成，不要手工编辑。
- `src/data/projects.ts` 与 `src/data/posts.ts` 是手写内容清单；修改后同步检查首页统计、项目索引与 e2e 断言。
- 算法实现修改必须保持 `pnpm verify` 的跨语言契约断言通过。
- 新增项目：先加 `projects.ts` 条目，再补详情页 demo 映射（如需要）、资源链接与 README 矩阵；页面文案中出现的数字必须有来源或明确标为合成 / 待跑。
- 样式：全局变量与基础组件在 `src/style.css`；工具页使用 `.tool-shell` 作用域，并保留旧工具模板的暗色兼容。

## 内容口径

- 生产参考、公开合成实测、Demo 结果分开写；不要用公开 benchmark 冒充生产结果。
- 未完成项使用 `BUILDING` / `EXPERIMENT` / `待跑` 等状态，不预填指标。
- 课程项目不直接搬运；它们只作为学习记录，不进入公开仓库。
- 首页保持项目公共叙事；发起人简介与维护说明只放在 About，不放原始简历 PDF。

## 双语约定

- 站点默认英文。所有用户可见文案都同时提供英文与中文，使用 `src/i18n/index.ts` 的 `tr('English', '中文')`；不要只写一种语言。
- 项目文案的英文在 `src/data/projectsEn.ts` 以 overlay 维护；文章标题 / 摘要有 `titleEn` / `excerptEn` 字段。
- 顶部导航不放写作入口，语言切换按钮在 header；写作入口在首页 Field Notes 与 footer。
- 中文 RAG 语料、示例 query 与中文演示数据可以保留中文（它们本身就是中文数据）；UI 标签、按钮、说明需要翻译。
- 伙伴资料放在 `src/data/partners.ts`，只有本人确认后才可添加；不得公开真实姓名、照片或联系方式，除非本人明确同意。
- 改动文案后运行 `pnpm e2e`，它默认检查英文界面，并会点击切换到中文再切回英文。

## 任务类型

| 类型          | 适合的贡献                                           |
| ------------- | ---------------------------------------------------- |
| 项目维护      | 修复一个项目子页、补充一处边界说明、更新一个过时链接 |
| 评测 / 基准   | 增加公平的 A/B、置信区间、延迟权衡；不要只报均值     |
| 文档 / 翻译   | README、About、项目说明与术语统一                    |
| 设计 / 无障碍 | 键盘可达、对比度、移动端布局、prefers-reduced-motion |
| Triage        | 复现 issue、确认环境、补充验收标准                   |

## 伙伴计划

MilitAI 目前由 Herbariaa 维护，欢迎愿意长期参与的伙伴一起分担项目、文档、设计与基础设施。若你愿意持续参与：

1. 先从 1–2 个 issue 或一个独立模块开始；
2. 在 PR 中说明你负责的范围与后续维护承诺；
3. 维护者确认后，会在 About 与 release note 中致谢/署名。

维护者：[Herbariaa](https://github.com/Herbariaa)。
