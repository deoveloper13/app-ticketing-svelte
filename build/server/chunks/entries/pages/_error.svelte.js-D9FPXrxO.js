import { $ as head, a1 as escape_html } from '../../chunks/index.js-BtEjJNNH.js';
import { p as page } from '../../chunks/index2.js-CYvdIV18.js';
import '../../chunks/utils.js-CMmVKxCC.js';
import '../../chunks/utils2.js-ejsMtG81.js';
import '../../chunks/state.svelte.js-T5SVog3r.js';
import '../../chunks/exports.js-CIIDrYLb.js';
import '../../chunks/root.js-1oRd7CGk.js';

function _error($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    head("1j96wlh", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(page.status)} — LokaTiket</title>`);
      });
    });
    $$renderer2.push(`<section class="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center"><span class="font-mono text-sm font-semibold text-brand">ERROR ${escape_html(page.status)}</span> <h1 class="mt-2 text-3xl font-extrabold text-ink">${escape_html(page.status === 404 ? "Halaman tidak ditemukan" : "Terjadi kendala pada halaman ini")}</h1> <p class="mt-2 text-sm text-muted">${escape_html(page.error?.message ?? "Silakan kembali ke halaman utama atau coba muat ulang.")}</p> <a href="/" class="mt-6 inline-flex rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink/90">Kembali ke Katalog Event</a></section>`);
  });
}

export { _error as default };
//# sourceMappingURL=_error.svelte.js-D9FPXrxO.js.map
