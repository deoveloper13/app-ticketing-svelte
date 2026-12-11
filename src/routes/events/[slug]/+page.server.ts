import { error } from '@sveltejs/kit';
import { ApiClientError } from '$lib/api/client';
import { serverApiRequest } from '$lib/server/api';
import type { PublicEventDetailResponse } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, request }) => {
	const cookieHeader = request.headers.get('cookie');

	try {
		const res = await serverApiRequest<PublicEventDetailResponse>(
			`/api/v1/events/${encodeURIComponent(params.slug)}`,
			cookieHeader
		);
		return {
			event: res.data
		};
	} catch (err) {
		if (err instanceof ApiClientError && err.status === 404) {
			throw error(404, 'Event tidak ditemukan atau belum tayang.');
		}
		const message =
			err instanceof ApiClientError
				? err.detail
				: 'Gagal memuat detail event dari server API.';
		throw error(502, message);
	}
};
