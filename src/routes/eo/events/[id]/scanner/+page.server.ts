import { error, redirect } from '@sveltejs/kit';
import { ApiClientError } from '$lib/api/client';
import { serverApiRequest } from '$lib/server/api';
import type { EoEventResponse, EventSalesSummaryResponse } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, request }) => {
	const user = locals.user;
	if (!user || (user.role !== 'eo' && user.role !== 'admin')) {
		throw redirect(303, '/eo');
	}

	const cookieHeader = request.headers.get('cookie');
	const eventId = encodeURIComponent(params.id);

	try {
		const summaryRes = await serverApiRequest<EventSalesSummaryResponse>(
			`/api/v1/eo/events/${eventId}/summary`,
			cookieHeader
		);

		let eventTitle = 'Event Check-In';
		if (user.role === 'eo') {
			try {
				const detailRes = await serverApiRequest<EoEventResponse>(
					`/api/v1/eo/events/${eventId}`,
					cookieHeader
				);
				eventTitle = detailRes.data.title;
			} catch {
				// Tetap lanjut memakai judul fallback jika detail EO gagal dimuat
			}
		}

		return {
			eventId: params.id,
			eventTitle,
			summary: summaryRes.data
		};
	} catch (err) {
		if (err instanceof ApiClientError && (err.status === 404 || err.status === 403)) {
			throw error(err.status, err.detail);
		}
		throw error(502, err instanceof ApiClientError ? err.detail : 'Gagal memuat data scanner.');
	}
};
