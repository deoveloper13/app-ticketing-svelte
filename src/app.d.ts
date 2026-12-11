import type { UserProfileResponse } from '$lib/types';

declare global {
	namespace App {
		interface Locals {
			user: UserProfileResponse | null;
		}
	}
}

export {};
