import { N as redirect, C as error } from '../../../../../../chunks/utils.js-CMmVKxCC.js';
import { b as serverApiRequest, A as ApiClientError } from '../../../../../../chunks/api.js-BqU_Phbh.js';

const load = async ({ locals, params, request }) => {
  const user = locals.user;
  if (!user || user.role !== "eo" && user.role !== "admin") {
    throw redirect(303, "/eo");
  }
  const cookieHeader = request.headers.get("cookie");
  const eventId = encodeURIComponent(params.id);
  try {
    const summaryRes = await serverApiRequest(
      `/api/v1/eo/events/${eventId}/summary`,
      cookieHeader
    );
    let eventTitle = "Event Check-In";
    if (user.role === "eo") {
      try {
        const detailRes = await serverApiRequest(
          `/api/v1/eo/events/${eventId}`,
          cookieHeader
        );
        eventTitle = detailRes.data.title;
      } catch {
      }
    }
    return {
      eventId: params.id,
      eventTitle,
      summary: summaryRes.data
    };
  } catch (err) {
    if (err instanceof ApiClientError && (err.status === 404 || err.status === 403)) {
      throw error(err.status, err.detail);
    }
    throw error(502, err instanceof ApiClientError ? err.detail : "Gagal memuat data scanner.");
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-o4TQj6DO.js.map
