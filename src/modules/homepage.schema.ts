import { z } from "zod";

export const homepageSchema = z.object({
  heroTitle: z.string().min(2),
  heroSubtitle: z.string().min(2),
  heroDescription: z.string().min(10),
  heroPrimaryCta: z.string().min(2),
  heroSecondaryCta: z.string().min(2),
  aboutTitle: z.string().min(2),
  aboutDescription: z.string().min(10),
  contactEmail: z.string().email(),
  contactPhone: z.string().optional(),
  contactLocation: z.string().optional(),
  whatsappLink: z.string().url().optional(),
  telegramLink: z.string().url().optional(),
  instagramLink: z.string().url().optional(),
  linkedinLink: z.string().url().optional(),
  githubLink: z.string().url().optional(),
  availabilityBadge: z.string().optional()
});
