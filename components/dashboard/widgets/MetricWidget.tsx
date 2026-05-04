// components/dashboard/widgets/MetricWidget.tsx

export default function MetricWidget({ widget, value }: any) {
  return (
    <div className="p-4 border rounded-xl bg-gray-50">
      <p className="text-sm">{widget.label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  );
}