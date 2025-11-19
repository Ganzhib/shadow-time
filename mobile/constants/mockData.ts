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

export type ScenePreset = {
  id: string;
  label: string;
  slot: 'morning' | 'noon' | 'night' | 'work' | 'study' | 'chill';
  helperText: string;
  suggestion: string;
};

export type EmotionPreset = {
  id: string;
  label: string;
  icon: string;
  tone: string;
  keywords: string[];
  summary: string;
};

export type PhotoStory = {
  id: string;
  title: string;
  location: string;
  takenAt: string;
  filter: '暖光' | '冷调' | '夜光';
  caption: string;
  accent: string;
};

export type ThemePreset = {
  id: string;
  name: string;
  time: string;
  weather: string;
  mood: string;
  gradient: [string, string];
  texture: string;
};

export type TimelineMonth = {
  id: string;
  label: string;
  insight: string;
  trend: 'up' | 'down';
};

export type TimelineEntry = {
  id: string;
  title: string;
  time: string;
  mood: string;
  sentiment: number;
  location?: string;
  highlight?: boolean;
};

export type DiaryCollection = {
  id: string;
  title: string;
  count: number;
  accent: string;
  snippet: string;
};

export type MemoryInsight = {
  label: string;
  value: string;
  description: string;
};

export const scenePresets: ScenePreset[] = [
  {
    id: 'sunrise',
    label: '晨间',
    slot: 'morning',
    helperText: '默认补全「2025.11.18 清晨」开头',
    suggestion: '2025.11.18 清晨，窗外第一束光刚好踩在桌面上，我决定给今天打个暖色的底。',
  },
  {
    id: 'noon-focus',
    label: '午后',
    slot: 'study',
    helperText: '适合学习 / 工作片段',
    suggestion: '午后在咖啡店调通了一段代码，空气里有豆香和一点点松弛感。',
  },
  {
    id: 'evening',
    label: '晚间',
    slot: 'night',
    helperText: '默认添加「晚间」气氛',
    suggestion: '2025.11.18 晚间，城市被霓虹包裹，我把耳机音量调小，让情绪慢慢沉下去。',
  },
  {
    id: 'work',
    label: '工作',
    slot: 'work',
    helperText: '同步 Web 模板的语气',
    suggestion: '工作流进入深水区，但在无数调试里，我还是捕捉到了灵感的微光。',
  },
  {
    id: 'chill',
    label: '放松',
    slot: 'chill',
    helperText: '休息 / 出行场景',
    suggestion: '给今天的放空盖个章：海风、落日、和一杯被晒得温热的汽水。',
  },
];

export const emotionPresets: EmotionPreset[] = [
  {
    id: 'joy',
    label: '开心',
    icon: '🌤️',
    tone: '#FCE7B2',
    keywords: ['代码调通', '朋友聚餐'],
    summary: '今天的成就感占主导，空气都变得轻快。',
  },
  {
    id: 'calm',
    label: '平静',
    icon: '🌫️',
    tone: '#C7D8FF',
    keywords: ['雨夜', '咖啡'],
    summary: '节奏被雨声放慢，思绪在键盘间延展。',
  },
  {
    id: 'focus',
    label: '专注',
    icon: '🧠',
    tone: '#C9F0E7',
    keywords: ['学习笔记', '长段阅读'],
    summary: '进入心流的几小时，时间像被折叠。',
  },
  {
    id: 'emo',
    label: 'emo',
    icon: '🌧️',
    tone: '#B5C1FF',
    keywords: ['加班', '错过晚饭'],
    summary: '有点疲惫，但也提醒自己停下来深呼吸。',
  },
  {
    id: 'excited',
    label: '兴奋',
    icon: '✨',
    tone: '#FFD6E8',
    keywords: ['夜跑', '星空'],
    summary: '能量值直接拉满，连街灯都像在回应我。',
  },
];

