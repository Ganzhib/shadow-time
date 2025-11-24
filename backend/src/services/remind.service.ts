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
 * @fileoverview 提醒服务 - 管理用户提醒事项
 * @author 甘智斌
 * @created 2025
 */

import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!
);

const reminderSchema = z.object({
  userId: z.string(),
  message: z.string().min(1),
  triggerAt: z.coerce.date(),
  repeat: z.enum(['none', 'daily', 'weekly']).default('none'),
  enabled: z.boolean().default(true),
});

export class RemindService {
  // 创建提醒
  async schedule(payload: unknown) {
    const data = reminderSchema.parse(payload);
    
    const { data: reminder, error } = await supabase
      .from('reminders')
      .insert({
        user_id: data.userId,
        message: data.message,
        trigger_at: data.triggerAt.toISOString(),
        repeat: data.repeat,
        enabled: data.enabled,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);

    return reminder;
  }

  // 获取用户的提醒列表
  async list(userId: string) {
    const { data, error } = await supabase
      .from('reminders')
      .select('*')
      .eq('user_id', userId)
      .order('trigger_at', { ascending: true });

    if (error) throw new Error(error.message);

    return data || [];
  }

  // 更新提醒
  async update(userId: string, id: string, input: unknown) {
    const payload = reminderSchema.partial().parse(input);
    
    const updateData: any = {};
    if (payload.message) updateData.message = payload.message;
    if (payload.triggerAt) updateData.trigger_at = payload.triggerAt.toISOString();
    if (payload.repeat) updateData.repeat = payload.repeat;
    if (payload.enabled !== undefined) updateData.enabled = payload.enabled;

    const { data, error } = await supabase
      .from('reminders')
      .update(updateData)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw new Error(error.message);

    return data;
  }

  // 删除提醒
  async remove(userId: string, id: string) {
    const { error } = await supabase
      .from('reminders')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw new Error(error.message);

    return { success: true };
  }

  // 获取到期的提醒（用于定时任务）
  async dispatchDueReminders() {
    const now = new Date();
    
    const { data, error } = await supabase
      .from('reminders')
      .select('*')
      .eq('enabled', true)
      .lte('trigger_at', now.toISOString())
      .order('trigger_at', { ascending: true });

    if (error) {
      // 静默处理错误，避免日志污染
      return [];
    }

    // TODO: 通过 WebSocket 或推送服务发送提醒
    // 这里可以集成推送通知服务（如 Firebase Cloud Messaging）
    // 或者通过 WebSocket 实时推送
    
    return data || [];
  }

  // 标记提醒为已处理
  async markAsProcessed(id: string) {
    const { error } = await supabase
      .from('reminders')
      .update({ processed: true })
      .eq('id', id);

    if (error) throw new Error(error.message);

    return { success: true };
  }
}

