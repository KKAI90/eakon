import { Photo } from "@/components/Photo";
import { brandLogos } from "@/content/site";

export function BrandLogos() {
  return (
    <section className="bg-surface-alt py-12">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-center text-sm font-bold text-slate-500">どんなメーカーのエアコンにも対応しています</p>
        <div className="mt-6 grid grid-cols-4 gap-4 sm:grid-cols-8">
          {brandLogos.map((logo) => (
            <div key={logo.name} className="flex h-14 items-center justify-center rounded-lg bg-white p-2 shadow-sm ring-1 ring-slate-200">
              <Photo src={logo.src} alt={logo.name} label={logo.name} fit="contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
