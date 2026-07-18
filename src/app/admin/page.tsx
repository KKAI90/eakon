import { prisma } from "@/lib/db";
import { SERVICE_TYPE_VI, BOOKING_STATUS_VI } from "@/lib/labels";
import { AssignPanel } from "@/components/admin/AssignPanel";
import type { BookingStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

const STATUS_STYLE: Record<BookingStatus, string> = {
  NEW: "bg-amber-100 text-amber-700",
  ASSIGNED: "bg-sky-100 text-sky-700",
  IN_PROGRESS: "bg-indigo-100 text-indigo-700",
  COMPLETED: "bg-emerald-100 text-emerald-700",
  CANCELLED: "bg-slate-200 text-slate-500",
};

function fmt(d: Date) {
  return d.toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default async function AdminBookingsPage() {
  const bookings = await prisma.booking.findMany({
    include: { customer: { include: { area: true } }, technician: true },
    orderBy: { requestedStart: "asc" },
  });

  const counts = bookings.reduce<Record<string, number>>((acc, b) => {
    acc[b.status] = (acc[b.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {(["NEW", "ASSIGNED", "IN_PROGRESS", "COMPLETED", "CANCELLED"] as BookingStatus[]).map((s) => (
          <div key={s} className="rounded-xl bg-white p-4 text-center shadow-sm ring-1 ring-slate-200">
            <p className="text-2xl font-black text-slate-900">{counts[s] ?? 0}</p>
            <p className="text-xs text-slate-500">{BOOKING_STATUS_VI[s]}</p>
          </div>
        ))}
      </div>

      <h1 className="mb-4 text-lg font-bold text-slate-900">Danh sách đơn đặt lịch</h1>

      {bookings.length === 0 && (
        <p className="rounded-xl bg-white p-6 text-center text-sm text-slate-500 shadow-sm ring-1 ring-slate-200">
          Chưa có đơn nào. Hãy thử đặt lịch từ trang khách hàng.
        </p>
      )}

      <div className="space-y-3">
        {bookings.map((b) => (
          <div key={b.id} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{SERVICE_TYPE_VI[b.serviceType]}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${STATUS_STYLE[b.status]}`}>
                    {BOOKING_STATUS_VI[b.status]}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  {b.customer.name} · {b.customer.phone} · {b.customer.area?.name ?? "?"} · {b.customer.addressLine}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Khung giờ: {fmt(b.requestedStart)} - {fmt(b.requestedEnd)}
                </p>
                {b.issueNotes && <p className="mt-1 text-xs text-slate-500">Ghi chú: {b.issueNotes}</p>}
                {b.technician && (
                  <p className="mt-1 text-xs font-semibold text-sky-700">
                    KTV phụ trách: {b.technician.name} {b.assignmentScore != null && `(điểm ${b.assignmentScore})`}
                  </p>
                )}
              </div>

              {b.status === "NEW" && <AssignPanel bookingId={b.id} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
