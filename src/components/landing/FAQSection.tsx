import { faqs } from "@/content/site";

export function FAQSection() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">よくある質問</h2>
      <div className="mt-8 space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="group overflow-hidden rounded-xl ring-1 ring-slate-200">
            <summary className="flex cursor-pointer list-none items-start gap-3 bg-navy px-4 py-3 font-semibold text-white marker:content-none">
              <span className="flex-shrink-0 font-black text-brand">Q</span>
              {f.q}
            </summary>
            <p className="flex items-start gap-3 bg-white px-4 py-3 text-sm text-slate-600">
              <span className="flex-shrink-0 font-black text-brand">A</span>
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
