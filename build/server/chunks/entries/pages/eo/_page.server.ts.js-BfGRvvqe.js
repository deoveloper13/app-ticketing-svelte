import { s as serverApiPaginatedRequest, A as ApiClientError } from '../../../chunks/api.js-BqU_Phbh.js';

const load = async ({ locals, request, url }) => {
  const user = locals.user;
  const statusFilter = url.searchParams.get("status")?.trim() ?? "";
  const emptyMeta = { page: 1, per_page: 20, total_items: 0, total_pages: 0 };
  if (!user || user.role !== "eo") {
    return {
      statusFilter,
      events: [],
      meta: emptyMeta,
      loadError: null
    };
  }
  const cookieHeader = request.headers.get("cookie");
  try {
    const res = await serverApiPaginatedRequest("/api/v1/eo/events", cookieHeader, {
      query: {
        status: statusFilter || void 0,
        page: 1,
        per_page: 20
      }
    });
    return {
      statusFilter,
      events: res.data,
      meta: res.meta,
      loadError: null
    };
  } catch (err) {
    const message = err instanceof ApiClientError ? err.detail : "Gagal memuat daftar event EO dari server.";
    return {
      statusFilter,
      events: [],
      meta: emptyMeta,
      loadError: message
    };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-BfGRvvqe.js.map
