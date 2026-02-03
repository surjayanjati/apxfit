import { Request, Response } from "express";

import type { AuthenticatedRequest } from "../middleware/authMiddleware";
import User from "../models/User";
import { tokenUtils } from "../utils/toke.utils";

type JsonRes = { success: boolean; message: string; data?: unknown; jwtToken?: string | null };

export const login = async (req: Request, res: Response<JsonRes>): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: "Email and password are required",
        data: null,
        jwtToken: null,
      });
      return;
    }

    const user = await User.findOne({ email, role: "admin" }).select("+password");
    if (!user) {
      res.status(401).json({
        success: false,
        message: "Invalid credentials",
        data: null,
        jwtToken: null,
      });
      return;
    }

    const valid = await user.comparePassword!(password);
    if (!valid) {
      res.status(401).json({
        success: false,
        message: "Invalid credentials",
        data: null,
        jwtToken: null,
      });
      return;
    }

    const jwtToken = tokenUtils.generateAdminToken(user);

    res.status(200).json({
      success: true,
      message: "Admin login successful",
      data: { id: user._id, email: user.email, name: user.name },
      jwtToken,
    });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      data: null,
      jwtToken: null,
    });
  }
};

export const getMe = async (req: AuthenticatedRequest, res: Response<JsonRes>): Promise<void> => {
  try {
    const { userId } = req.user!;

    const user = await User.findById(userId).select("-password");
    if (!user || user.role !== "admin") {
      res.status(404).json({
        success: false,
        message: "Admin not found",
        data: null,
        jwtToken: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Admin found",
      data: { id: user._id, email: user.email, name: user.name },
    });
  } catch (err) {
    console.error("Admin getMe error:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      data: null,
      jwtToken: null,
    });
  }
};
