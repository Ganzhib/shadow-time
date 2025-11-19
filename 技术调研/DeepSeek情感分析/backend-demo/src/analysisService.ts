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

import { analyzeWithDeepSeek } from './deepseekClient';
import { getThemeById, resolveTheme } from './themeEngine';
import { DiaryInput, EntityMap, SentimentResult } from './types';

const POSITIVE_LEXICON = ['开心', '快乐', '顺利', '期待', '成就', '阳光', '放松', '期待'];
const NEGATIVE_LEXICON = ['emo', '疲惫', '焦虑', '崩溃', '加班', '压力', '发呆', '迷茫'];
const STOP_WORDS = ['今天', '感觉', '就是', '然后', '但是', '还是', '有点'];

export async function runDiaryAnalysis(input: DiaryInput) {
  const fallback = runHeuristicPipeline(input);

  try {
    const deepseek = await analyzeWithDeepSeek(input);
    if (deepseek) {
      const theme = getThemeById(deepseek.recommendedThemeId) ?? resolveTheme(input, deepseek.sentiment);
      return {
        analysis: { ...deepseek, recommendedThemeId: theme.id },
        theme
      };
    }
  } catch (error) {
    console.warn('[deepseek] 调用失败，已回退本地规则', error);
  }

  return fallback;
}

function runHeuristicPipeline(input: DiaryInput) {
  const sentiment = detectSentiment(input);
  const keywords = extractKeywords(input);
  const entities = extractEntities(input);
  const theme = resolveTheme(input, sentiment);

  return {
    analysis: {
      sentiment,
      keywords,
      entities,
      recommendedThemeId: theme.id
    },
    theme
  };
}

export function detectSentiment(input: DiaryInput): SentimentResult {
  const content = `${input.content} ${input.tags.join(' ')}`;
  let score = 0;
  const reasons: string[] = [];

  POSITIVE_LEXICON.forEach((word) => {
    if (content.includes(word)) {
      score += 0.15;
      reasons.push(`触发积极词：${word}`);
    }
  });

  NEGATIVE_LEXICON.forEach((word) => {
    if (content.includes(word)) {
      score -= 0.2;
      reasons.push(`触发低落词：${word}`);
    }
  });

  const emotionBias = mapEmotionToBias(input.emotionHint);
  score += emotionBias;

  const bounded = Math.max(-1, Math.min(1, score));
  const normalized = (bounded + 1) / 2;

  let label: SentimentResult['label'] = 'neutral';
  if (normalized >= 0.66) label = 'positive';
  else if (normalized <= 0.4) label = 'negative';

  reasons.push(`情绪权重：${input.emotionHint}`);

  return {
    label,
    score: parseFloat(normalized.toFixed(2)),
    reasons
  };
}

function mapEmotionToBias(emotion: DiaryInput['emotionHint']): number {
  switch (emotion) {
    case 'happy':
    case 'excited':
      return 0.25;
    case 'emo':
      return -0.25;
    case 'tired':
      return -0.1;
    default:
      return 0;
  }
}

function extractKeywords(input: DiaryInput): string[] {
  const tokens = `${input.content} ${input.tags.join(' ')}`.split(/[\s，。！？,.!?]/);
  const counts: Record<string, number> = {};

  tokens.forEach((token) => {
    const word = token.trim();
    if (!word || STOP_WORDS.includes(word) || word.length === 1) return;
    counts[word] = (counts[word] ?? 0) + 1;
  });

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([word]) => word);
}

function extractEntities(input: DiaryInput): EntityMap {
  const peopleMatches = findMatches(input.content, [/和(.{1,4})一起/, /跟(.{1,4})见面/]);
  const placeMatches = findMatches(input.content, [/(在|到)(.{1,6})(?:咖啡店|公园|书店|公司|西湖)/]);
  const eventMatches = findMatches(input.content, [/参加(.{1,6})活动/, /完成(.{1,6})项目/, /(演练|复盘|总结)/]);

  const withTags = (list: string[]) => Array.from(new Set([...list, ...input.tags]));

  return {
    people: withTags(peopleMatches),
    places: withTags(placeMatches),
    events: withTags(eventMatches)
  };
}

function findMatches(text: string, patterns: RegExp[]): string[] {
  const results = new Set<string>();
  patterns.forEach((pattern) => {
    const regex = new RegExp(pattern, 'g');
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text))) {
      const captured = match[1] ?? match[0];
      const cleaned = captured.replace(/(在|和|跟|参加|完成)/g, '').trim();
      if (cleaned) {
        results.add(cleaned);
      }
    }
  });
  return Array.from(results);
}

