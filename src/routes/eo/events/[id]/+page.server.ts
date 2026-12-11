import { error, redirect } from '@sveltejs/kit';
import { ApiClientError } from '$lib/api/client';
import { serverApiPaginatedRequest, serverApiRequest } from '$lib/server/api';
import type {
	AttendeeListItemResponse,
	EoEventResponse,
	EventSalesSummaryResponse,
	PaginationMeta,
	PayoutEligibilityResponse
} from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, request, url }) => {
	if (!locals.user || locals.user.role !== 'eo') {
		throw redirect(303, '/eo');
	}

	const tabParam = url.searchParams.get('tab');
	const tab =
		tabParam === 'monitoring' || tabParam === 'payout' ? tabParam : 'manage';
	const attendeeQ = url.searchParams.get('q')?.trim() ?? '';
	const attendeeTier = url.searchParams.get('tier_id')?.trim() ?? '';
	const attendeeStatus = url.searchParams.get('status')?.trim() ?? '';

	const cookieHeader = request.headers.get('cookie');
	const eventId = encodeURIComponent(params.id);

	let eventDetail: EoEventResponse;
	try {
		const res = await serverApiRequest<EoEventResponse>(
			`/api/v1/eo/events/${eventId}`,
			cookieHeader
		);
		eventDetail = res.data;
	} catch (err) {
		if (err instanceof ApiClientError && (err.status === 404 || err.status === 403)) {
			throw error(err.status, err.detail);
		}
		throw error(502, err instanceof ApiClientError ? err.detail : 'Gagal memuat detail event EO.');
	}

	const emptyMeta: PaginationMeta = { page: 1, per_page: 25, total_items: 0, total_pages: 0 };

	const [summaryRes, attendeesRes, payoutRes] = await Promise.allSettled([
		serverApiRequest<EventSalesSummaryResponse>(
			`/api/v1/eo/events/${eventId}/summary`,
			cookieHeader
		),
		serverApiPaginatedRequest<AttendeeListItemResponse>(
			`/api/v1/eo/events/${eventId}/attendees`,
			cookieHeader,
			{
				query: {
					q: attendeeQ || undefined,
					tier_id: attendeeTier || undefined,
					status: attendeeStatus || undefined,
					page: 1,
					per_page: 25
				}
			}
		),
		serverApiRequest<PayoutEligibilityResponse>(
			`/api/v1/eo/events/${eventId}/payout-eligibility`,
			cookieHeader
		)
	]);

	return {
		tab,
		event: eventDetail,
		summary: summaryRes.status === 'fulfilled' ? summaryRes.value.data : null,
		attendees: attendeesRes.status === 'fulfilled' ? attendeesRes.value.data : [],
		attendeesMeta: attendeesRes.status === 'fulfilled' ? attendeesRes.value.meta : emptyMeta,
		attendeeFilters: { q: attendeeQ, tier_id: attendeeTier, status: attendeeStatus },
		payoutEligibility: payoutRes.status === 'fulfilled' ? payoutRes.value.data : null
	};
};
