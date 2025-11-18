# DeepSeek 情感分析调研 Demo

根据 `Shadow Time` 总体 readme 中的「AI 记忆图谱 + 主题联动」要求，构建了一个极简但完整的前后端链路（输入 → AI 分析 → 主题推荐 → 可视化）。所有代码位于本目录：

- `backend-demo/`：Node.js + Express + Zod + 内存存储，提供情感分析／关键词提取／实体关联／主题推荐 API。
- `frontend-demo/`：原生 HTML + JS + Chart.js，模拟 Web 端的「深度整理 + 看板」体验，可直接消费上述接口。

## 快速运行

0. **配置环境变量**
   ```bash
   cd 技术调研/DeepSeek情感分析/backend-demo
   cp env.example .env
   # 将 DEEPSEEK_API_KEY 替换为你的真实密钥
   ```

1. **启动后端**
   ```bash
   cd 技术调研/DeepSeek情感分析/backend-demo
   npm install
   npm run dev
   ```
   默认为 `http://localhost:4002`，会在有密钥时自动调用 DeepSeek API。

2. **启动前端**
   ```bash
   cd 技术调研/DeepSeek情感分析/frontend-demo
   npm install
   npm run dev
   ```
   默认由 Vite 起在 `http://localhost:5173`，会热更新 `index.html` / `app.js`。

3. **体验链路**
   - 表单模拟移动端“随手记”，填写后立即调用 `/api/diaries`。
   - Web 面板实时刷新时光轴、情绪分布、关键词云、关联节点以及推荐主题。
   - 「一键填充示例数据」帮助快速验证整体效果。

## 接口契约（摘自 readme 需求并落地）

### POST `/api/diaries`

**Request**
```json
{
  "content": "2025.11.17 下午，带着开心的情绪，因为代码调通。",
  "timestamp": "2025-11-17T15:20:00.000Z",
  "weather": { "code": "sunny", "text": "晴", "temperature": 22 },
  "location": "西湖咖啡店",
  "emotionHint": "happy",
  "tags": ["代码调通", "咖啡"]
}
```

**Response（核心字段与需求保持一致）**
```json
{
  "data": {
    "id": "abc123",
    "analysis": {
      "sentiment": { "label": "positive", "score": 0.82, "reasons": ["..."] },
      "keywords": ["代码调通", "咖啡"],
      "entities": { "people": [], "places": ["西湖咖啡店"], "events": ["代码调通"] },
      "recommendedThemeId": "dawn-warm-glow"
    },
    "theme": {
      "id": "dawn-warm-glow",
      "name": "晨光暖调",
      "palette": { "primary": "#FFB347", "...": "..." },
      "background": { "gradient": "..." },
      "animation": { "type": "breathing", "intensity": "subtle" }
    },
    "...": "..."
  }
}
```

### GET `/api/analytics/summary`

汇总多条日记，输出：

- `emotionDistribution`：满足“情绪趋势/占比”需求；
- `trend`：可直接喂给折线图（本 demo 简化为柱状展示）；
- `keywordCloud`：前端 chip 形式展示；
- `associations`：人/地点/事件节点，用于“记忆图谱”调研；
- `popularThemes`：最近的主题热度，辅助主题系统验证。

## 关键取舍说明

- **AI 调用**：由于 DeepSeek API 需密钥，本 PoC 以内置规则模拟 NLP 输出，但结构与实际接口保持一致，可直接替换为真实请求。
- **存储**：为了快速验证链路，采用内存存储；正式落地时可接入 Supabase + Drizzle（与主项目一致）。
- **Web 端**：使用最小依赖（Chart.js CDN），重点突出交互流程及数据契约，方便后续迁移到 Next.js 代码仓。

> 后续若需要将 demo 集成至主应用，可复用当前 contract，将 `runDiaryAnalysis` 改为调真实的 DeepSeek/百度 NLP，并把 `InMemoryDiaryStore` 换成 Supabase。
