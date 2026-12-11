import { a1 as escape_html, a0 as attr_class, X as derived } from '../../../chunks/index.js-BtEjJNNH.js';
import { p as page } from '../../../chunks/index2.js-CYvdIV18.js';
import { S as StatusBadge } from '../../../chunks/StatusBadge.js-CYZfyLDY.js';
import '../../../chunks/utils.js-CMmVKxCC.js';
import '../../../chunks/utils2.js-ejsMtG81.js';
import '../../../chunks/state.svelte.js-T5SVog3r.js';
import '../../../chunks/exports.js-CIIDrYLb.js';
import '../../../chunks/root.js-1oRd7CGk.js';
import '../../../chunks/format.js-B09e5LlX.js';

function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data, children } = $$props;
    const user = derived(() => data.user);
    const currentPath = derived(() => page.url.pathname);
    const isScannerPage = derived(() => currentPath().endsWith("/scanner"));
    function isTabActive(href) {
      if (href === "/eo") {
        return currentPath() === "/eo" || currentPath().startsWith("/eo/events");
      }
      return currentPath().startsWith(href);
    }
    if (isScannerPage()) {
      $$renderer2.push("<!--[0-->");
      children($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push(`<!--[-1--><div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">`);
      if (user() && user().role === "eo") {
        $$renderer2.push(`<!--[0--><div class="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4"><div><div class="flex flex-wrap items-center gap-2.5"><h1 class="text-2xl font-extrabold text-ink">${escape_html(user().organizer_profile?.organization_name ?? "Dashboard EO")}</h1> `);
        if (user().organizer_profile) {
          $$renderer2.push("<!--[0-->");
          StatusBadge($$renderer2, { status: user().organizer_profile.kyc_status });
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div> <p class="mt-0.5 text-xs text-muted">Kelola event, kategori tiket, peserta, check-in pintu masuk, dan pencairan dana.</p></div> <nav class="flex flex-wrap items-center gap-1.5" aria-label="Navigasi EO"><a href="/eo"${attr_class(`rounded-xl px-3.5 py-2 text-xs font-bold transition ${isTabActive("/eo") ? "bg-ink text-white" : "border border-border bg-surface text-muted hover:text-ink"}`)}>Event Saya</a> <a href="/eo/profile"${attr_class(`rounded-xl px-3.5 py-2 text-xs font-bold transition ${isTabActive("/eo/profile") ? "bg-ink text-white" : "border border-border bg-surface text-muted hover:text-ink"}`)}>Profil &amp; Rekening KYC</a> <a href="/eo/payouts"${attr_class(`rounded-xl px-3.5 py-2 text-xs font-bold transition ${isTabActive("/eo/payouts") ? "bg-ink text-white" : "border border-border bg-surface text-muted hover:text-ink"}`)}>Riwayat Payout</a></nav></div> `);
        if (user().organizer_profile?.kyc_status === "pending") {
          $$renderer2.push(`<!--[0--><div class="mb-6 rounded-2xl border border-warning/30 bg-warning-soft px-4 py-3.5 text-sm text-ink"><strong class="text-warning">Verifikasi KYC Sedang Ditinjau:</strong> Profil dan data rekening Anda menunggu persetujuan Admin. Anda dapat mulai membuat event
					segera setelah status berubah menjadi <strong>Terverifikasi</strong>.</div>`);
        } else if (user().organizer_profile?.kyc_status === "rejected") {
          $$renderer2.push(`<!--[1--><div class="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-danger/30 bg-danger-soft px-4 py-3.5 text-sm text-danger"><div><strong>Pengajuan KYC Ditolak.</strong> Perbaiki data profil atau rekening Anda agar Admin
						dapat meninjau ulang.</div> <a href="/eo/profile" class="rounded-lg bg-danger px-3 py-1.5 text-xs font-bold text-white hover:bg-danger/90">Perbaiki Profil KYC</a></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      children($$renderer2);
      $$renderer2.push(`<!----></div>`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}

export { _layout as default };
//# sourceMappingURL=_layout.svelte.js-Dmtm9mHQ.js.map
