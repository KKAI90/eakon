import Link from "next/link";
import { Photo } from "@/components/Photo";
import { hero, company } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-light via-white to-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="relative text-center lg:text-left">
          <span className="inline-block rounded-full bg-navy px-4 py-1 text-sm font-bold text-white">
            {hero.badge}
          </span>

          <h1 className="mt-4 text-4xl font-black leading-tight text-navy sm:text-5xl">
            <span className="text-brand">{hero.headlineTop}</span>
            <br />
            {hero.headlineBottom}
          </h1>

          <p className="mt-4 text-base text-slate-600 sm:text-lg">{hero.subCopy}</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {hero.stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white px-4 py-2 text-center shadow-sm ring-1 ring-slate-200">
                <p className="text-xl font-black text-brand">{s.value}</p>
                <p className="text-[11px] font-medium text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <Link
              href="/booking"
              className="w-full rounded-full bg-brand px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark sm:w-auto"
            >
              簡単30秒 無料見積りを依頼する
            </Link>
            <a
              href={`tel:${company.phone.replace(/-/g, "")}`}
              className="w-full rounded-full border-2 border-navy px-8 py-4 text-base font-bold text-navy transition hover:bg-navy hover:text-white sm:w-auto"
            >
              📞 {company.phone}
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <div className="absolute -right-4 -top-4 z-10 grid h-20 w-20 place-items-center rounded-full bg-accent text-center text-white shadow-lg sm:h-24 sm:w-24">
            <span className="text-lg font-black leading-none sm:text-xl">{hero.freeBadge.value}</span>
            <span className="text-[9px] font-bold leading-tight">{hero.freeBadge.label}</span>
          </div>
          <div className="h-full w-full overflow-hidden rounded-3xl shadow-xl">
            <Photo src={hero.photo.src} alt={hero.photo.label} label={hero.photo.label} />
          </div>
        </div>
      </div>
    </section>
  );
}
