import type { BookingStatus, ContactChannel, ServiceType } from "@prisma/client";

// Customer-facing labels are Japanese (the storefront targets Japanese homeowners,
// mirroring the reference site). Admin-side labels stay Vietnamese for the ops team.

export const SERVICE_TYPE_JA: Record<ServiceType, string> = {
  REPAIR: "故障修理",
  GAS_REFILL: "ガス充填",
  CLEANING: "クリーニング",
  MAINTENANCE: "定期メンテナンス",
};

export const SERVICE_TYPE_VI: Record<ServiceType, string> = {
  REPAIR: "Sửa chữa",
  GAS_REFILL: "Nạp gas",
  CLEANING: "Vệ sinh",
  MAINTENANCE: "Bảo trì định kỳ",
};

export const SERVICE_TYPE_DESCRIPTION_JA: Record<ServiceType, string> = {
  REPAIR: "冷えない・水漏れ・異音などの故障",
  GAS_REFILL: "冷媒ガスが減っている・効きが弱い",
  CLEANING: "内部洗浄・カビ/ホコリ除去",
  MAINTENANCE: "定期点検・シーズン前の準備",
};

export const BOOKING_STATUS_VI: Record<BookingStatus, string> = {
  NEW: "Mới",
  ASSIGNED: "Đã gán KTV",
  IN_PROGRESS: "Đang xử lý",
  COMPLETED: "Hoàn thành",
  CANCELLED: "Đã huỷ",
};

export const CONTACT_CHANNEL_JA: Record<ContactChannel, string> = {
  LINE: "LINE",
  EMAIL: "メール",
  SMS: "SMS",
};
