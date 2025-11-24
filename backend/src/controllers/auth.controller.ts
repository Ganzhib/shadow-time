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
 * @fileoverview Auth controller for handling authentication HTTP requests
 * @author 甘智斌
 * @created 2025
 */

import type { Request, Response } from 'express';
import { BaseController } from './base.controller.js';
import { AuthService } from '../services/auth.service.js';

/**
 * Controller for authentication-related endpoints
 */
export class AuthController extends BaseController {
  constructor(private readonly authService: AuthService) {
    super();
  }

  /**
   * POST /auth/register - Register a new user
   */
  register = this.handleRequest(async (req: Request, res: Response) => {
    const payload = await this.authService.register(req.body);
    res.status(201).json(payload);
  });

  /**
   * POST /auth/login - Login user
   */
  login = this.handleRequest(async (req: Request) => {
    return await this.authService.login(req.body);
  });

  /**
   * POST /auth/refresh - Refresh access token
   */
  refreshToken = this.handleRequest(async (req: Request) => {
    return await this.authService.refreshToken(req.body);
  });

  /**
   * GET /auth/profile - Get user profile
   */
  getProfile = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    return await this.authService.getProfile(userId);
  });

  /**
   * PUT /auth/profile - Update user profile
   */
  updateProfile = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    return await this.authService.updateProfile(userId, req.body);
  });

  /**
   * POST /auth/logout - Logout user
   */
  logout = this.handleRequest(async () => {
    return await this.authService.logout();
  });
}

