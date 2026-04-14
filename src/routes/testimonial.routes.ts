import { Router } from "express";
import { testimonialController } from "../controllers/testimonial.controller";
import { requireAuth } from "../middlewares/auth";
import { validateBody } from "../middlewares/validate";
import { testimonialSchema } from "../modules/testimonial.schema";

const router = Router();

router.get("/", testimonialController.listPublic);
router.get("/admin/list", requireAuth, testimonialController.listAdmin);
router.post("/admin", requireAuth, validateBody(testimonialSchema), testimonialController.create);
router.put("/admin/:id", requireAuth, validateBody(testimonialSchema), testimonialController.update);
router.delete("/admin/:id", requireAuth, testimonialController.remove);

export default router;
