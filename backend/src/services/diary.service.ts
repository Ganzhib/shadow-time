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

import { z } from 'zod';

const diarySchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  mood: z.string().optional(),
  tags: z.array(z.string()).default([]),
  attachments: z.array(z.string().url()).default([]),
  visibility: z.enum(['public', 'private']).default('private'),
});

export type DiaryInput = z.infer<typeof diarySchema>;

export class DiaryService {
  async list(_query: unknown) {
    // TODO: query Supabase
    return [];
  }

  async detail(id: string) {
    // TODO: fetch diary by id
    return { id };
  }

  async create(input: unknown) {
    const payload = diarySchema.parse(input);
    // TODO: insert into Supabase
    return { id: 'new-id', ...payload };
  }

  async update(id: string, input: unknown) {
    const payload = diarySchema.partial().parse(input);
    // TODO: update database
    return { id, ...payload };
  }

  async remove(id: string) {
    // TODO: delete diary
    return { id };
  }
}

