import bcrypt from "bcryptjs";
import { PrismaClient, ProjectStatus } from "@prisma/client";
import slugify from "slugify";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@portfolio.dev";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "ChangeMe123!";
  const hash = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { passwordHash: hash },
    create: {
      email: adminEmail,
      passwordHash: hash,
      role: "SUPER_ADMIN"
    }
  });

  const categories = ["Web Development", "Mobile Apps", "Branding", "E-commerce"];
  const categoryMap = new Map<string, string>();
  for (const name of categories) {
    const category = await prisma.category.upsert({
      where: { slug: slugify(name, { lower: true, strict: true }) },
      update: {},
      create: {
        name,
        slug: slugify(name, { lower: true, strict: true }),
        description: `${name} projects and case studies.`
      }
    });
    categoryMap.set(name, category.id);
  }

  const tags = ["Next.js", "Kotlin", "Prisma", "Stripe", "3D", "Brand Strategy", "Node.js"];
  for (const name of tags) {
    await prisma.tag.upsert({
      where: { slug: slugify(name, { lower: true, strict: true }) },
      update: {},
      create: {
        name,
        slug: slugify(name, { lower: true, strict: true })
      }
    });
  }

  const projects = [
    {
      title: "Nova Studio Platform",
      shortDescription: "Premium agency platform with conversion-focused storytelling.",
      fullDescription:
        "A high-end web platform blending cinematic UI, blazing performance, and measurable lead growth for a design-forward agency.",
      category: "Web Development",
      status: ProjectStatus.COMPLETED,
      isFeatured: true,
      websiteUrl: "https://example.com/nova",
      githubUrl: "https://github.com/example/nova",
      caseStudyUrl: "https://example.com/nova/case-study",
      liveDemoUrl: "https://nova-demo.example.com",
      clientName: "Nova Studio",
      serviceType: "Full-Stack Build",
      priceRange: "$5k - $10k",
      techStack: ["Next.js", "TypeScript", "Framer Motion", "Node.js"],
      galleryImages: [
        "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d",
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
      ],
      thumbnailUrl: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
      accentColor: "#2d6bff",
      displayOrder: 1,
      buttonPrimaryLabel: "Visit Website",
      buttonSecondaryLabel: "View Case Study"
    },
    {
      title: "Orbit Commerce",
      shortDescription: "Performance e-commerce redesign with smart merchandising.",
      fullDescription:
        "Commerce experience designed for growth: faster storefront, richer product storytelling, and measurable conversion uplift.",
      category: "E-commerce",
      status: ProjectStatus.IN_PROGRESS,
      isFeatured: true,
      websiteUrl: "https://example.com/orbit",
      githubUrl: null,
      caseStudyUrl: "https://example.com/orbit/case-study",
      liveDemoUrl: "https://orbit-demo.example.com",
      clientName: "Orbit Retail",
      serviceType: "E-commerce Revamp",
      priceRange: "$10k - $25k",
      techStack: ["Next.js", "Prisma", "PostgreSQL", "Stripe"],
      galleryImages: [
        "https://images.unsplash.com/photo-1522199710521-72d69614c702",
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
      ],
      thumbnailUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
      accentColor: "#f6c344",
      displayOrder: 2,
      buttonPrimaryLabel: "Visit Store",
      buttonSecondaryLabel: "Case Study"
    }
  ];

  for (const item of projects) {
    const slug = slugify(item.title, { lower: true, strict: true });
    const record = await prisma.project.upsert({
      where: { slug },
      update: {
        title: item.title,
        shortDescription: item.shortDescription,
        fullDescription: item.fullDescription,
        categoryId: categoryMap.get(item.category),
        status: item.status,
        isFeatured: item.isFeatured,
        isPublished: true,
        websiteUrl: item.websiteUrl,
        githubUrl: item.githubUrl,
        caseStudyUrl: item.caseStudyUrl,
        liveDemoUrl: item.liveDemoUrl,
        clientName: item.clientName,
        serviceType: item.serviceType,
        priceRange: item.priceRange,
        techStack: item.techStack,
        galleryImages: item.galleryImages,
        thumbnailUrl: item.thumbnailUrl,
        accentColor: item.accentColor,
        displayOrder: item.displayOrder,
        buttonPrimaryLabel: item.buttonPrimaryLabel,
        buttonSecondaryLabel: item.buttonSecondaryLabel
      },
      create: {
        title: item.title,
        slug,
        shortDescription: item.shortDescription,
        fullDescription: item.fullDescription,
        categoryId: categoryMap.get(item.category),
        status: item.status,
        isFeatured: item.isFeatured,
        isPublished: true,
        websiteUrl: item.websiteUrl,
        githubUrl: item.githubUrl,
        caseStudyUrl: item.caseStudyUrl,
        liveDemoUrl: item.liveDemoUrl,
        clientName: item.clientName,
        serviceType: item.serviceType,
        priceRange: item.priceRange,
        techStack: item.techStack,
        galleryImages: item.galleryImages,
        thumbnailUrl: item.thumbnailUrl,
        accentColor: item.accentColor,
        displayOrder: item.displayOrder,
        buttonPrimaryLabel: item.buttonPrimaryLabel,
        buttonSecondaryLabel: item.buttonSecondaryLabel
      }
    });

    const projectTags = item.techStack.filter((name) => tags.includes(name));
    for (const tagName of projectTags) {
      const tag = await prisma.tag.findUnique({
        where: { slug: slugify(tagName, { lower: true, strict: true }) }
      });
      if (tag) {
        await prisma.projectTag.upsert({
          where: {
            projectId_tagId: {
              projectId: record.id,
              tagId: tag.id
            }
          },
          update: {},
          create: {
            projectId: record.id,
            tagId: tag.id
          }
        });
      }
    }
  }

  await prisma.service.createMany({
    data: [
      {
        title: "Premium Web Builds",
        description: "High-performance websites with cinematic motion and conversion-first UX.",
        icon: "Globe",
        displayOrder: 1
      },
      {
        title: "Mobile App Development",
        description: "Scalable Android experiences with polished UI and maintainable architecture.",
        icon: "Smartphone",
        displayOrder: 2
      },
      {
        title: "Brand Systems",
        description: "Visual identity systems, design language, and strategic digital positioning.",
        icon: "Sparkles",
        displayOrder: 3
      }
    ],
    skipDuplicates: true
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Maya Trent",
        role: "Founder",
        company: "Nova Studio",
        message: "Our new platform feels premium and performs fast. Leads increased in the first month.",
        avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
        rating: 5,
        isVisible: true
      },
      {
        name: "Daniel Carter",
        role: "COO",
        company: "Orbit Retail",
        message: "The redesign transformed how customers browse and trust our brand online.",
        avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        rating: 5,
        isVisible: true
      }
    ],
    skipDuplicates: true
  });

  const existingHomepage = await prisma.homepageContent.findFirst();
  if (!existingHomepage) {
    await prisma.homepageContent.create({
      data: {
        heroTitle: "We Build Digital Experiences That Feel Like The Future",
        heroSubtitle: "Creative Developer & Product Studio",
        heroDescription:
          "I craft premium websites and mobile products that elevate brands and convert attention into real business growth.",
        heroPrimaryCta: "View Projects",
        heroSecondaryCta: "Book a Website Build",
        aboutTitle: "Precision Engineering Meets Bold Design",
        aboutDescription:
          "From concept to launch, every interface is engineered for speed, impact, and long-term scalability.",
        contactEmail: "hello@portfolio.dev",
        contactPhone: "+1 555-010-4100",
        contactLocation: "Tbilisi / Remote Worldwide",
        whatsappLink: "https://wa.me/15550104100",
        telegramLink: "https://t.me/portfolio_admin",
        instagramLink: "https://instagram.com/portfolio",
        linkedinLink: "https://linkedin.com/in/portfolio",
        githubLink: "https://github.com/example",
        availabilityBadge: "Open for work"
      }
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
