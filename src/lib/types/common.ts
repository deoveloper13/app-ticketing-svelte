/** Tipe umum, enum, dan envelope respons standar sesuai docs/context/API_CONTRACT.md. */

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
export type JsonObject = { [key: string]: JsonValue };

export type UserRole = 'buyer' | 'eo' | 'admin';

export type KycStatus = 'pending' | 'verified' | 'rejected';

export type EventStatus = 'draft' | 'pending_review' | 'published' | 'cancelled';

export type FeeModel = 'buyer_pays' | 'eo_absorbs';

export type PaymentMethod =
	| 'free'
	| 'qris'
	| 'va_bca'
	| 'va_bni'
	| 'va_bri'
	| 'va_mandiri'
	| 'ewallet';

export type PaymentStatus = 'pending' | 'paid' | 'expired' | 'cancelled' | 'refunded';

export type TicketStatus = 'valid' | 'checked_in' | 'cancelled';

export type PayoutTerm = 'full' | 'term_1_80' | 'term_2_20';

export type PayoutStatus = 'requested' | 'approved' | 'transferred' | 'rejected';

export type LatePaymentStatus =
	| 'pending_review'
	| 'converted_to_ticket'
	| 'refund_in_progress'
	| 'refunded';

export interface PaginationMeta {
	page: number;
	per_page: number;
	total_items: number;
	total_pages: number;
}

export interface ApiSuccessResponse<T> {
	status: 'success';
	message: string;
	data: T;
}

export interface ApiPaginatedResponse<T> {
	status: 'success';
	message: string;
	data: T[];
	meta: PaginationMeta;
}

export interface ApiErrorItem {
	field: string;
	message: string;
}

export interface ApiErrorResponse {
	detail: string;
	code: string;
	errors: ApiErrorItem[];
}

export interface ApiInfoData {
	name: string;
	version: string;
}

export interface HealthData {
	api: string;
	database: string;
	redis: string;
	pg_provider: string;
}
