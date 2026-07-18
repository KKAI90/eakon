import { prisma } from "@/lib/db";
import { SERVICE_TYPE_VI } from "@/lib/labels";

export const dynamic = "force-dynamic";

function nextDays(count: number) {
  const days: Date[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  while (days.length < count) {
    days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function sameDay(a: Date, b: Date) {
  return a.toDateString() === b.toDateString();
}

export default async function CalendarPage() {
  const days = nextDays(10);
  const rangeStart = days[0];
  const rangeEnd = new Date(days[days.length - 1]);
  rangeEnd.setHours(23, 59, 59, 999);

  const technicians = await prisma.technician.findMany({
    where: { active: true },
    include: {
      area: true,
      availability: { where: { startsAt: { gte: rangeStart, lte: rangeEnd } }, orderBy: { startsAt: "asc" } },
      bookings: {
        where: { requestedStart: { gte: rangeStart, lte: rangeEnd } },
        include: { customer: true },
      },
    },
    orderBy: { name: "asc" },
  });

  return (
    <div>
      <h1 className="mb-4 text-lg font-bold text-slate-900">Lịch kỹ thuật viên (10 ngày tới)</h1>
      <p className="mb-4 text-sm text-slate-500">
        Mỗi ô hiển thị số khung giờ còn trống / tổng số khung giờ trong ngày. Chấm màu là đơn đã được gán.
      </p>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="sticky left-0 z-10 bg-slate-50 px-3 py-2 text-left font-semibold text-slate-700">Kỹ thuật viên</th>
              {days.map((d) => (
                <th key={d.toISOString()} className="min-w-[92px] px-2 py-2 text-center font-semibold text-slate-700">
                  {d.toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" })}
                  <div className="text-[10px] font-normal text-slate-400">
                    {d.toLocaleDateString("ja-JP", { weekday: "short" })}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {technicians.map((t) => (
              <tr key={t.id} className="border-b border-slate-100">
                <td className="sticky left-0 z-10 bg-white px-3 py-2 font-medium text-slate-900">
                  {t.name}
                  <div className="text-[10px] font-normal text-slate-400">{t.area.name}</div>
                </td>
                {days.map((d) => {
                  const slotsOfDay = t.availability.filter((a) => sameDay(a.startsAt, d));
                  const free = slotsOfDay.filter((s) => !s.isBooked).length;
                  const total = slotsOfDay.length;
                  const bookingsOfDay = t.bookings.filter((b) => sameDay(b.requestedStart, d));

                  return (
                    <td key={d.toISOString()} className="px-2 py-2 text-center align-top">
                      <div
                        className={`mx-auto w-fit rounded-full px-2 py-0.5 text-xs font-bold ${
                          total === 0
                            ? "bg-slate-100 text-slate-400"
                            : free === 0
                              ? "bg-rose-100 text-rose-600"
                              : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {free}/{total}
                      </div>
                      {bookingsOfDay.map((b) => (
                        <div key={b.id} title={`${b.customer.name} · ${SERVICE_TYPE_VI[b.serviceType]}`} className="mt-1 truncate text-[10px] text-slate-500">
                          ● {b.customer.name}
                        </div>
                      ))}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
