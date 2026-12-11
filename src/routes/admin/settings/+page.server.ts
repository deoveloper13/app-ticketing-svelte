import { ApiClientError } from '$lib/api/client';
import { serverApiRequest } from '$lib/server/api';
import type { PlatformSettingResponse } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request }) => {
	const cookieHeader = request.headers.get('cookie');

	try {
		const res = await serverApiRequest<PlatformSettingResponse[]>(
			'/api/v1/admin/settings',
			cookieHeader
		);
		return {
			settings: res.data,
			loadError: null as string | null
		};
	} catch (err) {
		return {
			settings: [] as PlatformSettingResponse[],
			loadError: err instanceof ApiClientError ? err.detail : 'Gagal memuat pengaturan platform.'
		};
	}
};
