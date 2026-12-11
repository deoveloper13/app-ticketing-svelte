import { $ as head, a3 as ensure_array_like, a2 as attr, a4 as stringify, a0 as attr_class, a1 as escape_html } from '../../../../chunks/index.js-BtEjJNNH.js';
import '../../../../chunks/exports.js-CIIDrYLb.js';
import '../../../../chunks/utils2.js-ejsMtG81.js';
import '../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../chunks/root.js-1oRd7CGk.js';
import '../../../../chunks/state.svelte.js-T5SVog3r.js';
import { S as StateFeedback } from '../../../../chunks/StateFeedback.js-C3uBtNgr.js';
import { S as StatusBadge } from '../../../../chunks/StatusBadge.js-CYZfyLDY.js';
import { c as formatDateTime, b as formatRupiah } from '../../../../chunks/format.js-B09e5LlX.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let notes = {};
    let processingId = null;
    const filters = [
      { value: "pending_review", label: "Menunggu Review" },
      { value: "refund_in_progress", label: "Proses Refund" },
      { value: "converted_to_ticket", label: "Dikonversi ke Tiket" },
      { value: "refunded", label: "Refund Selesai" },
      { value: "all", label: "Semua" }
    ];
    head("yvzk7r", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Antrean Late Payments — Panel Admin</title>`);
      });
    });
    $$renderer2.push(`<div class="space-y-5"><div class="flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-2"><!--[-->`);
    const each_array = ensure_array_like(filters);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let f = each_array[$$index];
      $$renderer2.push(`<a${attr("href", `/admin/late-payments?status=${stringify(f.value)}`)}${attr_class(`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${data.activeFilter === f.value ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"}`)}>${escape_html(f.label)}</a>`);
    }
    $$renderer2.push(`<!--]--></div> <p class="text-xs text-muted">Total ${escape_html(data.meta.total_items)} anomali</p></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (data.loadError) {
      $$renderer2.push("<!--[0-->");
      StateFeedback($$renderer2, {
        variant: "error",
        title: "Gagal memuat antrean late payment",
        description: data.loadError
      });
    } else if (data.items.length === 0) {
      $$renderer2.push("<!--[1-->");
      StateFeedback($$renderer2, {
        variant: "empty",
        title: "Tidak ada anomali pembayaran terlambat",
        description: "Pembayaran yang masuk setelah invoice expired/cancelled akan tercatat aman di antrean ini."
      });
    } else {
      $$renderer2.push(`<!--[-1--><div class="space-y-4"><!--[-->`);
      const each_array_1 = ensure_array_like(data.items);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let item = each_array_1[$$index_1];
        const estimatedRefund = item.refund_amount ?? Math.max(0, item.paid_amount - item.pg_fee_deducted);
        $$renderer2.push(`<article class="rounded-2xl border border-border bg-surface p-5"><div class="flex flex-wrap items-start justify-between gap-4"><div><div class="flex flex-wrap items-center gap-2">`);
        StatusBadge($$renderer2, { status: item.status });
        $$renderer2.push(`<!----> <span class="font-mono text-xs font-bold text-ink">${escape_html(item.order_code)}</span> <span class="text-xs text-muted">Tercatat ${escape_html(formatDateTime(item.created_at))}</span></div> <h2 class="mt-2 text-base font-extrabold text-ink">${escape_html(item.event_title)}</h2> <p class="text-xs text-muted">Pembeli: <strong class="text-ink">${escape_html(item.buyer_email)}</strong> • Ref PG: <span class="font-mono">${escape_html(item.payment_gateway_ref)}</span></p></div> <div class="rounded-xl border border-border bg-canvas px-4 py-3 text-right text-xs"><p class="text-muted">Dana Masuk: <strong class="font-mono text-ink">${escape_html(formatRupiah(item.paid_amount))}</strong></p> <p class="mt-0.5 text-muted">Potongan PG: <span class="font-mono">${escape_html(formatRupiah(item.pg_fee_deducted))}</span></p> <p class="mt-1 border-t border-border pt-1 font-bold text-ink">Estimasi Refund: <span class="font-mono text-brand">${escape_html(formatRupiah(estimatedRefund))}</span></p></div></div> `);
        if (item.resolution_note) {
          $$renderer2.push(`<!--[0--><p class="mt-3 rounded-xl bg-canvas px-3.5 py-2 text-xs text-muted"><strong class="text-ink">Catatan Resolusi:</strong> ${escape_html(item.resolution_note)} `);
          if (item.resolved_at) {
            $$renderer2.push(`<!--[0-->• ${escape_html(formatDateTime(item.resolved_at))}`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></p>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (item.status === "pending_review" || item.status === "refund_in_progress") {
          $$renderer2.push(`<!--[0--><div class="mt-4 space-y-2.5 border-t border-border pt-4"><input${attr("id", `late-payment-note-${stringify(item.id)}`)} name="resolution_note" type="text"${attr("aria-label", `Catatan resolusi untuk ${stringify(item.order_code)}`)}${attr("value", notes[item.id] ?? "")} placeholder="Catatan resolusi / nomor bukti transfer refund (wajib saat Tandai Refund Selesai)..." class="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none"/> <div class="flex flex-wrap items-center gap-2">`);
          if (item.status === "pending_review") {
            $$renderer2.push(`<!--[0--><button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-xl bg-success px-4 py-2 text-xs font-bold text-white hover:bg-success/90 disabled:opacity-60">${escape_html(processingId === item.id ? "Memproses..." : "Konversi Manual ke Tiket")}</button> <button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-xl border border-warning/40 bg-warning-soft px-4 py-2 text-xs font-bold text-warning hover:bg-warning-soft/70 disabled:opacity-60">Tandai Proses Refund</button>`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white hover:bg-ink/90 disabled:opacity-60">Tandai Refund Selesai</button></div></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></article>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-Cd4lLU9-.js.map
