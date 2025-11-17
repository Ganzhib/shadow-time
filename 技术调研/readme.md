# 技术方案调研

## 调研总览

- 核心方向：多端记录体验、实时同步、视觉主题系统、AI 轻分析、数据安全与存储、推送与部署
- 目标产物：每个方向形成结论清单（选型+理由+风险+PoC结果），汇总为“首版可落地实施方案”
- 约束：Android 优先（React Native + Expo）、数据层（Supabase + Drizzle ORM）、AI（DeepSeek/百度 NLP）、同步（WebSocket 优先、弱网兜底）

## 输出物清单

- 选型表：方案A/B/C、优劣、成本、风险、结论
- PoC结果：环境、步骤、性能数据、问题与改进
- 接口契约：请求/响应、错误码、速率限制
- 规范清单：主题 JSON、消息协议、索引与查询 DSL、RLS 规则

## 执行路线图（3 周）

- 第1周：移动端采集 PoC、Web 编辑 PoC、WebSocket 同步 PoC、主题映射与 JSON Schema
- 第2周：AI 适配层 PoC、情绪趋势与关键词云、ECharts/D3 看板 PoC、RLS 策略与私密加密
- 第3周：智能搜索与年度总结 PoC、推送与提醒、Docker 化与预生产部署、性能与弱网测试

## 模块调研任务

### 移动端采集（文本/图文/情绪速记）

- 需调研：语音转文字离线可用性、相机/相册/定位权限与能力、涂鸦实现方案与性能
- 候选：expo-camera、expo-media-library、expo-location、react-native-skia；语音：Android SpeechRecognizer/Vosk/云端
- PoC：拍照→保存→读取定位→涂鸦→上传；语音识别短句；弱网下缓存与重试
- 验收：拍照/定位成功率≥95%，涂鸦流畅（60fps）、语音识别准确率主观可用

### Web 编辑与整理

- 需调研：Markdown 范围、附件上传、卡片拖拽、主题皮肤机制
- 候选：React+TS+Tailwind、Framer Motion、dnd-kit
- PoC：编辑器（Markdown/上传/皮肤切换）、卡片拖拽排序
- 验收：同步刷新延时≤1s、与移动端状态一致

### 即时同步（≤1 秒）

- 需调研：连接管理、心跳与重连、离线缓存与冲突合并
- 候选：原生 ws/Socket.IO，客户端缓存 IndexedDB/AsyncStorage
- PoC：消息协议（create/update/delete）、断网→重连→补发
- 验收：弱网自动重连；离线写入在线后合并无丢失

### 主题系统与氛围

- 需调研：时间/天气/情绪→主题映射、主题 JSON Schema、滤镜强度与性能
- 候选：和风天气 API；前端主题 JSON（配色/纹理/动画）
- PoC：根据条件切换主题、移动端滤镜强度调节
- 验收：切换无闪烁；移动端 60fps

### 展示交互（时光轴+卡片）

- 需调研：分组与虚拟列表、交互动画边界（上浮/气泡/时光滤镜）
- 候选：react-virtual、Framer Motion
- PoC：大数据量时光轴、卡片动效
- 验收：2 万条滚动不卡顿；动效延迟≤16ms

### AI 记忆图谱

- 需调研：情绪趋势、关键词云、实体识别接口与准确率
- 候选：Node+Express 适配层；DeepSeek（LLM）、百度 NLP（情感/实体）
- PoC：统一输出 sentiment/keywords/entities；限流与重试
- 验收：分析延时≤2s/条（异步）；准确率主观≥80%

### 可视化看板（ECharts/Canvas/D3）

- 需调研：交互（切换、筛选、拖拽）、移动端适配
- 候选：ECharts（折线/饼）、Canvas 词云、D3 关联图谱
- PoC：三类图表与数据契约
- 验收：交互流畅；筛选刷新一致

### 智能搜索与年度总结

- 需调研：索引策略与查询 DSL、报告模板化
- 候选：Postgres FTS/pg_trgm；LLM 生成+模板渲染
- PoC：复合查询接口、报告生成与导出（图片/文档）
- 验收：复杂查询≤300ms；报告≤5s

