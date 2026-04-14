import { Prisma, ProjectStatus } from "@prisma/client";
import { prisma } from "../prisma/client";
import { slugFromTitle } from "../utils/format";

type ProjectInput = {
  title: string;
  shortDescription: string;
  fullDescription: string;
  websiteUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  liveDemoUrl?: string;
  businessName?: string;
  clientName?: string;
  serviceType?: string;
  priceRange?: string;
  categoryId?: string;
  status: ProjectStatus;
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
  accentColor?: string;
  thumbnailUrl?: string;
  galleryImages: string[];
  techStack: string[];
  tagIds: string[];
  notes?: string;
  buttonPrimaryLabel?: string;
  buttonSecondaryLabel?: string;
};

type QueryInput = {
  search?: string;
  category?: string;
  featured?: "true" | "false";
  published?: "true" | "false";
  sort?: "newest" | "oldest" | "order" | "title";
  page: number;
  limit: number;
};

async function createUniqueSlug(baseTitle: string, existingId?: string): Promise<string> {
  const base = slugFromTitle(baseTitle);
  let slug = base;
  let idx = 1;

  while (true) {
    const found = await prisma.project.findUnique({ where: { slug } });
    if (!found || found.id === existingId) {
      return slug;
    }
    idx += 1;
    slug = `${base}-${idx}`;
  }
}

export const projectService = {
  async list(input: QueryInput, isAdmin = false) {
    const andClauses: Prisma.ProjectWhereInput[] = [];

    if (!isAdmin) {
      andClauses.push({ isPublished: true });
    }

    if (input.search) {
      andClauses.push({
        OR: [
          { title: { contains: input.search, mode: "insensitive" } },
          { shortDescription: { contains: input.search, mode: "insensitive" } },
          { fullDescription: { contains: input.search, mode: "insensitive" } }
        ]
      });
    }

    if (input.category) {
      andClauses.push({
        OR: [{ categoryId: input.category }, { category: { slug: input.category } }]
      });
    }

    if (input.featured) {
      andClauses.push({ isFeatured: input.featured === "true" });
    }

    if (isAdmin && input.published) {
      andClauses.push({ isPublished: input.published === "true" });
    }

    const where: Prisma.ProjectWhereInput = andClauses.length > 0 ? { AND: andClauses } : {};

    const orderBy: Prisma.ProjectOrderByWithRelationInput =
      input.sort === "oldest"
        ? { createdAt: "asc" }
        : input.sort === "title"
          ? { title: "asc" }
          : input.sort === "order"
            ? { displayOrder: "asc" }
            : { createdAt: "desc" };

    const skip = (input.page - 1) * input.limit;

    const [items, total] = await Promise.all([
      prisma.project.findMany({
        where,
        include: {
          category: true,
          tags: {
            include: {
              tag: true
            }
          }
        },
        skip,
        take: input.limit,
        orderBy
      }),
      prisma.project.count({ where })
    ]);

    return {
      items,
      total,
      page: input.page,
      limit: input.limit
    };
  },

  async getBySlug(slug: string, includeUnpublished = false) {
    return prisma.project.findFirst({
      where: {
        slug,
        ...(includeUnpublished ? {} : { isPublished: true })
      },
      include: {
        category: true,
        tags: {
          include: {
            tag: true
          }
        }
      }
    });
  },

  async getById(id: string) {
    return prisma.project.findUnique({
      where: { id },
      include: {
        category: true,
        tags: {
          include: {
            tag: true
          }
        }
      }
    });
  },

  async create(input: ProjectInput) {
    const slug = await createUniqueSlug(input.title);

    return prisma.project.create({
      data: {
        ...input,
        slug,
        tags: {
          create: input.tagIds.map((tagId) => ({
            tag: {
              connect: { id: tagId }
            }
          }))
        }
      },
      include: {
        category: true,
        tags: {
          include: {
            tag: true
          }
        }
      }
    });
  },

  async update(id: string, input: ProjectInput) {
    const slug = await createUniqueSlug(input.title, id);

    return prisma.project.update({
      where: { id },
      data: {
        ...input,
        slug,
        tags: {
          deleteMany: {},
          create: input.tagIds.map((tagId) => ({
            tag: {
              connect: { id: tagId }
            }
          }))
        }
      },
      include: {
        category: true,
        tags: {
          include: {
            tag: true
          }
        }
      }
    });
  },

  async remove(id: string) {
    await prisma.project.delete({ where: { id } });
  },

  async reorder(items: { id: string; displayOrder: number }[]) {
    await prisma.$transaction(
      items.map((item) =>
        prisma.project.update({
          where: { id: item.id },
          data: { displayOrder: item.displayOrder }
        })
      )
    );
  },

  async toggleFeatured(id: string, value: boolean) {
    return prisma.project.update({
      where: { id },
      data: { isFeatured: value }
    });
  },

  async togglePublished(id: string, value: boolean) {
    return prisma.project.update({
      where: { id },
      data: { isPublished: value }
    });
  }
};
