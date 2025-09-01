import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

export const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

export function signToken(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string) {
  return jwt.verify(token, JWT_SECRET);
}

export function requireAuth(req: NextRequest, roles: string[] = []) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) throw new Error("Unauthorized");

  const user: any = verifyToken(token);
  if (roles.length && !roles.includes(user.role)) throw new Error("Forbidden");
  return user;
}
