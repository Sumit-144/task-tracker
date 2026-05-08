import { findUserByEmail, createUser } from "../repositories/user.repo.js";
import { AppError } from "../utils/AppError.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { signToken } from "../utils/jwt.js";
import type { RegisterInput, LoginInput } from "../validations/auth.validation.js";

export const registerUser = async (data: RegisterInput) => {
  // 1. Check if user exists
  const existingUser = await findUserByEmail(data.email);

  if (existingUser) {
    throw new AppError("Email already in use", 400);
  }

  // 2. Hash password
  const passwordHash = await hashPassword(data.password);

  // 3. Create user
  const user = await createUser({
    name: data.name,
    email: data.email,
    passwordHash,
  });

  return user;
};

export const loginUser = async (data: LoginInput) => {
  // 1. Find user
  const user = await findUserByEmail(data.email);

  if (!user) {
    throw new AppError("Invalid credentials", 401);
  }

  // 2. Compare password
  const isMatch = await comparePassword(
    data.password,
    user.passwordHash
  );

  if (!isMatch) {
    throw new AppError("Invalid credentials", 401);
  }

  // 3. Generate token
  const token = signToken({ userId: user.id });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
};