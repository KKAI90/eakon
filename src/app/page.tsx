import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SERVICE_TYPE_JA, SERVICE_TYPE_DESCRIPTION_JA } from "@/lib/labels";
import type { ServiceType } from "@prisma/client";

const PROBLEMS: { service: ServiceType; icon: string }[] = [
  { service: "REPAIR", icon: "🔧" },
  { service: "GAS_REFILL", icon: "🌬️" },
  { service: "CLEANING", icon: "🧼" },
  { service: "MAINTENANCE", icon: "🗓️" },
];

const PRICES: { service: ServiceType; price: string }[] = [
  { service: "REPAIR", price: "8,800円〜" },
  { service: "GAS_REFILL", price: "8,800円〜17,600円" },
  { service: "CLEANING", price: "10,450円〜" },
  { service: "MAINTENANCE", price: "6,600円〜" },
];

const PROCESS = [
  { step: "1", title: "お問い合わせ", desc: "24時間受付・電話またはWebフォームで簡単1分" },
  { step: "2", title: "最短即日訪問", desc: "お近くの技術者が最短当日に駆けつけます" },
  { step: "3", title: "無料お見積り", desc: "作業前に内容と金額を説明。納得後に作業開始" },
];

const FAQS = [
  { q: "見積り後にキャンセルできますか？", a: "はい、無料お見積り後のキャンセルは一切費用がかかりません。" },
  { q: "追加料金が発生することはありますか？", a: "作業前に必ず総額をご説明し、同意をいただいてから作業します。事後の追加請求はありません。" },
  { q: "支払い方法は？", a: "現金・クレジットカード・銀行振込に対応しています。" },
  { q: "保証はありますか？", a: "修理内容によって最大1年間の無料保証が付きます。" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-sky-50 to-white">
          <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:py-24">
            <p className="mb-3 inline-block rounded-full bg-sky-100 px-4 py-1 text-sm font-semibold text-sky-700">
              累計実績 15万件突破
            </p>
            <h1 className="text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
              エアコンの故障、<span className="text-sky-600">最短即日</span>で駆けつけます
            </h1>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              全国対応・業界最安水準・お見積り完全無料。追加料金の心配なく、安心してご依頼いただけます。
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/booking"
                className="w-full rounded-full bg-sky-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-700 sm:w-auto"
              >
                簡単30秒 無料見積りを依頼する
              </Link>
              <a
                href="tel:0120000000"
                className="w-full rounded-full border border-slate-300 px-8 py-4 text-base font-bold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
              >
                📞 今すぐ電話する
              </a>
            </div>
          </div>
        </section>

        {/* Problem picker */}
        <section id="services" className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
            どんなお困りごとですか？
          </h2>
          <p className="mt-2 text-center text-slate-500">タップして選ぶだけで、見積りフォームに自動入力されます</p>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {PROBLEMS.map((p) => (
              <Link
                key={p.service}
                href={`/booking?service=${p.service}`}
                className="group flex flex-col items-center rounded-2xl border border-slate-200 p-6 text-center transition hover:border-sky-400 hover:shadow-md"
              >
                <span className="text-4xl">{p.icon}</span>
                <span className="mt-3 font-bold text-slate-900">{SERVICE_TYPE_JA[p.service]}</span>
                <span className="mt-1 text-xs text-slate-500">{SERVICE_TYPE_DESCRIPTION_JA[p.service]}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bg-slate-50 py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">明朗な料金体系</h2>
            <p className="mt-2 text-center text-slate-500">追加料金なし。現地でのお見積りは完全無料です</p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PRICES.map((p) => (
                <div key={p.service} className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200">
                  <p className="font-bold text-slate-900">{SERVICE_TYPE_JA[p.service]}</p>
                  <p className="mt-2 text-xl font-black text-sky-600">{p.price}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">ご依頼の流れ</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {PROCESS.map((s) => (
              <div key={s.step} className="text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-sky-600 text-lg font-bold text-white">
                  {s.step}
                </div>
                <p className="mt-4 font-bold text-slate-900">{s.title}</p>
                <p className="mt-1 text-sm text-slate-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Trust */}
        <section className="bg-sky-600 py-12 text-white">
          <div className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-4 text-center">
            <div>
              <p className="text-3xl font-black">150,000+</p>
              <p className="mt-1 text-sm text-sky-100">累計実績</p>
            </div>
            <div>
              <p className="text-3xl font-black">最短即日</p>
              <p className="mt-1 text-sm text-sky-100">駆け付け対応</p>
            </div>
            <div>
              <p className="text-3xl font-black">0円</p>
              <p className="mt-1 text-sm text-sky-100">追加費用なし</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">よくある質問</h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-xl border border-slate-200 p-4">
                <summary className="cursor-pointer list-none font-semibold text-slate-900">
                  Q. {f.q}
                </summary>
                <p className="mt-2 text-sm text-slate-600">A. {f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-16 text-center">
          <Link
            href="/booking"
            className="inline-block rounded-full bg-sky-600 px-10 py-4 text-base font-bold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-700"
          >
            今すぐ無料見積りを依頼する
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
