import { redirect } from '@sveltejs/kit';
import { ApiClientError } from '$lib/api/client';
import { serverApiPaginatedRequest } from '$lib/server/api';
import type { PaginationMeta, PayoutResponse } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, request, url }) => {
	if (!locals.user || locals.user.role !== 'eo') {
		throw redirect(303, '/eo');
	}

	const statusFilter = url.searchParams.get('status')?.trim() ?? '';
	const cookieHeader = request.headers.get('cookie');
	const emptyMeta: PaginationMeta = { page: 1, per_page: 20, total_items: 0, total_pages: 0 };

	try {
		const res = await serverApiPaginatedRequest<PayoutResponse>(
			'/api/v1/eo/payouts',
			cookieHeader,
			{
				query: {
					status: statusFilter || undefined,
					page: 1,
					per_page: 20
				}
			}
		);
		return {
			statusFilter,
			payouts: res.data,
			meta: res.meta,
			loadError: null as string | null
		};
	} catch (err) {
		const message =
			err instanceof ApiClientError ? err.detail : 'Gagal memuat riwayat pencairan dana EO.';
		return {
			statusFilter,
			payouts: [] as PayoutResponse[],
			meta: emptyMeta,
			loadError: message
		};
	}
};
