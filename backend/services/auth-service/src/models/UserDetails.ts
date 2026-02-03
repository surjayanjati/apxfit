import mongoose, { Document, Schema, Model } from "mongoose";

export type SexType = "male" | "female" | "other";
export type HeightUnit = "cm" | "ft";
export type WeightUnit = "kg" | "lb";
export type WorkoutTime = "morning" | "afternoon" | "evening" | "flexible";
export type FitnessLevel = "beginner" | "intermediate" | "advanced";
export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "active"
  | "very_active";

export interface IUserDetails extends Document {
  userId: mongoose.Types.ObjectId;
  onboarding: boolean;
  nutritionOnboarding: boolean;
  // Onboarding fields
  name?: string;
  dateOfBirth?: Date;
  sex?: SexType;
  height?: number;
  heightUnit?: HeightUnit;
  weight?: number;
  weightUnit?: WeightUnit;
  goals?: string[];
  targetWeight?: number;
  targetDate?: Date;
  workoutTime?: WorkoutTime | null;
  fitnessLevel?: FitnessLevel | null;
  activityLevel?: ActivityLevel;
  mealPreferences?: string[] | null;
  dietaryRestrictions?: string[] | null;
  medicalConditions?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const userDetailsSchema = new Schema<IUserDetails>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    onboarding: {
      type: Boolean,
      default: false,
    },
    nutritionOnboarding: {
      type: Boolean,
      default: false,
    },
    name: String,
    dateOfBirth: Date,
    sex: { type: String, enum: ["male", "female", "other"] },
    height: Number,
    heightUnit: { type: String, enum: ["cm", "ft"] },
    weight: Number,
    weightUnit: { type: String, enum: ["kg", "lb"] },
    goals: [String],
    targetWeight: Number,
    targetDate: Date,
    workoutTime: {
      type: String,
      enum: ["morning", "afternoon", "evening", "flexible"],
    },
    fitnessLevel: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
    },
    activityLevel: {
      type: String,
      enum: ["sedentary", "light", "moderate", "active", "very_active"],
    },
    mealPreferences: [String],
    dietaryRestrictions: [String],
    medicalConditions: [String],
  },
  { timestamps: true }
);

const UserDetails: Model<IUserDetails> = mongoose.model<IUserDetails>(
  "UserDetails",
  userDetailsSchema
);
export default UserDetails;
