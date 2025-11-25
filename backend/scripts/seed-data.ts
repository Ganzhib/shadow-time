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
 * @fileoverview Database seed data script
 * @author 甘智斌
 * @created 2025
 */

import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Create Supabase client directly without full env validation
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing required environment variables: SUPABASE_URL and SUPABASE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Theme seed data
const themes = [
  {
    name: '晨曦微光',
    time: 'morning',
    weather: 'sunny',
    mood: 'energetic',
    gradient: ['#FFE5B4', '#FFD700'],
    texture: 'soft-glow',
    preview: null,
  },
  {
    name: '午后暖阳',
    time: 'afternoon',
    weather: 'sunny',
    mood: 'happy',
    gradient: ['#FFA500', '#FF8C00'],
    texture: 'warm-light',
    preview: null,
  },
  {
    name: '黄昏余晖',
    time: 'evening',
    weather: 'clear',
    mood: 'calm',
    gradient: ['#FF6B6B', '#C44569'],
    texture: 'sunset-glow',
    preview: null,
  },
  {
    name: '静谧夜空',
    time: 'night',
    weather: 'clear',
    mood: 'peaceful',
    gradient: ['#2C3E50', '#34495E'],
    texture: 'starry-night',
    preview: null,
  },
  {
    name: '雨中漫步',
    time: 'afternoon',
    weather: 'rainy',
    mood: 'melancholic',
    gradient: ['#667EEA', '#764BA2'],
    texture: 'rain-drops',
    preview: null,
  },
  {
    name: '云端梦境',
    time: 'morning',
    weather: 'cloudy',
    mood: 'dreamy',
    gradient: ['#A8DADC', '#457B9D'],
    texture: 'soft-clouds',
    preview: null,
  },
  {
    name: '森林清晨',
    time: 'morning',
    weather: 'clear',
    mood: 'refreshed',
    gradient: ['#52B788', '#2D6A4F'],
    texture: 'nature-fresh',
    preview: null,
  },
  {
    name: '海边日落',
    time: 'evening',
    weather: 'clear',
    mood: 'romantic',
    gradient: ['#F4A261', '#E76F51'],
    texture: 'ocean-waves',
    preview: null,
  },
];

// Template seed data
const templates = [
  {
    name: '每日记录',
    description: '记录日常生活的点点滴滴',
    category: 'daily',
    preview: null,
    content: `# 今天的日子

## 今日心情
[在这里描述你的心情]

## 发生的事
[记录今天发生的重要事情]

## 感悟与思考
[写下你的感悟]

## 明天计划
[计划明天要做的事]`,
  },
  {
    name: '旅行日记',
    description: '记录旅途中的美好瞬间',
    category: 'travel',
    preview: null,
    content: `# 旅行记录

## 目的地
[地点名称]

## 天气
[今日天气]

## 见闻
[记录看到的风景和有趣的事]

## 美食
[品尝的当地美食]

## 感受
[旅行的感受和收获]`,
  },
  {
    name: '感恩日记',
    description: '记录值得感恩的人和事',
    category: 'gratitude',
    preview: null,
    content: `# 感恩时刻

## 今天我感恩
1. [第一件感恩的事]
2. [第二件感恩的事]
3. [第三件感恩的事]

## 感恩的人
[感谢的人和原因]

## 美好瞬间
[今天最美好的时刻]`,
  },
  {
    name: '梦境记录',
    description: '记录有趣的梦境',
    category: 'dream',
    preview: null,
    content: `# 梦境日记

## 梦境概述
[简要描述梦境]

## 梦中场景
[详细描述梦中的场景]

## 梦中人物
[出现的人物]

## 情绪感受
[梦中的情绪]

## 醒来感受
[醒来后的想法]`,
  },
  {
    name: '读书笔记',
    description: '记录阅读心得',
    category: 'reading',
    preview: null,
    content: `# 读书笔记

## 书名
[书籍名称]

## 作者
[作者名字]

## 今日阅读
[阅读的章节或页数]

## 精彩摘录
[摘录喜欢的句子]

## 读后感
[阅读后的感想]`,
  },
  {
    name: '工作总结',
    description: '记录工作进展和反思',
    category: 'work',
    preview: null,
    content: `# 工作日志

## 今日任务
- [ ] [任务1]
- [ ] [任务2]
- [ ] [任务3]

## 完成情况
[描述完成的工作]

## 遇到的问题
[记录遇到的困难]

## 解决方案
[问题的解决方法]

## 明日计划
[明天的工作安排]`,
  },
];

