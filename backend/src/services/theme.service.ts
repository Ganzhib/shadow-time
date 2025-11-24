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
 * @fileoverview 主题服务 - 管理用户自定义主题
 * @author 甘智斌
 * @created 2025
 */

import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!
);

const themeSchema = z.object({
  name: z.string().min(2),
  palette: z.array(z.string().regex(/^#([0-9a-fA-F]{6})$/)).min(2),
  background: z.string(),
  intensity: z.enum(['off', 'soft', 'strong']).default('soft'),
});

export class ThemeService {
  // 获取所有主题（包括系统默认和用户自定义）
  async list(userId?: string) {
    let queryBuilder = supabase
      .from('themes')
      .select('*')
      .order('created_at', { ascending: false });

    // 如果提供了 userId，优先显示用户自己的主题
    if (userId) {
      queryBuilder = queryBuilder.eq('user_id', userId);
    }

    const { data, error } = await queryBuilder;

    if (error) throw new Error(error.message);

    return data || [];
  }

  // 获取主题详情
  async detail(id: string) {
    const { data, error } = await supabase
      .from('themes')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw new Error(error.message);

    return data;
  }

  // 创建主题
  async create(userId: string, input: unknown) {
    const payload = themeSchema.parse(input);
    
    const { data, error } = await supabase
      .from('themes')
      .insert({
        user_id: userId,
        ...payload,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);

    return data;
  }

  // 更新主题
  async update(userId: string, id: string, input: unknown) {
    const payload = themeSchema.partial().parse(input);
    
    const { data, error } = await supabase
      .from('themes')
      .update(payload)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw new Error(error.message);

    return data;
  }

  // 删除主题
  async remove(userId: string, id: string) {
    const { error } = await supabase
      .from('themes')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw new Error(error.message);

    return { success: true };
  }

  // 获取用户当前使用的主题
  async getUserTheme(userId: string) {
    // 这里可以从用户配置表中获取，暂时返回默认主题
    const { data } = await supabase
      .from('themes')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    return data || null;
  }
}

