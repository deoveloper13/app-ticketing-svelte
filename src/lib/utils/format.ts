/** Utilitas pemformatan Rupiah (integer), waktu lokal Indonesia, kategori, dan status badge. */

const rupiahFormatter = new Intl.NumberFormat('id-ID');

/** Memformat nominal integer Rupiah (mis. 100000 -> "Rp 100.000", 0 -> "Gratis" bila opsi aktif). */
export function formatRupiah(amount: number, options: { freeLabel?: boolean } = {}): string {
	if (amount === 0 && options.freeLabel) {
		return 'Gratis';
	}
	return `Rp ${rupiahFormatter.format(amount)}`;
}

/** Memformat string ISO-8601 UTC menjadi tanggal lokal Indonesia (mis. "20 Des 2026"). */
export function formatDateShort(isoUtc: string): string {
	const date = new Date(isoUtc);
	if (Number.isNaN(date.getTime())) return '-';
	return new Intl.DateTimeFormat('id-ID', {
		day: 'numeric',
		month: 'short',
		year: 'numeric'
	}).format(date);
}

/** Memformat string ISO-8601 UTC menjadi tanggal & jam lokal (mis. "20 Des 2026, 19:00 WIB"). */
export function formatDateTime(isoUtc: string): string {
	const date = new Date(isoUtc);
	if (Number.isNaN(date.getTime())) return '-';
	return new Intl.DateTimeFormat('id-ID', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		timeZoneName: 'short'
	}).format(date);
}

export const EVENT_CATEGORIES = [
	{ value: 'music', label: 'Musik & Konser' },
	{ value: 'seminar', label: 'Seminar' },
	{ value: 'workshop', label: 'Workshop' },
	{ value: 'sports', label: 'Olahraga' },
	{ value: 'community', label: 'Komunitas' },
	{ value: 'other', label: 'Lainnya' }
] as const;

const CATEGORY_MAP: Record<string, string> = Object.fromEntries(
	EVENT_CATEGORIES.map((c) => [c.value, c.label])
);

export function getCategoryLabel(category: string): string {
	return CATEGORY_MAP[category] ?? category;
}

export type BadgeTone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger';

export interface StatusMeta {
	label: string;
	tone: BadgeTone;
}

const STATUS_DICTIONARY: Record<string, StatusMeta> = {
	// EventStatus
	draft: { label: 'Draf', tone: 'neutral' },
	pending_review: { label: 'Menunggu Review', tone: 'warning' },
	published: { label: 'Tayang', tone: 'success' },
	cancelled: { label: 'Dibatalkan', tone: 'danger' },

	// KycStatus
	pending: { label: 'Menunggu', tone: 'warning' },
	verified: { label: 'Terverifikasi', tone: 'success' },
	rejected: { label: 'Ditolak', tone: 'danger' },

	// PaymentStatus
	paid: { label: 'Lunas', tone: 'success' },
	expired: { label: 'Kedaluwarsa', tone: 'danger' },
	refunded: { label: 'Dana Dikembalikan', tone: 'neutral' },

	// TicketStatus
	valid: { label: 'Valid', tone: 'success' },
	checked_in: { label: 'Sudah Check-In', tone: 'brand' },

	// PayoutStatus
	requested: { label: 'Diajukan', tone: 'warning' },
	approved: { label: 'Disetujui', tone: 'brand' },
	transferred: { label: 'Ditransfer', tone: 'success' },

	// LatePaymentStatus
	converted_to_ticket: { label: 'Dikonversi ke Tiket', tone: 'success' },
	refund_in_progress: { label: 'Proses Refund', tone: 'warning' }
};

export function getStatusMeta(status: string): StatusMeta {
	return STATUS_DICTIONARY[status] ?? { label: status, tone: 'neutral' };
}

const PAYMENT_METHOD_LABELS: Record<string, string> = {
	free: 'Tiket Gratis (Rp 0)',
	qris: 'QRIS',
	va_bca: 'Virtual Account BCA',
	va_bni: 'Virtual Account BNI',
	va_bri: 'Virtual Account BRI',
	va_mandiri: 'Virtual Account Mandiri',
	ewallet: 'E-Wallet'
};

export function getPaymentMethodLabel(method: string): string {
	return PAYMENT_METHOD_LABELS[method] ?? method;
}

/** Memformat sisa detik menjadi string MM:SS untuk countdown 15 menit invoice. */
export function formatCountdown(remainingSeconds: number): string {
	const safe = Math.max(0, Math.floor(remainingSeconds));
	const minutes = Math.floor(safe / 60);
	const seconds = safe % 60;
	return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

const PAYOUT_TERM_LABELS: Record<string, string> = {
	full: 'Penuh (100% — H+1)',
	term_1_80: 'Termin 1 (80% — H+1)',
	term_2_20: 'Termin 2 (20% — H+5)'
};

export function getPayoutTermLabel(term: string): string {
	return PAYOUT_TERM_LABELS[term] ?? term;
}

/** Mengonversi ISO-8601 UTC ke nilai input HTML datetime-local (YYYY-MM-DDTHH:mm) di zona lokal. */
export function toDateTimeLocalValue(isoUtc: string): string {
	const date = new Date(isoUtc);
	if (Number.isNaN(date.getTime())) return '';
	const pad = (n: number) => String(n).padStart(2, '0');
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Mengonversi nilai input datetime-local menjadi ISO-8601 UTC untuk dikirim ke FastAPI. */
export function fromDateTimeLocalToIso(localValue: string): string {
	const date = new Date(localValue);
	if (Number.isNaN(date.getTime())) return localValue;
	return date.toISOString();
}
