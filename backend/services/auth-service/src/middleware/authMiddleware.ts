import { Request, Response, NextFunction } from "express";

import type { JwtPayload } from "../interfaces";
import { tokenUtils } from "../utils/toke.utils";

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
  token?: string;
}

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  return authHeader.slice(7).trim() || null;
}

function unauth(res: Response, message: string): void {
  res.status(401).json({
    success: false,
    message,
    data: null,
    jwtToken: null,
  });
}

function forbidden(res: Response, message: string): void {
  res.status(403).json({
    success: false,
    message,
    data: null,
    jwtToken: null,
  });
}

export const authenticateUser = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  const token = extractBearerToken(req);
  if (!token) {
    unauth(res, "Access token required");
    return;
  }

  try {
    const decoded = tokenUtils.verifyUserToken(token);
    req.user = decoded;
    req.token = token;
    next();
  } catch {
    forbidden(res, "Invalid or expired user token");
  }
};

export const authenticateAdmin = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  const token = extractBearerToken(req);
  if (!token) {
    unauth(res, "Access token required");
    return;
  }

  try {
    const decoded = tokenUtils.verifyAdminToken(token);
    if (decoded.role !== "admin") {
      forbidden(res, "Admin access required");
      return;
    }
    req.user = decoded;
    req.token = token;
    next();
  } catch {
    forbidden(res, "Invalid or expired admin token");
  }
};
