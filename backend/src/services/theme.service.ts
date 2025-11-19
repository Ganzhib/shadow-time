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

const themeSchema = z.object({
  name: z.string().min(2),
  palette: z.array(z.string().regex(/^#([0-9a-fA-F]{6})$/)).min(2),
  background: z.string(),
  intensity: z.enum(['off', 'soft', 'strong']).default('soft'),
});

export class ThemeService {
  async list() {
    // TODO: query Supabase for stored themes
    return [];
  }

  async create(input: unknown) {
    const payload = themeSchema.parse(input);
    // TODO: persist to Supabase
    return { id: 'theme-id', ...payload };
  }
}

