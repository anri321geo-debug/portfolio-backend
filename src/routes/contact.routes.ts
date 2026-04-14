import { Router } from "express";
import { contactController } from "../controllers/contact.controller";
import { requireAuth } from "../middlewares/auth";
import { validateBody } from "../middlewares/validate";
import { contactSchema } from "../modules/contact.schema";

const router = Router();

router.post("/", validateBody(contactSchema), contactController.submit);
router.get("/admin/list", requireAuth, contactController.list);

export default router;
