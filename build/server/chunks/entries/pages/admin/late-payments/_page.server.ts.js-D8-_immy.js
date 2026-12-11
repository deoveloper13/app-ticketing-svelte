import { s as serverApiPaginatedRequest, A as ApiClientError } from '../../../../chunks/api.js-BqU_Phbh.js';

const load = async ({ request, url }) => {
  const rawFilter = url.searchParams.get("status");
  const statusParam = rawFilter === null ? "pending_review" : rawFilter === "all" ? "" : rawFilter;
  const cookieHeader = request.headers.get("cookie");
  const emptyMeta = { page: 1, per_page: 20, total_items: 0, total_pages: 0 };
  try {
    const res = await serverApiPaginatedRequest(
      "/api/v1/admin/late-payments",
      cookieHeader,
      {
        query: {
          status: statusParam || void 0,
          page: 1,
          per_page: 20
        }
      }
    );
    return {
      activeFilter: rawFilter ?? "pending_review",
      items: res.data,
      meta: res.meta,
      loadError: null
    };
  } catch (err) {
    return {
      activeFilter: rawFilter ?? "pending_review",
      items: [],
      meta: emptyMeta,
      loadError: err instanceof ApiClientError ? err.detail : "Gagal memuat antrean pembayaran terlambat."
    };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-D8-_immy.js.map
