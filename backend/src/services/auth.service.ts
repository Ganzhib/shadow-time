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

const loginSchema = z.object({
  identifier: z.string().min(4),
  channel: z.enum(['phone', 'email']).default('phone'),
});

const verifySchema = z.object({
  identifier: z.string().min(4),
  code: z.string().length(6),
});

export class AuthService {
  async issueOtp(input: unknown) {
    const payload = loginSchema.parse(input);
    // TODO: integrate SMS / email provider
    return { identifier: payload.identifier, ttl: 60 };
  }

  async verifyOtp(input: unknown) {
    const payload = verifySchema.parse(input);
    // TODO: verify OTP and issue JWT
    return { token: 'mock-jwt', identifier: payload.identifier };
  }
}

