import { ApiClientError } from '$lib/api/client';
import { serverApiPaginatedRequest } from '$lib/server/api';
import type { EoEventResponse, PaginationMeta } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, request, url }) => {
	const user = locals.user;
	const statusFilter = url.searchParams.get('status')?.trim() ?? '';
	const emptyMeta: PaginationMeta = { page: 1, per_page: 20, total_items: 0, total_pages: 0 };

	if (!user || user.role !== 'eo') {
		return {
			statusFilter,
			events: [] as EoEventResponse[],
			meta: emptyMeta,
			loadError: null as string | null
		};
	}

	const cookieHeader = request.headers.get('cookie');
	try {
		const res = await serverApiPaginatedRequest<EoEventResponse>('/api/v1/eo/events', cookieHeader, {
			query: {
				status: statusFilter || undefined,
				page: 1,
				per_page: 20
			}
		});

		return {
			statusFilter,
			events: res.data,
			meta: res.meta,
			loadError: null as string | null
		};
	} catch (err) {
		const message =
			err instanceof ApiClientError ? err.detail : 'Gagal memuat daftar event EO dari server.';
		return {
			statusFilter,
			events: [] as EoEventResponse[],
			meta: emptyMeta,
			loadError: message
		};
	}
};
