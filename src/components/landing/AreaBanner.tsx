import { areaBanner } from "@/content/site";

export function AreaBanner() {
  return (
    <section className="bg-navy py-10 text-center text-white">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-2xl font-black sm:text-3xl">
          <span className="text-brand">{areaBanner.title}</span>
        </h2>
        <p className="mt-2 text-sm text-slate-200 sm:text-base">{areaBanner.desc}</p>
      </div>
    </section>
  );
}
