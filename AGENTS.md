# Presto — AI 开发协作指南

本文件供在本仓库工作的 AI 编程助手与多 Agent 协作流程使用，适用于整个项目。执行任务时同时检查目标目录是否另有局部 `AGENTS.md`，用户明确要求优先于本文件。

## 项目简介

Presto 是一个在线幻灯片编辑器，源于 UNSW COMP6080 的 React 前端作业。用户登录后可以在单页应用中管理演示文稿、编辑幻灯片内容（文字、图片、视频、背景色等）并持久化到课程提供的 Express 后端。

开发重点是单页交互流畅性、状态同步可靠性、代码可维护性与回归验证。改动应服务于具体需求，保留现有功能与用户已完成的修改。完整课程规格见 [README.en.md](./README.en.md)，安装与运行概览见 [README.md](./README.md)。

## 技术栈

### 前端（`frontend/`）

| 领域     | 当前实现                                              |
| -------- | ----------------------------------------------------- |
| 框架     | React `^17.0.2`、React DOM `^17.0.2`（JavaScript/JSX） |
| 路由     | React Router `^6.22.3`（`createBrowserRouter`）        |
| UI 与样式 | Ant Design `^5.16.1`、styled-components `^6.1.8`、CSS  |
| 构建     | react-scripts `5.0.1`（Create React App）             |
| 测试     | Cypress `^13.7.3`、`@testing-library/react` `^12.1.5`  |
| 规范     | ESLint `^8.26.0`（Standard + `plugin:react`）          |

### 后端（`backend/`）

| 领域     | 当前实现                                                  |
| -------- | --------------------------------------------------------- |
| 服务     | Express `^4.17.1`、Node.js（`esm` 运行 ES Module）         |
| 鉴权     | jsonwebtoken `^8.5.1`（HS256）                            |
| 存储与锁 | 本地 `database.json` + `async-lock` `^1.2.4`              |
| 中间件   | cors `^2.8.5`、body-parser `^1.19.0`（JSON 上限 `50mb`）   |
| API 文档 | swagger-ui-express `^4.1.4` + `backend/swagger.json`      |
| 测试与规范 | Jest `^26.6.0`、Supertest `^6.0.0`、ESLint `^7.12.1`     |

具体版本以各自目录下的 `package.json` 和 `package-lock.json` 为准。本项目**没有** Next.js、TypeScript、Tailwind CSS、Redux、Prettier、Docker 或 Husky；不要假设这些工具已经可用，也不要擅自升级 React 到 18/19。

## 项目结构

```text
.
├── AGENTS.md                        # AI 协作指南（本文件）
├── README.md                        # 中文项目说明与启动指南
├── README.en.md                     # 完整英文课程规格
├── TESTING.md                       # Cypress 测试步骤说明
├── A11Y.md / UIUX.md                # 可访问性与界面体验记录
├── BONUS.md / progress.csv          # 额外功能与作业进度
├── backend/
│   ├── package.json                 # 后端依赖与脚本
│   ├── swagger.json                 # OpenAPI/Swagger 接口定义
│   ├── database.json                # 运行时本地数据持久化文件
│   ├── src/
│   │   ├── server.js                # Express 路由、中间件、Swagger 与端口监听
│   │   ├── service.js               # 内存状态、JWT 鉴权、AsyncLock 与文件读写
│   │   └── error.js                 # InputError / AccessError 定义
│   └── test/main.test.js            # Jest + Supertest API 测试
└── frontend/
    ├── package.json                 # 前端依赖与脚本（start 默认 PORT=3001）
    ├── .eslintrc.json               # 前端 ESLint 配置
    ├── cypress.config.js            # Cypress 配置
    ├── cypress/
    │   ├── component/               # 组件测试（EditContent / EditTitle / TopNavBar）
    │   └── e2e/                     # E2E 测试（login-register-logout.cy.js）
    └── src/
        ├── config.json              # 前后端共享的后端端口真源（BACKEND_PORT）
        ├── index.jsx                # 入口与 React Router 路由定义
        ├── index.css                # 全局样式
        ├── App.jsx / App.test.jsx   # 模板占位组件与基础单测
        ├── page/
        │   ├── login/index.jsx      # 登录页（/ 与 /login）
        │   ├── register/index.jsx   # 注册页（/register）
        │   ├── dashboard/index.jsx  # 控制台（/dashboard）
        │   └── edit/index.jsx       # 编辑页（/presentation/:id）
        ├── components/
        │   ├── navigation/
        │   │   ├── topNavBar/       # 控制台顶部导航
        │   │   └── editNavBar/      # 编辑页导航
        │   ├── presentationList/    # 演示文稿列表
        │   └── edit/
        │       ├── editTitle/       # 标题与描述编辑
        │       └── editContent/     # 幻灯片画布与元素编辑
        └── utils/
            ├── request.js           # fetch 封装、Token 注入与错误提示
            ├── store.js             # /store 读写封装
            └── slide.js             # 演示文稿/页面/元素的 CRUD 工具函数
```

