import { PrismaClient, ServiceType } from "@prisma/client";

const prisma = new PrismaClient();

const AREAS = [
  { name: "渋谷区 (Shibuya)", postalPrefix: "150" },
  { name: "新宿区 (Shinjuku)", postalPrefix: "160" },
  { name: "港区 (Minato)", postalPrefix: "105" },
  { name: "世田谷区 (Setagaya)", postalPrefix: "154" },
  { name: "目黒区 (Meguro)", postalPrefix: "153" },
];

const ALL_SKILLS: ServiceType[] = ["REPAIR", "GAS_REFILL", "CLEANING", "MAINTENANCE"];

// 9-12 / 13-16 / 16-19 business slots, matching the "same-day dispatch" promise on the landing page.
const DAILY_WINDOWS = [
  { startHour: 9, endHour: 12 },
  { startHour: 13, endHour: 16 },
  { startHour: 16, endHour: 19 },
];

function randomSkills(): ServiceType[] {
  const count = 2 + Math.floor(Math.random() * 3);
  const shuffled = [...ALL_SKILLS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

async function main() {
  console.log("Seeding areas...");
  const areas = [];
  for (const a of AREAS) {
    areas.push(await prisma.area.upsert({ where: { postalPrefix: a.postalPrefix }, update: {}, create: a }));
  }

  console.log("Seeding technicians + availability...");
  const technicianNames = [
    "田中 太郎", "佐藤 花子", "鈴木 一郎", "高橋 美咲", "伊藤 健",
    "渡辺 直樹", "山本 陽子", "中村 誠", "小林 さくら", "加藤 亮",
  ];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < technicianNames.length; i++) {
    const area = areas[i % areas.length];
    const technician = await prisma.technician.create({
      data: {
        name: technicianNames[i],
        phone: `090-0000-${String(1000 + i)}`,
        areaId: area.id,
        skills: randomSkills(),
      },
    });

    const slotsData = [];
    for (let day = 0; day < 10; day++) {
      const date = new Date(today);
      date.setDate(date.getDate() + day);
      if (date.getDay() === 0) continue; // skip Sundays

      for (const w of DAILY_WINDOWS) {
        const startsAt = new Date(date);
        startsAt.setHours(w.startHour, 0, 0, 0);
        const endsAt = new Date(date);
        endsAt.setHours(w.endHour, 0, 0, 0);

        // Randomly pre-book ~20% of slots so the demo shows a realistic mix.
        const isBooked = Math.random() < 0.2;
        slotsData.push({ technicianId: technician.id, startsAt, endsAt, isBooked });
      }
    }
    await prisma.technicianAvailability.createMany({ data: slotsData });
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
