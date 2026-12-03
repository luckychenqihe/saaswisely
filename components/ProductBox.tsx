import AffiliateButton from "./AffiliateButton";
import { getTool } from "@/affiliates";

type Props = {
  id: string;
  rating: number; // 0–5
  pros?: string[];
  cons?: string[];
  verdict?: string;
};

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-amber-500" aria-label={`${rating} out of 5`}>
      {"★".repeat(Math.round(rating))}
      <span className="text-slate-300">{"★".repeat(5 - Math.round(rating))}</span>
      <span className="ml-2 text-sm font-semibold text-slate-700">{rating.toFixed(1)}/5</span>
    </span>
  );
}

/** Product summary box for reviews. */
export default function ProductBox({ id, rating, pros = [], cons = [], verdict }: Props) {
  const tool = getTool(id);
  if (!tool) return null;
  return (
    <div className="not-prose my-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{tool.category}</p>
          <h3 className="mt-1 text-2xl font-extrabold text-ink">{tool.name}</h3>
          <div className="mt-1"><Stars rating={rating} /></div>
        </div>
        <AffiliateButton id={id} />
      </div>
      <p className="mt-4 text-slate-600">{tool.description}</p>
      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        <div><dt className="inline font-semibold">Pricing: </dt><dd className="inline text-slate-600">{tool.pricing}</dd></div>
        <div><dt className="inline font-semibold">Best for: </dt><dd className="inline text-slate-600">{tool.bestFor}</dd></div>
      </dl>
      {(pros.length > 0 || cons.length > 0) && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-emerald-50 p-4">
            <p className="font-semibold text-emerald-800">Pros</p>
            <ul className="mt-2 space-y-1 text-sm text-emerald-900">
              {pros.map((p) => <li key={p}>✓ {p}</li>)}
            </ul>
          </div>
          <div className="rounded-xl bg-rose-50 p-4">
            <p className="font-semibold text-rose-800">Cons</p>
            <ul className="mt-2 space-y-1 text-sm text-rose-900">
              {cons.map((c) => <li key={c}>✗ {c}</li>)}
            </ul>
          </div>
        </div>
      )}
      {verdict && <p className="mt-5 rounded-xl bg-slate-50 p-4 text-sm"><strong>Verdict:</strong> {verdict}</p>}
    </div>
  );
}
