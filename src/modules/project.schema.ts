import { z } from "zod";

const link = z.string().url().or(z.literal("")).optional().transform((v) => (v === "" ? undefined : v));

export const projectBodySchema = z.object({
  title: z.string().min(2),
  shortDescription: z.string().min(10),
  fullDescription: z.string().min(20),
  websiteUrl: link,
  githubUrl: link,
  caseStudyUrl: link,
  liveDemoUrl: link,
  businessName: z.string().optional(),
  clientName: z.string().optional(),
  serviceType: z.string().optional(),
  priceRange: z.string().optional(),
  categoryId: z.string().optional(),
  status: z.enum(["COMPLETED", "IN_PROGRESS", "PLANNED"]).default("COMPLETED"),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  displayOrder: z.number().int().nonnegative().default(0),
  accentColor: z.string().regex(/^#([0-9a-fA-F]{3}){1,2}$/).optional(),
  thumbnailUrl: z.string().url().optional(),
  galleryImages: z.array(z.string().url()).default([]),
  techStack: z.array(z.string()).default([]),
  tagIds: z.array(z.string()).default([]),
  notes: z.string().optional(),
  buttonPrimaryLabel: z.string().optional(),
  buttonSecondaryLabel: z.string().optional()
});

export const projectQuerySchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  featured: z.enum(["true", "false"]).optional(),
  published: z.enum(["true", "false"]).optional(),
  sort: z.enum(["newest", "oldest", "order", "title"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12)
});

export const reorderSchema = z.object({
  items: z.array(z.object({ id: z.string(), displayOrder: z.number().int().nonnegative() })).min(1)
});

export const toggleSchema = z.object({
  value: z.boolean()
});
