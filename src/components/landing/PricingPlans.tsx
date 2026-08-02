import { pricingPlans } from "@/content/site";
import { SERVICE_TYPE_JA } from "@/lib/labels";

export function PricingPlans() {
  return (
    <section id="pricing" className="bg-surface-alt py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">サービス内容と料金プラン</h2>
        <p className="mt-2 text-center text-slate-500">追加料金なし。現地でのお見積りは完全無料です</p>

        <div className="mt-10 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          {pricingPlans.map((p, i) => (
            <div
              key={p.service}
              className={`flex items-center justify-between px-6 py-4 ${i !== pricingPlans.length - 1 ? "border-b border-slate-100" : ""}`}
            >
              <span className="font-bold text-navy">{SERVICE_TYPE_JA[p.service]}</span>
              <span className="text-lg font-black text-brand">{p.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
