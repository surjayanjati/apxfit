import { Response } from "express";

import type { AuthenticatedRequest } from "../middleware/authMiddleware";
import { targetDbUtils } from "../utils/db.utils";

type JsonRes = {
  success: boolean;
  message: string;
  data?: unknown;
};

export const createTarget = async (
  req: AuthenticatedRequest,
  res: Response<JsonRes>
): Promise<void> => {
  try {
    const { userId } = req.user!;
    const { calorieIntake, protein, fat, carbs, water, steps, bmr, tdee, targetWeight, currentWeight, goals } =
      req.body;

    if (
      calorieIntake == null ||
      protein == null ||
      fat == null ||
      carbs == null
    ) {
      res.status(400).json({
        success: false,
        message: "calorieIntake, protein, fat, carbs are required",
        data: null,
      });
      return;
    }

    const target = await targetDbUtils.create(userId, {
      calorieIntake: Number(calorieIntake),
      protein: Number(protein),
      fat: Number(fat),
      carbs: Number(carbs),
      water: water != null ? Number(water) : undefined,
      steps: steps != null ? Number(steps) : undefined,
      bmr: bmr != null ? Number(bmr) : undefined,
      tdee: tdee != null ? Number(tdee) : undefined,
      targetWeight: targetWeight != null ? Number(targetWeight) : undefined,
      currentWeight: currentWeight != null ? Number(currentWeight) : undefined,
      goals: Array.isArray(goals) ? goals : undefined,
    });

    res.status(201).json({
      success: true,
      message: "Target created",
      data: target,
    });
  } catch (err) {
    console.error("Create target error:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      data: null,
    });
  }
};

export const getTargets = async (
  req: AuthenticatedRequest,
  res: Response<JsonRes>
): Promise<void> => {
  try {
    const { userId } = req.user!;

    const targets = await targetDbUtils.findManyByUserId(userId);

    res.status(200).json({
      success: true,
      message: "Targets found",
      data: targets,
    });
  } catch (err) {
    console.error("Get targets error:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      data: null,
    });
  }
};
