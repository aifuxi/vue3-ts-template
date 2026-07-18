# 项目协作规范

## 通用

- 默认使用简体中文；代码、命令、文件名和 API 名称保留原文。
- Web 使用 TypeScript、Vue 3 和 ESLint，禁止使用 Prettier。
- ESLint 是唯一的代码格式化和代码规范校验工具。

## 命名

- 普通目录和文件使用 `kebab-case`。
- Vue 组件文件使用 `PascalCase.vue`。
- JSX 和 TSX 文件使用 `kebab-case`。
- `README.md`、`AGENTS.md`、点目录和生态工具固定名称不受普通文件规则约束。

## 测试

- 单元测试使用 Vitest，放在 `tests/unit/`。
- 端到端测试使用 Playwright，放在 `tests/e2e/`。
- 修改行为时同步更新对应测试。

## Git

- Git 提交遵循 Angular / Conventional Commits：`type(scope): 简体中文描述`。
- type 限定为 `feat`、`fix`、`docs`、`style`、`refactor`、`perf`、`test`、`build`、`ci`、`chore`、
  `revert`。
- 用户只要求提交代码时，不执行 build。
