import { s as serverApiPaginatedRequest, A as ApiClientError } from '../../../../chunks/api.js-BqU_Phbh.js';

const load = async ({ request, url }) => {
  const entityType = url.searchParams.get("entity_type")?.trim() ?? "";
  const action = url.searchParams.get("action")?.trim() ?? "";
  const pageParam = Number.parseInt(url.searchParams.get("page") ?? "1", 10);
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;
  const cookieHeader = request.headers.get("cookie");
  const emptyMeta = { page, per_page: 30, total_items: 0, total_pages: 0 };
  try {
    const res = await serverApiPaginatedRequest(
      "/api/v1/admin/audit-logs",
      cookieHeader,
      {
        query: {
          entity_type: entityType || void 0,
          action: action || void 0,
          page,
          per_page: 30
        }
      }
    );
    return {
      logs: res.data,
      meta: res.meta,
      filters: { entityType, action, page },
      loadError: null
    };
  } catch (err) {
    return {
      logs: [],
      meta: emptyMeta,
      filters: { entityType, action, page },
      loadError: err instanceof ApiClientError ? err.detail : "Gagal memuat jejak audit."
    };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-CS1R-ttB.js.map
