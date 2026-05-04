// components/dashboard/DashboardRenderer.tsx

import { widgetRegistry } from "./widgetRegistry";

/* ================= TYPES ================= */

type WidgetType = "stats_card" | "chart" | "table" | "metric";

type Widget = {
  id: string;
  type: WidgetType;
  label: string;
  dataKey: string;
  order: number;
  visible: boolean;
};

type Section = {
  id: string;
  title: string;
  order: number;
  widgets: Widget[];
};

type Props = {
  config: {
    sections: Section[];
  };
  data: Record<string, any>;
};

/* ================= COMPONENT ================= */

export default function DashboardRenderer({ config, data }: Props) {
  return (
    <div className="space-y-8">
      {config.sections
        .sort((a, b) => a.order - b.order)
        .map((section) => (
          <div key={section.id}>
            <h2 className="text-xl font-semibold mb-4">
              {section.title}
            </h2>

            <div className="grid grid-cols-3 gap-4">
              {section.widgets
                .filter((w) => w.visible)
                .sort((a, b) => a.order - b.order)
                .map((widget) => {
                  const Component = widgetRegistry[widget.type];

                  if (!Component) return null;

                  return (
                    <Component
                      key={widget.id}
                      widget={widget}
                      value={data[widget.dataKey]}
                    />
                  );
                })}
            </div>
          </div>
        ))}
    </div>
  );
}