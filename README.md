# Vue 3 + TypeScript 项目模板

这是一个基于 Vite、Vue 3、TypeScript、Vue Router、Pinia 和 Tailwind CSS v4 的项目模板，提供统一的代码规范、
应用结构、测试框架和 Git 提交校验。

## 工程约定

- ESLint 是唯一的代码格式化和规范校验工具，禁止引入 Prettier。
- Tailwind CSS 使用 CSS-first 配置，主题 Token 定义在 `src/style.css`，不创建 `tailwind.config.*`。
- 组件样式优先使用 Tailwind utility，类名由 ESLint 负责排序、换行和正确性校验。
- 普通目录和文件使用 `kebab-case`。
- Vue 组件文件使用 `PascalCase.vue`。
- JSX 和 TSX 文件使用 `kebab-case`。
- 单元测试放在 `tests/unit/`，端到端测试放在 `tests/e2e/`。
- 页面组件放在 `src/views/`，路由集中定义在 `src/router/app-router.ts`。
- 跨组件应用状态使用 Pinia，并将 Store 放在 `src/stores/`；组件私有状态仍保留在组件内。
- Git 提交遵循 Conventional Commits。

`README.md`、`AGENTS.md`、点目录以及生态工具要求的固定文件名不参与普通文件命名校验。

## 开始使用

```sh
npm install
npm run dev
```

首次安装依赖时，`prepare` 脚本会自动初始化 Husky。

## 常用命令

```sh
npm run format
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run check
npm run build
```

- `npm run format` 使用 ESLint 修复整个项目。
- `npm run lint` 校验代码、文件名和目录名，任何 warning 都会导致失败。
- `npm run lint` 同时拒绝重复、冲突、未知或非 canonical 的 Tailwind utility。
- `npm run test` 与 `npm run test:unit` 运行 Vitest。
- `npm run test:e2e` 使用 Playwright 在桌面和移动端视口运行测试。
- `npm run check` 依次运行 ESLint、类型检查和单元测试。

## Git 提交

提交前，Husky 会对暂存文件运行 ESLint 自动修复，再执行全量 ESLint 校验。提交信息通过 `commit-msg`
Hook 交给 Commitlint 校验，格式如下：

```text
feat(template): 添加项目规范
```

允许的 type 为 `feat`、`fix`、`docs`、`style`、`refactor`、`perf`、`test`、`build`、`ci`、`chore` 和
`revert`；scope 可选，存在时使用 `kebab-case`。

## 开源协议

本项目基于 [MIT License](LICENSE) 开源。
