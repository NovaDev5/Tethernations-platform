import { RequestHandler, Response, NextFunction } from "express";
import {AuthenticatedRequest} from "../config/config"
import jwt from "jsonwebtoken";

const supabase_jwt_secret = process.env.SUPABASE_JWT_SECRET;

export const authenticate: RequestHandler = async (
  req,
  res,
  next,
) => {
  const token = req.cookies?.access_token;
  if (!token) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  try {
    const decoded = jwt.verify(token, supabase_jwt_secret!);
    (req as any).user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};
