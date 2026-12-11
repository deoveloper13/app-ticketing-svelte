import { C as error } from '../../../../chunks/utils.js-CMmVKxCC.js';
import { b as serverApiRequest, A as ApiClientError } from '../../../../chunks/api.js-BqU_Phbh.js';

const load = async ({ params, request }) => {
  const cookieHeader = request.headers.get("cookie");
  try {
    const res = await serverApiRequest(
      `/api/v1/orders/${encodeURIComponent(params.order_code)}`,
      cookieHeader
    );
    return {
      order: res.data
    };
  } catch (err) {
    if (err instanceof ApiClientError && (err.status === 404 || err.status === 403)) {
      throw error(err.status, err.detail);
    }
    const message = err instanceof ApiClientError ? err.detail : "Gagal memuat invoice untuk simulator Mock PG.";
    throw error(502, message);
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-DEUm5Juh.js.map
