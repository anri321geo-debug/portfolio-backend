import jwt, { SignOptions } from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { env, jwtAccessSecret, jwtRefreshSecret } from "../config/env";
import { JwtPayload } from "../types/auth";

export function signAccessToken(payload: JwtPayload): string {
  return jwt.sign(payload, jwtAccessSecret, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN
  } as SignOptions);
}

export function signRefreshToken(payload: JwtPayload): string {
  return jwt.sign(payload, jwtRefreshSecret, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN
  } as SignOptions);
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, jwtAccessSecret) as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, jwtRefreshSecret) as JwtPayload;
}

export async function hashToken(token: string): Promise<string> {
  return bcrypt.hash(token, 10);
}

export async function compareToken(token: string, tokenHash: string): Promise<boolean> {
  return bcrypt.compare(token, tokenHash);
}

export function expiresAtFromNow(days = 7): Date {
  const result = new Date();
  result.setDate(result.getDate() + days);
  return result;
}
