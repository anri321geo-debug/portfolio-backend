import { Router } from "express";
import authRoutes from "./auth.routes";
import projectRoutes from "./project.routes";
import categoryRoutes from "./category.routes";
import tagRoutes from "./tag.routes";
import serviceRoutes from "./service.routes";
import testimonialRoutes from "./testimonial.routes";
import homepageRoutes from "./homepage.routes";
import contactRoutes from "./contact.routes";
import dashboardRoutes from "./dashboard.routes";
import uploadRoutes from "./upload.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/projects", projectRoutes);
router.use("/categories", categoryRoutes);
router.use("/tags", tagRoutes);
router.use("/services", serviceRoutes);
router.use("/testimonials", testimonialRoutes);
router.use("/homepage", homepageRoutes);
router.use("/contact-messages", contactRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/uploads", uploadRoutes);

export default router;
