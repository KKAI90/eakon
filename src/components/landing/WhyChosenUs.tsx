import { Photo } from "@/components/Photo";
import { whyChosenUs, company } from "@/content/site";

export function WhyChosenUs() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">
        {company.name}が選ばれる理由
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {whyChosenUs.map((r) => (
          <div key={r.number} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <div className="h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl sm:h-32 sm:w-32">
              <Photo src={r.photo.src} alt={r.photo.label} label={r.photo.label} />
            </div>
            <div>
              <span className="text-2xl font-black text-brand">{r.number}</span>
              <p className="font-bold text-navy">{r.title}</p>
              <p className="mt-1 text-sm text-slate-500">{r.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
