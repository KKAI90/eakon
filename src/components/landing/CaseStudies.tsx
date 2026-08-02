import { Photo } from "@/components/Photo";
import { caseStudies } from "@/content/site";

export function CaseStudies() {
  return (
    <section className="bg-surface-alt py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mx-auto w-fit rounded-full bg-navy px-6 py-2 text-center">
          <h2 className="text-lg font-bold text-white sm:text-xl">施工実績 — 一部をご紹介</h2>
        </div>

        <div className="mt-10 space-y-6">
          {caseStudies.map((c) => (
            <div key={c.caseNo} className="grid gap-4 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 sm:grid-cols-[1fr_1.4fr]">
              <div className="relative aspect-[4/3]">
                <div className="absolute left-0 top-0 z-10 bg-brand px-3 py-1 text-sm font-black text-white">
                  CASE {c.caseNo}
                </div>
                <Photo src={c.photo.src} alt={c.photo.label} label={c.photo.label} />
              </div>
              <div className="p-4">
                <p className="font-black text-navy">{c.title}</p>
                <div className="mt-2 flex items-center gap-2 text-xs">
                  <span className="rounded bg-navy px-2 py-1 font-bold text-white">作業内容</span>
                  <span className="rounded bg-brand-light px-2 py-1 font-bold text-brand-dark">{c.tag}</span>
                </div>
                <p className="mt-3 text-sm text-slate-600">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
