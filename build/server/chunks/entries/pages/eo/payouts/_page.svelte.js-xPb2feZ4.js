import { $ as head, a3 as ensure_array_like, a2 as attr, a0 as attr_class, a1 as escape_html, a4 as stringify } from '../../../../chunks/index.js-BtEjJNNH.js';
import { S as StateFeedback } from '../../../../chunks/StateFeedback.js-C3uBtNgr.js';
import { S as StatusBadge } from '../../../../chunks/StatusBadge.js-CYZfyLDY.js';
import { d as getPayoutTermLabel, c as formatDateTime, b as formatRupiah } from '../../../../chunks/format.js-B09e5LlX.js';
import '../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../chunks/utils2.js-ejsMtG81.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const filters = [
      { value: "", label: "Semua" },
      { value: "requested", label: "Diajukan" },
      { value: "approved", label: "Disetujui" },
      { value: "transferred", label: "Ditransfer" },
      { value: "rejected", label: "Ditolak" }
    ];
    head("k4sp2l", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Riwayat Payout EO — LokaTiket</title>`);
      });
    });
    $$renderer2.push(`<div class="space-y-5"><div class="flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-2"><!--[-->`);
    const each_array = ensure_array_like(filters);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let f = each_array[$$index];
      $$renderer2.push(`<a${attr("href", f.value ? `/eo/payouts?status=${f.value}` : "/eo/payouts")}${attr_class(`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${data.statusFilter === f.value ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"}`)}>${escape_html(f.label)}</a>`);
    }
    $$renderer2.push(`<!--]--></div> <p class="text-xs text-muted">Total ${escape_html(data.meta.total_items)} pengajuan payout</p></div> `);
    if (data.loadError) {
      $$renderer2.push("<!--[0-->");
      StateFeedback($$renderer2, {
        variant: "error",
        title: "Gagal memuat riwayat payout",
        description: data.loadError
      });
    } else if (data.payouts.length === 0) {
      $$renderer2.push("<!--[1-->");
      {
        let action = function($$renderer3) {
          $$renderer3.push(`<a href="/eo" class="inline-flex rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white hover:bg-ink/90">Lihat Event Saya</a>`);
        };
        StateFeedback($$renderer2, {
          variant: "empty",
          title: "Belum ada pengajuan pencairan dana",
          description: "Setelah acara selesai (H+1), buka menu Event Saya -> Pencairan Dana untuk mengajukan payout.",
          action
        });
      }
    } else {
      $$renderer2.push(`<!--[-1--><div class="space-y-4"><!--[-->`);
      const each_array_1 = ensure_array_like(data.payouts);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let payout = each_array_1[$$index_1];
        $$renderer2.push(`<article class="rounded-2xl border border-border bg-surface p-5"><div class="flex flex-wrap items-start justify-between gap-4"><div><div class="flex flex-wrap items-center gap-2">`);
        StatusBadge($$renderer2, { status: payout.status });
        $$renderer2.push(`<!----> <span class="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[11px] font-semibold text-ink">${escape_html(getPayoutTermLabel(payout.payout_term))}</span></div> <h2 class="mt-2 text-base font-extrabold text-ink">${escape_html(payout.event_title)}</h2> <p class="mt-0.5 text-xs text-muted">Diajukan ${escape_html(formatDateTime(payout.created_at))} • Rekening: <strong>${escape_html(payout.bank_snapshot.bank_name ?? "-")}</strong> <span class="font-mono">${escape_html(payout.bank_snapshot.bank_account_number ?? "")}</span> (${escape_html(payout.bank_snapshot.bank_account_holder ?? "-")})</p></div> <div class="text-right"><p class="text-xs text-muted">Nominal Ditransfer (Net)</p> <p class="font-mono text-xl font-extrabold tabular-nums text-success">${escape_html(formatRupiah(payout.net_amount))}</p> <p class="font-mono text-[11px] text-muted">Gross ${escape_html(formatRupiah(payout.gross_amount))} − Fee ${escape_html(formatRupiah(payout.platform_fee_total))}</p></div></div> `);
        if (payout.transfer_reference) {
          $$renderer2.push(`<!--[0--><div class="mt-3 rounded-xl border border-success/30 bg-success-soft px-3.5 py-2 text-xs text-success"><strong>Referensi Transfer:</strong> <span class="font-mono">${escape_html(payout.transfer_reference)}</span> `);
          if (payout.transferred_at) {
            $$renderer2.push(`<!--[0-->• Ditransfer pada ${escape_html(formatDateTime(payout.transferred_at))}`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (payout.rejection_reason) {
          $$renderer2.push(`<!--[0--><div class="mt-3 rounded-xl border border-danger/25 bg-danger-soft px-3.5 py-2 text-xs text-danger"><strong>Alasan Penolakan:</strong> ${escape_html(payout.rejection_reason)}</div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <div class="mt-3 flex justify-end"><a${attr("href", `/eo/events/${stringify(payout.event_id)}?tab=payout`)} class="text-xs font-semibold text-brand hover:underline">Lihat Kelayakan Payout Event →</a></div></article>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-xPb2feZ4.js.map
