import { b as serverApiRequest, A as ApiClientError } from '../../../../chunks/api.js-BqU_Phbh.js';

const load = async ({ request }) => {
  const cookieHeader = request.headers.get("cookie");
  try {
    const res = await serverApiRequest(
      "/api/v1/admin/settings",
      cookieHeader
    );
    return {
      settings: res.data,
      loadError: null
    };
  } catch (err) {
    return {
      settings: [],
      loadError: err instanceof ApiClientError ? err.detail : "Gagal memuat pengaturan platform."
    };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-ByXrY8ep.js.map
