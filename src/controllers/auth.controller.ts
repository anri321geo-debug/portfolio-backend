import { Request, Response } from "express";
import { authService } from "../services/auth.service";
import { AuthedRequest } from "../types/auth";
import { prisma } from "../prisma/client";

export const authController = {
  async login(req: Request, res: Response) {
    try {
      const result = await authService.login(req.body.email, req.body.password);
      return res.json(result);
    } catch (error) {
      return res.status(401).json({ message: (error as Error).message });
    }
  },

  async refresh(req: Request, res: Response) {
    try {
      const result = await authService.refresh(req.body.refreshToken);
      return res.json(result);
    } catch (error) {
      return res.status(401).json({ message: (error as Error).message });
    }
  },

  async logout(req: Request, res: Response) {
    try {
      await authService.logout(req.body.refreshToken);
      return res.status(204).send();
    } catch {
      return res.status(204).send();
    }
  },

  async me(req: AuthedRequest, res: Response) {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await prisma.adminUser.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true
      }
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json(user);
  }
};
