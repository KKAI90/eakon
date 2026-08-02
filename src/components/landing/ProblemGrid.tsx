import Link from "next/link";
import { Photo } from "@/components/Photo";
import { problems } from "@/content/site";
import { SERVICE_TYPE_JA } from "@/lib/labels";

export function ProblemGrid() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">こんなお困りごとはありませんか？</h2>
      <p className="mt-2 text-center text-slate-500">タップして選ぶだけで、見積りフォームに自動入力されます</p>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {problems.map((p) => (
          <Link
            key={p.service}
            href={`/booking?service=${p.service}`}
            className="group overflow-hidden rounded-2xl border border-slate-200 transition hover:border-brand hover:shadow-md"
          >
            <div className="aspect-[4/3] w-full">
              <Photo src={p.photo.src} alt={p.photo.label} label={p.photo.label} />
            </div>
            <p className="p-3 text-center text-sm font-bold text-navy">{SERVICE_TYPE_JA[p.service]}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
