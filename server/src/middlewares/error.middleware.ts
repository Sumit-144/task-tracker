import type { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err); // 👈 log for debugging

  res.status(err.statusCode || 500).json({
    message: err.message || 'Internal Server Error',
  });
};