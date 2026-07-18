import { prisma } from "@/lib/db";
import type { ServiceType } from "@prisma/client";

export type TechnicianSuggestion = {
  technicianId: string;
  name: string;
  areaName: string;
  score: number;
  reasons: string[];
  slotId: string;
};

/**
 * Ranks technicians for a booking by: skill match, area match, and current
 * workload (fewer assigned jobs that week scores higher). Only technicians
 * with a free availability slot covering the requested window are eligible.
 */
export async function suggestTechnicians(params: {
  customerAreaId: string | null;
  serviceType: ServiceType;
  requestedStart: Date;
  requestedEnd: Date;
  limit?: number;
}): Promise<TechnicianSuggestion[]> {
  const { customerAreaId, serviceType, requestedStart, requestedEnd, limit = 3 } = params;

  const candidateSlots = await prisma.technicianAvailability.findMany({
    where: {
      isBooked: false,
      startsAt: { lte: requestedStart },
      endsAt: { gte: requestedEnd },
      technician: { active: true },
    },
    include: {
      technician: { include: { area: true } },
    },
  });

  const weekStart = new Date(requestedStart);
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 7);

  const scored: TechnicianSuggestion[] = [];

  for (const slot of candidateSlots) {
    const tech = slot.technician;
    const reasons: string[] = [];
    let score = 10; // base eligibility score

    if (tech.areaId === customerAreaId) {
      score += 50;
      reasons.push("Cùng khu vực với khách hàng");
    }

    if (tech.skills.includes(serviceType)) {
      score += 30;
      reasons.push("Có kỹ năng phù hợp dịch vụ");
    }

    const workload = await prisma.booking.count({
      where: {
        technicianId: tech.id,
        status: { in: ["ASSIGNED", "IN_PROGRESS"] },
        requestedStart: { gte: weekStart, lt: weekEnd },
      },
    });
    score -= workload * 5;
    if (workload > 0) reasons.push(`Đang có ${workload} việc trong tuần`);
    else reasons.push("Lịch tuần này còn trống");

    scored.push({
      technicianId: tech.id,
      name: tech.name,
      areaName: tech.area.name,
      score: Math.max(score, 0),
      reasons,
      slotId: slot.id,
    });
  }

  const byTechnician = new Map<string, TechnicianSuggestion>();
  for (const s of scored) {
    const existing = byTechnician.get(s.technicianId);
    if (!existing || s.score > existing.score) byTechnician.set(s.technicianId, s);
  }

  return Array.from(byTechnician.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
