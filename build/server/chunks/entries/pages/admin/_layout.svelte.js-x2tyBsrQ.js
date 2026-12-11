import { a3 as ensure_array_like, a2 as attr, a0 as attr_class, a1 as escape_html, X as derived } from '../../../chunks/index.js-BtEjJNNH.js';
import { p as page } from '../../../chunks/index2.js-CYvdIV18.js';
import '../../../chunks/utils.js-CMmVKxCC.js';
import '../../../chunks/utils2.js-ejsMtG81.js';
import '../../../chunks/state.svelte.js-T5SVog3r.js';
import '../../../chunks/exports.js-CIIDrYLb.js';
import '../../../chunks/root.js-1oRd7CGk.js';

function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children } = $$props;
    const currentPath = derived(() => page.url.pathname);
    const navItems = [
      { href: "/admin", label: "Ringkasan", exact: true },
      { href: "/admin/organizers", label: "KYC EO", exact: false },
      { href: "/admin/events", label: "Moderasi Event", exact: false },
      {
        href: "/admin/late-payments",
        label: "Late Payments",
        exact: false
      },
      { href: "/admin/payouts", label: "Payout EO", exact: false },
      { href: "/admin/settings", label: "Pengaturan", exact: false },
      { href: "/admin/audit-logs", label: "Audit Logs", exact: false }
    ];
    function isActive(href, exact) {
      if (exact) return currentPath() === href;
      return currentPath().startsWith(href);
    }
    $$renderer2.push(`<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6"><div class="mb-6 border-b border-border pb-4"><div class="flex flex-wrap items-center justify-between gap-4"><div><span class="inline-flex rounded-full bg-brand-soft px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-brand">Admin Platform</span> <h1 class="mt-1.5 text-2xl font-extrabold text-ink">Pusat Kendali Operasional</h1> <p class="mt-0.5 text-xs text-muted">Seluruh keputusan sensitif Admin otomatis dicatat secara permanen ke tabel <code class="font-mono">audit_logs</code>.</p></div></div> <nav class="mt-4 flex flex-wrap items-center gap-1.5" aria-label="Navigasi Panel Admin"><!--[-->`);
    const each_array = ensure_array_like(navItems);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let item = each_array[$$index];
      $$renderer2.push(`<a${attr("href", item.href)}${attr_class(`rounded-xl px-3.5 py-2 text-xs font-bold transition ${isActive(item.href, item.exact) ? "bg-ink text-white" : "border border-border bg-surface text-muted hover:text-ink"}`)}>${escape_html(item.label)}</a>`);
    }
    $$renderer2.push(`<!--]--></nav></div> `);
    children($$renderer2);
    $$renderer2.push(`<!----></div>`);
  });
}

export { _layout as default };
//# sourceMappingURL=_layout.svelte.js-x2tyBsrQ.js.map
