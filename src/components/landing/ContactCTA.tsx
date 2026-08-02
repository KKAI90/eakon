import Link from "next/link";
import { company } from "@/content/site";

export function ContactCTA() {
  return (
    <section className="bg-navy py-16 text-center text-white">
      <div className="mx-auto max-w-2xl px-4">
        <h2 className="text-2xl font-black sm:text-3xl">まずは無料お見積りから</h2>
        <p className="mt-2 text-sm text-slate-200">
          お電話でもWebフォームでも、最短30秒でお見積り依頼が完了します。
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/booking"
            className="w-full rounded-full bg-brand px-10 py-4 text-base font-bold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark sm:w-auto"
          >
            今すぐ無料見積りを依頼する
          </Link>
          <a
            href={`tel:${company.phone.replace(/-/g, "")}`}
            className="w-full rounded-full border-2 border-white px-10 py-4 text-base font-bold text-white transition hover:bg-white hover:text-navy sm:w-auto"
          >
            📞 {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
