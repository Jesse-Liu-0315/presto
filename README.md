# Presto

[English original · COMP6080 assignment specification](./README.en.md)

Presto 是一个在线幻灯片编辑器，源于 UNSW COMP6080 的 React 前端作业。用户登录后可以管理演示文稿、编辑幻灯片，并预览播放效果。前端使用 React、React Router 和 Ant Design，课程提供的 Express 后端通过 HTTP API 保存账户和演示文稿数据。

这里介绍如何运行项目及如何查找相关资料。课程的完整功能规格、评分标准、协作要求、原创性政策和提交规则收录在[英文原版](./README.en.md)。

## 本地运行

需要 Node.js 和 npm。在两个终端中分别启动后端和前端。以下命令均从项目根目录执行。

**终端一 · 后端**

```sh
cd backend
npm install
npm start
```

后端默认在 [localhost:5005](http://localhost:5005) 提供 API 文档。后端运行端口和前端连接配置应保持一致，前端配置位于 [frontend/src/config.js](./frontend/src/config.js)。

**终端二 · 前端**

```sh
cd frontend
npm install
npm start
```

打开 [localhost:3000](http://localhost:3000)。注册测试账号后，从控制台创建演示文稿，再进入编辑页面。

## 功能与课程规格

英文原版把前端要求分为四组。下表是阅读索引，作业验收以原版的具体条款为准。

| 功能组 | 内容 |
| --- | --- |
| 账户（10%） | 注册、登录、退出，表单支持回车提交并呈现错误 |
| 演示文稿（10%） | 在控制台新建和查看文稿，编辑标题，创建、删除和切换幻灯片 |
| 幻灯片元素（15%） | 添加文字、图片、视频和代码，规格还包括元素拖动和缩放 |
| 进阶功能（15%） | 调整字体和背景、预览、更新页码 URL，以及过渡、重排和历史记录等要求 |

英文原版中带有 🙉🙉🙉 的条目仅适用于双人作业。原版还列有课程视频、代码质量和测试要求、浏览器兼容性、评分细则以及提交演练。

## 测试与构建

在 `frontend/` 中执行：

```sh
npm run lint
npm test
npm run build
```

`npm test` 打开 Cypress 测试界面。测试范围见 [TESTING.md](./TESTING.md)。后端测试可在 `backend/` 执行 `npm test`。

后端数据会保存在 `database.json`，停止进程不会清除已有数据。需要重置练习数据时，可以先备份文件，再在 `backend/` 执行 `npm run reset`。该命令会删除现有数据库文件。

## 仓库导航

| 路径 | 用途 |
| --- | --- |
| [frontend/](./frontend/) | React 前端、页面与 Cypress 测试 |
| [backend/](./backend/) | 课程提供的 Express 服务与 API 测试 |
| [A11Y.md](./A11Y.md) / [UIUX.md](./UIUX.md) | 可访问性和界面体验记录 |
| [BONUS.md](./BONUS.md) / [progress.csv](./progress.csv) | 额外功能与作业进度 |
| [README.en.md](./README.en.md) | 完整英文课程规格 |
