import Target, { ITarget } from "../models/Target";
import User, { IUser } from "../models/User";
import UserDetails, { IUserDetails } from "../models/UserDetails";
import type { FlattenMaps } from "mongoose";

type UserLean = FlattenMaps<IUser> & { _id: IUser["_id"] };
type UserDetailsLean = FlattenMaps<IUserDetails> & { _id: IUserDetails["_id"] };
type TargetLean = FlattenMaps<ITarget> & { _id: ITarget["_id"] };

type CreateUserInput = {
  email: string;
  otp?: number;
  name?: string;
};

type UserDetailsInput = Partial<Omit<IUserDetails, "userId" | "_id" | "createdAt" | "updatedAt">>;

type CreateTargetInput = Pick<ITarget, "calorieIntake" | "protein" | "fat" | "carbs"> &
  Partial<Pick<ITarget, "water" | "steps" | "bmr" | "tdee" | "targetWeight" | "currentWeight" | "goals">>;

export class UserDbUtils {
  async updateUser(user: UserLean | IUser): Promise<UserLean | null> {
    try {
      const updated = await User.findByIdAndUpdate(user._id, user, {
        new: true,
      })
        .lean()
        .exec();
      return updated;
    } catch {
      throw new Error("Error updating user");
    }
  }

  async createUser(input: CreateUserInput): Promise<IUser | UserLean | null> {
    try {
      const existing = await User.findOne({ email: input.email })
        .lean()
        .exec();

      if (existing) {
        if (input.otp != null) {
          return this.updateUser({ ...existing, otp: input.otp });
        }
        return existing;
      }

      const newUser = new User({
        ...input,
        name: input.name ?? "User",
      });
      await newUser.save();
      return newUser;
    } catch {
      throw new Error("Error creating user");
    }
  }

  async findUserById(id: string): Promise<UserLean | null> {
    try {
      return User.findById(id).lean().exec();
    } catch {
      throw new Error("Error finding user");
    }
  }
}

export class UserDetailsDbUtils {
  async upsertByUserId(
    userId: string,
    input: UserDetailsInput
  ): Promise<UserDetailsLean | null> {
    try {
      const doc = await UserDetails.findOneAndUpdate(
        { userId },
        { $set: { userId, ...input } },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      )
        .lean()
        .exec();
      return doc;
    } catch {
      throw new Error("Error upserting user details");
    }
  }

  async findByUserId(userId: string): Promise<UserDetailsLean | null> {
    try {
      return UserDetails.findOne({ userId }).lean().exec();
    } catch {
      throw new Error("Error finding user details");
    }
  }
}

export class TargetDbUtils {
  async create(
    userId: string,
    input: CreateTargetInput
  ): Promise<TargetLean | null> {
    try {
      const doc = await Target.create({ userId, ...input });
      return doc.toObject();
    } catch {
      throw new Error("Error creating target");
    }
  }

  async findManyByUserId(userId: string): Promise<TargetLean[]> {
    try {
      return Target.find({ userId })
        .sort({ createdAt: -1 })
        .lean()
        .exec();
    } catch {
      throw new Error("Error finding targets");
    }
  }
}

export const userDbUtils = new UserDbUtils();
export const userDetailsDbUtils = new UserDetailsDbUtils();
export const targetDbUtils = new TargetDbUtils();
