type Props = { type?: "tip" | "note" | "warning"; children: React.ReactNode };

const styles = {
  tip: "border-emerald-200 bg-emerald-50 text-emerald-900",
  note: "border-brand-100 bg-brand-50 text-slate-800",
  warning: "border-rose-200 bg-rose-50 text-rose-900",
};

const labels = { tip: "💡 Tip", note: "📝 Note", warning: "⚠️ Heads up" };

export default function Callout({ type = "note", children }: Props) {
  return (
    <div className={`not-prose my-6 rounded-xl border p-4 text-[15px] leading-relaxed ${styles[type]}`}>
      <p className="mb-1 font-semibold">{labels[type]}</p>
      <div>{children}</div>
    </div>
  );
}
