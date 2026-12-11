import { $ as head, a2 as attr, a0 as attr_class, a1 as escape_html, a3 as ensure_array_like, a4 as stringify } from '../../../chunks/index.js-BtEjJNNH.js';
import { Q as QrCode } from '../../../chunks/QrCode.js-BlIAUMcJ.js';
import { S as StateFeedback } from '../../../chunks/StateFeedback.js-C3uBtNgr.js';
import { S as StatusBadge } from '../../../chunks/StatusBadge.js-CYZfyLDY.js';
import { c as formatDateTime, e as getPaymentMethodLabel, b as formatRupiah } from '../../../chunks/format.js-B09e5LlX.js';
import '../../../chunks/utils.js-CMmVKxCC.js';
import '../../../chunks/utils2.js-ejsMtG81.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let copiedToken = null;
    const ticketFilters = [
      { value: "", label: "Semua" },
      { value: "valid", label: "Valid" },
      { value: "checked_in", label: "Sudah Check-In" },
      { value: "cancelled", label: "Dibatalkan" }
    ];
    const orderFilters = [
      { value: "", label: "Semua" },
      { value: "pending", label: "Menunggu Bayar" },
      { value: "paid", label: "Lunas" },
      { value: "expired", label: "Kedaluwarsa" },
      { value: "cancelled", label: "Dibatalkan" },
      { value: "refunded", label: "Refund" }
    ];
    function buildUrl(overrides) {
      const params = new URLSearchParams();
      const tab = overrides.tab ?? data.tab;
      const tStatus = overrides.ticket_status ?? data.ticketStatus;
      const oStatus = overrides.order_status ?? data.orderStatus;
      if (tab !== "tickets") params.set("tab", tab);
      if (tStatus) params.set("ticket_status", tStatus);
      if (oStatus) params.set("order_status", oStatus);
      const qs = params.toString();
      return qs ? `/my-tickets?${qs}` : "/my-tickets";
    }
    head("1tsgs37", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Tiket &amp; Pesanan Saya — LokaTiket</title>`);
      });
    });
    $$renderer2.push(`<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6"><div class="flex flex-wrap items-end justify-between gap-4"><div><h1 class="text-2xl font-extrabold text-ink sm:text-3xl">Tiket &amp; Pesanan Saya</h1> <p class="mt-1 text-sm text-muted">Akses QR Code e-ticket untuk check-in di lokasi serta pantau status seluruh invoice Anda.</p></div> <a href="/" class="rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink hover:bg-surface-subtle">+ Jelajah Event Lainnya</a></div> <div class="mt-6 flex items-center gap-2 border-b border-border"><a${attr("href", buildUrl({ tab: "tickets" }))}${attr_class(`border-b-2 px-4 py-2.5 text-sm font-bold transition ${data.tab === "tickets" ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink"}`)}>E-Ticket Saya (${escape_html(data.ticketsMeta.total_items)})</a> <a${attr("href", buildUrl({ tab: "orders" }))}${attr_class(`border-b-2 px-4 py-2.5 text-sm font-bold transition ${data.tab === "orders" ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink"}`)}>Riwayat Pesanan (${escape_html(data.ordersMeta.total_items)})</a></div> `);
    if (data.loadError) {
      $$renderer2.push(`<!--[0--><div class="mt-6">`);
      StateFeedback($$renderer2, {
        variant: "error",
        title: "Gagal memuat data akun Anda",
        description: data.loadError
      });
      $$renderer2.push(`<!----></div>`);
    } else if (data.tab === "tickets") {
      $$renderer2.push(`<!--[1--><div class="mt-5 flex flex-wrap items-center gap-2"><!--[-->`);
      const each_array = ensure_array_like(ticketFilters);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let f = each_array[$$index];
        $$renderer2.push(`<a${attr("href", buildUrl({ tab: "tickets", ticket_status: f.value }))}${attr_class(`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${data.ticketStatus === f.value ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"}`)}>${escape_html(f.label)}</a>`);
      }
      $$renderer2.push(`<!--]--></div> <div class="mt-6">`);
      if (data.tickets.length === 0) {
        $$renderer2.push("<!--[0-->");
        {
          let action = function($$renderer3) {
            $$renderer3.push(`<a href="/" class="inline-flex rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover">Cari Event Sekarang</a>`);
          };
          StateFeedback($$renderer2, {
            variant: "empty",
            title: "Belum ada e-ticket",
            description: data.ticketStatus ? "Tidak ada e-ticket dengan status yang dipilih." : "Tiket yang sudah lunas akan langsung muncul di sini lengkap dengan QR Code.",
            action
          });
        }
      } else {
        $$renderer2.push(`<!--[-1--><div class="grid grid-cols-1 gap-5 md:grid-cols-2"><!--[-->`);
        const each_array_1 = ensure_array_like(data.tickets);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let ticket = each_array_1[$$index_1];
          $$renderer2.push(`<article class="flex flex-col rounded-2xl border border-border bg-surface p-5"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><span class="text-xs font-bold uppercase tracking-wide text-brand">${escape_html(ticket.tier_name)}</span> <h2 class="mt-0.5 text-lg font-extrabold text-ink">${escape_html(ticket.event_title)}</h2> <p class="mt-0.5 text-xs text-muted">${escape_html(formatDateTime(ticket.start_time))} • ${escape_html(ticket.venue_name)}</p></div> `);
          StatusBadge($$renderer2, { status: ticket.status });
          $$renderer2.push(`<!----></div> <div class="mt-4 rounded-xl bg-canvas p-3 text-xs"><p class="font-semibold text-ink">${escape_html(ticket.attendee_name)}</p> <p class="text-muted">${escape_html(ticket.attendee_email)}</p> <p class="mt-1 font-mono text-[11px] text-muted">Invoice: <a${attr("href", `/orders/${stringify(encodeURIComponent(ticket.order_code))}`)} class="font-semibold text-ink hover:underline">${escape_html(ticket.order_code)}</a></p> `);
          if (ticket.checked_in_at) {
            $$renderer2.push(`<!--[0--><p class="mt-1 font-semibold text-brand">Check-in pada ${escape_html(formatDateTime(ticket.checked_in_at))}</p>`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div> <div class="ticket-divider mt-5 flex flex-col items-center pt-5">`);
          QrCode($$renderer2, {
            value: ticket.qr_token,
            size: 156,
            alt: `QR E-Ticket ${stringify(ticket.event_title)}`
          });
          $$renderer2.push(`<!----> <p class="mt-2.5 max-w-full truncate font-mono text-[11px] text-muted">${escape_html(ticket.qr_token)}</p> <div class="mt-3 flex flex-wrap items-center justify-center gap-2"><button type="button" class="cursor-pointer rounded-lg bg-ink px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-ink/90">Perbesar QR untuk Scan</button> <button type="button" class="cursor-pointer rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-subtle">${escape_html(copiedToken === ticket.qr_token ? "Disalin ✓" : "Salin Kode")}</button></div></div></article>`);
        }
        $$renderer2.push(`<!--]--></div>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push(`<!--[-1--><div class="mt-5 flex flex-wrap items-center gap-2"><!--[-->`);
      const each_array_2 = ensure_array_like(orderFilters);
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let f = each_array_2[$$index_2];
        $$renderer2.push(`<a${attr("href", buildUrl({ tab: "orders", order_status: f.value }))}${attr_class(`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${data.orderStatus === f.value ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"}`)}>${escape_html(f.label)}</a>`);
      }
      $$renderer2.push(`<!--]--></div> <div class="mt-6">`);
      if (data.orders.length === 0) {
        $$renderer2.push("<!--[0-->");
        StateFeedback($$renderer2, {
          variant: "empty",
          title: "Belum ada riwayat pesanan",
          description: "Pesanan yang Anda buat akan tercatat di sini beserta status pembayarannya."
        });
      } else {
        $$renderer2.push(`<!--[-1--><div class="space-y-3"><!--[-->`);
        const each_array_3 = ensure_array_like(data.orders);
        for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
          let ord = each_array_3[$$index_3];
          $$renderer2.push(`<article class="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"><div class="min-w-0"><div class="flex flex-wrap items-center gap-2"><span class="font-mono text-xs font-bold text-ink">${escape_html(ord.order_code)}</span> `);
          StatusBadge($$renderer2, { status: ord.payment_status });
          $$renderer2.push(`<!----></div> <h2 class="mt-1 text-base font-bold text-ink">${escape_html(ord.event_title)}</h2> <p class="mt-0.5 text-xs text-muted">${escape_html(getPaymentMethodLabel(ord.payment_method))} • Dibuat ${escape_html(formatDateTime(ord.created_at))}</p></div> <div class="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end"><p class="font-mono text-base font-extrabold tabular-nums text-ink">${escape_html(formatRupiah(ord.total_amount, { freeLabel: true }))}</p> <div class="flex items-center gap-2">`);
          if (ord.payment_status === "pending") {
            $$renderer2.push(`<!--[0--><a${attr("href", `/mock-pay/${stringify(encodeURIComponent(ord.order_code))}`)} class="rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-hover">Bayar</a>`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <a${attr("href", `/orders/${stringify(encodeURIComponent(ord.order_code))}`)} class="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-subtle">Detail Invoice</a></div></div></article>`);
        }
        $$renderer2.push(`<!--]--></div>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-DiE4L_Qk.js.map
