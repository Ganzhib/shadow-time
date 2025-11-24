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
 * @fileoverview 记录服务 - 处理文字、语音、图片记录
 * @author 甘智斌
 * @created 2025
 */

import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!
);

const textRecordSchema = z.object({
  content: z.string().min(1),
  mood: z.string(),
  scene: z.string().optional(),
  tags: z.array(z.string()).default([]),
  isDraft: z.boolean().default(false),
});

const draftSchema = z.object({
  content: z.string(),
  mood: z.string().optional(),
  attachments: z.array(z.string()).default([]),
});

export class RecordService {
  // 文字记录
  async createTextRecord(userId: string, input: unknown) {
    const payload = textRecordSchema.parse(input);
    
    const { data, error } = await supabase
      .from('records')
      .insert({
        user_id: userId,
        type: 'text',
        content: payload.content,
        mood: payload.mood,
        scene: payload.scene,
        tags: payload.tags,
        is_draft: payload.isDraft,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    
    return data;
  }

  // 语音记录（上传音频文件）
  async createVoiceRecord(userId: string, file: Express.Multer.File, metadata: unknown) {
    const payload = z.object({
      mood: z.string(),
      scene: z.string().optional(),
      tags: z.array(z.string()).default([]),
      duration: z.number().optional(),
    }).parse(metadata);

    // 上传音频到 Supabase Storage
    const fileName = `${userId}/${Date.now()}_${file.originalname}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('voice-records')
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
      });

    if (uploadError) throw new Error(uploadError.message);

    // 获取公开 URL
    const { data: { publicUrl } } = supabase.storage
      .from('voice-records')
      .getPublicUrl(fileName);

    // 保存记录到数据库
    const { data, error } = await supabase
      .from('records')
      .insert({
        user_id: userId,
        type: 'voice',
        content: '',
        mood: payload.mood,
        scene: payload.scene,
        tags: payload.tags,
        attachments: [publicUrl],
        metadata: { duration: payload.duration },
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    
    return data;
  }

  // 图片记录（上传图片文件）
  async createPhotoRecord(userId: string, files: Express.Multer.File[], metadata: unknown) {
    const payload = z.object({
      content: z.string().optional(),
      mood: z.string(),
      scene: z.string().optional(),
      tags: z.array(z.string()).default([]),
    }).parse(metadata);

    // 上传所有图片
    const uploadPromises = files.map(async (file) => {
      const fileName = `${userId}/${Date.now()}_${file.originalname}`;
      const { error: uploadError } = await supabase.storage
        .from('photo-records')
        .upload(fileName, file.buffer, {
          contentType: file.mimetype,
        });

      if (uploadError) throw new Error(uploadError.message);

      const { data: { publicUrl } } = supabase.storage
        .from('photo-records')
        .getPublicUrl(fileName);

      return publicUrl;
    });

    const photoUrls = await Promise.all(uploadPromises);

    // 保存记录到数据库
    const { data, error } = await supabase
      .from('records')
      .insert({
        user_id: userId,
        type: 'photo',
        content: payload.content || '',
        mood: payload.mood,
        scene: payload.scene,
        tags: payload.tags,
        attachments: photoUrls,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    
    return data;
  }

  // 通用文件上传
  async uploadFile(userId: string, file: Express.Multer.File, bucket: string = 'uploads') {
    const fileName = `${userId}/${Date.now()}_${file.originalname}`;
    
    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
      });

    if (uploadError) throw new Error(uploadError.message);

    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(fileName);

    return { url: publicUrl, fileName };
  }

  // 获取草稿
  async getDraft(userId: string) {
    const { data, error } = await supabase
      .from('records')
      .select('*')
      .eq('user_id', userId)
      .eq('is_draft', true)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw new Error(error.message);
    }
    
    return data || null;
  }

  // 保存草稿
  async saveDraft(userId: string, input: unknown) {
    const payload = draftSchema.parse(input);
    
    // 先删除旧草稿
    await supabase
      .from('records')
      .delete()
      .eq('user_id', userId)
      .eq('is_draft', true);

    // 保存新草稿
    const { data, error } = await supabase
      .from('records')
      .insert({
        user_id: userId,
        type: 'text',
        content: payload.content,
        mood: payload.mood,
        attachments: payload.attachments,
        is_draft: true,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    
    return data;
  }
}
