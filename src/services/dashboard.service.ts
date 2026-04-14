import { prisma } from "../prisma/client";

export const dashboardService = {
  async metrics() {
    const [totalProjects, featuredProjects, publishedProjects, totalMessages] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { isFeatured: true } }),
      prisma.project.count({ where: { isPublished: true } }),
      prisma.contactMessage.count()
    ]);

    return {
      totalProjects,
      featuredProjects,
      publishedProjects,
      totalMessages
    };
  }
};
