import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const user = locals.user;
	if (!user || user.role !== 'eo' || user.organizer_profile?.kyc_status !== 'verified') {
		throw redirect(303, '/eo');
	}
	return {};
};
