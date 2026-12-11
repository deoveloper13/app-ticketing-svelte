import { $ as head, a1 as escape_html, a2 as attr, a4 as stringify, X as derived } from '../../../../chunks/index.js-BtEjJNNH.js';
import '../../../../chunks/exports.js-CIIDrYLb.js';
import '../../../../chunks/utils2.js-ejsMtG81.js';
import '../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../chunks/root.js-1oRd7CGk.js';
import '../../../../chunks/state.svelte.js-T5SVog3r.js';
import { S as StatusBadge } from '../../../../chunks/StatusBadge.js-CYZfyLDY.js';
import { e as getPaymentMethodLabel, c as formatDateTime, b as formatRupiah } from '../../../../chunks/format.js-B09e5LlX.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const order = derived(() => data.order);
    let runningScenario = null;
    head("vku5y9", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Simulator Mock PG — ${escape_html(order().order_code)}</title>`);
      });
    });
    $$renderer2.push(`<div class="mx-auto max-w-2xl px-4 py-10 sm:px-6"><div class="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8"><div class="flex flex-wrap items-center justify-between gap-2"><span class="inline-flex items-center gap-2 rounded-full border border-warning/30 bg-warning-soft px-3 py-1 font-mono text-[11px] font-bold uppercase text-warning">DEV ONLY • MOCK PAYMENT GATEWAY</span> `);
    StatusBadge($$renderer2, { status: order().payment_status });
    $$renderer2.push(`<!----></div> <h1 class="mt-4 text-2xl font-extrabold text-ink">Simulasi Pembayaran Lokal</h1> <p class="mt-1 text-sm text-muted">Halaman ini menandatangani webhook HMAC-SHA256 asli menuju <code class="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-xs">POST /api/v1/webhooks/payment</code> untuk menguji alur pelunasan, idempotensi, dan anomali pembayaran terlambat.</p> <div class="mt-6 rounded-xl border border-border bg-canvas p-4 text-sm"><div class="flex items-center justify-between"><span class="text-muted">Kode Invoice</span> <span class="font-mono font-bold text-ink">${escape_html(order().order_code)}</span></div> <div class="mt-2 flex items-center justify-between"><span class="text-muted">Acara</span> <span class="font-semibold text-ink">${escape_html(order().event_title)}</span></div> <div class="mt-2 flex items-center justify-between"><span class="text-muted">Kanal Pembayaran</span> <span class="font-semibold text-ink">${escape_html(getPaymentMethodLabel(order().payment_method))}</span></div> <div class="mt-2 flex items-center justify-between"><span class="text-muted">Batas Bayar</span> <span class="font-medium text-ink">${escape_html(formatDateTime(order().expires_at))}</span></div> <div class="ticket-divider mt-4 flex items-center justify-between pt-4"><span class="font-bold text-ink">Total yang Harus Dibayar</span> <span class="font-mono text-xl font-extrabold tabular-nums text-brand">${escape_html(formatRupiah(order().total_amount))}</span></div></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <div class="mt-6 space-y-3"><button type="button"${attr("disabled", runningScenario !== null, true)} class="w-full cursor-pointer rounded-xl bg-success px-4 py-3 text-sm font-bold text-white transition hover:bg-success/90 disabled:cursor-not-allowed disabled:opacity-60">${escape_html("1. Simulasikan Bayar Sukses (Terbitkan E-Ticket)")}</button> <div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><button type="button"${attr("disabled", runningScenario !== null, true)} class="cursor-pointer rounded-xl border border-border bg-canvas px-4 py-2.5 text-xs font-bold text-ink transition hover:border-border-strong hover:bg-surface-subtle disabled:opacity-60">${escape_html("2. Uji Duplicate Webhook (Idempoten)")}</button> <button type="button"${attr("disabled", runningScenario !== null, true)} class="cursor-pointer rounded-xl border border-warning/40 bg-warning-soft px-4 py-2.5 text-xs font-bold text-warning transition hover:bg-warning-soft/70 disabled:opacity-60">${escape_html("3. Uji Late Payment (Antrean Admin)")}</button></div></div> <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs font-semibold"><a${attr("href", `/orders/${stringify(encodeURIComponent(order().order_code))}`)} class="text-muted hover:text-ink">← Kembali ke Detail Invoice</a> <a href="/my-tickets" class="text-brand hover:underline">Lihat E-Ticket Saya →</a></div></div></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-BfaDDMb9.js.map
