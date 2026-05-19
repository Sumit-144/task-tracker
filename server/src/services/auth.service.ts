import { findUserByEmail, createUser } from "../repositories/user.repo.js";
import { createRefreshToken, findRefreshToken, deleteRefreshToken, deleteTokenFamily } from "../repositories/token.repo.js";
import {v4 as uuidv4} from 'uuid';
import { AppError } from "../utils/AppError.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken,decodeRefreshToken } from "../utils/jwt.js";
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

  // 3. Generating family ID
  const familyId = uuidv4();

  // 4. Sign access token
  const accessToken = signAccessToken({ userId: user.id });

  // 5. Sign refresh token
  const refreshToken = signRefreshToken({userId: user.id, familyId});

  // 6. Calculate refresh token expiry date
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  // 7. Save refresh token in DB
  await createRefreshToken({token: refreshToken, familyId, userId: user.id, expiresAt})

  // 8. Return both tokens and user object
  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
};

export const refreshAccessToken = async (token: string) => {
  // 1. Find refresh token
  const tokenRecord = await findRefreshToken(token);

  // 2. Refresh token not found, extract the payload from the token. Use the familyId to delete entire family
  if(!tokenRecord){
    // 2.1 Call decodeRefreshToken to extract the payload
    const payload = decodeRefreshToken(token);

    // 2.2 If family ID exists, then call delete token family
    if(payload?.familyId){
        await deleteTokenFamily(payload.familyId);
    }
    throw new AppError("Invalid refresh token", 401);
  }

  // 3. Refresh token found, check if expired
  if(tokenRecord.expiresAt < new Date()){
    // 3.1 If refresh token expired, delete from DB and throw app error
    await deleteRefreshToken(token);

    throw new AppError("Refresh token expired", 401);
  }

  // 3.2 Refresh token not expired, verify the refresh token and get the family ID
  const {userId, familyId} = verifyRefreshToken(token);

  // 4. Rotate -- Delete the old token
  await deleteRefreshToken(token)

  // 5. Create new refresh token -- sign, calculate expiry and then create
  const refreshToken = signRefreshToken({userId, familyId});

  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await createRefreshToken({token: refreshToken, familyId, userId, expiresAt})

  // 6. Sign new access token
  const accessToken = signAccessToken({userId});

  // 7. Return both tokens
  return {
    accessToken,
    refreshToken,
    user: tokenRecord.user
  }

}

export const logoutUser = async (token: string) => {
  await deleteRefreshToken(token);
}