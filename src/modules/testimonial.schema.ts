import { z } from "zod";

export const testimonialSchema = z.object({
  name: z.string().min(2),
  role: z.string().min(2),
  company: z.string().optional(),
  message: z.string().min(10),
  avatarUrl: z.string().url().optional(),
  rating: z.number().int().min(1).max(5).default(5),
  isVisible: z.boolean().default(true)
});
