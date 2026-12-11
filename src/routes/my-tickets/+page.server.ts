import { ApiClientError } from '$lib/api/client';
import { serverApiPaginatedRequest } from '$lib/server/api';
import type { OrderResponse, PaginationMeta, TicketResponse } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request, url }) => {
	const tab = url.searchParams.get('tab') === 'orders' ? 'orders' : 'tickets';
	const ticketStatus = url.searchParams.get('ticket_status')?.trim() ?? '';
	const orderStatus = url.searchParams.get('order_status')?.trim() ?? '';

	const cookieHeader = request.headers.get('cookie');
	const emptyMeta: PaginationMeta = { page: 1, per_page: 20, total_items: 0, total_pages: 0 };

	try {
		const [ticketsRes, ordersRes] = await Promise.all([
			serverApiPaginatedRequest<TicketResponse>('/api/v1/tickets', cookieHeader, {
				query: {
					status: ticketStatus || undefined,
					page: 1,
					per_page: 20
				}
			}),
			serverApiPaginatedRequest<OrderResponse>('/api/v1/orders', cookieHeader, {
				query: {
					payment_status: orderStatus || undefined,
					page: 1,
					per_page: 20
				}
			})
		]);

		return {
			tab,
			ticketStatus,
			orderStatus,
			tickets: ticketsRes.data,
			ticketsMeta: ticketsRes.meta,
			orders: ordersRes.data,
			ordersMeta: ordersRes.meta,
			loadError: null as string | null
		};
	} catch (err) {
		const message =
			err instanceof ApiClientError
				? err.detail
				: 'Gagal memuat tiket dan riwayat pesanan Anda dari server.';

		return {
			tab,
			ticketStatus,
			orderStatus,
			tickets: [] as TicketResponse[],
			ticketsMeta: emptyMeta,
			orders: [] as OrderResponse[],
			ordersMeta: emptyMeta,
			loadError: message
		};
	}
};
