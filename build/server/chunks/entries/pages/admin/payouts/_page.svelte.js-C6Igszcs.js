import { $ as head, a3 as ensure_array_like, a2 as attr, a4 as stringify, a0 as attr_class, a1 as escape_html } from '../../../../chunks/index.js-BtEjJNNH.js';
import '../../../../chunks/exports.js-CIIDrYLb.js';
import '../../../../chunks/utils2.js-ejsMtG81.js';
import '../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../chunks/root.js-1oRd7CGk.js';
import '../../../../chunks/state.svelte.js-T5SVog3r.js';
import { S as StateFeedback } from '../../../../chunks/StateFeedback.js-C3uBtNgr.js';
import { S as StatusBadge } from '../../../../chunks/StatusBadge.js-CYZfyLDY.js';
import { d as getPayoutTermLabel, c as formatDateTime, b as formatRupiah } from '../../../../chunks/format.js-B09e5LlX.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let transferRefs = {};
    let rejectReasons = {};
    let processingId = null;
    const filters = [
      { value: "requested", label: "Diajukan" },
      { value: "approved", label: "Disetujui" },
      { value: "transferred", label: "Ditransfer" },
      { value: "rejected", label: "Ditolak" },
      { value: "all", label: "Semua" }
    ];
    head("1yl6rlg", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Manajemen Payout EO — Panel Admin</title>`);
      });
    });
    $$renderer2.push(`<div class="space-y-5"><div class="flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-2"><!--[-->`);
    const each_array = ensure_array_like(filters);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let f = each_array[$$index];
      $$renderer2.push(`<a${attr("href", `/admin/payouts?status=${stringify(f.value)}`)}${attr_class(`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${data.activeFilter === f.value ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"}`)}>${escape_html(f.label)}</a>`);
    }
    $$renderer2.push(`<!--]--></div> <p class="text-xs text-muted">Total ${escape_html(data.meta.total_items)} payout</p></div> `);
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
        title: "Gagal memuat daftar payout",
        description: data.loadError
      });
    } else if (data.payouts.length === 0) {
      $$renderer2.push("<!--[1-->");
      StateFeedback($$renderer2, {
        variant: "empty",
        title: "Tidak ada pengajuan payout",
        description: "Antrean pencairan dana EO pada filter status ini sedang kosong."
      });
    } else {
      $$renderer2.push(`<!--[-1--><div class="space-y-4"><!--[-->`);
      const each_array_1 = ensure_array_like(data.payouts);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let payout = each_array_1[$$index_1];
        $$renderer2.push(`<article class="rounded-2xl border border-border bg-surface p-5"><div class="flex flex-wrap items-start justify-between gap-4"><div><div class="flex flex-wrap items-center gap-2">`);
        StatusBadge($$renderer2, { status: payout.status });
        $$renderer2.push(`<!----> <span class="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[11px] font-semibold text-ink">${escape_html(getPayoutTermLabel(payout.payout_term))}</span> <span class="text-xs font-bold text-brand">${escape_html(payout.organization_name)}</span></div> <h2 class="mt-2 text-base font-extrabold text-ink">${escape_html(payout.event_title)}</h2> <p class="mt-1 text-xs text-muted">Rekening tujuan (snapshot): <strong class="text-ink">${escape_html(payout.bank_snapshot.bank_name ?? "-")}</strong> <span class="font-mono font-bold text-ink">${escape_html(payout.bank_snapshot.bank_account_number ?? "-")}</span> a.n. <strong class="text-ink">${escape_html(payout.bank_snapshot.bank_account_holder ?? "-")}</strong></p> <p class="mt-0.5 text-[11px] text-muted">Diajukan ${escape_html(formatDateTime(payout.created_at))} • Layak sejak
								${escape_html(formatDateTime(payout.eligible_at))}</p></div> <div class="rounded-xl border border-border bg-canvas px-4 py-3 text-right text-xs"><p class="text-muted">Gross: <span class="font-mono">${escape_html(formatRupiah(payout.gross_amount))}</span></p> <p class="text-muted">Fee EO: <span class="font-mono">${escape_html(formatRupiah(payout.platform_fee_total))}</span></p> <p class="mt-1 border-t border-border pt-1 font-mono text-base font-extrabold text-success">${escape_html(formatRupiah(payout.net_amount))}</p></div></div> `);
        if (payout.transfer_reference) {
          $$renderer2.push(`<!--[0--><p class="mt-3 rounded-xl border border-success/30 bg-success-soft px-3.5 py-2 text-xs text-success"><strong>Referensi Transfer:</strong> <span class="font-mono">${escape_html(payout.transfer_reference)}</span> `);
          if (payout.transferred_at) {
            $$renderer2.push(`<!--[0-->• ${escape_html(formatDateTime(payout.transferred_at))}`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></p>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (payout.rejection_reason) {
          $$renderer2.push(`<!--[0--><p class="mt-3 rounded-xl border border-danger/25 bg-danger-soft px-3.5 py-2 text-xs text-danger"><strong>Alasan Penolakan:</strong> ${escape_html(payout.rejection_reason)}</p>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (payout.status === "requested" || payout.status === "approved") {
          $$renderer2.push(`<!--[0--><div class="mt-4 grid grid-cols-1 gap-3 border-t border-border pt-4 lg:grid-cols-2"><div class="space-y-2"><input${attr("id", `payout-transfer-ref-${stringify(payout.id)}`)} name="transfer_reference" type="text"${attr("aria-label", `Nomor referensi transfer untuk ${stringify(payout.event_title)}`)}${attr("value", transferRefs[payout.id] ?? "")} placeholder="Nomor referensi transfer (mis. TRF-BCA-20261221-001)" class="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 font-mono text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none"/> <div class="flex flex-wrap gap-2">`);
          if (payout.status === "requested") {
            $$renderer2.push(`<!--[0--><button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white hover:bg-ink/90 disabled:opacity-60">Setujui (Approve)</button>`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-xl bg-success px-4 py-2 text-xs font-bold text-white hover:bg-success/90 disabled:opacity-60">${escape_html(processingId === payout.id ? "Memproses..." : "Tandai Ditransfer")}</button></div></div> <div class="space-y-2"><input${attr("id", `payout-reject-reason-${stringify(payout.id)}`)} name="rejection_reason" type="text"${attr("aria-label", `Alasan penolakan payout untuk ${stringify(payout.event_title)}`)}${attr("value", rejectReasons[payout.id] ?? "")} placeholder="Alasan penolakan (wajib jika menolak payout)..." class="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none"/> <button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-xl border border-danger/30 bg-danger-soft px-4 py-2 text-xs font-bold text-danger hover:bg-danger/15 disabled:opacity-60">Tolak Payout</button></div></div>`);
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
//# sourceMappingURL=_page.svelte.js-C6Igszcs.js.map
