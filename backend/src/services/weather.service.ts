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

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import fetch from 'node-fetch';
import { z } from 'zod';

const defaultConfig = {
  projectId: process.env.QWEATHER_PROJECT_ID ?? '',
  keyId: process.env.QWEATHER_KEY_ID ?? '',
  privateKey: process.env.QWEATHER_PRIVATE_KEY,
  privateKeyPath: process.env.QWEATHER_PRIVATE_KEY_PATH,
  apiUrl: process.env.WEATHER_API_URL ?? 'https://devapi.qweather.com/v7/weather/now',
  tokenTtlSeconds: 15 * 60,
} satisfies WeatherServiceConfig;

const weatherResponseSchema = z.object({
  code: z.string(),
  updateTime: z.string(),
  fxLink: z.string().optional(),
  now: z.object({
    obsTime: z.string(),
    temp: z.string(),
    feelsLike: z.string(),
    icon: z.string(),
    text: z.string(),
    wind360: z.string(),
    windDir: z.string(),
    windScale: z.string(),
    windSpeed: z.string(),
    humidity: z.string(),
    precip: z.string(),
    pressure: z.string(),
    vis: z.string(),
    cloud: z.string().optional(),
    dew: z.string().optional(),
  }),
  refer: z
    .object({
      sources: z.array(z.string()),
      license: z.array(z.string()),
    })
    .optional(),
});

type WeatherQueryOptions = {
  lang?: string;
  unit?: 'm' | 'i';
};

export type WeatherResult = {
  fetchedAt: string;
  link?: string;
  now: z.infer<typeof weatherResponseSchema>['now'];
  refer?: z.infer<typeof weatherResponseSchema>['refer'];
};

type WeatherServiceConfig = {
  projectId: string;
  keyId: string;
  privateKey?: string;
  privateKeyPath?: string;
  apiUrl?: string;
  tokenTtlSeconds?: number;
};

export class WeatherService {
  private readonly apiUrl: string;
  private readonly projectId: string;
  private readonly keyId: string;
  private readonly privateKey: crypto.KeyObject;
  private readonly tokenTtlSeconds: number;

  constructor(config: WeatherServiceConfig = defaultConfig) {
    const { projectId, keyId, privateKey, privateKeyPath, apiUrl, tokenTtlSeconds = defaultConfig.tokenTtlSeconds } = config;

    if (!projectId) {
      throw new Error('Missing QWEATHER_PROJECT_ID');
    }
    if (!keyId) {
      throw new Error('Missing QWEATHER_KEY_ID');
    }

    const resolvedKey = resolvePrivateKey(privateKey, privateKeyPath);
    if (!resolvedKey) {
      throw new Error('Missing QWeather private key. Provide QWEATHER_PRIVATE_KEY or QWEATHER_PRIVATE_KEY_PATH.');
    }

    this.projectId = projectId;
    this.keyId = keyId;
    this.apiUrl = apiUrl ?? defaultConfig.apiUrl;
    this.privateKey = crypto.createPrivateKey(resolvedKey);
    this.tokenTtlSeconds = tokenTtlSeconds;
  }

  async getWeather(location: string, options: WeatherQueryOptions = {}): Promise<WeatherResult> {
    const url = new URL(this.apiUrl);
    url.searchParams.set('location', location);
    if (options.lang) {
      url.searchParams.set('lang', options.lang);
    }
    if (options.unit) {
      url.searchParams.set('unit', options.unit);
    }

    const response = await fetch(url.toString(), {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${this.generateJwt()}`,
      },
    });

    if (!response.ok) {
      throw new Error(`QWeather request failed with status ${response.status}`);
    }

    const parsed = weatherResponseSchema.parse(await response.json());
    if (parsed.code !== '200') {
      throw new Error(`QWeather responded with code ${parsed.code}`);
    }

    return {
      fetchedAt: parsed.updateTime,
      link: parsed.fxLink,
      now: parsed.now,
      refer: parsed.refer,
    };
  }

  private generateJwt() {
    const header = { alg: 'EdDSA', kid: this.keyId };
    const now = Math.floor(Date.now() / 1000);
    const payload = {
      sub: this.projectId,
      iat: now - 30,
      exp: now + this.tokenTtlSeconds,
    };

    const encodedHeader = base64UrlEncode(JSON.stringify(header));
    const encodedPayload = base64UrlEncode(JSON.stringify(payload));
    const message = `${encodedHeader}.${encodedPayload}`;

    const signature = crypto.sign(null, Buffer.from(message), this.privateKey);
    const encodedSignature = base64UrlEncode(signature);

    return `${message}.${encodedSignature}`;
  }
}

function resolvePrivateKey(inlineKey?: string, keyPath?: string) {
  if (inlineKey?.trim()) {
    return inlineKey.trim();
  }
  if (keyPath?.trim()) {
    const absolutePath = path.isAbsolute(keyPath) ? keyPath : path.resolve(process.cwd(), keyPath);
    return fs.readFileSync(absolutePath, 'utf8');
  }
  return undefined;
}

function base64UrlEncode(input: string | Buffer) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

