import { Router } from "express";
import { tagController } from "../controllers/tag.controller";
import { requireAuth } from "../middlewares/auth";
import { validateBody } from "../middlewares/validate";
import { tagSchema } from "../modules/tag.schema";

const router = Router();

router.get("/", tagController.list);
router.post("/", requireAuth, validateBody(tagSchema), tagController.create);
router.put("/:id", requireAuth, validateBody(tagSchema), tagController.update);
router.delete("/:id", requireAuth, tagController.remove);

export default router;
