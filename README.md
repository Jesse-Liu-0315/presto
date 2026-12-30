# Presto

[English original · COMP6080 assignment specification](./README.en.md)

Presto 是一个在线幻灯片编辑器，源于 UNSW COMP6080 的 React 前端作业。用户登录后可以管理演示文稿、编辑幻灯片内容（文字、图片、视频、背景色等），并在单页应用中切换与管理页面。项目采用前后端分离结构：前端基于 React 17 与 Ant Design，课程提供的 Express 后端通过 REST API 将账户与演示文稿数据持久化到本地 JSON 文件。

本文件说明依赖环境、安装启动、技术栈与前后端实现概览。课程完整功能规格、评分标准、协作要求、原创性政策与提交规则请查阅[英文原版](./README.en.md)。AI 编程助手的协作规范见 [AGENTS.md](./AGENTS.md)。

## 环境依赖与安装

本项目**不需要 Docker**，也不需要单独安装数据库；后端使用本地文件 `backend/database.json` 持久化数据。

### 1. 运行环境要求

| 依赖 | 要求与说明 |
| --- | --- |
| Node.js | 推荐 **16 LTS** 或 **18 LTS**（项目未在 `package.json` 中显式声明 `engines`） |
| npm | 随 Node.js 自带，与现有 `package-lock.json` 保持一致 |
| 浏览器 | Chrome 最新版（Cypress 组件测试与 E2E 测试默认使用 Chrome） |

> **说明**：前端基于 `react: ^17.0.2` 与 `react-scripts: 5.0.1`，后端基于 `express: ^4.17.1`、`jest: ^26.6.0`、`esm: ^3.2.25`。如果本机默认 Node 版本过高（例如 **Node 26**），启动或安装旧依赖时可能出现兼容性问题。

### 2. 从 Node 26 切换到 Node 16 / 18

推荐使用 `nvm` 管理多个 Node 版本：

```sh
# 查看当前 Node 版本
node -v

# 如果尚未安装 Node 16 或 18，先安装其中之一（推荐 16 LTS 或 18 LTS）
nvm install 16
# 或：nvm install 18

# 在运行前后端的终端中分别切换版本
nvm use 16
# 或：nvm use 18

# 验证切换结果
node -v
npm -v
```

> 每次新开终端时，若系统默认版本仍为 Node 26，请在启动前先执行 `nvm use 16`（或 `nvm use 18`）。如需查看本机已安装的所有版本，可执行 `nvm ls`。

### 3. 安装依赖

项目前后端依赖分开管理，需在两个目录分别安装（也可在仓库根目录用 `--prefix`）：

```sh
# 安装后端依赖
cd backend
npm install

# 安装前端依赖
cd ../frontend
npm install
```

> 若只想严格按锁文件安装且不改动 `package-lock.json`，可将 `npm install` 替换为 `npm ci`。

## 本地运行与访问地址

在两个终端中分别启动后端和前端（确保两个终端都已切换到 Node 16 或 18）。

**终端一 · Express 后端**

```sh
cd backend
npm start
```

**终端二 · React 前端**

```sh
cd frontend
npm start
```

> **端口说明**：为避免与本地 `portfolio` 项目占用的 `3000` 端口冲突，前端 `frontend/package.json` 的 `start` 脚本已配置为默认使用 **`3001`** 端口。

### 服务入口一览

