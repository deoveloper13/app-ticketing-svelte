import { s as serverApiPaginatedRequest } from '../../../chunks/api.js-BqU_Phbh.js';

const load = async ({ request }) => {
  const cookieHeader = request.headers.get("cookie");
  const [kycRes, eventsRes, lateRes, payoutRes, auditRes] = await Promise.allSettled([
    serverApiPaginatedRequest("/api/v1/admin/organizers", cookieHeader, {
      query: { kyc_status: "pending", page: 1, per_page: 1 }
    }),
    serverApiPaginatedRequest("/api/v1/admin/events", cookieHeader, {
      query: { status: "pending_review", page: 1, per_page: 1 }
    }),
    serverApiPaginatedRequest(
      "/api/v1/admin/late-payments",
      cookieHeader,
      { query: { status: "pending_review", page: 1, per_page: 1 } }
    ),
    serverApiPaginatedRequest("/api/v1/admin/payouts", cookieHeader, {
      query: { status: "requested", page: 1, per_page: 1 }
    }),
    serverApiPaginatedRequest("/api/v1/admin/audit-logs", cookieHeader, {
      query: { page: 1, per_page: 8 }
    })
  ]);
  return {
    pendingKycCount: kycRes.status === "fulfilled" ? kycRes.value.meta.total_items : 0,
    pendingEventCount: eventsRes.status === "fulfilled" ? eventsRes.value.meta.total_items : 0,
    pendingLatePaymentCount: lateRes.status === "fulfilled" ? lateRes.value.meta.total_items : 0,
    pendingPayoutCount: payoutRes.status === "fulfilled" ? payoutRes.value.meta.total_items : 0,
    recentAudits: auditRes.status === "fulfilled" ? auditRes.value.data : []
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-BEHEt4Wb.js.map
