import { delay, generateId, MOCK_USER_ID } from '../../base';
import type {
  DiaryCalendarResponse,
  Diary,
  DiaryInput,
  DiaryListQuery,
  DiaryListResponse,
} from '../../types';

const mockDiaries: Diary[] = [
  {
    id: 'diary-1',
    userId: MOCK_USER_ID,
    title: '晨间冥想',
    content: '2025.11.18 清晨，窗外第一束光踩在桌面上。',
    mood: 'joy',
    scene: 'sunrise',
    tags: ['sunrise', 'joy'],
    attachments: [],
    visibility: 'private',
    createdAt: '2025-11-18T07:15:00.000Z',
    updatedAt: '2025-11-18T07:15:00.000Z',
  },
  {
    id: 'diary-2',
    userId: MOCK_USER_ID,
    title: '雨夜 coding',
    content: '雨点在人行道上打出节拍，屏幕里的光更显沉静。',
    mood: 'calm',
    scene: 'chill',
    tags: ['rain', 'coding', 'chill'],
    attachments: [],
    visibility: 'private',
    createdAt: '2025-11-17T21:45:00.000Z',
    updatedAt: '2025-11-17T21:45:00.000Z',
    weather: {
      temperature: 18,
      condition: '小雨',
      location: '杭州',
    },
  },
  {
    id: 'diary-3',
    userId: MOCK_USER_ID,
    title: '午后咖啡',
    content: '咖啡香和键盘声在午后的光里交织。',
    mood: 'focus',
    scene: 'noon-focus',
    tags: ['coffee', 'study', 'work'],
    attachments: [],
    visibility: 'public',
    createdAt: '2025-11-16T13:20:00.000Z',
    updatedAt: '2025-11-16T13:20:00.000Z',
  },
  {
    id: 'diary-4',
    userId: MOCK_USER_ID,
    title: '和朋友夜跑',
    content: '呼吸声、音乐和脚步在同一个节奏里。',
    mood: 'excited',
    scene: 'chill',
    tags: ['night', 'run', 'friends'],
    attachments: ['mock://photo/night-run.jpg'],
    visibility: 'public',
    createdAt: '2025-11-15T12:30:00.000Z',
    updatedAt: '2025-11-15T12:30:00.000Z',
  },
  {
    id: 'diary-5',
    userId: MOCK_USER_ID,
    title: '工作复盘',
    content: '冲刺期进入深水区，但灵感的微光还在。',
    mood: 'focus',
    scene: 'work',
    tags: ['work', 'retro'],
    attachments: [],
    visibility: 'private',
    createdAt: '2025-11-14T03:50:00.000Z',
    updatedAt: '2025-11-14T03:50:00.000Z',
  },
  {
    id: 'diary-6',
    userId: MOCK_USER_ID,
    title: '周末放松',
    content: '海风、落日、和一杯被晒得温热的汽水。',
    mood: 'joy',
    scene: 'chill',
    tags: ['sea', 'sunset'],
    attachments: ['mock://photo/beach.jpg'],
    visibility: 'private',
    createdAt: '2025-11-10T09:10:00.000Z',
    updatedAt: '2025-11-10T09:10:00.000Z',
  },
];

const diaryHelpers = {
  applyFilters(diaries: Diary[], params: DiaryListQuery) {
    let filtered = [...diaries];

    if (params.startDate) {
      const startTs = new Date(params.startDate).getTime();
      filtered = filtered.filter(diary => new Date(diary.createdAt).getTime() >= startTs);
    }
    if (params.endDate) {
      const endTs = new Date(params.endDate).getTime();
      filtered = filtered.filter(diary => new Date(diary.createdAt).getTime() <= endTs);
    }
    if (params.mood) {
      filtered = filtered.filter(diary => diary.mood === params.mood);
    }
    if (params.scene) {
      filtered = filtered.filter(
        diary => diary.scene === params.scene || diary.tags.includes(params.scene!)
      );
    }
    if (params.search) {
      const query = params.search.toLowerCase();
      filtered = filtered.filter(
        diary =>
          diary.title.toLowerCase().includes(query) ||
          diary.content.toLowerCase().includes(query) ||
          diary.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    if (params.visibility) {
      filtered = filtered.filter(diary => diary.visibility === params.visibility);
    }

    return filtered;
  },
  paginate(diaries: Diary[], page: number, pageSize: number) {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return diaries.slice(start, end);
  },
  toCalendarEntries(diaries: Diary[], year: number, month: number): DiaryCalendarResponse {
    const start = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0));
    const end = new Date(Date.UTC(year, month, 0, 23, 59, 59));
    return diaries.reduce<DiaryCalendarResponse>((acc, diary) => {
      const created = new Date(diary.createdAt);
      if (created < start || created > end) return acc;
      const dateKey = diary.createdAt.split('T')[0];
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push({
        id: diary.id,
        title: diary.title,
        mood: diary.mood,
        createdAt: diary.createdAt,
      });
      return acc;
    }, {});
  },
};

export const diaryMockAPI = {
  async list(params: DiaryListQuery = {}): Promise<DiaryListResponse> {
    await delay(250);
    const page = params.page ?? 1;
    const pageSize = params.pageSize ?? 20;
    const filtered = diaryHelpers.applyFilters(mockDiaries, params);
    const paged = diaryHelpers.paginate(filtered, page, pageSize);

    return {
      items: paged,
      total: filtered.length,
      page,
      pageSize,
    };
  },

  async calendar(year: number, month: number): Promise<DiaryCalendarResponse> {
    await delay(200);
    return diaryHelpers.toCalendarEntries(mockDiaries, year, month);
  },

  async timeline(params: DiaryListQuery = {}) {
    await delay(200);
    return diaryHelpers.applyFilters(mockDiaries, params);
  },

  async detail(id: string) {
    await delay(150);
    const diary = mockDiaries.find(item => item.id === id);
    if (!diary) {
      throw new Error('Diary not found');
    }
    return diary;
  },

  async create(input: DiaryInput): Promise<Diary> {
    await delay(180);
    const now = new Date().toISOString();
    const diary: Diary = {
      id: generateId(),
      userId: MOCK_USER_ID,
      title: input.title,
      content: input.content,
      mood: input.mood,
      scene: input.scene,
      tags: input.tags ?? [],
      attachments: input.attachments ?? [],
      weather: input.weather,
      visibility: input.visibility ?? 'private',
      createdAt: now,
      updatedAt: now,
    };
    mockDiaries.unshift(diary);
    return diary;
  },

  async update(id: string, input: Partial<DiaryInput>) {
    await delay(180);
    const index = mockDiaries.findIndex(item => item.id === id);
    if (index === -1) {
      throw new Error('Diary not found');
    }
    const updated: Diary = {
      ...mockDiaries[index],
      ...input,
      tags: input.tags ?? mockDiaries[index].tags,
      attachments: input.attachments ?? mockDiaries[index].attachments,
      visibility: input.visibility ?? mockDiaries[index].visibility,
      updatedAt: new Date().toISOString(),
    };
    mockDiaries[index] = updated;
    return updated;
  },

  async delete(id: string) {
    await delay(120);
    const index = mockDiaries.findIndex(item => item.id === id);
    if (index === -1) {
      throw new Error('Diary not found');
    }
    mockDiaries.splice(index, 1);
    return { success: true };
  },

  async publicDiaries(params: DiaryListQuery = {}) {
    await delay(200);
    return this.list({ ...params, visibility: 'public' });
  },
};
