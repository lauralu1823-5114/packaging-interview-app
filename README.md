# 包装快访助手

一个基于 Next.js + TypeScript + Tailwind CSS 的轻量在线 Web App，用于内部面对面快速访谈：登录、上传包装/Logo图片、录入访谈、自动保存草稿、记录管理、统计看板、AI整理入口、CSV/Excel/报告导出。

## 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:3000 ，默认演示密码：`admin123`。

## 生产环境变量

- `NEXT_PUBLIC_DEMO_PASSWORD`：演示登录密码。未设置时为 `admin123`。
- `OPENAI_API_KEY`：可选，服务端 AI 分析 Key，绝不能放在前端。
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`：接入 Supabase 时使用。
- `SUPABASE_SERVICE_ROLE_KEY`：仅服务端使用，不得暴露到浏览器。

## Supabase 数据库结构

见 `supabase/schema.sql`。该结构按设置、访谈主表、包装反馈、Logo反馈、提升建议、速记、AI分析结果拆分，便于筛选和统计。

## 部署到 Vercel

1. 将仓库推送到 GitHub。
2. 在 Vercel 选择 **Add New Project**，导入该 GitHub 仓库。
3. Framework 选择 Next.js，Build Command 使用 `npm run build`。
4. 在 Environment Variables 填写上方变量。
5. Deploy 后打开 Vercel 生成的网址测试登录、录入、汇总和导出。

## 当前说明

当前版本提供可直接运行的在线 MVP。若未配置 Supabase，本地/线上浏览器会使用 localStorage 持久化演示数据和用户录入，包含 20 条口语化模拟访谈数据。接入 Supabase 后可按 `supabase/schema.sql` 扩展为跨设备云端持久化。
