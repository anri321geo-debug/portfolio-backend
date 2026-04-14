import bcrypt from "bcryptjs";
import { prisma } from "../prisma/client";
import {
  compareToken,
  expiresAtFromNow,
  hashToken,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken
} from "../utils/token";

export const authService = {
  async login(email: string, password: string) {
    const user = await prisma.adminUser.findUnique({ where: { email } });
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw new Error("Invalid credentials");
    }

    const payload = { userId: user.id, role: user.role } as const;
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    const tokenHash = await hashToken(refreshToken);

    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt: expiresAtFromNow(7)
      }
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    };
  },

  async refresh(refreshToken: string) {
    const payload = verifyRefreshToken(refreshToken);

    const tokens = await prisma.refreshToken.findMany({
      where: {
        userId: payload.userId,
        expiresAt: {
          gt: new Date()
        }
      }
    });

    let matchedTokenId: string | null = null;
    for (const token of tokens) {
      const matched = await compareToken(refreshToken, token.tokenHash);
      if (matched) {
        matchedTokenId = token.id;
        break;
      }
    }

    if (!matchedTokenId) {
      throw new Error("Invalid refresh token");
    }

    await prisma.refreshToken.delete({ where: { id: matchedTokenId } });

    const nextPayload = { userId: payload.userId, role: payload.role } as const;
    const nextAccessToken = signAccessToken(nextPayload);
    const nextRefreshToken = signRefreshToken(nextPayload);

    await prisma.refreshToken.create({
      data: {
        userId: payload.userId,
        tokenHash: await hashToken(nextRefreshToken),
        expiresAt: expiresAtFromNow(7)
      }
    });

    return {
      accessToken: nextAccessToken,
      refreshToken: nextRefreshToken
    };
  },

  async logout(refreshToken: string) {
    const payload = verifyRefreshToken(refreshToken);
    const tokens = await prisma.refreshToken.findMany({
      where: {
        userId: payload.userId
      }
    });

    for (const token of tokens) {
      const matched = await compareToken(refreshToken, token.tokenHash);
      if (matched) {
        await prisma.refreshToken.delete({ where: { id: token.id } });
        break;
      }
    }
  }
};
