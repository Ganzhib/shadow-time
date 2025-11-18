import type { Express } from 'express';

import authRouter from './auth.route.js';
import diaryRouter from './diary.route.js';
import themeRouter from './theme.route.js';
import analyticsRouter from './analytics.route.js';
import weatherRouter from './weather.route.js';

export function registerRoutes(app: Express) {
  app.use('/api/auth', authRouter);
  app.use('/api/diaries', diaryRouter);
  app.use('/api/themes', themeRouter);
  app.use('/api/analytics', analyticsRouter);
  app.use('/api/weather', weatherRouter);

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: Date.now() });
  });
}

