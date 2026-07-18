import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-sky-600 text-white">❄️</span>
          <span className="text-lg">エアコン修理センター</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <a href="#services" className="hover:text-sky-600">サービス</a>
          <a href="#pricing" className="hover:text-sky-600">料金</a>
          <a href="#process" className="hover:text-sky-600">流れ</a>
          <a href="#faq" className="hover:text-sky-600">よくある質問</a>
        </nav>

        <div className="flex items-center gap-3">
          <a href="tel:0120000000" className="hidden text-sm font-semibold text-sky-700 sm:block">
            📞 0120-000-000
          </a>
          <Link
            href="/booking"
            className="rounded-full bg-sky-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-sky-700"
          >
            30秒で無料見積り
          </Link>
        </div>
      </div>
    </header>
  );
}
