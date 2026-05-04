import { connectDB } from "@/lib/db";
import { getProjectBySlug } from "@/lib/services/projectService";
import {
  getDashboardConfig,
  getDashboardData,
} from "@/lib/services/dashboardService";

export default async function AdminPage({
  params,
}: {
  params: { slug: string };
}) {
  await connectDB();

  console.log("🚀 Admin page loaded for:", params.slug);

  const project = await getProjectBySlug(params.slug);

  if (!project) return <div>❌ Project not found</div>;

  const projectId = (project as any)._id.toString();

  const config = await getDashboardConfig(projectId);
  const data = await getDashboardData(projectId);

  console.log("📊 Admin dashboard data:", data);

  if (!config) return <div>❌ No dashboard config found</div>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">{config.title}</h1>

      <div className="grid grid-cols-3 gap-4">
        {config.sections.map((section: any) =>
          section.widgets.map((widget: any) => {
            const value = (data as any)[widget.dataKey];

            console.log("🧪 WIDGET:", widget.label, "VALUE:", value);

            return (
              <div
                key={widget.id}
                className="p-4 border rounded-xl shadow bg-white"
              >
                <h2 className="font-semibold mb-2">{widget.label}</h2>

                {/* ================= STATS CARD ================= */}
                {widget.type === "stats_card" && (
                  <p className="text-2xl font-bold">
                    {typeof value === "number"
                      ? widget.dataKey.toLowerCase().includes("revenue")
                        ? `₹${value.toLocaleString("en-IN")}`
                        : value
                      : 0}
                  </p>
                )}

                {/* ================= CHART (FIXED) ================= */}
                {widget.type === "chart" && (
                  <div>
                    <p className="text-lg font-semibold">
                      Orders: {data.orders ?? 0}
                    </p>
                    <p className="text-lg font-semibold">
                      Revenue: ₹
                      {Number(data.revenue ?? 0).toLocaleString("en-IN")}
                    </p>
                  </div>
                )}

                {/* ================= TABLE ================= */}
                {widget.type === "table" && (
                  <pre className="text-sm bg-gray-100 p-2 rounded">
                    {JSON.stringify(value, null, 2)}
                  </pre>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}