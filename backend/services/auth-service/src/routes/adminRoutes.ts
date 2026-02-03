import { Router } from "express";

import { login, getMe } from "../controllers/adminController";
import { authenticateAdmin } from "../middleware/authMiddleware";

const router = Router();

router.post("/login", login);
router.get("/me", authenticateAdmin, getMe);

export default router;
