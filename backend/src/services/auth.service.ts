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

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  nickname: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const refreshSchema = z.object({
  refreshToken: z.string(),
});

export class AuthService {
  // 注册
  async register(input: unknown) {
    const payload = registerSchema.parse(input);
    
    const { data, error } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        data: {
          nickname: payload.nickname || payload.email.split('@')[0],
        },
      },
    });

    if (error) throw new Error(error.message);
    
    return {
      user: data.user,
      session: data.session,
    };
  }

  // 登录
  async login(input: unknown) {
    const payload = loginSchema.parse(input);
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email: payload.email,
      password: payload.password,
    });

    if (error) throw new Error(error.message);
    
    return {
      user: data.user,
      session: data.session,
      accessToken: data.session?.access_token,
      refreshToken: data.session?.refresh_token,
    };
  }

  // 刷新 Token
  async refreshToken(input: unknown) {
    const payload = refreshSchema.parse(input);
    
    const { data, error } = await supabase.auth.refreshSession({
      refresh_token: payload.refreshToken,
    });

    if (error) throw new Error(error.message);
    
    return {
      session: data.session,
      accessToken: data.session?.access_token,
      refreshToken: data.session?.refresh_token,
    };
  }

  // 获取用户信息
  async getProfile(userId: string) {
    const { data, error } = await supabase.auth.admin.getUserById(userId);
    
    if (error) throw new Error(error.message);
    
    return data.user;
  }

  // 更新用户信息
  async updateProfile(userId: string, input: unknown) {
    const payload = z.object({
      nickname: z.string().optional(),
      avatar: z.string().url().optional(),
      signature: z.string().optional(),
    }).parse(input);

    const { data, error } = await supabase.auth.updateUser({
      data: payload,
    });

    if (error) throw new Error(error.message);
    
    return data.user;
  }

  // 登出
  async logout() {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
    return { success: true };
  }
}

