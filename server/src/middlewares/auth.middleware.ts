import jwt from "jsonwebtoken";
import { type Request, type Response, type NextFunction } from "express";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET!);

  //  THIS LINE uses your type augmentation
  req.user = { id: (decoded as any).userId };

  next();
};