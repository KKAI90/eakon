"use client";

import { useMemo, useState } from "react";
import type { ContactChannel, ServiceType } from "@prisma/client";
import { SERVICE_TYPE_JA, SERVICE_TYPE_DESCRIPTION_JA, CONTACT_CHANNEL_JA } from "@/lib/labels";

const SERVICES: ServiceType[] = ["REPAIR", "GAS_REFILL", "CLEANING", "MAINTENANCE"];
const CHANNELS: ContactChannel[] = ["LINE", "EMAIL", "SMS"];

type Window = { startsAt: string; endsAt: string; openCount: number };

function nextDays(count: number) {
  const days: Date[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1); // earliest tomorrow
  while (days.length < count) {
    if (cursor.getDay() !== 0) days.push(new Date(cursor)); // skip Sundays
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function fmtDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" });
}

export function BookingWizard({ initialService }: { initialService?: ServiceType }) {
  const [step, setStep] = useState(1);
  const [service, setService] = useState<ServiceType | undefined>(initialService);
  const [issueNotes, setIssueNotes] = useState("");

  const [postalCode, setPostalCode] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [areaId, setAreaId] = useState<string | null>(null);
  const [lookupState, setLookupState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [lookupError, setLookupError] = useState("");

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [windows, setWindows] = useState<Window[]>([]);
  const [windowsLoading, setWindowsLoading] = useState(false);
  const [selectedWindow, setSelectedWindow] = useState<Window | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [lineUserId, setLineUserId] = useState("");
  const [preferredChannel, setPreferredChannel] = useState<ContactChannel>("LINE");

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [bookingId, setBookingId] = useState<string | null>(null);

  const days = useMemo(() => nextDays(10), []);

  async function lookupPostalCode() {
    setLookupState("loading");
    setLookupError("");
    try {
      const res = await fetch(`/api/postal-lookup?code=${postalCode}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "住所が見つかりませんでした");
      setAddressLine(data.addressLine);
      setAreaId(data.areaId);
      setLookupState("done");
    } catch (e) {
      setLookupState("error");
      setLookupError(e instanceof Error ? e.message : "エラーが発生しました");
    }
  }

  async function loadWindows(date: string) {
    setSelectedDate(date);
    setSelectedWindow(null);
    setWindowsLoading(true);
    try {
      const params = new URLSearchParams({ date });
      if (areaId) params.set("areaId", areaId);
      if (service) params.set("serviceType", service);
      const res = await fetch(`/api/availability?${params}`);
      const data = await res.json();
      setWindows(data.windows ?? []);
    } finally {
      setWindowsLoading(false);
    }
  }

  async function submitBooking() {
    if (!service || !selectedWindow) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceType: service,
          issueNotes,
          requestedStart: selectedWindow.startsAt,
          requestedEnd: selectedWindow.endsAt,
          name,
          phone,
          email: email || undefined,
          lineUserId: lineUserId || undefined,
          preferredChannel,
          postalCode,
          addressLine,
          areaId,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "送信に失敗しました");
      setBookingId(data.booking.id);
      setStep(6);
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "エラーが発生しました");
    } finally {
      setSubmitting(false);
    }
  }

  const stepLabels = ["症状", "住所", "日時", "連絡先", "確認"];

  if (step === 6) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-sky-200 bg-sky-50 p-8 text-center">
        <p className="text-3xl">✅</p>
        <h2 className="mt-3 text-xl font-bold text-slate-900">お申し込みありがとうございます</h2>
        <p className="mt-2 text-sm text-slate-600">
          受付番号 <span className="font-mono font-semibold">{bookingId}</span>
          <br />
          担当者を確定次第、{CONTACT_CHANNEL_JA[preferredChannel]}にてご連絡いたします。
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      {/* Step indicator */}
      <div className="mb-8 flex items-center justify-between">
        {stepLabels.map((label, i) => {
          const n = i + 1;
          const active = step === n;
          const done = step > n;
          return (
            <div key={label} className="flex flex-1 flex-col items-center text-center">
              <div
                className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold ${
                  done ? "bg-sky-600 text-white" : active ? "bg-sky-600 text-white" : "bg-slate-200 text-slate-500"
                }`}
              >
                {done ? "✓" : n}
              </div>
              <span className="mt-1 text-[11px] text-slate-500">{label}</span>
            </div>
          );
        })}
      </div>

      {/* Step 1: service */}
      {step === 1 && (
        <div>
          <h2 className="text-lg font-bold text-slate-900">どのようなご症状ですか？</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {SERVICES.map((s) => (
              <button
                key={s}
                onClick={() => setService(s)}
                className={`rounded-xl border p-4 text-left transition ${
                  service === s ? "border-sky-600 bg-sky-50 ring-1 ring-sky-600" : "border-slate-200 hover:border-sky-300"
                }`}
              >
                <p className="font-semibold text-slate-900">{SERVICE_TYPE_JA[s]}</p>
                <p className="mt-1 text-xs text-slate-500">{SERVICE_TYPE_DESCRIPTION_JA[s]}</p>
              </button>
            ))}
          </div>
          <textarea
            value={issueNotes}
            onChange={(e) => setIssueNotes(e.target.value)}
            placeholder="症状の詳細（任意）例：運転すると水が漏れる"
            className="mt-4 w-full rounded-xl border border-slate-200 p-3 text-sm"
            rows={3}
          />
          <button
            disabled={!service}
            onClick={() => setStep(2)}
            className="mt-6 w-full rounded-full bg-sky-600 py-3 font-bold text-white disabled:opacity-40"
          >
            次へ
          </button>
        </div>
      )}

      {/* Step 2: address */}
      {step === 2 && (
        <div>
          <h2 className="text-lg font-bold text-slate-900">ご住所</h2>
          <label className="mt-4 block text-sm font-medium text-slate-700">郵便番号</label>
          <div className="mt-1 flex gap-2">
            <input
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              placeholder="1500001"
              maxLength={7}
              className="flex-1 rounded-xl border border-slate-200 p-3 text-sm"
            />
            <button
              onClick={lookupPostalCode}
              disabled={postalCode.length !== 7 || lookupState === "loading"}
              className="rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white disabled:opacity-40"
            >
              {lookupState === "loading" ? "検索中..." : "住所検索"}
            </button>
          </div>
          {lookupState === "error" && <p className="mt-2 text-sm text-red-600">{lookupError}</p>}

          <label className="mt-4 block text-sm font-medium text-slate-700">住所</label>
          <input
            value={addressLine}
            onChange={(e) => setAddressLine(e.target.value)}
            placeholder="郵便番号検索、または直接入力"
            className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm"
          />

          <div className="mt-6 flex gap-3">
            <button onClick={() => setStep(1)} className="flex-1 rounded-full border border-slate-300 py-3 font-bold text-slate-700">
              戻る
            </button>
            <button
              disabled={!addressLine}
              onClick={() => setStep(3)}
              className="flex-1 rounded-full bg-sky-600 py-3 font-bold text-white disabled:opacity-40"
            >
              次へ
            </button>
          </div>
        </div>
      )}

      {/* Step 3: date/time */}
      {step === 3 && (
        <div>
          <h2 className="text-lg font-bold text-slate-900">ご希望日時</h2>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
            {days.map((d) => {
              const key = fmtDate(d);
              const active = selectedDate === key;
              return (
                <button
                  key={key}
                  onClick={() => loadWindows(key)}
                  className={`flex-shrink-0 rounded-xl border px-3 py-2 text-center text-xs ${
                    active ? "border-sky-600 bg-sky-50 text-sky-700" : "border-slate-200 text-slate-600"
                  }`}
                >
                  <div className="font-semibold">{d.toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" })}</div>
                  <div>{d.toLocaleDateString("ja-JP", { weekday: "short" })}</div>
                </button>
              );
            })}
          </div>

          {selectedDate && (
            <div className="mt-4">
              {windowsLoading ? (
                <p className="text-sm text-slate-500">空き状況を確認中...</p>
              ) : windows.length === 0 ? (
                <p className="text-sm text-slate-500">この日は空きがありません。別の日をお選びください。</p>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {windows.map((w) => (
                    <button
                      key={w.startsAt}
                      onClick={() => setSelectedWindow(w)}
                      className={`rounded-xl border p-3 text-sm ${
                        selectedWindow?.startsAt === w.startsAt
                          ? "border-sky-600 bg-sky-50 text-sky-700"
                          : "border-slate-200 text-slate-700"
                      }`}
                    >
                      {fmtTime(w.startsAt)}〜{fmtTime(w.endsAt)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex gap-3">
            <button onClick={() => setStep(2)} className="flex-1 rounded-full border border-slate-300 py-3 font-bold text-slate-700">
              戻る
            </button>
            <button
              disabled={!selectedWindow}
              onClick={() => setStep(4)}
              className="flex-1 rounded-full bg-sky-600 py-3 font-bold text-white disabled:opacity-40"
            >
              次へ
            </button>
          </div>
        </div>
      )}

      {/* Step 4: contact */}
      {step === 4 && (
        <div>
          <h2 className="text-lg font-bold text-slate-900">ご連絡先</h2>
          <div className="mt-4 space-y-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="お名前" className="w-full rounded-xl border border-slate-200 p-3 text-sm" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="電話番号" className="w-full rounded-xl border border-slate-200 p-3 text-sm" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="メールアドレス（任意）" className="w-full rounded-xl border border-slate-200 p-3 text-sm" />

            <div>
              <label className="block text-sm font-medium text-slate-700">ご希望の連絡方法</label>
              <div className="mt-2 flex gap-2">
                {CHANNELS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setPreferredChannel(c)}
                    className={`flex-1 rounded-xl border py-2 text-sm font-semibold ${
                      preferredChannel === c ? "border-sky-600 bg-sky-50 text-sky-700" : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {CONTACT_CHANNEL_JA[c]}
                  </button>
                ))}
              </div>
            </div>

            {preferredChannel === "LINE" && (
              <input
                value={lineUserId}
                onChange={(e) => setLineUserId(e.target.value)}
                placeholder="LINE ID（お持ちの場合）"
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
            )}
          </div>

          <div className="mt-6 flex gap-3">
            <button onClick={() => setStep(3)} className="flex-1 rounded-full border border-slate-300 py-3 font-bold text-slate-700">
              戻る
            </button>
            <button
              disabled={!name || !phone}
              onClick={() => setStep(5)}
              className="flex-1 rounded-full bg-sky-600 py-3 font-bold text-white disabled:opacity-40"
            >
              確認へ
            </button>
          </div>
        </div>
      )}

      {/* Step 5: review */}
      {step === 5 && service && selectedWindow && (
        <div>
          <h2 className="text-lg font-bold text-slate-900">内容の確認</h2>
          <dl className="mt-4 space-y-2 rounded-xl border border-slate-200 p-4 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">症状</dt><dd className="font-medium">{SERVICE_TYPE_JA[service]}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">住所</dt><dd className="font-medium text-right">{addressLine}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">希望日時</dt><dd className="font-medium">{fmtTime(selectedWindow.startsAt)}〜{fmtTime(selectedWindow.endsAt)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">お名前</dt><dd className="font-medium">{name}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">電話番号</dt><dd className="font-medium">{phone}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">連絡方法</dt><dd className="font-medium">{CONTACT_CHANNEL_JA[preferredChannel]}</dd></div>
          </dl>

          {submitError && <p className="mt-3 text-sm text-red-600">{submitError}</p>}

          <div className="mt-6 flex gap-3">
            <button onClick={() => setStep(4)} className="flex-1 rounded-full border border-slate-300 py-3 font-bold text-slate-700">
              戻る
            </button>
            <button
              disabled={submitting}
              onClick={submitBooking}
              className="flex-1 rounded-full bg-sky-600 py-3 font-bold text-white disabled:opacity-40"
            >
              {submitting ? "送信中..." : "この内容で申し込む"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
