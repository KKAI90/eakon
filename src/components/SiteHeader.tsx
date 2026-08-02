import Link from "next/link";
import { company } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-navy">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-white">❄️</span>
          <span className="text-lg">{company.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <a href="#services" className="hover:text-brand">サービス</a>
          <a href="#pricing" className="hover:text-brand">料金</a>
          <a href="#process" className="hover:text-brand">流れ</a>
          <a href="#faq" className="hover:text-brand">よくある質問</a>
        </nav>

        <div className="flex items-center gap-3">
          <a href={`tel:${company.phone.replace(/-/g, "")}`} className="hidden text-sm font-semibold text-navy sm:block">
            📞 {company.phone}
          </a>
          <Link
            href="/booking"
            className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark"
          >
            30秒で無料見積り
          </Link>
        </div>
      </div>
    </header>
  );
}
