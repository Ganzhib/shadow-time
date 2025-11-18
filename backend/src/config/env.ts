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

