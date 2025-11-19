/**
 * Copyright (c) 2025 甘智斌
 * 
 * Shadow-Time (流影时光) is licensed under Mulan PSL v2.
 * You can use this software according to the terms and conditions of the Mulan PSL v2.
 * You may obtain a copy of Mulan PSL v2 at:
 *         http://license.coscl.org.cn/MulanPSL2
 * 
 * THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
 * EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
 * MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
 * See the Mulan PSL v2 for more details.
 * 
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { z } from 'zod';
import { InMemoryDiaryStore } from './memoryStore';
import { listThemes } from './themeEngine';
import { DiaryInput } from './types';

const app = express();
const port = Number(process.env.PORT ?? 4002);
const store = new InMemoryDiaryStore();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

const diaryInputSchema = z.object({
  content: z.string().min(5),
  timestamp: z
    .string()
    .datetime()
    .or(z.string().refine((value) => !Number.isNaN(Date.parse(value)), '无效的时间格式')),
  weather: z.object({
    code: z.string(),
    text: z.string(),
    temperature: z.number()
  }),
  location: z.string().min(1),
  emotionHint: z.enum(['happy', 'calm', 'emo', 'tired', 'excited']),
  tags: z.array(z.string()).default([])
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'deepseek-emotion-demo' });
});

app.get('/api/themes', (_req, res) => {
  res.json({ data: listThemes() });
});

app.post('/api/diaries', async (req, res) => {
  try {
    const parsed = diaryInputSchema.parse(req.body) as DiaryInput;
    const entry = await store.create(parsed);
    res.json({ data: entry });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: '参数不合法', details: error.flatten() });
      return;
    }
    res.status(500).json({ error: '创建失败', details: (error as Error).message });
  }
});

app.get('/api/diaries', (_req, res) => {
  res.json({ data: store.list() });
});

app.get('/api/analytics/summary', (_req, res) => {
  res.json({ data: store.summarize() });
});

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[demo-error]', err);
  res.status(500).json({ error: '服务器开小差了', details: err.message });
});

app.listen(port, () => {
  console.log(`DeepSeek 情感分析 demo API 已启动：http://localhost:${port}`);
});

