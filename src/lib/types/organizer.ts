/** Tipe Profil EO & Verifikasi KYC, sinkron dengan api/app/schemas/organizer.py. */

import type { KycStatus } from './common';

export interface OrganizerProfileCreateRequest {
	organization_name: string;
	bank_name: string;
	bank_account_number: string;
	bank_account_holder: string;
}

export interface OrganizerProfileUpdateRequest {
	organization_name?: string | null;
	bank_name?: string | null;
	bank_account_number?: string | null;
	bank_account_holder?: string | null;
}

export interface OrganizerProfileResponse {
	id: string;
	user_id: string;
	organization_name: string;
	kyc_status: KycStatus;
	kyc_note: string | null;
	bank_name: string;
	bank_account_number: string;
	bank_account_holder: string;
	completed_events_count: number;
	verified_by: string | null;
	created_at: string;
	updated_at: string;
}

export interface AdminOrganizerItemResponse extends OrganizerProfileResponse {
	user_name: string;
	user_email: string;
}

export interface AdminKycReviewRequest {
	action: 'approve' | 'reject';
	kyc_note?: string | null;
}
