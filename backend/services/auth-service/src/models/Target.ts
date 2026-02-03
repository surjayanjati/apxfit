import mongoose, { Document, Schema, Model } from "mongoose";

export interface ITarget extends Document {
  userId: mongoose.Types.ObjectId;
  calorieIntake: number;
  protein: number;
  fat: number;
  carbs: number;
  water?: number;
  steps?: number;
  bmr?: number;
  tdee?: number;
  targetWeight?: number;
  currentWeight?: number;
  goals?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const targetSchema = new Schema<ITarget>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    calorieIntake: {
      type: Number,
      required: true,
    },
    protein: {
      type: Number,
      required: true,
    },
    fat: {
      type: Number,
      required: true,
    },
    carbs: {
      type: Number,
      required: true,
    },
    water: Number,
    steps: Number,
    bmr: Number,
    tdee: Number,
    targetWeight: Number,
    currentWeight: Number,
    goals: [String],
  },
  { timestamps: true }
);

targetSchema.index({ userId: 1, createdAt: -1 });

const Target: Model<ITarget> = mongoose.model<ITarget>("Target", targetSchema);
export default Target;
