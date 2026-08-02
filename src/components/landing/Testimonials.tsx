import { Photo } from "@/components/Photo";
import { testimonials } from "@/content/site";

export function Testimonials() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">お客様の声</h2>

      <div className="mt-10 space-y-6">
        {testimonials.map((t) => (
          <div key={t.name} className="overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <div className="flex items-center gap-2 bg-highlight px-4 py-2">
              <span className="text-sm font-bold text-navy">〜お客様の声〜</span>
              <span className="ml-auto text-brand">{"★".repeat(t.rating)}</span>
            </div>
            <div className="flex flex-col gap-4 bg-white p-4 sm:flex-row sm:items-center">
              <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-full">
                <Photo src={t.photo.src} alt={t.photo.label} label={t.photo.label} />
              </div>
              <div>
                <p className="text-sm text-slate-600">{t.comment}</p>
                <p className="mt-2 text-xs font-bold text-slate-400">
                  {t.name} ・ {t.area}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
