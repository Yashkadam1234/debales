// lib/access/projectAccess.ts

import { User } from "@/lib/models/User";

export async function canAccessProject(
  userId: string,
  projectId: string
): Promise<boolean> {
  const user = await User.findOne({ _id: userId, projectId });
  return !!user;
}

export async function canAccessAdminDashboard(
  userId: string,
  projectId: string
): Promise<boolean> {
  const user = await User.findOne({ _id: userId, projectId, role: "admin" });
  return !!user;
}

export function isAdmin(user: any): boolean {
  return user?.role === "admin";
}