const statusStyles = {
  Completed: "bg-sage/15 text-sage-dark",
  Active: "bg-sage/15 text-sage-dark",
  Pending: "bg-marigold/15 text-marigold-dark",
  Onboarding: "bg-marigold/15 text-marigold-dark",
  Refunded: "bg-red-100 text-red-600",
  Inactive: "bg-ink/10 text-ink/50",
};

export default function DataTable({ columns, rows, actions }) {
  return (
    <div className="bg-white border border-indigo/8 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-indigo/8 text-left text-ink/50 text-xs uppercase tracking-wide">
              {columns.map((col) => (
                <th key={col.key} className="px-5 py-3.5 font-medium whitespace-nowrap">
                  {col.label}
                </th>
              ))}
              {actions && <th className="px-5 py-3.5"></th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.id || i} className="border-b border-indigo/5 last:border-0 hover:bg-paper/60 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-3.5 whitespace-nowrap">
                    {col.key === "status" ? (
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[row[col.key]] || "bg-ink/10 text-ink/50"}`}>
                        {row[col.key]}
                      </span>
                    ) : col.format ? (
                      col.format(row[col.key], row)
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
                {actions && (
                  <td className="px-5 py-3.5 text-right">
                    {actions(row)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && (
        <div className="text-center py-10 text-sm text-ink/50">No records found.</div>
      )}
    </div>
  );
}
