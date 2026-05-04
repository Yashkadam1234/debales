// app/api/[slug]/dashboard/route.ts

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { getProjectBySlug } from "@/lib/services/projectService";
import {
  getDashboardConfig,
  getDashboardData
} from "@/lib/services/dashboardService";

import { canAccessProject } from "@/lib/access/projectAccess";
import "@/lib/db"; // ensure DB connection

const paramsSchema = z.object({
  slug: z.string()
});

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = paramsSchema.parse(params);

    // 🔐 mock user (replace with NextAuth session)
    const userId = "mock-user-id";

    const project = await getProjectBySlug(slug);
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const hasAccess = await canAccessProject(userId, project._id.toString());
    if (!hasAccess) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const config = await getDashboardConfig(project._id.toString());
    const data = await getDashboardData(project._id.toString());

    return NextResponse.json({
      config,
      data
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }
}