export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10 text-sm text-slate-500">
      <div className="mx-auto max-w-6xl px-4">
        <p className="font-semibold text-slate-700">エアコン修理センター</p>
        <p className="mt-1">全国対応・最短即日訪問・見積り無料</p>
        <p className="mt-4 text-xs">© {new Date().getFullYear()} エアコン修理センター. All rights reserved.</p>
      </div>
    </footer>
  );
}
