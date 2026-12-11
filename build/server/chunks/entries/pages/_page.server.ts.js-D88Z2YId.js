import { s as serverApiPaginatedRequest, A as ApiClientError } from '../../chunks/api.js-BqU_Phbh.js';

const load = async ({ request, url }) => {
  const q = url.searchParams.get("q")?.trim() ?? "";
  const category = url.searchParams.get("category")?.trim() ?? "";
  const city = url.searchParams.get("city")?.trim() ?? "";
  const pageParam = Number.parseInt(url.searchParams.get("page") ?? "1", 10);
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;
  const cookieHeader = request.headers.get("cookie");
  try {
    const res = await serverApiPaginatedRequest(
      "/api/v1/events",
      cookieHeader,
      {
        query: {
          q: q || void 0,
          category: category || void 0,
          city: city || void 0,
          page,
          per_page: 12
        }
      }
    );
    return {
      events: res.data,
      meta: res.meta,
      filters: { q, category, city, page },
      loadError: null
    };
  } catch (err) {
    const message = err instanceof ApiClientError ? err.detail : "Gagal memuat daftar event dari server API. Pastikan backend sedang berjalan.";
    const fallbackMeta = {
      page,
      per_page: 12,
      total_items: 0,
      total_pages: 0
    };
    return {
      events: [],
      meta: fallbackMeta,
      filters: { q, category, city, page },
      loadError: message
    };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-D88Z2YId.js.map
