import { N as redirect } from '../../../../chunks/utils.js-CMmVKxCC.js';
import { b as serverApiRequest, A as ApiClientError } from '../../../../chunks/api.js-BqU_Phbh.js';

const load = async ({ locals, request }) => {
  if (!locals.user || locals.user.role !== "eo") {
    throw redirect(303, "/eo");
  }
  const cookieHeader = request.headers.get("cookie");
  try {
    const res = await serverApiRequest(
      "/api/v1/eo/profile",
      cookieHeader
    );
    return {
      profile: res.data,
      loadError: null
    };
  } catch (err) {
    const message = err instanceof ApiClientError ? err.detail : "Gagal memuat profil EO dari server.";
    return {
      profile: null,
      loadError: message
    };
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-xcNHnfTq.js.map
