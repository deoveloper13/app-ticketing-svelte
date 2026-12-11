import { ApiClientError } from '$lib/api/client';
import { serverApiPaginatedRequest } from '$lib/server/api';
import type { AdminOrganizerItemResponse, PaginationMeta } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request, url }) => {
	const rawFilter = url.searchParams.get('kyc_status');
	const kycStatus = rawFilter === null ? 'pending' : rawFilter === 'all' ? '' : rawFilter;
	const cookieHeader = request.headers.get('cookie');
	const emptyMeta: PaginationMeta = { page: 1, per_page: 20, total_items: 0, total_pages: 0 };

	try {
		const res = await serverApiPaginatedRequest<AdminOrganizerItemResponse>(
			'/api/v1/admin/organizers',
			cookieHeader,
			{
				query: {
					kyc_status: kycStatus || undefined,
					page: 1,
					per_page: 20
				}
			}
		);
		return {
			activeFilter: rawFilter ?? 'pending',
			organizers: res.data,
			meta: res.meta,
			loadError: null as string | null
		};
	} catch (err) {
		return {
			activeFilter: rawFilter ?? 'pending',
			organizers: [] as AdminOrganizerItemResponse[],
			meta: emptyMeta,
			loadError: err instanceof ApiClientError ? err.detail : 'Gagal memuat daftar EO.'
		};
	}
};
