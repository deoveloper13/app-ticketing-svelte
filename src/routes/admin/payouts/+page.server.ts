import { ApiClientError } from '$lib/api/client';
import { serverApiPaginatedRequest } from '$lib/server/api';
import type { AdminPayoutItemResponse, PaginationMeta } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request, url }) => {
	const rawFilter = url.searchParams.get('status');
	const statusParam = rawFilter === null ? 'requested' : rawFilter === 'all' ? '' : rawFilter;
	const cookieHeader = request.headers.get('cookie');
	const emptyMeta: PaginationMeta = { page: 1, per_page: 20, total_items: 0, total_pages: 0 };

	try {
		const res = await serverApiPaginatedRequest<AdminPayoutItemResponse>(
			'/api/v1/admin/payouts',
			cookieHeader,
			{
				query: {
					status: statusParam || undefined,
					page: 1,
					per_page: 20
				}
			}
		);
		return {
			activeFilter: rawFilter ?? 'requested',
			payouts: res.data,
			meta: res.meta,
			loadError: null as string | null
		};
	} catch (err) {
		return {
			activeFilter: rawFilter ?? 'requested',
			payouts: [] as AdminPayoutItemResponse[],
			meta: emptyMeta,
			loadError: err instanceof ApiClientError ? err.detail : 'Gagal memuat daftar payout EO.'
		};
	}
};
