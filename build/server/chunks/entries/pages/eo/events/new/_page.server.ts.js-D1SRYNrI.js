import { N as redirect } from '../../../../../chunks/utils.js-CMmVKxCC.js';

const load = async ({ locals }) => {
  const user = locals.user;
  if (!user || user.role !== "eo" || user.organizer_profile?.kyc_status !== "verified") {
    throw redirect(303, "/eo");
  }
  return {};
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

export { _page_server_ts as _ };
//# sourceMappingURL=_page.server.ts.js-D1SRYNrI.js.map
