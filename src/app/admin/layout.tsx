import Link from "next/link";

// MVP: no auth yet — gate this route (e.g. Clerk) before shipping to production.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/admin" className="font-bold text-slate-900">
            🛠️ 管理画面 <span className="font-normal text-slate-400">Ops Dashboard</span>
          </Link>
          <nav className="flex gap-4 text-sm font-medium text-slate-600">
            <Link href="/admin" className="hover:text-sky-600">Đơn đặt lịch</Link>
            <Link href="/admin/calendar" className="hover:text-sky-600">Lịch kỹ thuật viên</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}
