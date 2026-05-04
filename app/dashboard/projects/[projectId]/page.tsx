// app/dashboard/projects/[projectId]/page.tsx

"use client";

import { useDashboard } from "@/hooks/useDashboard";

export default function DashboardPage({
  params
}: {
  params: { projectId: string };
}) {
  const { data, isLoading } = useDashboard(params.projectId);

  if (isLoading) return <div>Loading...</div>;

  const { config, data: dashboardData } = data;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">{config.title}</h1>

      {config.sections.map((section: any) => (
        <div key={section.id}>
          <h2 className="text-xl font-semibold mb-4">
            {section.title}
          </h2>

          <div className="grid grid-cols-3 gap-4">
            {section.widgets
              .filter((w: any) => w.visible)
              .sort((a: any, b: any) => a.order - b.order)
              .map((widget: any) => {
                const value = dashboardData[widget.dataKey];

                return (
                  <div
                    key={widget.id}
                    className="p-4 border rounded-xl shadow"
                  >
                    <h3 className="text-sm text-gray-500">
                      {widget.label}
                    </h3>

                    <p className="text-xl font-bold">
                      {JSON.stringify(value)}
                    </p>
                  </div>
                );
              })}
          </div>
        </div>
      ))}
    </div>
  );
}