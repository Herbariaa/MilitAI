# 参与贡献

## 环境

- Node.js 24（见 `.nvmrc`），pnpm 12.30.1（见 `package.json` 的 `packageManager`）。
- 在仓库根目录执行 `pnpm install`。

## 分支与提交

- `main` 保持可发布状态，禁止直接推送。
- 一个任务一个短生命周期分支：`feat/...`、`fix/...`、`docs/...`、`chore/...`。
- 提交信息使用 Conventional Commits，例如 `feat(docrag): add lexical rerank toggle`。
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

`pnpm check` 依次执行数值核对、类型检查、Lint、格式检查和构建。涉及界面改动时，再按 README 的说明运行 `pnpm e2e`（需要本地浏览器，Word2MD 用例依赖外部转换服务）。

## PR 与合并

- PR 至少 1 人 review，CI 全部通过。
- 使用 **Squash and merge**，PR 标题作为最终提交信息。
- 仓库开启 **Require linear history**，禁止 merge commit。
- 合并后自动删除功能分支。

## 目录约定

- 源码直接位于仓库根目录（`src/`、`public/`、`scripts/`）；不要提交 `dist/`、`node_modules/`、环境变量文件等生成物或本地配置。
- 生成数据 `src/data/*.json` 由 `scripts/generate_data.py` 生成，不要手工编辑。
- 算法实现修改必须保持 `pnpm verify` 的跨语言契约断言通过。
