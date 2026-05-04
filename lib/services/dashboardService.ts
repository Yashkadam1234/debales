import { DashboardConfig } from "@/lib/models/DashboardConfig";
import ProductInstance from "@/lib/models/ProductInstance";

export async function getDashboardConfig(projectId: string) {
  return DashboardConfig.findOne({ projectId });
}

export async function updateDashboardConfig(projectId: string, config: any) {
  return DashboardConfig.findOneAndUpdate(
    { projectId },
    config,
    { new: true, upsert: true }
  );
}

/* ================= DASHBOARD DATA ================= */

export async function getDashboardData(projectId: string) {
  console.log("📦 Fetching dashboard for project:", projectId);

  const products = await ProductInstance.find({ projectId });

  console.log("📦 ProductInstances found:", products.length);

  const result = {
    conversations: 120,
    users: 25,
    revenue: 0,
    orders: 0,
    totalRevenue: 0,
  };

  for (const product of products) {
    for (const integration of product.integrations || []) {
      if (!integration?.enabled) continue;

      let data: any = integration.mockData;

      // ✅ SAFE PARSE
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch (err) {
          console.log("❌ Invalid mockData:", data);
          continue;
        }
      }

      if (!data) continue;

      const name = integration.name?.toLowerCase();

      /* ================= SHOPIFY ================= */
      if (name === "shopify") {
        const orders = Number(data.orders ?? 0);
        const revenue = Number(data.revenue ?? 0);

        result.orders += orders;
        result.revenue += revenue;

        // ✅ FIX: accumulate properly
        result.totalRevenue += revenue;

        console.log("🛒 Shopify parsed:", {
          orders,
          revenue,
          totalRevenue: result.totalRevenue,
        });
      }

      /* ================= CRM ================= */
      if (name === "crm") {
        const conversations = Number(data.conversations ?? 0);
        result.conversations += conversations;
      }
    }
  }

  console.log("📊 FINAL DASHBOARD RESULT:", result);

  return result;
}