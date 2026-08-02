import { processSteps } from "@/content/site";

export function ProcessSteps() {
  return (
    <section id="process" className="bg-surface-alt py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-2xl font-bold text-navy sm:text-3xl">ご利用の流れ</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {processSteps.map((s) => (
            <div key={s.step} className="text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand text-lg font-bold text-white">
                {s.step}
              </div>
              <p className="mt-4 font-bold text-navy">{s.title}</p>
              <p className="mt-1 text-sm text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
