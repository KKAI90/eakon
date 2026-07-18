import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import type { ServiceType } from "@prisma/client";

// Returns time windows that have at least one free technician, so the
// customer only ever picks a slot the company can actually deliver.
export async function GET(req: NextRequest) {
  const dateStr = req.nextUrl.searchParams.get("date");
  const areaId = req.nextUrl.searchParams.get("areaId");
  const serviceType = req.nextUrl.searchParams.get("serviceType") as ServiceType | null;

  if (!dateStr) {
    return NextResponse.json({ error: "date is required (YYYY-MM-DD)" }, { status: 400 });
  }

  const dayStart = new Date(`${dateStr}T00:00:00`);
  const dayEnd = new Date(`${dateStr}T23:59:59`);

  const slots = await prisma.technicianAvailability.findMany({
    where: {
      isBooked: false,
      startsAt: { gte: dayStart, lte: dayEnd },
      technician: {
        active: true,
        ...(areaId ? { areaId } : {}),
        ...(serviceType ? { skills: { has: serviceType } } : {}),
      },
    },
    orderBy: { startsAt: "asc" },
  });

  const byWindow = new Map<string, { startsAt: Date; endsAt: Date; openCount: number }>();
  for (const slot of slots) {
    const key = `${slot.startsAt.toISOString()}_${slot.endsAt.toISOString()}`;
    const existing = byWindow.get(key);
    if (existing) existing.openCount += 1;
    else byWindow.set(key, { startsAt: slot.startsAt, endsAt: slot.endsAt, openCount: 1 });
  }

  return NextResponse.json({
    windows: Array.from(byWindow.values()).sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime()),
  });
}
