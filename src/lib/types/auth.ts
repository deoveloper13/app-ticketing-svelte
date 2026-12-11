/** Tipe Autentikasi & Sesi (/api/v1/auth/*), sinkron dengan api/app/schemas/auth.py. */

import type { KycStatus, UserRole } from './common';

export interface RegisterRequest {
	name: string;
	email: string;
	password: string;
}

export interface LoginRequest {
	email: string;
	password: string;
}

export interface OrganizerProfileBrief {
	id: string;
	organization_name: string;
	kyc_status: KycStatus;
	completed_events_count: number;
}

export interface UserProfileResponse {
	id: string;
	name: string;
	email: string;
	role: UserRole;
	organizer_profile: OrganizerProfileBrief | null;
}
