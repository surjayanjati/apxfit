import { JwtPayload } from "../interfaces";
import jwt from 'jsonwebtoken';
import type { Types } from 'mongoose';

type UserLike = { _id?: Types.ObjectId; email: string; name: string; role: string };

export const userTokenUtils = {
    generateJwtToken: (user: UserLike) => {
        if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not set');
        const payload: JwtPayload = {
            userId: (user._id ?? '').toString(),
            email: user.email,
            name: user.name,
            role: user.role,
        };
        return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15d' });
    },
};