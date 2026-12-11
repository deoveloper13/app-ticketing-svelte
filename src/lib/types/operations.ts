/** Tipe Check-In, Monitoring EO, Payout, Late Payment, Settings & Audit Logs. */

import type {
	JsonObject,
	LatePaymentStatus,
	PayoutStatus,
	PayoutTerm,
	TicketStatus
} from './common';

export interface TierSalesSummary {
	tier_id: string;
	name: string;
	quota_total: number;
	quota_locked: number;
	quota_sold: number;
	checked_in: number;
}

export interface EventSalesSummaryResponse {
	event_id: string;
	gross_sales: number;
	platform_fee_eo_portion: number;
	estimated_net_revenue: number;
	total_quota: number;
	total_locked: number;
	total_sold: number;
	total_checked_in: number;
	check_in_rate_percent: number;
	tiers: TierSalesSummary[];
}

export interface AttendeeListItemResponse {
	ticket_id: string;
	order_code: string;
	tier_id: string;
	tier_name: string;
	attendee_name: string;
	attendee_email: string;
	status: TicketStatus;
	checked_in_at: string | null;
	created_at: string;
}

export interface CheckInRequest {
	event_id: string;
	qr_token: string;
}

export interface CheckInResponse {
	ticket_id: string;
	attendee_name: string;
	attendee_email: string;
	tier_name: string;
	checked_in_at: string;
}

export interface PayoutTermEligibility {
	payout_term: PayoutTerm;
	eligible_at: string;
	is_eligible_now: boolean;
	gross_amount: number;
	platform_fee_total: number;
	net_amount: number;
	existing_status: PayoutStatus | null;
}

export interface PayoutEligibilityResponse {
	event_id: string;
	event_title: string;
	event_end_time: string;
	is_new_organizer: boolean;
	event_gross_sales: number;
	event_platform_fee_eo_portion: number;
	event_net_revenue: number;
	terms: PayoutTermEligibility[];
}

export interface PayoutCreateRequest {
	event_id: string;
	payout_term: PayoutTerm;
}

export interface BankSnapshot {
	bank_name?: string;
	bank_account_number?: string;
	bank_account_holder?: string;
	[key: string]: string | number | boolean | null | undefined;
}

export interface PayoutResponse {
	id: string;
	organizer_id: string;
	event_id: string;
	event_title: string;
	payout_term: PayoutTerm;
	eligible_at: string;
	gross_amount: number;
	platform_fee_total: number;
	net_amount: number;
	bank_snapshot: BankSnapshot;
	status: PayoutStatus;
	rejection_reason: string | null;
	transfer_reference: string | null;
	processed_by: string | null;
	transferred_at: string | null;
	created_at: string;
	updated_at: string;
}

export interface AdminPayoutItemResponse extends PayoutResponse {
	organization_name: string;
}

export interface AdminPayoutProcessRequest {
	action: 'approve' | 'transfer' | 'reject';
	transfer_reference?: string | null;
	rejection_reason?: string | null;
}

export interface AdminLatePaymentItemResponse {
	id: string;
	order_id: string;
	order_code: string;
	event_id: string;
	event_title: string;
	buyer_email: string;
	payment_gateway_ref: string;
	paid_amount: number;
	pg_fee_deducted: number;
	refund_amount: number | null;
	status: LatePaymentStatus;
	resolution_note: string | null;
	resolved_by: string | null;
	resolved_at: string | null;
	created_at: string;
	updated_at: string;
}

export interface AdminLatePaymentResolveRequest {
	action: 'convert_to_ticket' | 'mark_refund_in_progress' | 'mark_refunded';
	resolution_note?: string | null;
}

export interface PlatformSettingResponse {
	key: string;
	value: JsonObject;
	updated_by: string | null;
	updated_at: string;
}

export interface PlatformSettingUpdateRequest {
	value: JsonObject;
}

export interface AuditLogResponse {
	id: string;
	actor_id: string | null;
	actor_role: string;
	action: string;
	entity_type: string;
	entity_id: string | null;
	before_data: JsonObject | null;
	after_data: JsonObject | null;
	ip_address: string | null;
	created_at: string;
}