## 环境与启动

- 推荐 **Node.js 16 LTS 或 18 LTS**。如果本机默认 Node 版本过高（如 Node 26），请先通过 `nvm use 16` 或 `nvm use 18` 切换版本。
- 前后端各自使用 npm 与现有 `package-lock.json` 保持一致，不引入其他包管理器的锁文件。
- **无需 Docker**，也无需外部数据库。

### 端口约定（唯一真源）

| 服务 | 默认端口 | 配置真源 |
| --- | --- | --- |
| React 前端 | `3001`（避免占用 `portfolio` 的 `3000`） | `frontend/package.json` 中的 `PORT=3001 react-scripts start` |
| Express 后端 | `5005` | `frontend/src/config.json` 中的 `BACKEND_PORT` |
| Swagger 文档 | `http://localhost:5005/docs` | `backend/src/server.js` 托管 `backend/swagger.json` |

修改 `BACKEND_PORT` 时只需改 `frontend/src/config.json`；不要在 `frontend/src/` 或 `backend/src/` 中硬编码新的后端端口。若改动前端端口，同步更新 `frontend/cypress/e2e/login-register-logout.cy.js`。

### 启动与进程管理

```sh
# 终端一：后端
cd backend && npm start

# 终端二：前端
cd frontend && npm start
```

- AI 为验证启动的前端或后端开发服务，验证结束或交还任务前必须停止，并确认进程退出、端口已释放；用户明确要求保留服务时除外。
- 启动前检查 `3001` / `5005` 是否已有可复用的服务。
- 只停止本次任务自行启动的服务，不擅自终止用户已有进程。

## 实现与代码风格

- 前端使用 JavaScript/JSX 与函数组件（React 17），默认不引入 TypeScript 或类组件。
- 遵循 `frontend/.eslintrc.json`（`eslint:recommended`、`plugin:react/recommended`、`standard`）；当前配置已关闭 `semi`、`comma-dangle` 与 `react/prop-types`。
- 组件目录沿用现有 `index.jsx` 结构；事件处理函数使用 `handleXxx`，布尔状态使用 `is`/`has`/`can` 前缀，自定义 Hook 使用 `use` 前缀。
- 优先复用 Ant Design 组件和 `styled-components`，避免在 React 组件中直接操作 DOM。
- 保持单页应用体验：状态更新不得依赖刷新浏览器页面。
- 注释只用于解释约束、边界或不直观的原因，不为简单代码重复写注释。

### 异步请求与错误处理

