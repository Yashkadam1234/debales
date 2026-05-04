import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { getProjectBySlug } from "@/lib/services/projectService";
import { getProductInstances } from "@/lib/services/projectService";

import "@/lib/db";

/* ================= VALIDATION ================= */

const toggleSchema = z.object({
  name: z.string(),
  enabled: z.boolean(),
});

/* ================= GET ================= */

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const products = await getProductInstances(project._id.toString());

  const integrations =
    products?.flatMap((p: any) => p.integrations || []) || [];

  return NextResponse.json(integrations);
}

/* ================= PATCH ================= */

export async function PATCH(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const body = await req.json();
  const { name, enabled } = toggleSchema.parse(body);

  const project = await getProjectBySlug(params.slug);

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  const products = await getProductInstances(project._id.toString());

  const product = products?.[0]; // assuming single product instance

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const updatedIntegrations = product.integrations.map((i: any) =>
    i.name === name ? { ...i, enabled } : i
  );

  product.integrations = updatedIntegrations;
  await product.save();

  return NextResponse.json({ success: true, updatedIntegrations });
}