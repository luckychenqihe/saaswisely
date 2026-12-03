import { siteConfig } from "@/site.config";

export default function Newsletter() {
  if (!siteConfig.newsletterAction) {
    return (
      <section className="rounded-2xl bg-ink p-8 text-white sm:p-10">
        <h2 className="text-2xl font-bold">Get the best tool deals & guides</h2>
        <p className="mt-2 max-w-xl text-slate-300">
          New reviews, exclusive discounts, and practical playbooks — straight to your inbox. Coming soon.
        </p>
        <a href={`mailto:${siteConfig.contactEmail}?subject=Subscribe`} className="btn-primary mt-6">
          Join the waitlist
        </a>
      </section>
    );
  }
  return (
    <section className="rounded-2xl bg-ink p-8 text-white sm:p-10">
      <h2 className="text-2xl font-bold">Get the best tool deals & guides</h2>
      <p className="mt-2 max-w-xl text-slate-300">
        New reviews, exclusive discounts, and practical playbooks — straight to your inbox.
      </p>
      <form action={siteConfig.newsletterAction} method="post" className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
        <input
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          className="flex-1 rounded-lg border-0 px-4 py-3 text-slate-900"
        />
        <button type="submit" className="btn-primary">Subscribe</button>
      </form>
    </section>
  );
}
