import { prisma } from "../prisma/client";
import { slugFromTitle } from "../utils/format";

async function uniqueSlug(name: string, id?: string): Promise<string> {
  const base = slugFromTitle(name);
  let slug = base;
  let index = 1;
  while (true) {
    const found = await prisma.tag.findUnique({ where: { slug } });
    if (!found || found.id === id) return slug;
    index += 1;
    slug = `${base}-${index}`;
  }
}

export const tagService = {
  list() {
    return prisma.tag.findMany({
      orderBy: { name: "asc" }
    });
  },

  async create(name: string) {
    return prisma.tag.create({
      data: {
        name,
        slug: await uniqueSlug(name)
      }
    });
  },

  async update(id: string, name: string) {
    return prisma.tag.update({
      where: { id },
      data: {
        name,
        slug: await uniqueSlug(name, id)
      }
    });
  },

  async remove(id: string) {
    await prisma.tag.delete({ where: { id } });
  }
};
