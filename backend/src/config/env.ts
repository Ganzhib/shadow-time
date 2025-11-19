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

const envSchema = z
  .object({
    PORT: z.string().optional(),
    SUPABASE_URL: z.string().url(),
    SUPABASE_KEY: z.string().min(10),
    NLP_API_KEY: z.string().optional(),
    QWEATHER_PROJECT_ID: z.string().min(5),
    QWEATHER_KEY_ID: z.string().min(5),
    QWEATHER_PRIVATE_KEY: z.string().optional(),
    QWEATHER_PRIVATE_KEY_PATH: z.string().optional(),
    WEATHER_API_URL: z.string().url().optional(),
  })
  .refine(
    (data) => Boolean(data.QWEATHER_PRIVATE_KEY?.trim() || data.QWEATHER_PRIVATE_KEY_PATH?.trim()),
    {
      path: ['QWEATHER_PRIVATE_KEY'],
      message: 'Provide QWEATHER_PRIVATE_KEY or QWEATHER_PRIVATE_KEY_PATH',
    },
  );

export const env = envSchema.parse(process.env);

