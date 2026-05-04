// components/dashboard/widgets/TableWidget.tsx

export default function TableWidget({ widget, value }: any) {
  if (!Array.isArray(value)) return null;

  return (
    <div className="p-4 border rounded-xl">
      <p className="text-sm mb-2">{widget.label}</p>

      <table className="w-full text-sm">
        <thead>
          <tr>
            {Object.keys(value[0] || {}).map((key) => (
              <th key={key} className="text-left border-b">
                {key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {value.map((row: any, i: number) => (
            <tr key={i}>
              {Object.values(row).map((cell: any, j) => (
                <td key={j} className="py-1">
                  {String(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}