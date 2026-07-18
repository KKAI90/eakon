import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { technicianId, slotId, score } = (await req.json()) as {
    technicianId: string;
    slotId: string;
    score?: number;
  };

  if (!technicianId || !slotId) {
    return NextResponse.json({ error: "technicianId and slotId are required" }, { status: 400 });
  }

  const [booking] = await prisma.$transaction([
    prisma.booking.update({
      where: { id },
      data: { technicianId, status: "ASSIGNED", assignmentScore: score ?? null },
    }),
    prisma.technicianAvailability.update({
      where: { id: slotId },
      data: { isBooked: true },
    }),
  ]);

  return NextResponse.json({ booking });
}
