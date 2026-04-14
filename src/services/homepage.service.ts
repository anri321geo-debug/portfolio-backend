import { prisma } from "../prisma/client";

type HomepageInput = {
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  aboutTitle: string;
  aboutDescription: string;
  contactEmail: string;
  contactPhone?: string;
  contactLocation?: string;
  whatsappLink?: string;
  telegramLink?: string;
  instagramLink?: string;
  linkedinLink?: string;
  githubLink?: string;
  availabilityBadge?: string;
};

export const homepageService = {
  async get() {
    const record = await prisma.homepageContent.findFirst();
    if (record) return record;

    return prisma.homepageContent.create({
      data: {
        heroTitle: "Future-Ready Digital Products",
        heroSubtitle: "Developer & Design Partner",
        heroDescription: "I design and build premium digital experiences that drive measurable growth.",
        heroPrimaryCta: "View Projects",
        heroSecondaryCta: "Book a Call",
        aboutTitle: "Built for Speed, Beauty, and Scale",
        aboutDescription: "Thoughtful systems and polished visuals that help your business stand out.",
        contactEmail: "hello@portfolio.dev"
      }
    });
  },

  async update(input: HomepageInput) {
    const current = await prisma.homepageContent.findFirst();

    if (!current) {
      return prisma.homepageContent.create({ data: input });
    }

    return prisma.homepageContent.update({
      where: { id: current.id },
      data: input
    });
  }
};
