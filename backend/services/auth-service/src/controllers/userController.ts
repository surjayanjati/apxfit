import { Request, Response } from "express";

import type { AuthenticatedRequest } from "../middleware/authMiddleware";
import {
  targetDbUtils,
  userDetailsDbUtils,
  userDbUtils,
} from "../utils/db.utils";
import { sendEmail } from "../utils/email.utils";
import { emailSubjects, generateOtp, retryFunction } from "../utils/genera.utils";
import { tokenUtils } from "../utils/toke.utils";

type JsonRes = { success: boolean; message: string; data?: unknown; jwtToken?: string | null };

export const loginUser = async (req: Request, res: Response<JsonRes>): Promise<void> => {
  try {
    const { email } = req.body;

    if (!email) {
      res.status(400).json({
        success: false,
        message: "Email is required",
        data: null,
        jwtToken: null,
      });
      return;
    }

    const otp = generateOtp();
    const user = await userDbUtils.createUser({ email, otp });

    if (!user) {
      res.status(500).json({
        success: false,
        message: "Failed to create or find user",
        data: null,
        jwtToken: null,
      });
      return;
    }

    const jwtToken = tokenUtils.generateUserToken(user);

    try {
      await sendEmail(user.email, emailSubjects.verifyEmail, {
        template: "otp",
        variables: { code: String(otp), expiresIn: "10 minutes" },
      });
    } catch (_) {
      await retryFunction(
        () =>
          sendEmail(user.email, emailSubjects.verifyEmail, {
            template: "otp",
            variables: { code: String(otp), expiresIn: "10 minutes" },
          }),
        2
      );
    }

    res.status(200).json({
      success: true,
      message: "User created successfully",
      data: user,
      jwtToken,
    });
  } catch (err) {
    console.error("User login error:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      data: null,
      jwtToken: null,
    });
  }
};

export const verifyOtp = async (req: AuthenticatedRequest, res: Response<JsonRes>): Promise<void> => {
  try {
    const { userId } = req.user!;
    const rawToken = req.token!;
    const { email, otp } = req.body;

    if (!email || !otp || !userId) {
      res.status(400).json({
        success: false,
        message: "Email and OTP are required",
        data: null,
        jwtToken: null,
      });
      return;
    }

    const user = await userDbUtils.findUserById(userId);
    if (!user) {
      res.status(404).json({
        success: false,
        message: "User not found",
        data: null,
        jwtToken: null,
      });
      return;
    }

    if (user.otp !== otp) {
      res.status(400).json({
        success: false,
        message: "Invalid OTP",
        data: null,
        jwtToken: null,
      });
      return;
    }

    const updatedUser = await userDbUtils.updateUser({ ...user, otp: null });
    if (!updatedUser) {
      res.status(500).json({
        success: false,
        message: "Failed to complete verification",
        data: null,
        jwtToken: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: updatedUser,
      jwtToken: rawToken,
    });
  } catch (err) {
    console.error("OTP verify error:", err);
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

    const [user, userDetails, targets] = await Promise.all([
      userDbUtils.findUserById(userId),
      userDetailsDbUtils.findByUserId(userId),
      targetDbUtils.findManyByUserId(userId),
    ]);

    if (!user) {
      res.status(404).json({
        success: false,
        message: "User not found",
        data: null,
        jwtToken: null,
      });
      return;
    }

    const latestTarget = targets[0] ?? null;

    const merged: Record<string, unknown> = {
      _id: user._id?.toString(),
      email: user.email,
      name: userDetails?.name ?? user.name,
      role: user.role,
      ...(userDetails
        ? {
            onboarding: userDetails.onboarding,
            nutritionOnboarding: userDetails.nutritionOnboarding,
            dateOfBirth: userDetails.dateOfBirth,
            sex: userDetails.sex,
            height: userDetails.height,
            heightUnit: userDetails.heightUnit,
            weight: userDetails.weight,
            weightUnit: userDetails.weightUnit,
            goals: userDetails.goals,
            targetWeight: userDetails.targetWeight,
            targetDate: userDetails.targetDate,
            workoutTime: userDetails.workoutTime,
            fitnessLevel: userDetails.fitnessLevel,
            activityLevel: userDetails.activityLevel,
            mealPreferences: userDetails.mealPreferences,
            dietaryRestrictions: userDetails.dietaryRestrictions,
            medicalConditions: userDetails.medicalConditions,
          }
        : { onboarding: false, nutritionOnboarding: false }),
      ...(latestTarget
        ? {
            calorieIntake: latestTarget.calorieIntake,
            protein: latestTarget.protein,
            fat: latestTarget.fat,
            carbs: latestTarget.carbs,
            water: latestTarget.water,
            steps: latestTarget.steps,
          }
        : {}),
    };

    res.status(200).json({
      success: true,
      message: "User found",
      data: merged,
    });
  } catch (err) {
    console.error("User getMe error:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      data: null,
      jwtToken: null,
    });
  }
};

type UserDetailsBody = {
  onboarding?: boolean;
  nutritionOnboarding?: boolean;
  name?: string;
  dateOfBirth?: string;
  sex?: string;
  height?: number;
  heightUnit?: string;
  weight?: number;
  weightUnit?: string;
  goals?: string[];
  targetWeight?: number;
  targetDate?: string;
  workoutTime?: string | null;
  fitnessLevel?: string | null;
  activityLevel?: string;
  mealPreferences?: string[] | null;
  dietaryRestrictions?: string[] | null;
  medicalConditions?: string[];
};

export const updateUserDetails = async (
  req: AuthenticatedRequest,
  res: Response<JsonRes>
): Promise<void> => {
  try {
    const { userId } = req.user!;
    const body = req.body as UserDetailsBody;

    const input: Record<string, unknown> = {};
    if (body.onboarding !== undefined) input.onboarding = body.onboarding;
    if (body.nutritionOnboarding !== undefined)
      input.nutritionOnboarding = body.nutritionOnboarding;
    if (body.name !== undefined) input.name = body.name;
    if (body.dateOfBirth !== undefined)
      input.dateOfBirth = body.dateOfBirth ? new Date(body.dateOfBirth) : undefined;
    if (body.sex !== undefined) input.sex = body.sex;
    if (body.height !== undefined) input.height = body.height;
    if (body.heightUnit !== undefined) input.heightUnit = body.heightUnit;
    if (body.weight !== undefined) input.weight = body.weight;
    if (body.weightUnit !== undefined) input.weightUnit = body.weightUnit;
    if (body.goals !== undefined) input.goals = body.goals;
    if (body.targetWeight !== undefined) input.targetWeight = body.targetWeight;
    if (body.targetDate !== undefined)
      input.targetDate = body.targetDate ? new Date(body.targetDate) : undefined;
    if (body.workoutTime !== undefined) input.workoutTime = body.workoutTime;
    if (body.fitnessLevel !== undefined) input.fitnessLevel = body.fitnessLevel;
    if (body.activityLevel !== undefined) input.activityLevel = body.activityLevel;
    if (body.mealPreferences !== undefined) input.mealPreferences = body.mealPreferences;
    if (body.dietaryRestrictions !== undefined)
      input.dietaryRestrictions = body.dietaryRestrictions;
    if (body.medicalConditions !== undefined)
      input.medicalConditions = body.medicalConditions;

    const details = await userDetailsDbUtils.upsertByUserId(
      userId,
      input as Parameters<typeof userDetailsDbUtils.upsertByUserId>[1]
    );

    res.status(200).json({
      success: true,
      message: "User details updated",
      data: details,
    });
  } catch (err) {
    console.error("Update user details error:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      data: null,
    });
  }
};
