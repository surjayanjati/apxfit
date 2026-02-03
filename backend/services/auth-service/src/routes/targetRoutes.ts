import { Router } from "express";

import { createTarget, getTargets } from "../controllers/targetController";
import { authenticateUser } from "../middleware/authMiddleware";

const router = Router();

router.get("/", authenticateUser, getTargets);
router.post("/", authenticateUser, createTarget);

export default router;
