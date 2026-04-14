import { prisma } from "../prisma/client";
import { slugFromTitle } from "../utils/format";

async function uniqueSlug(name: string, id?: string): Promise<string> {
  const base = slugFromTitle(name);
  let slug = base;
  let index = 1;
  while (true) {
    const found = await prisma.category.findUnique({ where: { slug } });
    if (!found || found.id === id) return slug;
    index += 1;
    slug = `${base}-${index}`;
  }
}

export const categoryService = {
  list() {
    return prisma.category.findMany({
      orderBy: { name: "asc" }
    });
  },

  async create(name: string, description?: string) {
    return prisma.category.create({
      data: {
        name,
        description,
        slug: await uniqueSlug(name)
      }
    });
  },

  async update(id: string, name: string, description?: string) {
    return prisma.category.update({
      where: { id },
      data: {
        name,
        description,
        slug: await uniqueSlug(name, id)
      }
    });
  },

  async remove(id: string) {
    await prisma.category.delete({ where: { id } });
  }
};
