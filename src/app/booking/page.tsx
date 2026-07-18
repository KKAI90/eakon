import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingWizard } from "@/components/booking/BookingWizard";
import type { ServiceType } from "@prisma/client";

const VALID_SERVICES: ServiceType[] = ["REPAIR", "GAS_REFILL", "CLEANING", "MAINTENANCE"];

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const initialService = VALID_SERVICES.includes(service as ServiceType) ? (service as ServiceType) : undefined;

  return (
    <>
      <SiteHeader />
      <main className="flex-1 bg-white px-4 py-10">
        <BookingWizard initialService={initialService} />
      </main>
      <SiteFooter />
    </>
  );
}
