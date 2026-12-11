import { N as redirect } from '../../../../chunks/utils.js-CMmVKxCC.js';
import { s as serverApiPaginatedRequest, A as ApiClientError } from '../../../../chunks/api.js-BqU_Phbh.js';

const load = async ({ locals, request, url }) => {
  if (!locals.user || locals.user.role !== "eo") {
    throw redirect(303, "/eo");
  }
  const statusFilter = url.searchParams.get("status")?.trim() ?? "";
  const cookieHeader = request.headers.get("cookie");
  const emptyMeta = { page: 1, per_page: 20, total_items: 0, total_pages: 0 };
  try {
    const res = await serverApiPaginatedRequest(
      "/api/v1/eo/payouts",
      cookieHeader,
      {
        query: {
          status: statusFilter || void 0,
          page: 1,
          per_page: 20
        }
      }
    );
    return {
      statusFilter,
      payouts: res.data,
      meta: res.meta,
      loadError: null
    };
  } catch (err) {
    const message = err instanceof ApiClientError ? err.detail : "Gagal memuat riwayat pencairan dana EO.";
    return {
      statusFilter,
      payouts: [],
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
//# sourceMappingURL=_page.server.ts.js-CIRbT1IP.js.map
