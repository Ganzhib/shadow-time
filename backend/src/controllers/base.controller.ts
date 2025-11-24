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
 * @fileoverview Base controller class with common helper methods
 * @author 甘智斌
 * @created 2025
 */

import type { NextFunction, Request, Response } from 'express';
import { UnauthorizedError } from '../utils/errors.js';

/**
 * Base controller class that provides common helper methods
 * All specific controllers should extend this class
 */
export abstract class BaseController {
  /**
   * Helper method to handle async request handlers with automatic error handling
   * @param handler - The async handler function
   * @returns Express middleware function
   */
  protected handleRequest<T>(
    handler: (req: Request, res: Response) => Promise<T>
  ): (req: Request, res: Response, next: NextFunction) => Promise<void> {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const result = await handler(req, res);
        // Only send response if not already sent by the handler
        if (!res.headersSent && result !== undefined) {
          res.json(result);
        }
      } catch (error) {
        next(error);
      }
    };
  }

  /**
   * Extract and validate user ID from request headers
   * @param req - Express request object
   * @returns The user ID
   * @throws UnauthorizedError if user ID is not found
   */
  protected getUserId(req: Request): string {
    const userId = req.headers['x-user-id'] as string;
    if (!userId) {
      throw new UnauthorizedError('User ID not found in headers');
    }
    return userId;
  }
}
