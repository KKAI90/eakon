import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import type { ContactChannel, ServiceType } from "@prisma/client";

type CreateBookingBody = {
  serviceType: ServiceType;
  issueNotes?: string;
  requestedStart: string;
  requestedEnd: string;
  name: string;
  phone: string;
  email?: string;
  lineUserId?: string;
  preferredChannel: ContactChannel;
  postalCode: string;
  addressLine: string;
  areaId?: string | null;
};

export async function POST(req: NextRequest) {
  const body = (await req.json()) as CreateBookingBody;

  if (!body.name || !body.phone || !body.postalCode || !body.addressLine) {
    return NextResponse.json({ error: "Thiếu thông tin bắt buộc" }, { status: 400 });
  }

  const customer = await prisma.customer.create({
    data: {
      name: body.name,
      phone: body.phone,
      email: body.email || null,
      lineUserId: body.lineUserId || null,
      preferredChannel: body.preferredChannel,
      postalCode: body.postalCode,
      addressLine: body.addressLine,
      areaId: body.areaId || null,
    },
  });

  const booking = await prisma.booking.create({
    data: {
      customerId: customer.id,
      serviceType: body.serviceType,
      issueNotes: body.issueNotes || null,
      requestedStart: new Date(body.requestedStart),
      requestedEnd: new Date(body.requestedEnd),
    },
  });

  return NextResponse.json({ booking }, { status: 201 });
}

export async function GET(req: NextRequest) {
  const status = req.nextUrl.searchParams.get("status");

  const bookings = await prisma.booking.findMany({
    where: status ? { status: status as never } : undefined,
    include: { customer: { include: { area: true } }, technician: true },
    orderBy: { requestedStart: "asc" },
  });

  return NextResponse.json({ bookings });
}
