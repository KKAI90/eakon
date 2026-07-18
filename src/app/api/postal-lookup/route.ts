import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// Proxies Japan's free zipcloud API to resolve 郵便番号 -> address, and
// matches the prefix against our service areas so the booking flow can
// find nearby technicians later.
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code")?.replace(/[^0-9]/g, "");
  if (!code || code.length !== 7) {
    return NextResponse.json({ error: "郵便番号は7桁で入力してください" }, { status: 400 });
  }

  const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${code}`);
  const data = await res.json();

  if (!data.results?.length) {
    return NextResponse.json({ error: "住所が見つかりませんでした" }, { status: 404 });
  }

  const result = data.results[0];
  const addressLine = `${result.address1}${result.address2}${result.address3}`;

  const area = await prisma.area.findFirst({
    where: { postalPrefix: code.slice(0, 3) },
  });

  return NextResponse.json({
    addressLine,
    prefecture: result.address1,
    areaId: area?.id ?? null,
    areaName: area?.name ?? null,
  });
}
