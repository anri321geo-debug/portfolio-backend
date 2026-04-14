import { Router } from "express";
import { serviceController } from "../controllers/service.controller";
import { requireAuth } from "../middlewares/auth";
import { validateBody } from "../middlewares/validate";
import { serviceSchema } from "../modules/service.schema";

const router = Router();

router.get("/", serviceController.listPublic);
router.get("/admin/list", requireAuth, serviceController.listAdmin);
router.post("/admin", requireAuth, validateBody(serviceSchema), serviceController.create);
router.put("/admin/:id", requireAuth, validateBody(serviceSchema), serviceController.update);
router.delete("/admin/:id", requireAuth, serviceController.remove);

export default router;
