// lib/auth/session.ts

import { NextRequest, NextResponse } from "next/server";

export type SessionUser = {
  id: string;
  email: string;
  role: "admin" | "member";
  projectId: string;
};

const COOKIE_NAME = "debales_session";

export function getSession(req: NextRequest): SessionUser | null {
  const cookie = req.cookies.get(COOKIE_NAME)?.value;
  if (!cookie) return null;

  try {
    return JSON.parse(cookie);
  } catch {
    return null;
  }
}

export function setSession(res: NextResponse, user: SessionUser) {
  res.cookies.set(COOKIE_NAME, JSON.stringify(user), {
    httpOnly: true,
    path: "/",
    sameSite: "lax"
  });
}

export function clearSession(res: NextResponse) {
  res.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    path: "/",
    expires: new Date(0)
  });
}