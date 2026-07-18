"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Suggestion = {
  technicianId: string;
  name: string;
  areaName: string;
  score: number;
  reasons: string[];
  slotId: string;
};

export function AssignPanel({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [suggestions, setSuggestions] = useState<Suggestion[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [assigning, setAssigning] = useState<string | null>(null);

  async function loadSuggestions() {
    setLoading(true);
    try {
      const res = await fetch(`/api/bookings/${bookingId}/suggestions`);
      const data = await res.json();
      setSuggestions(data.suggestions ?? []);
    } finally {
      setLoading(false);
    }
  }

  async function assign(s: Suggestion) {
    setAssigning(s.technicianId);
    try {
      await fetch(`/api/bookings/${bookingId}/assign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ technicianId: s.technicianId, slotId: s.slotId, score: s.score }),
      });
      router.refresh();
    } finally {
      setAssigning(null);
    }
  }

  if (!suggestions) {
    return (
      <button
        onClick={loadSuggestions}
        disabled={loading}
        className="rounded-full bg-sky-600 px-4 py-1.5 text-xs font-bold text-white disabled:opacity-40"
      >
        {loading ? "Đang tính toán..." : "Đề xuất KTV"}
      </button>
    );
  }

  if (suggestions.length === 0) {
    return <p className="text-xs text-red-600">Không có kỹ thuật viên nào rảnh trong khung giờ này.</p>;
  }

  return (
    <div className="space-y-2">
      {suggestions.map((s) => (
        <div key={s.technicianId} className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {s.name} <span className="ml-1 text-xs font-normal text-slate-500">({s.areaName})</span>
            </p>
            <p className="text-xs text-slate-500">{s.reasons.join(" · ")}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-700">{s.score}đ</span>
            <button
              onClick={() => assign(s)}
              disabled={assigning !== null}
              className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white disabled:opacity-40"
            >
              {assigning === s.technicianId ? "..." : "Xác nhận"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