// Sticker seed data
const stickers = [
  // Emoji category
  { name: '开心笑脸', url: '/stickers/emoji/happy.png', category: 'emoji', tags: ['happy', 'smile'] },
  { name: '大笑', url: '/stickers/emoji/laugh.png', category: 'emoji', tags: ['laugh', 'joy'] },
  { name: '爱心', url: '/stickers/emoji/heart.png', category: 'emoji', tags: ['love', 'heart'] },
  { name: '思考', url: '/stickers/emoji/thinking.png', category: 'emoji', tags: ['thinking', 'wonder'] },
  { name: '惊讶', url: '/stickers/emoji/surprised.png', category: 'emoji', tags: ['surprised', 'wow'] },
  { name: '哭泣', url: '/stickers/emoji/crying.png', category: 'emoji', tags: ['sad', 'crying'] },
  { name: '生气', url: '/stickers/emoji/angry.png', category: 'emoji', tags: ['angry', 'mad'] },
  { name: '困倦', url: '/stickers/emoji/sleepy.png', category: 'emoji', tags: ['sleepy', 'tired'] },
  
  // Nature category
  { name: '太阳', url: '/stickers/nature/sun.png', category: 'nature', tags: ['sun', 'sunny', 'bright'] },
  { name: '月亮', url: '/stickers/nature/moon.png', category: 'nature', tags: ['moon', 'night'] },
  { name: '星星', url: '/stickers/nature/star.png', category: 'nature', tags: ['star', 'night'] },
  { name: '云朵', url: '/stickers/nature/cloud.png', category: 'nature', tags: ['cloud', 'sky'] },
  { name: '雨滴', url: '/stickers/nature/rain.png', category: 'nature', tags: ['rain', 'water'] },
  { name: '彩虹', url: '/stickers/nature/rainbow.png', category: 'nature', tags: ['rainbow', 'colorful'] },
  { name: '花朵', url: '/stickers/nature/flower.png', category: 'nature', tags: ['flower', 'nature'] },
  { name: '树叶', url: '/stickers/nature/leaf.png', category: 'nature', tags: ['leaf', 'green'] },
  
  // Food category
  { name: '咖啡', url: '/stickers/food/coffee.png', category: 'food', tags: ['coffee', 'drink'] },
  { name: '蛋糕', url: '/stickers/food/cake.png', category: 'food', tags: ['cake', 'dessert'] },
  { name: '冰淇淋', url: '/stickers/food/icecream.png', category: 'food', tags: ['icecream', 'sweet'] },
  { name: '披萨', url: '/stickers/food/pizza.png', category: 'food', tags: ['pizza', 'food'] },
  { name: '汉堡', url: '/stickers/food/burger.png', category: 'food', tags: ['burger', 'food'] },
  { name: '寿司', url: '/stickers/food/sushi.png', category: 'food', tags: ['sushi', 'japanese'] },
  
  // Activity category
  { name: '音乐', url: '/stickers/activity/music.png', category: 'activity', tags: ['music', 'song'] },
  { name: '运动', url: '/stickers/activity/sport.png', category: 'activity', tags: ['sport', 'exercise'] },
  { name: '阅读', url: '/stickers/activity/reading.png', category: 'activity', tags: ['reading', 'book'] },
  { name: '旅行', url: '/stickers/activity/travel.png', category: 'activity', tags: ['travel', 'trip'] },
  { name: '电影', url: '/stickers/activity/movie.png', category: 'activity', tags: ['movie', 'film'] },
  { name: '游戏', url: '/stickers/activity/game.png', category: 'activity', tags: ['game', 'play'] },
];

async function seedThemes() {
  console.log('🌈 Seeding themes...');
  
  // Check if themes already exist
  const { data: existingThemes } = await supabase
    .from('themes')
    .select('id')
    .limit(1);
  
  if (existingThemes && existingThemes.length > 0) {
    console.log('⏭️  Themes already exist, skipping...');
    return;
  }
  
  const { data, error } = await supabase
    .from('themes')
    .insert(themes)
    .select();
  
  if (error) {
    console.error('❌ Failed to seed themes:', error);
    throw error;
  }
  
  console.log(`✅ Seeded ${data?.length || 0} themes\n`);
}

async function seedTemplates() {
  console.log('📝 Seeding templates...');
  
  // Check if templates already exist
  const { data: existingTemplates } = await supabase
    .from('templates')
    .select('id')
    .limit(1);
  
  if (existingTemplates && existingTemplates.length > 0) {
    console.log('⏭️  Templates already exist, skipping...');
    return;
  }
  
  const { data, error } = await supabase
    .from('templates')
    .insert(templates)
    .select();
  
  if (error) {
    console.error('❌ Failed to seed templates:', error);
    throw error;
  }
  
  console.log(`✅ Seeded ${data?.length || 0} templates\n`);
}

async function seedStickers() {
  console.log('🎨 Seeding stickers...');
  
  // Check if stickers already exist
  const { data: existingStickers } = await supabase
    .from('stickers')
    .select('id')
    .limit(1);
  
  if (existingStickers && existingStickers.length > 0) {
    console.log('⏭️  Stickers already exist, skipping...');
    return;
  }
  
  const { data, error } = await supabase
    .from('stickers')
    .insert(stickers)
    .select();
  
  if (error) {
    console.error('❌ Failed to seed stickers:', error);
    throw error;
  }
  
  console.log(`✅ Seeded ${data?.length || 0} stickers\n`);
}

async function runSeedData() {
  try {
    console.log('🚀 Starting database seeding...\n');
    
    await seedThemes();
    await seedTemplates();
    await seedStickers();
    
    console.log('🎉 All seed data inserted successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

// Run seed data
runSeedData();
