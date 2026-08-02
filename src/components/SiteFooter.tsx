import { company } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy py-10 text-sm text-slate-300">
      <div className="mx-auto max-w-6xl px-4">
        <p className="font-semibold text-white">{company.name}</p>
        <p className="mt-1">全国対応・最短即日訪問・見積り無料</p>
        <p className="mt-1">📞 {company.phone}</p>
        <p className="mt-4 text-xs text-slate-400">© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
