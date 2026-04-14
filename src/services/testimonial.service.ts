import { prisma } from "../prisma/client";

type TestimonialInput = {
  name: string;
  role: string;
  company?: string;
  message: string;
  avatarUrl?: string;
  rating: number;
  isVisible: boolean;
};

export const testimonialService = {
  list(includeHidden = false) {
    return prisma.testimonial.findMany({
      where: includeHidden ? {} : { isVisible: true },
      orderBy: { createdAt: "desc" }
    });
  },

  create(input: TestimonialInput) {
    return prisma.testimonial.create({ data: input });
  },

  update(id: string, input: TestimonialInput) {
    return prisma.testimonial.update({ where: { id }, data: input });
  },

  async remove(id: string) {
    await prisma.testimonial.delete({ where: { id } });
  }
};
