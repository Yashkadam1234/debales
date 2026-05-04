// components/dashboard/widgets/StatsCard.tsx

export default function StatsCard({ widget, value }: any) {
  // detect currency fields automatically
  const isCurrency =
    widget.dataKey?.toLowerCase().includes("revenue");

  const formattedValue = isCurrency
    ? `₹${Number(value ?? 0).toLocaleString("en-IN")}`
    : Number(value ?? 0).toLocaleString("en-IN");

  return (
    <div className="p-4 border rounded-xl shadow bg-white">
      <p className="text-sm text-gray-500">{widget.label}</p>

      <p className="text-2xl font-bold">
        {formattedValue}
      </p>
    </div>
  );
}