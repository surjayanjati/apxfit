import { Request, Response } from "express";
import { tokenUtils } from "../utils/toke.utils";

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  return authHeader.slice(7).trim() || null;
}

/**
 * Validates user JWT. Used by nginx auth_request for /api/auth/user/* (except login).
 */
export const validateUser = (_req: Request, res: Response): void => {
  const token = extractBearerToken(_req);
  if (!token) {
    res.status(401).end();
    return;
  }
  try {
    tokenUtils.verifyUserToken(token);
    res.status(200).set("X-Auth-Role", "user").end();
  } catch {
    res.status(401).end();
  }
};

/**
 * Validates admin JWT. Used by nginx auth_request for /api/auth/admin/* (except login).
 */
export const validateAdmin = (_req: Request, res: Response): void => {
  const token = extractBearerToken(_req);
  if (!token) {
    res.status(401).end();
    return;
  }
  try {
    const decoded = tokenUtils.verifyAdminToken(token);
    if (decoded.role !== "admin") {
      res.status(401).end();
      return;
    }
    res.status(200).set("X-Auth-Role", "admin").end();
  } catch {
    res.status(401).end();
  }
};
