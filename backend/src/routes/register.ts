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

import type { Express } from 'express';

import authRouter from './auth.route.js';
import diaryRouter from './diary.route.js';
import recordRouter from './record.route.js';
import themeRouter from './theme.route.js';
import analyticsRouter from './analytics.route.js';
import weatherRouter from './weather.route.js';

export function registerRoutes(app: Express) {
  app.use('/api/auth', authRouter);
  app.use('/api/diaries', diaryRouter);
  app.use('/api/records', recordRouter);
  app.use('/api/themes', themeRouter);
  app.use('/api/analytics', analyticsRouter);
  app.use('/api/weather', weatherRouter);

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: Date.now() });
  });
}

