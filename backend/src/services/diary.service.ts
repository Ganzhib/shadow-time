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
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!
);

const diarySchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  mood: z.string().optional(),
  scene: z.string().optional(),
  tags: z.array(z.string()).default([]),
  attachments: z.array(z.string()).default([]),
  weather: z.object({
    temperature: z.number(),
    condition: z.string(),
    location: z.string(),
  }).optional(),
  visibility: z.enum(['public', 'private']).default('private'),
});

export type DiaryInput = z.infer<typeof diarySchema>;

export class DiaryService {
  // 获取日记列表
  async list(userId: string, query: unknown) {
    const params = z.object({
      page: z.coerce.number().default(1),
      pageSize: z.coerce.number().default(20),
      mood: z.string().optional(),
      scene: z.string().optional(),
      search: z.string().optional(),
      visibility: z.enum(['public', 'private']).optional(),
    }).parse(query);

    let queryBuilder = supabase
      .from('diaries')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (params.mood) {
      queryBuilder = queryBuilder.eq('mood', params.mood);
    }

    if (params.scene) {
      queryBuilder = queryBuilder.eq('scene', params.scene);
    }

    if (params.search) {
      queryBuilder = queryBuilder.or(`title.ilike.%${params.search}%,content.ilike.%${params.search}%`);
    }

    if (params.visibility) {
      queryBuilder = queryBuilder.eq('visibility', params.visibility);
    }

    const from = (params.page - 1) * params.pageSize;
    const to = from + params.pageSize - 1;
    
    const { data, error, count } = await queryBuilder.range(from, to);

    if (error) throw new Error(error.message);

    return {
      items: data || [],
      total: count || 0,
      page: params.page,
      pageSize: params.pageSize,
    };
  }

  // 时间轴视图
  async timeline(userId: string, query: unknown) {
    const params = z.object({
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      mood: z.string().optional(),
      scene: z.string().optional(),
    }).parse(query);

    let queryBuilder = supabase
      .from('diaries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (params.startDate) {
      queryBuilder = queryBuilder.gte('created_at', params.startDate);
    }

    if (params.endDate) {
      queryBuilder = queryBuilder.lte('created_at', params.endDate);
    }

    if (params.mood) {
      queryBuilder = queryBuilder.eq('mood', params.mood);
    }

    if (params.scene) {
      queryBuilder = queryBuilder.eq('scene', params.scene);
    }

    const { data, error } = await queryBuilder;

    if (error) throw new Error(error.message);

    return data || [];
  }

  // 日历视图
  async calendar(userId: string, query: unknown) {
    const params = z.object({
      year: z.coerce.number(),
      month: z.coerce.number(),
    }).parse(query);

    const startDate = new Date(params.year, params.month - 1, 1);
    const endDate = new Date(params.year, params.month, 0);

    const { data, error } = await supabase
      .from('diaries')
      .select('id, title, mood, created_at')
      .eq('user_id', userId)
      .gte('created_at', startDate.toISOString())
      .lte('created_at', endDate.toISOString())
      .order('created_at', { ascending: true });

    if (error) throw new Error(error.message);

    // 按日期分组
    const calendar: Record<string, any[]> = {};
    data?.forEach(diary => {
      const date = new Date(diary.created_at).toISOString().split('T')[0];
      if (!calendar[date]) {
        calendar[date] = [];
      }
      calendar[date].push(diary);
    });

    return calendar;
  }

  // 获取日记详情
  async detail(userId: string, id: string) {
    const { data, error } = await supabase
      .from('diaries')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error) throw new Error(error.message);

    return data;
  }

  // 创建日记
  async create(userId: string, input: unknown) {
    const payload = diarySchema.parse(input);
    
    const { data, error } = await supabase
      .from('diaries')
      .insert({
        user_id: userId,
        ...payload,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);

    return data;
  }

  // 更新日记
  async update(userId: string, id: string, input: unknown) {
    const payload = diarySchema.partial().parse(input);
    
    const { data, error } = await supabase
      .from('diaries')
      .update({
        ...payload,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw new Error(error.message);

    return data;
  }

  // 删除日记
  async remove(userId: string, id: string) {
    const { error } = await supabase
      .from('diaries')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw new Error(error.message);

    return { success: true };
  }

  // 获取公开日记
  async publicDiaries(query: unknown) {
    const params = z.object({
      page: z.coerce.number().default(1),
      pageSize: z.coerce.number().default(20),
    }).parse(query);

    const from = (params.page - 1) * params.pageSize;
    const to = from + params.pageSize - 1;

    const { data, error, count } = await supabase
      .from('diaries')
      .select('*', { count: 'exact' })
      .eq('visibility', 'public')
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) throw new Error(error.message);

    return {
      items: data || [],
      total: count || 0,
      page: params.page,
      pageSize: params.pageSize,
    };
  }
}

