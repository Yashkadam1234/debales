import { Project } from "@/lib/models/Project";
import ProductInstance from "@/lib/models/ProductInstance"; // ✅ FIXED

/**
 * Get product instances using project slug (multi-tenant safe)
 */
export const getProductInstances = async (slug: string) => {
  const project = await Project.findOne({ slug });

  if (!project) {
    throw new Error("Project not found");
  }

  return await ProductInstance.find({
    projectId: project._id,
  });
};

/**
 * Helper: get project by slug
 */
export const getProjectBySlug = async (slug: string) => {
  return await Project.findOne({ slug });
};