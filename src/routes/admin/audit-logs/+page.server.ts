import { ApiClientError } from '$lib/api/client';
import { serverApiPaginatedRequest } from '$lib/server/api';
import type { AuditLogResponse, PaginationMeta } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request, url }) => {
	const entityType = url.searchParams.get('entity_type')?.trim() ?? '';
	const action = url.searchParams.get('action')?.trim() ?? '';
	const pageParam = Number.parseInt(url.searchParams.get('page') ?? '1', 10);
	const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;

	const cookieHeader = request.headers.get('cookie');
	const emptyMeta: PaginationMeta = { page, per_page: 30, total_items: 0, total_pages: 0 };

	try {
		const res = await serverApiPaginatedRequest<AuditLogResponse>(
			'/api/v1/admin/audit-logs',
			cookieHeader,
			{
				query: {
					entity_type: entityType || undefined,
					action: action || undefined,
					page,
					per_page: 30
				}
			}
		);
		return {
			logs: res.data,
			meta: res.meta,
			filters: { entityType, action, page },
			loadError: null as string | null
		};
	} catch (err) {
		return {
			logs: [] as AuditLogResponse[],
			meta: emptyMeta,
			filters: { entityType, action, page },
			loadError: err instanceof ApiClientError ? err.detail : 'Gagal memuat jejak audit.'
		};
	}
};
