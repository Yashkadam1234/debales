// components/dashboard/widgetRegistry.ts

import StatsCard from "./widgets/StatsCard";
import ChartWidget from "./widgets/ChartWidget";
import TableWidget from "./widgets/TableWidget";
import MetricWidget from "./widgets/MetricWidget";

export const widgetRegistry = {
  stats_card: StatsCard,
  chart: ChartWidget,
  table: TableWidget,
  metric: MetricWidget,
} as const;