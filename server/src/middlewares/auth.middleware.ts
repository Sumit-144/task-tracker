import jwt from "jsonwebtoken";
import { type Request, type Response, type NextFunction } from "express";
import { AppError } from "../utils/AppError.js";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return next(new AppError("Unauthorized", 401));
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = { id: (decoded as any).userId };
    next();
  } catch (error) {
    next(new AppError("Invalid or expired token", 401));
  }
};