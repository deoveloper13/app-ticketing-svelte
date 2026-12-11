/** Tipe Checkout, Orders, E-Ticket, Webhook PG, & Mock PG Simulator. */

import type { FeeModel, PaymentMethod, PaymentStatus, TicketStatus } from './common';

export interface OrderPreviewItemRequest {
	ticket_tier_id: string;
	quantity: number;
}

export interface OrderPreviewRequest {
	event_id: string;
	payment_method?: PaymentMethod | null;
	items: OrderPreviewItemRequest[];
}

export interface PaymentMethodOption {
	code: PaymentMethod;
	label: string;
	estimated_pg_fee: number;
}

export interface OrderPreviewResponse {
	fee_model: FeeModel;
	subtotal_amount: number;
	platform_fee: number;
	pg_fee: number;
	total_amount: number;
	available_payment_methods: PaymentMethodOption[];
}

export interface AttendeeInput {
	name: string;
	email: string;
}

export interface OrderCreateItemRequest {
	ticket_tier_id: string;
	quantity: number;
	attendees: AttendeeInput[];
}

export interface OrderCreateRequest {
	event_id: string;
	payment_method: PaymentMethod;
	items: OrderCreateItemRequest[];
}

export interface OrderItemResponse {
	id: string;
	ticket_tier_id: string;
	tier_name: string;
	quantity: number;
	unit_price: number;
	attendees_snapshot: AttendeeInput[];
}

export interface TicketResponse {
	id: string;
	order_code: string;
	event_id: string;
	event_title: string;
	venue_name: string;
	start_time: string;
	tier_name: string;
	attendee_name: string;
	attendee_email: string;
	qr_token: string;
	status: TicketStatus;
	checked_in_at: string | null;
}

export interface OrderResponse {
	id: string;
	order_code: string;
	event_id: string;
	event_title: string;
	fee_model: FeeModel;
	subtotal_amount: number;
	platform_fee: number;
	pg_fee: number;
	total_amount: number;
	payment_method: PaymentMethod;
	payment_status: PaymentStatus;
	payment_gateway_ref: string | null;
	payment_url: string | null;
	expires_at: string;
	paid_at: string | null;
	created_at: string;
}

export interface OrderDetailResponse extends OrderResponse {
	items: OrderItemResponse[];
	tickets: TicketResponse[];
}

export interface WebhookOutcomeResponse {
	order_code: string;
	outcome: 'paid' | 'already_paid' | 'late_payment_recorded' | 'ignored';
}

export interface MockPgSimulateRequest {
	order_code: string;
	scenario: 'paid' | 'duplicate_paid' | 'late_payment';
}
