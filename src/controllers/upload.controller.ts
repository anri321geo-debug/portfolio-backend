import { Request, Response } from "express";
import { env } from "../config/env";

export const uploadController = {
  single(req: Request, res: Response) {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const inferredBase = `${req.protocol}://${req.get("host")}`;
    const baseUrl = env.UPLOADS_BASE_URL ?? env.APP_BASE_URL ?? inferredBase;

    return res.status(201).json({
      filename: req.file.filename,
      url: `${baseUrl}/uploads/${req.file.filename}`
    });
  }
};
