import { N as redirect, C as error } from '../../../../../chunks/utils.js-CMmVKxCC.js';
import { b as serverApiRequest, A as ApiClientError, s as serverApiPaginatedRequest } from '../../../../../chunks/api.js-BqU_Phbh.js';

const load = async ({ locals, params, request, url }) => {
  if (!locals.user || locals.user.role !== "eo") {
    throw redirect(303, "/eo");
  }
  const tabParam = url.searchParams.get("tab");
  const tab = tabParam === "monitoring" || tabParam === "payout" ? tabParam : "manage";
  const attendeeQ = url.searchParams.get("q")?.trim() ?? "";
  const attendeeTier = url.searchParams.get("tier_id")?.trim() ?? "";
  const attendeeStatus = url.searchParams.get("status")?.trim() ?? "";
  const cookieHeader = request.headers.get("cookie");
  const eventId = encodeURIComponent(params.id);
  let eventDetail;
  try {
    const res = await serverApiRequest(
      `/api/v1/eo/events/${eventId}`,
      cookieHeader
    );
    eventDetail = res.data;
  } catch (err) {
    if (err instanceof ApiClientError && (err.status === 404 || err.status === 403)) {
      throw error(err.status, err.detail);
    }
    throw error(502, err instanceof ApiClientError ? err.detail : "Gagal memuat detail event EO.");
  }
  const emptyMeta = { page: 1, per_page: 25, total_items: 0, total_pages: 0 };
  const [summaryRes, attendeesRes, payoutRes] = await Promise.allSettled([
    serverApiRequest(
      `/api/v1/eo/events/${eventId}/summary`,
      cookieHeader
    ),
    serverApiPaginatedRequest(
      `/api/v1/eo/events/${eventId}/attendees`,
      cookieHeader,
      {
        query: {
          q: attendeeQ || void 0,
          tier_id: attendeeTier || void 0,
          status: attendeeStatus || void 0,
          page: 1,
          per_page: 25
        }
      }
    ),
    serverApiRequest(
      `/api/v1/eo/events/${eventId}/payout-eligibility`,
      cookieHeader
    )
  ]);
  return {
    tab,
    event: eventDetail,
    summary: summaryRes.status === "fulfilled" ? summaryRes.value.data : null,
    attendees: attendeesRes.status === "fulfilled" ? attendeesRes.value.data : [],
    attendeesMeta: attendeesRes.status === "fulfilled" ? attendeesRes.value.meta : emptyMeta,
    attendeeFilters: { q: attendeeQ, tier_id: attendeeTier, status: attendeeStatus },
    payoutEligibility: payoutRes.status === "fulfilled" ? payoutRes.value.data : null
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-W2fDU254.js.map
