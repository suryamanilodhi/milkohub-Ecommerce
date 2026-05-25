import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import prisma from "../lib/prisma";

export type AuthUser = {
  id: number;
  role: "CUSTOMER" | "VENDOR" | "ADMIN";
};

export type AuthRequest = Request & {
  user?: AuthUser;
};

export async function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");

    if (!token || !process.env.JWT_SECRET) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET) as { id: number };
    const user = await prisma.user.findUnique({
      where: { id: payload.id },
      select: { id: true, role: true },
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid session" });
    }

    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: "Invalid session" });
  }
}

export function requireRole(roles: AuthUser["role"][]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Permission denied" });
    }

    next();
  };
}
