# Shadow-Time 后端

## 环境变量

后端依赖 Supabase、NLP 可选 Key，以及和风天气（QWeather）的 JWT 凭据。创建 `.env` 文件并填入以下字段：

- `PORT`：可选，默认 `4000`
- `SUPABASE_URL`、`SUPABASE_KEY`：来自 Supabase 控制台
- `NLP_API_KEY`：可选，NLP 服务所需 Key
- `QWEATHER_PROJECT_ID`：在 QWeather 控制台项目详情页查看
- `QWEATHER_KEY_ID`：创建 JWT 凭据后获得的 `kid`
- `QWEATHER_PRIVATE_KEY_PATH` 或 `QWEATHER_PRIVATE_KEY`：Ed25519 私钥文件路径或 PEM 内容（二选一）
- `WEATHER_API_URL`：可选，默认 `https://devapi.qweather.com/v7/weather/now`

> QWeather JWT 签发流程详见官方文档：[https://dev.qweather.com/docs/configuration/authentication/#json-web-token](https://dev.qweather.com/docs/configuration/authentication/#json-web-token)。

## 天气服务

`WeatherService` 通过 Ed25519 私钥生成短效 JWT，在调用 `/v7/weather/now` 时通过 `Authorization: Bearer <token>` 头部完成鉴权。相比旧的 API Key 查询参数，这一方案更安全，并与 QWeather SDK 5+ 的限制保持一致。

### API

- `GET /api/weather/now?location=101010100&lang=zh&unit=m`
  - 默认 `location=101010100`（北京），支持地名或 `经度,纬度`
  - `lang` 可选，传 `zh`/`en` 等语言代码
  - `unit` 传 `m` 或 `i`
  - 响应：`{ location, fetchedAt, link, now{...}, refer }`