import { Router } from "express";
import { categoryController } from "../controllers/category.controller";
import { requireAuth } from "../middlewares/auth";
import { validateBody } from "../middlewares/validate";
import { categorySchema } from "../modules/category.schema";

const router = Router();

router.get("/", categoryController.list);
router.post("/", requireAuth, validateBody(categorySchema), categoryController.create);
router.put("/:id", requireAuth, validateBody(categorySchema), categoryController.update);
router.delete("/:id", requireAuth, categoryController.remove);

export default router;
