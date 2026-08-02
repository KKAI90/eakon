import { campaign } from "@/content/site";

export function CampaignPrice() {
  return (
    <section className="mx-auto -mt-8 max-w-3xl px-4">
      <div className="rounded-3xl bg-white p-6 text-center shadow-lg ring-1 ring-slate-200">
        <p className="text-sm font-bold text-slate-500">
          {campaign.title} <span className="ml-1 text-base line-through">{campaign.basePrice}</span>
        </p>
        <p className="mt-1 text-sm font-bold text-brand">{campaign.campaignLabel}</p>
        <p className="mt-1 text-4xl font-black text-navy sm:text-5xl">{campaign.campaignPrice}</p>
      </div>
    </section>
  );
}
