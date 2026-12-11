import { redirect } from '@sveltejs/kit';
import { ApiClientError } from '$lib/api/client';
import { serverApiRequest } from '$lib/server/api';
import type { OrganizerProfileResponse } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, request }) => {
	if (!locals.user || locals.user.role !== 'eo') {
		throw redirect(303, '/eo');
	}

	const cookieHeader = request.headers.get('cookie');
	try {
		const res = await serverApiRequest<OrganizerProfileResponse>(
			'/api/v1/eo/profile',
			cookieHeader
		);
		return {
			profile: res.data,
			loadError: null as string | null
		};
	} catch (err) {
		const message =
			err instanceof ApiClientError ? err.detail : 'Gagal memuat profil EO dari server.';
		return {
			profile: null as OrganizerProfileResponse | null,
			loadError: message
		};
	}
};
