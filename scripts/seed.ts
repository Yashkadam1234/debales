import mongoose from "mongoose";
import dotenv from "dotenv";


dotenv.config();
 
/* ✅ FIX: add .js extension for Node ESM */
import { Project } from "../lib/models/Project.js";
import ProductInstance from "../lib/models/ProductInstance.js";
import User from "../lib/models/User.js";
import { DashboardConfig } from "../lib/models/DashboardConfig.js";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("❌ MONGODB_URI missing in .env.local");
}

async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;

  await mongoose.connect(MONGODB_URI);
  console.log("✅ MongoDB Connected (seed)");
}

async function seed() {
  try {
    console.log("🌱 Seeding database...");

    await connectDB();

    /* 🔥 CLEAR DB */
    await Promise.all([
      Project.deleteMany({}),
      ProductInstance.deleteMany({}),
      User.deleteMany({}),
      DashboardConfig.deleteMany({}),
    ]);

    /* ================= PROJECTS ================= */
    const techCorp = await Project.create({
      name: "TechCorp",
      slug: "techcorp",
    });

    const retailCo = await Project.create({
      name: "RetailCo",
      slug: "retailco",
    });

    /* ================= PRODUCT INSTANCES ================= */
    await ProductInstance.create({
      projectId: techCorp._id,
      productType: "AI_SALES_ASSISTANT",
      nameSpace: "techcorp-sales",
      integrations: [
        {
          name: "shopify",
          enabled: true,
          mockData: { orders: 150, revenue: 45000 },
        },
        {
          name: "crm",
          enabled: true,
          mockData: { leads: 89, conversions: 23 },
        },
      ],
    });

    await ProductInstance.create({
      projectId: retailCo._id,
      productType: "AI_SALES_ASSISTANT",
      nameSpace: "retailco-sales",
      integrations: [
        {
          name: "shopify",
          enabled: true,
          mockData: { orders: 150, revenue: 45000 },
        },
        {
          name: "crm",
          enabled: true,
          mockData: { leads: 89, conversions: 23 },
        },
      ],
    });

    /* ================= USERS ================= */

    // TechCorp users
    await User.create({
      email: "admin@techcorp.com",
      name: "Admin User",
      password: "123456",
      projectId: techCorp._id,
      role: "admin",
    });

    await User.create({
      email: "member@techcorp.com",
      name: "Member User",
      password: "123456",
      projectId: techCorp._id,
      role: "member",
    });

    // ✅ RetailCo users
    await User.create({
      email: "admin@retailco.com",
      name: "Retail Admin",
      password: "123456",
      projectId: retailCo._id,
      role: "admin",
    });

    await User.create({
      email: "member@retailco.com",
      name: "Retail Member",
      password: "123456",
      projectId: retailCo._id,
      role: "member",
    });

    /* ================= DASHBOARD CONFIG ================= */

    // ✅ TechCorp Dashboard
    await DashboardConfig.create({
      projectId: techCorp._id,
      title: "🚀 TechCorp Admin Dashboard",
      sections: [
        {
          id: "overview",
          title: "Overview",
          order: 1,
          widgets: [
            {
              id: "total_conversations",
              type: "stats_card",
              label: "Total Conversations",
              dataKey: "conversations",
              order: 1,
              visible: true,
            },
            {
              id: "active_users",
              type: "stats_card",
              label: "Active Users",
              dataKey: "users",
              order: 2,
              visible: true,
            },
            {
              id: "revenue_chart",
              type: "chart",
              label: "Revenue Overview",
              dataKey: "revenue",
              order: 3,
              visible: true,
            },
          ],
        },
      ],
    });

    // ✅ ✅ NEW: RetailCo Dashboard
    await DashboardConfig.create({
      projectId: retailCo._id,
      title: "🛍️ RetailCo Admin Dashboard",
      sections: [
        {
          id: "overview",
          title: "Overview",
          order: 1,
          widgets: [
            {
              id: "total_orders",
              type: "stats_card",
              label: "Total Orders",
              dataKey: "orders",
              order: 1,
              visible: true,
            },
            {
              id: "total_revenue",
              type: "stats_card",
              label: "Total Revenue",
              dataKey: "revenue",
              order: 2,
              visible: true,
            },
            {
              id: "customer_satisfaction",
              type: "stats_card",
              label: "Customer Satisfaction",
              dataKey: "conversations",
              order: 3,
              visible: true,
            },
          ],
        },
      ],
    });

    console.log("✅ Seeding completed successfully!");
    process.exit(0);

  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
}

seed();