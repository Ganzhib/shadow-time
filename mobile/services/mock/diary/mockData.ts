/**
 * Shared mock diary data
 * Separated to avoid circular dependencies between record and diary modules
 */

import { MOCK_USER_ID } from '../../base';
import type { Diary } from '../../types';

/**
 * Mock diary storage (mutable array for Record → Diary auto-conversion)
 */
export const mockDiaries: Diary[] = [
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
    tags: ['rain', 'coding'],
    attachments: [],
    visibility: 'private',
    createdAt: '2025-11-19T22:30:00.000Z',
    updatedAt: '2025-11-19T22:30:00.000Z',
  },
  {
    id: 'diary-3',
    userId: MOCK_USER_ID,
    title: '午后咖啡',
    content: '咖啡馆角落，阳光透过玻璃窗洒在书页上。',
    mood: 'relaxed',
    scene: 'cafe',
    tags: ['coffee', 'reading'],
    attachments: [],
    visibility: 'private',
    createdAt: '2025-11-20T14:20:00.000Z',
    updatedAt: '2025-11-20T14:20:00.000Z',
  },
  {
    id: 'diary-4',
    userId: MOCK_USER_ID,
    title: '深夜思考',
    content: '凌晨两点，城市安静下来，思绪却格外清晰。',
    mood: 'thoughtful',
    scene: 'night',
    tags: ['night', 'thinking'],
    attachments: [],
    visibility: 'private',
    createdAt: '2025-11-21T02:15:00.000Z',
    updatedAt: '2025-11-21T02:15:00.000Z',
  },
  {
    id: 'diary-5',
    userId: MOCK_USER_ID,
    title: '周末徒步',
    content: '山间小路，每一步都踩在松软的落叶上。',
    mood: 'excited',
    scene: 'nature',
    tags: ['hiking', 'nature'],
    attachments: [],
    visibility: 'public',
    createdAt: '2025-11-22T10:00:00.000Z',
    updatedAt: '2025-11-22T10:00:00.000Z',
  },
  {
    id: 'diary-6',
    userId: MOCK_USER_ID,
    title: '工作日常',
    content: '又是充实的一天，完成了三个功能模块。',
    mood: 'focus',
    scene: 'work',
    tags: ['work', 'productive'],
    attachments: [],
    visibility: 'private',
    createdAt: '2025-11-23T18:30:00.000Z',
    updatedAt: '2025-11-23T18:30:00.000Z',
  },
  {
    id: 'diary-7',
    userId: MOCK_USER_ID,
    title: '音乐之夜',
    content: '戴上耳机，整个世界都安静了。',
    mood: 'calm',
    scene: 'music',
    tags: ['music', 'relax'],
    attachments: [],
    visibility: 'private',
    createdAt: '2025-11-24T20:00:00.000Z',
    updatedAt: '2025-11-24T20:00:00.000Z',
  },
];
