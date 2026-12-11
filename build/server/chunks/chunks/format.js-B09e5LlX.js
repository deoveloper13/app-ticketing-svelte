const rupiahFormatter = new Intl.NumberFormat("id-ID");
function formatRupiah(amount, options = {}) {
  if (amount === 0 && options.freeLabel) {
    return "Gratis";
  }
  return `Rp ${rupiahFormatter.format(amount)}`;
}
function formatDateShort(isoUtc) {
  const date = new Date(isoUtc);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(date);
}
function formatDateTime(isoUtc) {
  const date = new Date(isoUtc);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short"
  }).format(date);
}
const EVENT_CATEGORIES = [
  { value: "music", label: "Musik & Konser" },
  { value: "seminar", label: "Seminar" },
  { value: "workshop", label: "Workshop" },
  { value: "sports", label: "Olahraga" },
  { value: "community", label: "Komunitas" },
  { value: "other", label: "Lainnya" }
];
const CATEGORY_MAP = Object.fromEntries(
  EVENT_CATEGORIES.map((c) => [c.value, c.label])
);
function getCategoryLabel(category) {
  return CATEGORY_MAP[category] ?? category;
}
const STATUS_DICTIONARY = {
  // EventStatus
  draft: { label: "Draf", tone: "neutral" },
  pending_review: { label: "Menunggu Review", tone: "warning" },
  published: { label: "Tayang", tone: "success" },
  cancelled: { label: "Dibatalkan", tone: "danger" },
  // KycStatus
  pending: { label: "Menunggu", tone: "warning" },
  verified: { label: "Terverifikasi", tone: "success" },
  rejected: { label: "Ditolak", tone: "danger" },
  // PaymentStatus
  paid: { label: "Lunas", tone: "success" },
  expired: { label: "Kedaluwarsa", tone: "danger" },
  refunded: { label: "Dana Dikembalikan", tone: "neutral" },
  // TicketStatus
  valid: { label: "Valid", tone: "success" },
  checked_in: { label: "Sudah Check-In", tone: "brand" },
  // PayoutStatus
  requested: { label: "Diajukan", tone: "warning" },
  approved: { label: "Disetujui", tone: "brand" },
  transferred: { label: "Ditransfer", tone: "success" },
  // LatePaymentStatus
  converted_to_ticket: { label: "Dikonversi ke Tiket", tone: "success" },
  refund_in_progress: { label: "Proses Refund", tone: "warning" }
};
function getStatusMeta(status) {
  return STATUS_DICTIONARY[status] ?? { label: status, tone: "neutral" };
}
const PAYMENT_METHOD_LABELS = {
  free: "Tiket Gratis (Rp 0)",
  qris: "QRIS",
  va_bca: "Virtual Account BCA",
  va_bni: "Virtual Account BNI",
  va_bri: "Virtual Account BRI",
  va_mandiri: "Virtual Account Mandiri",
  ewallet: "E-Wallet"
};
function getPaymentMethodLabel(method) {
  return PAYMENT_METHOD_LABELS[method] ?? method;
}
function formatCountdown(remainingSeconds) {
  const safe = Math.max(0, Math.floor(remainingSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
const PAYOUT_TERM_LABELS = {
  full: "Penuh (100% — H+1)",
  term_1_80: "Termin 1 (80% — H+1)",
  term_2_20: "Termin 2 (20% — H+5)"
};
function getPayoutTermLabel(term) {
  return PAYOUT_TERM_LABELS[term] ?? term;
}
function toDateTimeLocalValue(isoUtc) {
  const date = new Date(isoUtc);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export { EVENT_CATEGORIES as E, getCategoryLabel as a, formatRupiah as b, formatDateTime as c, getPayoutTermLabel as d, getPaymentMethodLabel as e, formatDateShort as f, getStatusMeta as g, formatCountdown as h, toDateTimeLocalValue as t };
//# sourceMappingURL=format.js-B09e5LlX.js.map
