import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { suggestTechnicians } from "@/lib/assignment";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { customer: true },
  });

  if (!booking) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }

  const suggestions = await suggestTechnicians({
    customerAreaId: booking.customer.areaId,
    serviceType: booking.serviceType,
    requestedStart: booking.requestedStart,
    requestedEnd: booking.requestedEnd,
  });

  return NextResponse.json({ suggestions });
}
