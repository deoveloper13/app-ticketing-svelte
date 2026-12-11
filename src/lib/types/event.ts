/** Tipe Katalog Event Publik, Manajemen Event/Tier EO, & Moderasi Admin. */

import type { EventStatus, FeeModel } from './common';

export type EventCategory = 'music' | 'seminar' | 'workshop' | 'sports' | 'community' | 'other';

export interface PublicEventListItem {
	id: string;
	slug: string;
	title: string;
	category: string;
	city: string;
	venue_name: string;
	banner_url: string | null;
	start_time: string;
	end_time: string;
	min_price: number | null;
	organizer_name: string;
}

export interface PublicOrganizerBrief {
	id: string;
	organization_name: string;
}

export interface PublicTicketTierResponse {
	id: string;
	name: string;
	price: number;
	quota_total: number;
	quota_available: number;
	sales_start: string;
	sales_end: string;
	is_on_sale: boolean;
}

export interface PublicEventDetailResponse {
	id: string;
	slug: string;
	title: string;
	description: string;
	category: string;
	city: string;
	venue_name: string;
	banner_url: string | null;
	start_time: string;
	end_time: string;
	fee_model: FeeModel;
	organizer: PublicOrganizerBrief;
	ticket_tiers: PublicTicketTierResponse[];
}

export interface EventCreateRequest {
	title: string;
	description: string;
	category: EventCategory;
	city: string;
	venue_name: string;
	banner_url?: string | null;
	start_time: string;
	end_time: string;
	fee_model: FeeModel;
}

export interface EventUpdateRequest {
	title?: string | null;
	description?: string | null;
	category?: EventCategory | null;
	city?: string | null;
	venue_name?: string | null;
	banner_url?: string | null;
	start_time?: string | null;
	end_time?: string | null;
	fee_model?: FeeModel | null;
}

export interface TicketTierCreateRequest {
	name: string;
	price: number;
	quota_total: number;
	sales_start: string;
	sales_end: string;
}

export interface TicketTierUpdateRequest {
	name?: string | null;
	price?: number | null;
	quota_total?: number | null;
	sales_start?: string | null;
	sales_end?: string | null;
}

export interface EoTicketTierResponse {
	id: string;
	event_id: string;
	name: string;
	price: number;
	quota_total: number;
	quota_locked: number;
	quota_sold: number;
	quota_available: number;
	sales_start: string;
	sales_end: string;
	created_at: string;
	updated_at: string;
}

export interface EoEventResponse {
	id: string;
	organizer_id: string;
	title: string;
	slug: string;
	description: string;
	category: string;
	city: string;
	venue_name: string;
	banner_url: string | null;
	start_time: string;
	end_time: string;
	fee_model: FeeModel;
	platform_fee_rate_bps: number;
	platform_fee_min_per_ticket: number;
	status: EventStatus;
	moderation_note: string | null;
	approved_by: string | null;
	ticket_tiers: EoTicketTierResponse[];
	created_at: string;
	updated_at: string;
}

export interface AdminEventItemResponse extends EoEventResponse {
	organizer_name: string;
}

export interface AdminEventModerateRequest {
	action: 'approve' | 'request_revision' | 'cancel';
	moderation_note?: string | null;
}