- 所有后端请求统一走 `frontend/src/utils/request.js`（`get` / `post` / `put`），自动携带 `Authorization: Bearer <token>` 并基于 `response.ok` 判断成败。
- 演示文稿数据操作统一走 `frontend/src/utils/store.js` 和 `frontend/src/utils/slide.js`，避免在页面组件中拼装裸 `fetch('/store')`。
- 注意 `getStore()` 返回的是 `store.store`（因为后端 `GET /store` 返回 `{ store: { store: ... } }`）；修改相关数据结构前先核对 `backend/src/service.js` 与 `frontend/src/utils/store.js`。
- 防止重复提交和过期状态写入；修改 `localStorage` 时注意无效或缺失 `token` 的边界。
- 定时器、事件监听器（如键盘切换幻灯片）必须在 `useEffect` 清理函数中移除。

## 后端与数据约定

- `backend/` 是课程提供的支撑后端。除非用户明确要求修改后端，否则默认将其视为只读接口层。
- 所有写操作均会通过 `save()` 覆盖写入 `backend/database.json`；测试或调试产生的脏数据不要随意提交。
- 不要在未备份的情况下执行 `backend/` 下的 `npm run reset`（该命令会直接删除 `database.json`）。
- 如需查看接口参数与返回格式，以 `backend/swagger.json` 与 `backend/src/server.js` 为准。

## AI 协作方式（含多 Agent 实战）

- 默认中文沟通。开始前查看 `git status`、相关差异与现有实现，保留用户改动。
- 信息足够时直接完成任务；遇到影响结果的缺失信息时提出明确问题，并继续可独立完成的工作。
- 修改保持聚焦，避免附带重构、全仓格式化和无关依赖升级。
- 不擅自删除文件、回退改动或执行破坏性 Git 操作。
- 搜索优先使用 `rg`；不读取或输出与任务无关的凭据。
- 完成后交代结果、验证方式、尚未验证的部分和实际限制；静态检查不能代替浏览器实测。

### 多 Agent 并行边界

- 并行拆分任务时，明确每个 Agent 的文件归属，避免同时编辑同一共享文件（尤其是 `frontend/src/utils/slide.js`、`frontend/src/utils/store.js`、`frontend/src/index.jsx`、`frontend/package.json` 和 `frontend/src/config.json`）。
- 涉及共享数据结构（`store` 内演示文稿/页面/元素字段）变更时，先由协调者确认字段契约，再分发给页面或组件 Agent 并行实现。
- 共享目录 `backend/database.json` 会被运行中的后端和 E2E 测试写入，多 Agent 不应同时运行会修改该文件的测试或重置命令。

### 保留已有有效内容与行为

- 修改代码、文档或规则文件时，保留已有的有效信息、功能和约束。不得仅为精简篇幅、统一风格或方便重写而直接删掉有用内容。
- 发现错误、过时、重复或无用内容时，依据实际情况修正或合并，并保留其中仍有用的信息。确需移除有用内容或改变已有功能、约束时，先说明具体内容、理由和影响，取得用户同意；用户已经明确授权的范围内直接执行。

## 质量检查

```sh
# 前端（在 frontend/ 中执行）
npm run lint     # ESLint 静态检查（src 下 .js/.jsx/.ts/.tsx）
npm run build    # 生产构建检查
npm test         # 打开 Cypress 交互界面（组件测试 / E2E 测试）

# 后端（在 backend/ 中执行）
npm run lint     # ESLint 检查 src/*.js
npm test         # 运行 Jest + Supertest API 测试
```

按改动范围选用最小且覆盖实际风险的检查：

- **仅文档改动**（`README.md`、`AGENTS.md` 等）：检查差异与内部链接有效性，不运行 lint、构建或测试。
- **前端局部代码改动**：在 `frontend/` 下运行相关文件的 `npx eslint <file>` 或 `npm run lint`；若改动影响路由、依赖或打包，补充一次 `npm run build`。
- **交互与 UI 改动**：在浏览器或 Cypress 组件测试中验证受影响的关键路径（见 [TESTING.md](./TESTING.md)）。
- **后端改动**：在 `backend/` 下运行 `npm run lint` 与 `npm test`（注意确认对 `database.json` 的影响）。
- **结果报告**：明确区分静态检查（lint/build）、单元测试/API 测试、Cypress 与浏览器实测，不得把未执行的检查写成通过。
