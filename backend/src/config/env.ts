import { z } from 'zod';

const envSchema = z.object({
  PORT: z.string().optional(),
  SUPABASE_URL: z.string().url(),
  SUPABASE_KEY: z.string().min(10),
  WEATHER_API_KEY: z.string().min(10),
  NLP_API_KEY: z.string().optional(),
});

export const env = envSchema.parse(process.env);

