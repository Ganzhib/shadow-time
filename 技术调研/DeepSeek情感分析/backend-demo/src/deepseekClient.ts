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

import { fetch } from 'undici';
import { DiaryAnalysis, DiaryInput, EntityMap, SentimentResult } from './types';

const API_KEY = process.env.DEEPSEEK_API_KEY;
const API_URL = process.env.DEEPSEEK_API_URL ?? 'https://api.deepseek.com/chat/completions';
const MODEL = process.env.DEEPSEEK_MODEL ?? 'deepseek-chat';

const THEME_OPTIONS = [
  'dawn-warm-glow',
  'midnight-blue',
  'rainy-soft-focus',
  'focus-studio'
];

interface DeepSeekChoice {
  message?: {
    content?: string;
  };
}

interface DeepSeekResponse {
  choices?: DeepSeekChoice[];
}

export async function analyzeWithDeepSeek(input: DiaryInput): Promise<DiaryAnalysis | null> {
  if (!API_KEY) {
    console.warn('[deepseek] 未配置 DEEPSEEK_API_KEY，使用本地规则');
    return null;
  }

  const body = {
    model: MODEL,
    temperature: 0.3,
    messages: [
      {
        role: 'system',
        content:
          '你是情绪分析助手，请严格返回 JSON，字段为 sentiment(label: positive|neutral|negative, score 0-1, reasons[])、keywords[]、entities{people[],places[],events[]}、recommendedThemeId(必须从 dawn-warm-glow/midnight-blue/rainy-soft-focus/focus-studio 中选择其一)。'
      },
      {
        role: 'user',
        content: `结合以下日记内容进行分析：${JSON.stringify(input)}`
      }
    ]
  };

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`
    },
    body: JSON.stringify(body)
  });
  console.log('[deepseek] 调用 API 成功，响应：', response.status, response.statusText);
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`DeepSeek API 调用失败：${response.status} ${errorText}`);
  }

  const payload = (await response.json()) as DeepSeekResponse;
  const content = payload.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error('DeepSeek API 没有返回内容');
  }

  const jsonText = extractJson(content);
  if (!jsonText) {
    throw new Error('未能从 DeepSeek 响应中解析 JSON');
  }

  const parsed = JSON.parse(jsonText);
  return normalizeDeepSeekAnalysis(parsed);
}

function extractJson(text: string): string | null {
  const match = text.match(/\{[\s\S]*\}/);
  return match ? match[0] : null;
}

function normalizeDeepSeekAnalysis(raw: any): DiaryAnalysis {
  return {
    sentiment: normalizeSentiment(raw.sentiment),
    keywords: Array.isArray(raw.keywords) ? raw.keywords.map(String).slice(0, 6) : [],
    entities: normalizeEntities(raw.entities),
    recommendedThemeId: THEME_OPTIONS.includes(raw.recommendedThemeId)
      ? raw.recommendedThemeId
      : THEME_OPTIONS[0]
  };
}

function normalizeSentiment(raw: any): SentimentResult {
  const label: SentimentResult['label'] =
    raw?.label === 'positive' || raw?.label === 'negative' ? raw.label : 'neutral';
  const score =
    typeof raw?.score === 'number' && raw.score >= 0 && raw.score <= 1
      ? raw.score
      : 0.5;
  const reasons = Array.isArray(raw?.reasons) ? raw.reasons.map(String) : [];
  return { label, score: Number(score.toFixed(2)), reasons };
}

function normalizeEntities(raw: any): EntityMap {
  return {
    people: Array.isArray(raw?.people) ? raw.people.map(String) : [],
    places: Array.isArray(raw?.places) ? raw.places.map(String) : [],
    events: Array.isArray(raw?.events) ? raw.events.map(String) : []
  };
}

