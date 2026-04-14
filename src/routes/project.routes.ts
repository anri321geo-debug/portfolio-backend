import { Router } from "express";
import { projectController } from "../controllers/project.controller";
import { requireAuth } from "../middlewares/auth";
import { validateBody, validateQuery } from "../middlewares/validate";
import { projectBodySchema, projectQuerySchema, reorderSchema, toggleSchema } from "../modules/project.schema";

const router = Router();

router.get("/", validateQuery(projectQuerySchema), projectController.listPublic);

router.get("/admin/list", requireAuth, validateQuery(projectQuerySchema), projectController.listAdmin);
router.get("/admin/item/:id", requireAuth, projectController.getById);
router.post("/admin", requireAuth, validateBody(projectBodySchema), projectController.create);
router.put("/admin/:id", requireAuth, validateBody(projectBodySchema), projectController.update);
router.delete("/admin/:id", requireAuth, projectController.remove);
router.patch("/admin/reorder", requireAuth, validateBody(reorderSchema), projectController.reorder);
router.patch("/admin/:id/featured", requireAuth, validateBody(toggleSchema), projectController.toggleFeatured);
router.patch("/admin/:id/published", requireAuth, validateBody(toggleSchema), projectController.togglePublished);
router.get("/:slug", projectController.getBySlug);

export default router;
