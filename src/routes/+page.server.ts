import { ApiClientError } from '$lib/api/client';
import { serverApiPaginatedRequest } from '$lib/server/api';
import type { PaginationMeta, PublicEventListItem } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request, url }) => {
	const q = url.searchParams.get('q')?.trim() ?? '';
	const category = url.searchParams.get('category')?.trim() ?? '';
	const city = url.searchParams.get('city')?.trim() ?? '';
	const pageParam = Number.parseInt(url.searchParams.get('page') ?? '1', 10);
	const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;

	const cookieHeader = request.headers.get('cookie');

	try {
		const res = await serverApiPaginatedRequest<PublicEventListItem>(
			'/api/v1/events',
			cookieHeader,
			{
				query: {
					q: q || undefined,
					category: category || undefined,
					city: city || undefined,
					page,
					per_page: 12
				}
			}
		);

		return {
			events: res.data,
			meta: res.meta,
			filters: { q, category, city, page },
			loadError: null as string | null
		};
	} catch (err) {
		const message =
			err instanceof ApiClientError
				? err.detail
				: 'Gagal memuat daftar event dari server API. Pastikan backend sedang berjalan.';

		const fallbackMeta: PaginationMeta = {
			page,
			per_page: 12,
			total_items: 0,
			total_pages: 0
		};

		return {
			events: [] as PublicEventListItem[],
			meta: fallbackMeta,
			filters: { q, category, city, page },
			loadError: message
		};
	}
};
