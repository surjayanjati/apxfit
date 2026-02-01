import User, { IUser } from "../models/User";
import type { FlattenMaps } from "mongoose";

type UserLean = FlattenMaps<IUser> & { _id: IUser["_id"] };

type CreateUserInput = {
  email: string;
  otp?: number;
  name?: string;
};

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

export const userDbUtils = new UserDbUtils();
