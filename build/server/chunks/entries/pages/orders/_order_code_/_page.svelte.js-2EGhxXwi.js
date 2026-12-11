import { $ as head, a1 as escape_html, a0 as attr_class, a2 as attr, a3 as ensure_array_like, a4 as stringify, X as derived } from '../../../../chunks/index.js-BtEjJNNH.js';
import '../../../../chunks/exports.js-CIIDrYLb.js';
import '../../../../chunks/utils2.js-ejsMtG81.js';
import '../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../chunks/root.js-1oRd7CGk.js';
import '../../../../chunks/state.svelte.js-T5SVog3r.js';
import { Q as QrCode } from '../../../../chunks/QrCode.js-BlIAUMcJ.js';
import { S as StatusBadge } from '../../../../chunks/StatusBadge.js-CYZfyLDY.js';
import { c as formatDateTime, h as formatCountdown, b as formatRupiah, e as getPaymentMethodLabel } from '../../../../chunks/format.js-B09e5LlX.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const order = derived(() => data.order);
    let nowMs = Date.now();
    let copiedToken = null;
    const remainingSeconds = derived(() => {
      const expiresMs = new Date(order().expires_at).getTime();
      if (Number.isNaN(expiresMs)) return 0;
      return Math.max(0, Math.floor((expiresMs - nowMs) / 1e3));
    });
    const isTimerExpired = derived(() => order().payment_status === "pending" && remainingSeconds() <= 0);
    const resolvedPaymentHref = derived(() => {
      if (!order().payment_url) {
        return `/mock-pay/${encodeURIComponent(order().order_code)}`;
      }
      try {
        const parsed = new URL(order().payment_url);
        if (parsed.pathname.startsWith("/mock-pay/")) {
          return parsed.pathname;
        }
        return order().payment_url;
      } catch {
        return order().payment_url;
      }
    });
    head("i0v8f9", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Invoice ${escape_html(order().order_code)} — LokaTiket</title>`);
      });
    });
    $$renderer2.push(`<div class="mx-auto max-w-4xl px-4 py-8 sm:px-6"><nav class="mb-6 flex items-center gap-2 text-xs font-semibold text-muted" aria-label="Breadcrumb"><a href="/" class="hover:text-ink">Jelajah Event</a> <span aria-hidden="true">/</span> <a href="/my-tickets" class="hover:text-ink">Tiket &amp; Pesanan Saya</a> <span aria-hidden="true">/</span> <span class="font-mono text-ink">${escape_html(order().order_code)}</span></nav> `);
    if (order().payment_status === "pending") {
      $$renderer2.push(`<!--[0--><div${attr_class(`mb-6 rounded-2xl border p-5 ${isTimerExpired() ? "border-danger/30 bg-danger-soft" : remainingSeconds() <= 120 ? "border-danger/30 bg-danger-soft/70" : "border-warning/30 bg-warning-soft"}`)}><div class="flex flex-wrap items-center justify-between gap-4"><div><p class="text-xs font-bold uppercase tracking-wide text-ink">${escape_html(isTimerExpired() ? "Batas Waktu Pembayaran Berakhir" : "Kuota Tiket Terkunci — Selesaikan Pembayaran")}</p> <p class="mt-1 text-sm text-muted">`);
      if (isTimerExpired()) {
        $$renderer2.push(`<!--[0-->Waktu kunci 15 menit telah habis. Muat ulang halaman untuk memperbarui status pesanan.`);
      } else {
        $$renderer2.push(`<!--[-1-->Selesaikan pembayaran sebelum <strong>${escape_html(formatDateTime(order().expires_at))}</strong> agar
							kuota tidak dilepas otomatis oleh sistem.`);
      }
      $$renderer2.push(`<!--]--></p></div> <div class="text-right"><p class="text-[11px] font-semibold uppercase tracking-wide text-muted">Sisa Waktu</p> <p${attr_class(`font-mono text-3xl font-extrabold tabular-nums ${remainingSeconds() <= 120 ? "text-danger" : "text-ink"}`)}>${escape_html(formatCountdown(remainingSeconds()))}</p></div></div> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="mt-5 flex flex-wrap items-center gap-3">`);
      if (!isTimerExpired()) {
        $$renderer2.push(`<!--[0--><a${attr("href", resolvedPaymentHref())} class="inline-flex items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-hover">Bayar Sekarang (${escape_html(formatRupiah(order().total_amount))}) →</a>`);
      } else {
        $$renderer2.push(`<!--[-1--><button type="button" class="cursor-pointer rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink/90">Muat Ulang Status</button>`);
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push(`<!--[0--><button type="button" class="cursor-pointer rounded-xl border border-border-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-danger hover:text-danger">Batalkan / Ganti Metode Bayar</button>`);
      }
      $$renderer2.push(`<!--]--></div></div>`);
    } else if (order().payment_status === "paid") {
      $$renderer2.push(`<!--[1--><div class="mb-6 rounded-2xl border border-success/30 bg-success-soft p-5"><div class="flex flex-wrap items-center justify-between gap-3"><div><p class="text-sm font-bold text-success">Pembayaran Lunas — E-Ticket Anda Siap!</p> <p class="mt-0.5 text-xs text-muted">Dibayar pada ${escape_html(order().paid_at ? formatDateTime(order().paid_at) : "-")}. Tunjukkan QR Code di
						bawah ini saat check-in di pintu masuk.</p></div> <a href="/my-tickets" class="rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-white hover:bg-ink/90">Buka Semua Tiket Saya</a></div></div>`);
    } else if (order().payment_status === "cancelled" || order().payment_status === "expired") {
      $$renderer2.push(`<!--[2--><div class="mb-6 rounded-2xl border border-border bg-surface p-5"><div class="flex flex-wrap items-center justify-between gap-3"><div><p class="text-sm font-bold text-ink">${escape_html(order().payment_status === "cancelled" ? "Pesanan telah dibatalkan" : "Pesanan telah kedaluwarsa")}</p> <p class="mt-0.5 text-xs text-muted">Kuota tiket telah dikembalikan. Anda dapat membuat pesanan baru dengan metode pembayaran
						pilihan Anda.</p></div> <a href="/" class="rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand-hover">Kembali ke Katalog</a></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <section class="rounded-2xl border border-border bg-surface p-6"><div class="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5"><div><p class="font-mono text-xs font-semibold text-muted">KODE INVOICE</p> <h1 class="mt-1 font-mono text-xl font-extrabold text-ink sm:text-2xl">${escape_html(order().order_code)}</h1> <p class="mt-1 text-sm font-semibold text-ink">${escape_html(order().event_title)}</p></div> `);
    StatusBadge($$renderer2, { status: order().payment_status });
    $$renderer2.push(`<!----></div> <div class="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3"><div><p class="text-xs font-semibold text-muted">Metode Pembayaran</p> <p class="mt-0.5 font-semibold text-ink">${escape_html(getPaymentMethodLabel(order().payment_method))}</p></div> <div><p class="text-xs font-semibold text-muted">Waktu Pemesanan</p> <p class="mt-0.5 font-semibold text-ink">${escape_html(formatDateTime(order().created_at))}</p></div> <div><p class="text-xs font-semibold text-muted">Referensi Gateway</p> <p class="mt-0.5 font-mono text-xs font-semibold text-ink">${escape_html(order().payment_gateway_ref ?? "-")}</p></div></div> <div class="mt-6 border-t border-border pt-5"><h2 class="text-sm font-bold uppercase tracking-wide text-muted">Rincian Kategori Tiket</h2> <div class="mt-3 space-y-3"><!--[-->`);
    const each_array = ensure_array_like(order().items);
    for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
      let item = each_array[$$index_1];
      $$renderer2.push(`<div class="rounded-xl border border-border bg-canvas p-4"><div class="flex flex-wrap items-center justify-between gap-2"><p class="font-bold text-ink">${escape_html(item.tier_name)} <span class="text-muted">× ${escape_html(item.quantity)}</span></p> <p class="font-mono text-sm font-bold tabular-nums text-ink">${escape_html(formatRupiah(item.unit_price * item.quantity, { freeLabel: true }))}</p></div> <div class="mt-2 flex flex-wrap gap-2"><!--[-->`);
      const each_array_1 = ensure_array_like(item.attendees_snapshot);
      for (let i = 0, $$length2 = each_array_1.length; i < $$length2; i++) {
        let att = each_array_1[i];
        $$renderer2.push(`<span class="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs text-muted"><strong class="text-ink">${escape_html(att.name)}</strong> (${escape_html(att.email)})</span>`);
      }
      $$renderer2.push(`<!--]--></div></div>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="ticket-divider mt-6 space-y-2 pt-5 text-sm"><div class="flex items-center justify-between text-muted"><span>Subtotal Tiket</span> <span class="font-mono tabular-nums text-ink">${escape_html(formatRupiah(order().subtotal_amount))}</span></div> <div class="flex items-center justify-between text-muted"><span>Biaya Layanan Platform `);
    if (order().fee_model === "eo_absorbs" && order().subtotal_amount > 0) {
      $$renderer2.push(`<!--[0--><span class="text-xs">(Ditanggung Penyelenggara)</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></span> <span class="font-mono tabular-nums text-ink">${escape_html(order().fee_model === "eo_absorbs" ? "Rp 0" : formatRupiah(order().platform_fee))}</span></div> <div class="flex items-center justify-between text-muted"><span>Biaya Pembayaran (PG)</span> <span class="font-mono tabular-nums text-ink">${escape_html(formatRupiah(order().pg_fee))}</span></div> <div class="flex items-center justify-between border-t border-border pt-3 text-base font-extrabold text-ink"><span>Total Tagihan</span> <span class="font-mono text-lg tabular-nums text-brand">${escape_html(formatRupiah(order().total_amount, { freeLabel: true }))}</span></div></div></section> `);
    if (order().tickets.length > 0) {
      $$renderer2.push(`<!--[0--><section class="mt-8"><h2 class="text-xl font-extrabold text-ink">E-Ticket Terbit (${escape_html(order().tickets.length)})</h2> <p class="mt-1 text-sm text-muted">Simpan QR Code di bawah ini atau akses kapan saja di menu <strong>Tiket Saya</strong>.</p> <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2"><!--[-->`);
      const each_array_2 = ensure_array_like(order().tickets);
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let ticket = each_array_2[$$index_2];
        $$renderer2.push(`<article class="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5"><div><div class="flex items-start justify-between gap-2"><div><span class="text-xs font-bold uppercase tracking-wide text-brand">${escape_html(ticket.tier_name)}</span> <h3 class="mt-0.5 text-base font-bold text-ink">${escape_html(ticket.attendee_name)}</h3> <p class="text-xs text-muted">${escape_html(ticket.attendee_email)}</p></div> `);
        StatusBadge($$renderer2, { status: ticket.status });
        $$renderer2.push(`<!----></div> <div class="ticket-divider mt-4 flex flex-col items-center pt-5">`);
        QrCode($$renderer2, {
          value: ticket.qr_token,
          size: 170,
          alt: `QR Tiket ${stringify(ticket.attendee_name)}`
        });
        $$renderer2.push(`<!----> <p class="mt-3 font-mono text-[11px] break-all text-muted">${escape_html(ticket.qr_token)}</p> <button type="button" class="mt-2 cursor-pointer rounded-lg border border-border px-3 py-1 text-xs font-semibold text-ink hover:bg-surface-subtle">${escape_html(copiedToken === ticket.qr_token ? "Kode Disalin ✓" : "Salin Kode Manual")}</button></div></div></article>`);
      }
      $$renderer2.push(`<!--]--></div></section>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-2EGhxXwi.js.map
