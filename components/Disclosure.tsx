import Link from "next/link";

export default function Disclosure() {
  return (
    <div className="my-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
      <strong>Disclosure:</strong> This article may contain affiliate links. If you purchase through them, we may earn a
      commission at no extra cost to you. We only recommend tools we have researched or used.{" "}
      <Link href="/affiliate-disclosure" className="underline">Read our full disclosure</Link>.
    </div>
  );
}
