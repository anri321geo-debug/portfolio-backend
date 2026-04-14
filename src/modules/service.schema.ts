import { z } from "zod";

export const serviceSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(5),
  icon: z.string().optional(),
  displayOrder: z.number().int().nonnegative().default(0),
  isVisible: z.boolean().default(true)
});
