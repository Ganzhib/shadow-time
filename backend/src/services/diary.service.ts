import { z } from 'zod';

const diarySchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  mood: z.string().optional(),
  tags: z.array(z.string()).default([]),
  attachments: z.array(z.string().url()).default([]),
  visibility: z.enum(['public', 'private']).default('private'),
});

export type DiaryInput = z.infer<typeof diarySchema>;

export class DiaryService {
  async list(_query: unknown) {
    // TODO: query Supabase
    return [];
  }

  async detail(id: string) {
    // TODO: fetch diary by id
    return { id };
  }

  async create(input: unknown) {
    const payload = diarySchema.parse(input);
    // TODO: insert into Supabase
    return { id: 'new-id', ...payload };
  }

  async update(id: string, input: unknown) {
    const payload = diarySchema.partial().parse(input);
    // TODO: update database
    return { id, ...payload };
  }

  async remove(id: string) {
    // TODO: delete diary
    return { id };
  }
}

