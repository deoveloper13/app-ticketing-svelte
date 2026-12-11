import { ApiClientError } from '$lib/api/client';
import { serverApiPaginatedRequest } from '$lib/server/api';
import type { AdminEventItemResponse, PaginationMeta } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request, url }) => {
	const rawFilter = url.searchParams.get('status');
	const eventStatus = rawFilter === null ? 'pending_review' : rawFilter === 'all' ? '' : rawFilter;
	const cookieHeader = request.headers.get('cookie');
	const emptyMeta: PaginationMeta = { page: 1, per_page: 20, total_items: 0, total_pages: 0 };

	try {
		const res = await serverApiPaginatedRequest<AdminEventItemResponse>(
			'/api/v1/admin/events',
			cookieHeader,
			{
				query: {
					status: eventStatus || undefined,
					page: 1,
					per_page: 20
				}
			}
		);
		return {
			activeFilter: rawFilter ?? 'pending_review',
			events: res.data,
			meta: res.meta,
			loadError: null as string | null
		};
	} catch (err) {
		return {
			activeFilter: rawFilter ?? 'pending_review',
			events: [] as AdminEventItemResponse[],
			meta: emptyMeta,
			loadError: err instanceof ApiClientError ? err.detail : 'Gagal memuat daftar moderasi event.'
		};
	}
};
