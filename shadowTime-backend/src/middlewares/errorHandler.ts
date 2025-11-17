import type { NextFunction, Request, Response } from 'express';

export function errorHandler(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  const status = 500;
  res.status(status).json({ message: error.message ?? 'Server error' });
}

