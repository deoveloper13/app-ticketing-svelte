import { ApiClientError } from '$lib/api/client';
import { serverApiPaginatedRequest } from '$lib/server/api';
import type { AdminLatePaymentItemResponse, PaginationMeta } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request, url }) => {
	const rawFilter = url.searchParams.get('status');
	const statusParam = rawFilter === null ? 'pending_review' : rawFilter === 'all' ? '' : rawFilter;
	const cookieHeader = request.headers.get('cookie');
	const emptyMeta: PaginationMeta = { page: 1, per_page: 20, total_items: 0, total_pages: 0 };

	try {
		const res = await serverApiPaginatedRequest<AdminLatePaymentItemResponse>(
			'/api/v1/admin/late-payments',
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
			activeFilter: rawFilter ?? 'pending_review',
			items: res.data,
			meta: res.meta,
			loadError: null as string | null
		};
	} catch (err) {
		return {
			activeFilter: rawFilter ?? 'pending_review',
			items: [] as AdminLatePaymentItemResponse[],
			meta: emptyMeta,
			loadError:
				err instanceof ApiClientError ? err.detail : 'Gagal memuat antrean pembayaran terlambat.'
		};
	}
};
