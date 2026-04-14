import { prisma } from "../prisma/client";

export const contactService = {
  submit(name: string, email: string, message: string) {
    return prisma.contactMessage.create({
      data: {
        name,
        email,
        message
      }
    });
  },

  list() {
    return prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" }
    });
  }
};
