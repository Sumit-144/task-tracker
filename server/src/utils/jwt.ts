import jwt from "jsonwebtoken";
import { AppError } from "./AppError.js";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "superrefreshsecret";

export const signAccessToken = (payload: { userId: string }) => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: "15m",
  });
};

export const signRefreshToken = (payload: { userId: string, familyId: string }) => {
  return jwt.sign(payload, JWT_REFRESH_SECRET,{
    expiresIn: "7d",
  })
};

export const verifyRefreshToken = (token: string) => {
  try {
    const decoded = jwt.verify(token, JWT_REFRESH_SECRET) as { userId: string, familyId: string };
    return decoded;
  } catch (error) {
    throw new AppError("Invalid refresh token", 401);
  }
};

export const decodeRefreshToken = (token: string) => {
  return jwt.decode(token) as { familyId: string } | null;
};