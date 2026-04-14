import { Request } from "express";

export type JwtPayload = {
  userId: string;
  role: "SUPER_ADMIN" | "EDITOR";
};

export type AuthedRequest = Request & {
  user?: JwtPayload;
};