| 服务 | 默认地址 | 说明 |
| --- | --- | --- |
| React 前端 | [http://localhost:3001](http://localhost:3001) | 主应用入口，默认进入登录页；注册/登录后进入控制台与编辑器 |
| Express 后端 | [http://localhost:5005](http://localhost:5005) | 根路径会自动重定向到 `/docs` |
| Swagger API 文档 | [http://localhost:5005/docs](http://localhost:5005/docs) | 浏览器可视化查看并调试后端全部 HTTP 接口 |

### 修改端口

- **修改后端端口（默认 `5005`）**：编辑 [frontend/src/config.json](./frontend/src/config.json) 中的 `BACKEND_PORT` 字段。后端 [backend/src/server.js](./backend/src/server.js) 和前端 [frontend/src/utils/request.js](./frontend/src/utils/request.js) 都会读取该配置（未配置时后端回退到 `5000`）。修改后需重启前后端。
- **修改前端端口（默认 `3001`）**：编辑 [frontend/package.json](./frontend/package.json) 中的 `start` 脚本（`PORT=3001 react-scripts start`），或在启动时临时覆盖：

  ```sh
  PORT=3002 npm start
  ```

  如修改了前端端口，运行 Cypress E2E 测试时需同步更新 [frontend/cypress/e2e/login-register-logout.cy.js](./frontend/cypress/e2e/login-register-logout.cy.js) 中的访问地址。

## 技术栈

### 前端（`frontend/`）

| 类别 | 技术与版本（见 `frontend/package.json`） | 用途 |
| --- | --- | --- |
| 核心框架 | React `^17.0.2`、React DOM `^17.0.2` | 单页应用视图与状态管理 |
| 路由 | React Router `^6.22.3` | 客户端路由（`createBrowserRouter`） |
| UI 组件库 | Ant Design `^5.16.1` | 表单、按钮、弹窗、消息提示等 UI 组件 |
| 样式方案 | styled-components `^6.1.8`、原生 CSS | 组件级样式与全局样式 |
| 工程脚手架 | react-scripts `5.0.1`（Create React App） | 开发服务器、打包构建 |
| 测试 | Cypress `^13.7.3`、`@testing-library/react` `^12.1.5` | 组件测试与 E2E 测试 |
| 代码规范 | ESLint `^8.26.0`（Standard + React + Jest） | 静态代码检查 |

### 后端（`backend/`）

| 类别 | 技术与版本（见 `backend/package.json`） | 用途 |
| --- | --- | --- |
| Web 框架 | Express `^4.17.1` | HTTP 服务与 REST API 路由 |
| 认证 | jsonwebtoken `^8.5.1`（HS256） | 注册/登录签发 JWT，接口鉴权 |
| 并发控制 | async-lock `^1.2.4` | 保护认证操作与 `database.json` 写入 |
| 请求与跨域 | body-parser `^1.19.0`、cors `^2.8.5` | JSON 请求解析（上限 50MB）与跨域支持 |
| 接口文档 | swagger-ui-express `^4.1.4` | 在 `/docs` 托管 `swagger.json` |
| 模块与热重载 | esm `^3.2.25`、nodemon `^2.0.6` | 运行 ES Module 源码并在改动时重启 |
| 测试与规范 | Jest `^26.6.0`、Supertest `^6.0.0`、ESLint `^7.12.1` | API 集成测试与代码检查 |

> **提示**：后端主要为课程提供的支撑服务，一般不需要修改；前端未引入 TypeScript、Redux、Tailwind CSS 或 Next.js。

## 架构与实现概览

### 前端怎么实现

- **入口与路由**（[frontend/src/index.jsx](./frontend/src/index.jsx)）：使用 `createBrowserRouter` 配置单页路由：
  - `/`、`/login`：登录页（`page/login`）
  - `/register`：注册页（`page/register`）
  - `/dashboard`：演示文稿控制台（`page/dashboard`）
  - `/presentation/:id`：幻灯片编辑页（`page/edit`）
  - `/app`：模板占位组件（`App.jsx`）
- **组件分层**（`frontend/src/components/`）：
  - `navigation/`：`topNavBar`（控制台顶部导航）、`editNavBar`（编辑页导航）
  - `presentationList/`：演示文稿列表展示与操作入口
  - `edit/`：`editTitle`（标题与描述编辑）、`editContent`（幻灯片画布与元素编辑）
- **请求与数据流**（`frontend/src/utils/`）：
  - [request.js](./frontend/src/utils/request.js)：封装 `get` / `post` / `put`，从 `config.json` 读取后端地址，自动在请求头携带 `Authorization: Bearer <token>`（来自 `localStorage`），失败时通过 Ant Design `message.error` 提示。
  - [store.js](./frontend/src/utils/store.js)：封装 `getStore()` 与 `putStore(store)`，将整个用户的演示文稿状态作为 JSON 对象读写 `/store`。
  - [slide.js](./frontend/src/utils/slide.js)：基于 `store.js` 提供细粒度操作（获取/删除文稿、修改标题与描述、增删幻灯片、增删改与移动文字/图片/视频元素、设置单页或全部背景色）。每次修改采用「拉取最新 store → 原地更新 → `PUT /store` 全量写回」的方式。

### 后端主要干了什么

- **HTTP 服务与错误处理**（[backend/src/server.js](./backend/src/server.js)）：启动 Express 服务、启用 CORS、将请求体上限设为 `50mb`（支持 base64 图片等大载荷），统一捕获 `InputError`（400）、`AccessError`（403）和未知错误（500）。
- **认证与数据存储**（[backend/src/service.js](./backend/src/service.js)）：
  - 使用内存对象 `admins` 维护所有用户与各自的 `store`，通过 `async-lock` 加锁避免并发写入冲突。
  - 每次成功的 API 调用后自动调用 `save()` 写回 `backend/database.json`，重启服务不会丢失数据。
  - 登录与注册签发 JWT；受保护接口校验 `Authorization` 请求头中的 Bearer Token。
- **主要接口**（完整参数与响应见 [Swagger 文档](http://localhost:5005/docs) 或 [backend/swagger.json](./backend/swagger.json)）：

| 方法与路径 | 鉴权 | 作用 |
| --- | --- | --- |
| `POST /admin/auth/register` | 否 | 注册新账户并返回 `token` |
| `POST /admin/auth/login` | 否 | 登录并返回 `token` |
| `POST /admin/auth/logout` | 是 | 标记当前账户会话退出 |
| `GET /store` | 是 | 获取当前用户的演示文稿数据 |
| `PUT /store` | 是 | 全量覆盖保存当前用户的演示文稿数据 |
| `GET /docs` | 否 | 打开 Swagger UI API 文档 |

## 功能与课程规格

英文原版把前端要求分为四组。下表是阅读索引，作业验收以原版的具体条款为准。

| 功能组 | 内容 |
| --- | --- |
| 账户（10%） | 注册、登录、退出，表单支持回车提交并呈现错误 |
| 演示文稿（10%） | 在控制台新建和查看文稿，编辑标题，创建、删除和切换幻灯片 |
| 幻灯片元素（15%） | 添加文字、图片、视频和代码，规格还包括元素拖动和缩放 |
| 进阶功能（15%） | 调整字体和背景、预览、更新页码 URL，以及过渡、重排和历史记录等要求 |

英文原版中带有 🙉🙉🙉 的条目仅适用于双人作业。原版还列有课程视频、代码质量和测试要求、浏览器兼容性、评分细则以及提交演练。

## 测试、检查与构建

**前端（在 `frontend/` 中执行）**

```sh
npm run lint     # ESLint 静态检查
npm test         # 打开 Cypress 测试界面（组件测试 / E2E 测试）
npm run build    # 构建生产包
```

`npm test` 交互式打开 Cypress，测试范围与步骤见 [TESTING.md](./TESTING.md)。运行 E2E 测试前请先确保前后端均已启动（`localhost:3001` 与 `localhost:5005`），并按需清理 `backend/database.json`。

**后端（在 `backend/` 中执行）**

```sh
npm test         # 运行 Jest + Supertest API 测试
npm run lint     # ESLint 检查 backend/src/*.js
npm run reset    # 删除 database.json 重置练习数据（执行前建议先备份）
```

## 仓库导航

| 路径 | 用途 |
| --- | --- |
| [frontend/](./frontend/) | React 17 前端源码、静态资源与 Cypress 测试 |
| [backend/](./backend/) | 课程提供的 Express 服务、Swagger 文档与 Jest API 测试 |
| [AGENTS.md](./AGENTS.md) | 面向 AI 编程助手的协作指南、规范与多 Agent 边界 |
| [TESTING.md](./TESTING.md) | Cypress 组件测试与 E2E 测试说明 |
| [A11Y.md](./A11Y.md) / [UIUX.md](./UIUX.md) | 可访问性和界面体验记录 |
| [BONUS.md](./BONUS.md) / [progress.csv](./progress.csv) | 额外功能与作业进度 |
| [README.en.md](./README.en.md) | 完整英文课程规格 |
