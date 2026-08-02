import { comparisonTable, company } from "@/content/site";

export function ComparisonTable() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">他社との比較</h2>

      <div className="mt-10 overflow-hidden rounded-2xl ring-1 ring-slate-200">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="bg-white p-3"></th>
              <th className="bg-slate-100 p-3 font-bold text-slate-500">{comparisonTable.columns[1]}</th>
              <th className="bg-navy p-3 font-bold text-white">{company.name}</th>
            </tr>
          </thead>
          <tbody>
            {comparisonTable.rows.map((row, i) => (
              <tr key={row.label} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                <td className="p-3 font-semibold text-navy">{row.label}</td>
                <td className="p-3 text-center text-slate-400">{row.other}</td>
                <td className="bg-brand-light p-3 text-center font-bold text-brand-dark">{row.us}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
