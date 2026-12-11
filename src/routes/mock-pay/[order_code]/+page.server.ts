import { error } from '@sveltejs/kit';
import { ApiClientError } from '$lib/api/client';
import { serverApiRequest } from '$lib/server/api';
import type { OrderDetailResponse } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, request }) => {
	const cookieHeader = request.headers.get('cookie');

	try {
		const res = await serverApiRequest<OrderDetailResponse>(
			`/api/v1/orders/${encodeURIComponent(params.order_code)}`,
			cookieHeader
		);
		return {
			order: res.data
		};
	} catch (err) {
		if (err instanceof ApiClientError && (err.status === 404 || err.status === 403)) {
			throw error(err.status, err.detail);
		}
		const message =
			err instanceof ApiClientError ? err.detail : 'Gagal memuat invoice untuk simulator Mock PG.';
		throw error(502, message);
	}
};