export const photoStories: PhotoStory[] = [
  {
    id: 'sea',
    title: '海边散步',
    location: '厦门 · 黄厝海岸',
    takenAt: '17:42 · 清风',
    filter: '暖光',
    caption: '落日把海浪染成米金色，我把脚步调成 0.75 倍速。',
    accent: '#F7C87C',
  },
  {
    id: 'rain',
    title: '雨夜 coding',
    location: '杭州 · 城西',
    takenAt: '21:15 · 小雨',
    filter: '冷调',
    caption: '雨点在人行道上打出节拍，屏幕里的光更显沉静。',
    accent: '#6ED0F6',
  },
  {
    id: 'city',
    title: '和朋友夜跑',
    location: '上海 · 徐汇滨江',
    takenAt: '20:10 · 晴',
    filter: '夜光',
    caption: '呼吸声、音乐和脚步在同一个节奏里，情绪被重新点亮。',
    accent: '#9E8BFF',
  },
];

export const themePresets: ThemePreset[] = [
  {
    id: 'dawn',
    name: '晨光暖调',
    time: '清晨',
    weather: '晴',
    mood: '开心',
    gradient: ['#FEE2B8', '#F8BBD0'],
    texture: '柔光粒子',
  },
  {
    id: 'midnight',
    name: '静谧深蓝',
    time: '深夜',
    weather: '阴',
    mood: '平静',
    gradient: ['#0B0F2B', '#1F2A44'],
    texture: '星空闪烁',
  },
  {
    id: 'rainy',
    name: '雨幕霓虹',
    time: '傍晚',
    weather: '小雨',
    mood: 'emo',
    gradient: ['#1C1F3B', '#4A5C79'],
    texture: '玻璃雨滴',
  },
];

export const timelineMonths: TimelineMonth[] = [
  { id: '2025-09', label: '09 月', insight: '旅行合集', trend: 'up' },
  { id: '2025-10', label: '10 月', insight: '学习 46%', trend: 'down' },
  { id: '2025-11', label: '11 月', insight: '情绪偏暖', trend: 'up' },
];

export const todayTimeline: TimelineEntry[] = [
  { id: '1', title: '晨间冥想', time: '08:05', mood: '专注', sentiment: 0.74, location: '家', highlight: true },
  { id: '2', title: '雨夜 coding', time: '11:20', mood: '平静', sentiment: 0.63, location: '城西咖啡店' },
  { id: '3', title: '午后咖啡', time: '15:10', mood: '放松', sentiment: 0.57 },
  { id: '4', title: '和朋友夜跑', time: '21:30', mood: '兴奋', sentiment: 0.82, location: '滨江' },
];

export const diaryCollections: DiaryCollection[] = [
  { id: 'trip', title: '2025 苏州旅行', count: 12, accent: '#F7C87C', snippet: '石桥与雨巷的连载故事' },
  { id: 'study', title: '秋季学习打卡', count: 28, accent: '#6ED0F6', snippet: '算法 / 英语 / 复盘' },
  { id: 'night', title: '夜晚气象站', count: 9, accent: '#9E8BFF', snippet: '深夜情绪记录' },
];

export const memoryInsights: MemoryInsight[] = [
  { label: '本周开心', value: '62%', description: '情绪曲线持续走高' },
  { label: '关键词', value: '代码 · 朋友', description: '高频词稳居前二' },
  { label: '关联节点', value: '28', description: '人物 / 地点 / 事件' },
];

export const emotionTrendWeek = [
  { day: 'Mon', value: 0.52 },
  { day: 'Tue', value: 0.61 },
  { day: 'Wed', value: 0.74 },
  { day: 'Thu', value: 0.48 },
  { day: 'Fri', value: 0.79 },
  { day: 'Sat', value: 0.66 },
  { day: 'Sun', value: 0.7 },
];

export const keywordCloud = [
  { text: '代码', weight: 22 },
  { text: '朋友', weight: 20 },
  { text: '旅行', weight: 18 },
  { text: '咖啡', weight: 16 },
  { text: '夜跑', weight: 14 },
  { text: '雨夜', weight: 12 },
  { text: '阅读', weight: 10 },
];

export const associationGraph = [
  { source: '我', target: '小李', type: '人物' },
  { source: '我', target: '西湖', type: '地点' },
  { source: '我', target: '黄厝海岸', type: '地点' },
  { source: '小李', target: '咖啡', type: '事件' },
  { source: '西湖', target: '旅行', type: '事件' },
];


