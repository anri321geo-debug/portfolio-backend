import { Router } from "express";
import { homepageController } from "../controllers/homepage.controller";
import { requireAuth } from "../middlewares/auth";
import { validateBody } from "../middlewares/validate";
import { homepageSchema } from "../modules/homepage.schema";

const router = Router();

router.get("/", homepageController.get);
router.put("/admin", requireAuth, validateBody(homepageSchema), homepageController.update);

export default router;
