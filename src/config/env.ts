import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default(5000),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(12),
  JWT_ACCESS_SECRET: z.string().min(12).optional(),
  JWT_REFRESH_SECRET: z.string().min(12).optional(),
  JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),
  CORS_ORIGINS: z.string().optional(),
  FRONTEND_URL: z.string().url().optional(),
  ANDROID_APP_ORIGIN: z.string().min(1).default("android-app://portfolio-admin"),
  UPLOADS_BASE_URL: z.string().url().optional(),
  APP_BASE_URL: z.string().url().optional()
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables", parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;

export const jwtAccessSecret = env.JWT_ACCESS_SECRET ?? env.JWT_SECRET;
export const jwtRefreshSecret = env.JWT_REFRESH_SECRET ?? env.JWT_SECRET;

const corsOriginSet = new Set<string>();
if (env.CORS_ORIGINS) {
  env.CORS_ORIGINS.split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .forEach((origin) => corsOriginSet.add(origin));
}

if (env.FRONTEND_URL) {
  corsOriginSet.add(env.FRONTEND_URL);
}
if (env.ANDROID_APP_ORIGIN) {
  corsOriginSet.add(env.ANDROID_APP_ORIGIN);
}

export const corsOrigins = Array.from(corsOriginSet);
