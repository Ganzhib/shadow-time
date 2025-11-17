import { z } from 'zod';

const loginSchema = z.object({
  identifier: z.string().min(4),
  channel: z.enum(['phone', 'email']).default('phone'),
});

const verifySchema = z.object({
  identifier: z.string().min(4),
  code: z.string().length(6),
});

export class AuthService {
  async issueOtp(input: unknown) {
    const payload = loginSchema.parse(input);
    // TODO: integrate SMS / email provider
    return { identifier: payload.identifier, ttl: 60 };
  }

  async verifyOtp(input: unknown) {
    const payload = verifySchema.parse(input);
    // TODO: verify OTP and issue JWT
    return { token: 'mock-jwt', identifier: payload.identifier };
  }
}