### 数据存储与安全

- 需调研：表结构、RLS、私密日记端侧加密与密钥管理
- 候选：Supabase（Postgres）+ Drizzle ORM；WebCrypto AES-GCM
- PoC：ER 图、Drizzle schema、RLS 策略、端侧加密解密流程
- 验收：未授权严格 403；服务端不可解密私密内容

### 推送与提醒

- 需调研：Android 推送通道、Web 通知权限与策略
- 候选：极光推送（jpush-react-native）、Notification API
- PoC：重复事件识别规则、推送封装
- 验收：到达率≥90%；识别准确

### 部署与运维

- 需调研：容器化、环境变量管理、日志与监控
- 候选：Docker（前后端/分析服务）、阿里云服务器、Aliyun OSS
- PoC：Dockerfile/Compose、CI/CD、预生产环境
- 验收：一键部署成功；成本与配额可控

## 今日行动清单

- 初始化三端骨架与 PoC 占位；起 ws 服务并连通两端；创建 Supabase 项目与基础表；注册和风天气 Key 并验证接口；收集 AI 接口配额与限流信息

## 今日行动清单

- 初始化三端骨架与 PoC 占位；起 ws 服务并连通两端；创建 Supabase 项目与基础表；注册和风天气 Key 并验证接口；收集 AI 接口配额与限流信息

### 分步执行（命令+骨架）

- 初始化项目

  - 移动端：`npx create-expo-app shadow-time-mobile -t expo-template-blank-typescript`
  - 能力安装：`cd shadow-time-mobile && npx expo install expo-camera expo-media-library expo-location && npm i @shopify/react-native-skia`
  - Web 端：`npm create vite@latest shadow-time-web -- --template react-ts`
  - 样式/动画：`cd shadow-time-web && npm i tailwindcss postcss autoprefixer framer-motion echarts && npx tailwindcss init -p`
  - 后端：`mkdir shadow-time-server && cd shadow-time-server && npm init -y && npm i express ws drizzle-orm pg dotenv zod && npm i -D typescript ts-node @types/express`
- 实时同步 PoC

  - 后端 ws 服务：在 `shadow-time-server/src/index.ts` 写入
    ```ts
    import express from 'express';
    import { WebSocketServer } from 'ws';
    const app = express(); const server = app.listen(3001);
    const wss = new WebSocketServer({ server });
    wss.on('connection', ws => { ws.on('message', m => wss.clients.forEach(c=>c.send(m.toString()))); });
    ```
  - 消息协议：`{"event":"create|update|delete","payload":{"id","content","emotion","tags","ts"}}`
  - Web 端接入：在页面创建 `new WebSocket('ws://localhost:3001')`，收到消息更新列表
  - 移动端接入：使用 `WebSocket` 同步发送/接收，断网后缓存至 `AsyncStorage`，在线后补发
- Supabase 初始化

  - 创建项目并获取 `SUPABASE_URL` 与 `SUPABASE_ANON_KEY`
  - Drizzle 基础表（示例）：`entries(id uuid pk, user_id uuid, content text, image_url text, emotion text, tags text[], place text, created_at timestamptz, updated_at timestamptz, private boolean, enc_blob bytea)`
  - RLS 规则：仅 `user_id = auth.uid()` 可读写；`private=true` 仍仅本人可读
- 和风天气接入

  - 注册 Key，验证：`curl "https://devapi.qweather.com/v7/weather/now?location=101210101&key=YOUR_KEY"`
  - 字段使用：`now.text`（天气现象）、`now.temp`（温度），与时间段/情绪映射主题
- AI 接口配额与测试

  - 收集：DeepSeek/百度 NLP 免费额度与速率限制
  - 测试：示例请求体包含日记文本，返回 `sentiment`、`keywords[]`、`entities{person,place,event}`

### 验收

- ws 延时≤1s；离线补偿无丢失
- Supabase RLS 生效；私密内容不可被他人读
- 天气接口响应稳定；主题映射正确
- AI 返回字段完整，延时可接受
