import type { NextFunction, Request, Response } from 'express';

import { WeatherService } from '../services/weather.service.js';

const DEFAULT_LOCATION = '101010100';

export class WeatherController {
  private readonly service = new WeatherService();

  async current(req: Request, res: Response, next: NextFunction) {
    try {
      const location = normalizeLocation(req.query.location);
      const lang = typeof req.query.lang === 'string' && req.query.lang.trim().length > 0 ? req.query.lang.trim() : undefined;
      const unit = normalizeUnit(req.query.unit);

      const weather = await this.service.getWeather(location, { lang, unit });

      res.json({
        location,
        fetchedAt: weather.fetchedAt,
        link: weather.link,
        now: weather.now,
        refer: weather.refer,
      });
    } catch (error) {
      next(error);
    }
  }
}

function normalizeLocation(raw: unknown) {
  if (typeof raw === 'string' && raw.trim().length > 0) {
    return raw.trim();
  }
  return DEFAULT_LOCATION;
}

function normalizeUnit(raw: unknown) {
  if (typeof raw !== 'string') {
    return undefined;
  }
  const lower = raw.toLowerCase();
  return lower === 'i' || lower === 'm' ? (lower as 'i' | 'm') : undefined;
}
