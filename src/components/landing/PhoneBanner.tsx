import { company } from "@/content/site";

export function PhoneBanner() {
  return (
    <div className="bg-brand py-4 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 px-4 text-center sm:flex-row sm:gap-6">
        <p className="text-sm font-bold sm:text-base">{company.phoneNote}</p>
        <a href={`tel:${company.phone.replace(/-/g, "")}`} className="text-2xl font-black tracking-wide sm:text-3xl">
          📞 {company.phone}
        </a>
      </div>
    </div>
  );
}
