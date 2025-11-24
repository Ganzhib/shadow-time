/**
 * Mock implementation of Atmosphere API
 * Provides templates, stickers, and public diaries
 */

import { delay, generateId, MOCK_USER_ID } from '../../base';
import type {
  Template,
  Sticker,
  StickerCategory,
  PublicDiary,
  PublicDiaryListQuery,
  PublicDiaryListResponse,
} from '../../types';

// Mock templates
const mockTemplates: Template[] = [
  {
    id: 'template-1',
    name: '晨间日记',
    description: '记录清晨的第一缕阳光',
    category: '日常',
    preview: 'mock://templates/morning.jpg',
    content: '清晨，窗外第一束光刚好踩在桌面上...',
  },
  {
    id: 'template-2',
    name: '工作复盘',
    description: '总结今天的工作收获',
    category: '工作',
    preview: 'mock://templates/work.jpg',
    content: '今天完成了...',
  },
  {
    id: 'template-3',
    name: '旅行记录',
    description: '记录旅途中的美好瞬间',
    category: '旅行',
    preview: 'mock://templates/travel.jpg',
    content: '在[地点]，我看到了...',
  },
];

// Mock stickers
const mockStickers: Sticker[] = [
  {
    id: 'sticker-1',
    name: '开心',
    url: 'mock://stickers/happy.png',
    category: '情绪',
    tags: ['开心', '快乐'],
  },
  {
    id: 'sticker-2',
    name: '咖啡',
    url: 'mock://stickers/coffee.png',
    category: '生活',
    tags: ['咖啡', '饮品'],
  },
  {
    id: 'sticker-3',
    name: '代码',
    url: 'mock://stickers/code.png',
    category: '工作',
    tags: ['代码', '编程'],
  },
  {
    id: 'sticker-4',
    name: '旅行',
    url: 'mock://stickers/travel.png',
    category: '生活',
    tags: ['旅行', '出行'],
  },
];

// Mock sticker categories
const mockStickerCategories: StickerCategory[] = [
  { id: 'emotion', name: '情绪', count: 12 },
  { id: 'life', name: '生活', count: 20 },
  { id: 'work', name: '工作', count: 8 },
  { id: 'nature', name: '自然', count: 15 },
];

// Mock public diaries
const mockPublicDiaries: PublicDiary[] = [
  {
    id: 'public-1',
    userId: 'user-001',
    username: '小李',
    userAvatar: 'mock://avatars/user-001.jpg',
    title: '海边散步',
    content: '落日把海浪染成米金色，我把脚步调成 0.75 倍速。',
    mood: 'joy',
    tags: ['海边', '落日'],
    attachments: ['mock://photos/beach.jpg'],
    likes: 42,
    isLiked: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'public-2',
    userId: 'user-002',
    username: '小王',
    userAvatar: 'mock://avatars/user-002.jpg',
    title: '雨夜 coding',
    content: '雨点在人行道上打出节拍，屏幕里的光更显沉静。',
    mood: 'calm',
    tags: ['雨夜', 'coding'],
    attachments: [],
    likes: 28,
    isLiked: true,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'public-3',
    userId: 'user-003',
    username: '小张',
    userAvatar: 'mock://avatars/user-003.jpg',
    title: '午后咖啡',
    content: '咖啡香和键盘声在午后的光里交织。',
    mood: 'focus',
    tags: ['咖啡', '工作'],
    attachments: ['mock://photos/coffee.jpg'],
    likes: 35,
    isLiked: false,
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
];

/**
 * Get list of templates
 */
export const getTemplates = async (category?: string): Promise<Template[]> => {
  await delay(200);

  if (category) {
    return mockTemplates.filter((t) => t.category === category);
  }

  return mockTemplates;
};

/**
 * Get template detail
 */
export const getTemplateDetail = async (id: string): Promise<Template> => {
  await delay(150);

  const template = mockTemplates.find((t) => t.id === id);
  if (!template) {
    throw new Error('Template not found');
  }

  return template;
};

/**
 * Get list of stickers
 */
export const getStickers = async (category?: string): Promise<Sticker[]> => {
  await delay(200);

  if (category) {
    return mockStickers.filter((s) => s.category === category);
  }

  return mockStickers;
};

/**
 * Get sticker categories
 */
export const getStickerCategories = async (): Promise<StickerCategory[]> => {
  await delay(150);
  return mockStickerCategories;
};

/**
 * Get public diaries
 */
export const getPublicDiaries = async (
  query: PublicDiaryListQuery = {}
): Promise<PublicDiaryListResponse> => {
  await delay(250);

  const page = query.page || 1;
  const pageSize = query.pageSize || 20;

  let filtered = [...mockPublicDiaries];

  // Filter by mood
  if (query.mood) {
    filtered = filtered.filter((d) => d.mood === query.mood);
  }

  // Sort
  if (query.sortBy === 'popular') {
    filtered.sort((a, b) => b.likes - a.likes);
  } else {
    // Default: latest
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  // Paginate
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const items = filtered.slice(start, end);

  return {
    items,
    total: filtered.length,
    page,
    pageSize,
  };
};

/**
 * Like a public diary
 */
export const likePublicDiary = async (id: string): Promise<{ success: boolean; likes: number }> => {
  await delay(150);

  const diary = mockPublicDiaries.find((d) => d.id === id);
  if (!diary) {
    throw new Error('Diary not found');
  }

  // Toggle like
  if (diary.isLiked) {
    diary.likes--;
    diary.isLiked = false;
  } else {
    diary.likes++;
    diary.isLiked = true;
  }

  return {
    success: true,
    likes: diary.likes,
  };
};

/**
 * Mock Atmosphere API object
 */
export const mockAtmosphereAPI = {
  getTemplates,
  getTemplateDetail,
  getStickers,
  getStickerCategories,
  getPublicDiaries,
  likePublicDiary,
};
