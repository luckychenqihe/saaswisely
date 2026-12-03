import { getTool } from "@/affiliates";

type Props = { ids: string[] };

/** Side-by-side comparison of tools defined in affiliates.ts */
export default function ComparisonTable({ ids }: Props) {
  const tools = ids.map(getTool).filter(Boolean) as NonNullable<ReturnType<typeof getTool>>[];
  return (
    <div className="not-prose my-8 overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-slate-50 text-slate-700">
          <tr>
            <th className="p-4 font-semibold">Tool</th>
            <th className="p-4 font-semibold">Best for</th>
            <th className="p-4 font-semibold">Pricing</th>
            <th className="p-4"></th>
          </tr>
        </thead>
        <tbody>
          {tools.map((t) => (
            <tr key={t.id} className="border-t border-slate-200">
              <td className="p-4 font-semibold text-ink">{t.name}</td>
              <td className="p-4 text-slate-600">{t.bestFor}</td>
              <td className="p-4 text-slate-600">{t.pricing}</td>
              <td className="p-4">
                <a
                  href={t.url}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  className="whitespace-nowrap rounded-md bg-brand-600 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-700"
                >
                  Visit site
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
