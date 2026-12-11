import { s as serverApiPaginatedRequest, A as ApiClientError } from '../../../chunks/api.js-BqU_Phbh.js';

const load = async ({ request, url }) => {
  const tab = url.searchParams.get("tab") === "orders" ? "orders" : "tickets";
  const ticketStatus = url.searchParams.get("ticket_status")?.trim() ?? "";
  const orderStatus = url.searchParams.get("order_status")?.trim() ?? "";
  const cookieHeader = request.headers.get("cookie");
  const emptyMeta = { page: 1, per_page: 20, total_items: 0, total_pages: 0 };
  try {
    const [ticketsRes, ordersRes] = await Promise.all([
      serverApiPaginatedRequest("/api/v1/tickets", cookieHeader, {
        query: {
          status: ticketStatus || void 0,
          page: 1,
          per_page: 20
        }
      }),
      serverApiPaginatedRequest("/api/v1/orders", cookieHeader, {
        query: {
          payment_status: orderStatus || void 0,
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
      loadError: null
    };
  } catch (err) {
    const message = err instanceof ApiClientError ? err.detail : "Gagal memuat tiket dan riwayat pesanan Anda dari server.";
    return {
      tab,
      ticketStatus,
      orderStatus,
      tickets: [],
      ticketsMeta: emptyMeta,
      orders: [],
      ordersMeta: emptyMeta,
      loadError: message
    };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-vfmOCIRf.js.map
