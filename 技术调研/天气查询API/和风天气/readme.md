## 和风天气 API 前后端 Demo 指南

> 目的：在正式集成 `Shadow-Time/backend` 之前完成天气接口选型、验证与前后端打通。JWT 流程参考官方文档：[QWeather 身份认证 - JSON Web Token](https://dev.qweather.com/docs/configuration/authentication/#json-web-token)。

### 目录结构

- `backend-demo/`：Express + TS 的最小天气服务，封装和风天气 `/v7/weather/now`。
- `frontend-demo/`：Vite 静态页面，可输入 location/lang/unit 调用上面后端。

### 1. 环境变量

1. 注册 [和风天气开发版](https://dev.qweather.com/)，在「项目管理」中新建项目，记录 `项目 ID`。
2. 本地生成 Ed25519 密钥对（可使用 `openssl genpkey -algorithm ED25519 ...`），上传公钥到控制台，创建 JWT 凭据并记录 `凭据 ID (kid)`。
3. 在 `backend-demo/` 目录执行：
   ```bash
   cp env.example .env
   ```
4. 修改 `.env`（私钥二选一配置，勿同时填写）：
   ```
   QWEATHER_PROJECT_ID=your_project_id
   QWEATHER_KEY_ID=your_credential_id
   QWEATHER_PRIVATE_KEY_PATH=/absolute/path/to/ed25519-private.pem
   # 或者
   # QWEATHER_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
   PORT=4173
   ```
5. 若需要代理访问，可在启动命令外设置系统级 `HTTPS_PROXY` / `HTTP_PROXY`。

## 天气查询 API 方案

- 选型：和风天气（QWeather）`/v7/weather/now` 实时天气接口，免费开发版即可覆盖核心城市并支持经纬度/城市名检索，响应时间 < 500 ms，含体感温度、湿度、风速等字段，可满足情绪记录联动场景。
- 鉴权：使用官方推荐的 JWT（EdDSA/Ed25519）方案，通过 `Authorization: Bearer <token>` 头部完成签名校验，兼容 SDK 5+ 并提升安全性。
- 速率：免费版 1000 次/日，单 Key 并发 20 QPS，满足当前需求并可按量升级。

## 快速开始

```bash
cd backend
cp .env.example .env # 确保包含 QWEATHER_* JWT 变量
npm install
npm run dev
```

## 天气查询 demo

```bash
# 使用 tsx 运行 demo：location 形如 城市ID / "经度,纬度" / 城市名
npx tsx scripts/weather-demo.ts 101010100 zh i
```

输出示例：

```
{
  "location": "101010100",
  "fetchedAt": "...",
  "now": {
    "temp": "24",
    "text": "Cloudy",
    "...": "..."
  }
}
```

## REST API

- `GET /api/weather/now?location=101010100&lang=zh&unit=m`：返回当前天气（默认 location=北京，如需经纬度可传 `116.41,39.92`）。

### 2. 启动后端 Demo

```bash
cd 技术调研/天气查询API/backend-demo
npm install
npm run dev
# GET http://localhost:4173/api/weather/now?location=101010100
```

接口入参与返回值：

- `location`：城市 ID、地名或 `经度,纬度`（默认 `101010100` 北京）
- `lang`：`zh` / `en` 等语言代码
- `unit`: `m` (metric) / `i` (imperial)
- 返回 `{ location, fetchedAt, link, now{...}, refer }`

### 3. 启动前端 Demo

```bash
cd 技术调研/天气查询API/frontend-demo
npm install
npm run dev
# 浏览器访问 http://127.0.0.1:5173
```

页面操作：

- 输入 `location/lang/unit/backend URL`
- 点击 “Fetch Weather” 查看 JSON；默认指向本地 4173 端口

### 4. 验证 Checklist

- [ ] `.env` 配置正确，后端能够读取私钥并成功生成 JWT
- [ ] 浏览器可通过前端 Demo 访问并展示实时天气
- [ ] 错误情况（缺少凭据、无效城市）能够在页面显示
- [ ] 记录请求/响应示例，用于后续文档

### 5. 迁移到 `backend`

- 把 `backend-demo/src/weatherService.ts` 与路由逻辑迁移到主项目 `backend/src/services`、`backend/src/routes`
- `frontend-demo` 中的请求示例可复用于 Web/Mobile 端组件
- 更新主仓库文档与 `.env` 模板，说明 `QWEATHER_PROJECT_ID/QWEATHER_KEY_ID/QWEATHER_PRIVATE_KEY(_PATH)` 的配置方式

完成上述步骤后，即可在 `Shadow-Time` 主后端中安全接入天气接口。
