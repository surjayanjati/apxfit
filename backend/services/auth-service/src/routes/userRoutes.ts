import { Router } from "express";

import {
  getMe,
  loginUser,
  updateUserDetails,
  verifyOtp,
} from "../controllers/userController";
import { authenticateUser } from "../middleware/authMiddleware";

const router = Router();

router.post("/login", loginUser);
router.post("/verify-otp", authenticateUser, verifyOtp);
router.get("/me", authenticateUser, getMe);
router.patch("/details", authenticateUser, updateUserDetails);

export default router;
