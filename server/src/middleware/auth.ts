import { Request, Response, NextFunction } from "express";
import { sendError } from "../lib/utils";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export interface AuthRequest extends Request {
  userID?: number;
}

export function authenticate(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  const bearerToken = req.headers.authorization;

  if (!bearerToken?.startsWith("Bearer ")) {
    return res.status(401).json({ error: { message: "No token provided" } });
  }

  const token = bearerToken.split(" ")[1];

  try {
    if (typeof JWT_SECRET === "undefined") {
      throw new Error("JWT_SECRET is not set");
    }
    const payload = jwt.verify(token, JWT_SECRET) as { userID: number };

    req.userID = payload.userID;
    next();
  } catch (error) {
    if (error instanceof Error) {
      return sendError(res, error);
    }
  }
}
