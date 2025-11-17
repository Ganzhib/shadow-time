import type { NextFunction, Request, Response } from 'express';

import { AuthService } from '../services/auth.service.js';

export class AuthController {
  private readonly service = new AuthService();

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = await this.service.issueOtp(req.body);
      res.json(payload);
    } catch (error) {
      next(error);
    }
  }

  async verifyOtp(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = await this.service.verifyOtp(req.body);
      res.json(payload);
    } catch (error) {
      next(error);
    }
  }
}

