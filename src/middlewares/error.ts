import { NextFunction, Request, Response } from "express";
import { env } from "../config/env";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  console.error("[ERROR]", err);
  if (err instanceof Error) {
    if (env.NODE_ENV === "production") {
      return res.status(500).json({ message: "Internal server error" });
    }
    return res.status(500).json({ message: err.message });
  }
  return res.status(500).json({ message: "Internal server error" });
}
