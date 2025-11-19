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

import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { WeatherService } from './weatherService.js';
const app = express();
const port = Number(process.env.PORT ?? 4173);
console.log('[weather-demo] starting');
app.use(cors({ origin: '*' }));
app.use(express.json());

const weatherService = new WeatherService({
  projectId: process.env.QWEATHER_PROJECT_ID ?? '',
  keyId: process.env.QWEATHER_KEY_ID ?? '',
  privateKey: process.env.QWEATHER_PRIVATE_KEY,
  privateKeyPath: process.env.QWEATHER_PRIVATE_KEY_PATH,
  apiUrl: process.env.WEATHER_API_URL,
});

app.get('/api/weather/now', async (req, res) => {
  try {
    const location =
      typeof req.query.location === 'string' && req.query.location.length > 0
        ? req.query.location
        : '101010100';
    const lang = typeof req.query.lang === 'string' ? req.query.lang : undefined;
    const unit = req.query.unit === 'i' ? 'i' : req.query.unit === 'm' ? 'm' : undefined;

    const weather = await weatherService.getCurrentWeather(location, { lang, unit });
    res.json({ location, ...weather });
  } catch (error) {
    console.error('[weather-demo] failed', error);
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' });
  }
});

app.get('/', (_req, res) => {
  res.json({
    message: 'Weather demo backend is running',
    endpoints: ['/api/weather/now'],
  });
});

app.listen(port, () => {
  console.log(`[weather-demo] listening on http://localhost:${port}`);
});


