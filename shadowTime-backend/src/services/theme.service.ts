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

