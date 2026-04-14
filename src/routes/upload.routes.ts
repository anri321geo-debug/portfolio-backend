import { Router } from "express";
import { upload } from "../config/upload";
import { uploadController } from "../controllers/upload.controller";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.post("/image", requireAuth, upload.single("file"), uploadController.single);

export default router;
