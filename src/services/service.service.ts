import { prisma } from "../prisma/client";

type ServiceInput = {
  title: string;
  description: string;
  icon?: string;
  displayOrder: number;
  isVisible: boolean;
};

export const serviceService = {
  list(includeHidden = false) {
    return prisma.service.findMany({
      where: includeHidden ? {} : { isVisible: true },
      orderBy: { displayOrder: "asc" }
    });
  },

  create(input: ServiceInput) {
    return prisma.service.create({ data: input });
  },

  update(id: string, input: ServiceInput) {
    return prisma.service.update({ where: { id }, data: input });
  },

  async remove(id: string) {
    await prisma.service.delete({ where: { id } });
  }
};
