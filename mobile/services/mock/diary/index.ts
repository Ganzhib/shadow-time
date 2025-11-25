import { delay, generateId, MOCK_USER_ID } from '../../base';
import type {
  DiaryCalendarResponse,
  Diary,
  DiaryInput,
  DiaryListQuery,
  DiaryListResponse,
} from '../../types';
import { mockDiaries } from './mockData';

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
        created_at: diary.createdAt,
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
    console.log('=====================degger=====================');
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
