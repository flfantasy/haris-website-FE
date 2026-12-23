# haris-website-FE

个人网站的前端，使用 TypeScript、React 和 Vite 编写。后端仓库：[haris-website-BE](https://github.com/flfantasy/haris-website-BE)。

目前包含首页、登录页和注册页。

## 本地运行

1. 按后端仓库的 README 启动后端，默认地址为 `http://127.0.0.1:8080`。
2. 安装依赖并启动前端：

   ```bash
   npm install
   npm run dev
   ```

3. 打开 `http://127.0.0.1:5173`。

开发服务器将 `/api` 请求转发到后端，转发地址在 `vite.config.ts` 中设置。

## 构建

```bash
npm run build
```

构建命令先检查类型，再将静态文件输出到 `dist/`。

部署时需要满足两个条件：

- 前端和 `/api` 使用同一个域名，否则会话 Cookie 不生效。
- 找不到文件的路径返回 `index.html`，否则直接打开或刷新 `/login` 会返回 404。

## 目录

```text
src/api.ts      后端接口调用和错误文案
src/auth.tsx    登录状态
src/App.tsx     路由和页头
src/pages/      各页面
```
