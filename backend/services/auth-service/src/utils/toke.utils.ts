import jwt, { SignOptions } from "jsonwebtoken";
import type { Types } from "mongoose";

import type { JwtPayload } from "../interfaces";

type UserLike = {
  _id?: Types.ObjectId;
  email: string;
  name: string;
  role?: string;
};

const signOptions: SignOptions = {
  expiresIn: (process.env.JWT_EXPIRES_IN ?? "15d") as SignOptions["expiresIn"],
};

function createPayload(
  base: { userId?: string; _id?: Types.ObjectId; email: string; name: string; role?: string }
): JwtPayload {
  const userId = base.userId ?? (base._id ? String(base._id) : "");
  return {
    userId,
    email: base.email,
    name: base.name,
    role: base.role ?? "user",
  };
}

export const tokenUtils = {
  generateUserToken(user: UserLike): string {
    const secret = process.env.JWT_USER_SECRET ?? process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_USER_SECRET or JWT_SECRET is required");
    const payload = createPayload({
      ...user,
      role: user.role ?? "user",
    });
    return jwt.sign(payload, secret, signOptions);
  },

  generateAdminToken(user: UserLike): string {
    const secret = process.env.JWT_ADMIN_SECRET ?? process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_ADMIN_SECRET or JWT_SECRET is required");
    const payload = createPayload({
      ...user,
      role: "admin",
    });
    return jwt.sign(payload, secret, signOptions);
  },

  verifyUserToken(token: string): JwtPayload {
    const secret = process.env.JWT_USER_SECRET ?? process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_USER_SECRET or JWT_SECRET is required");
    return jwt.verify(token, secret) as JwtPayload;
  },

  verifyAdminToken(token: string): JwtPayload {
    const secret = process.env.JWT_ADMIN_SECRET ?? process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_ADMIN_SECRET or JWT_SECRET is required");
    return jwt.verify(token, secret) as JwtPayload;
  },
};
