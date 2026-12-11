import { $ as head, a3 as ensure_array_like, a2 as attr, a4 as stringify, a0 as attr_class, a1 as escape_html } from '../../../../chunks/index.js-BtEjJNNH.js';
import '../../../../chunks/exports.js-CIIDrYLb.js';
import '../../../../chunks/utils2.js-ejsMtG81.js';
import '../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../chunks/root.js-1oRd7CGk.js';
import '../../../../chunks/state.svelte.js-T5SVog3r.js';
import { S as StateFeedback } from '../../../../chunks/StateFeedback.js-C3uBtNgr.js';
import { S as StatusBadge } from '../../../../chunks/StatusBadge.js-CYZfyLDY.js';
import { a as getCategoryLabel, c as formatDateTime, b as formatRupiah } from '../../../../chunks/format.js-B09e5LlX.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let notes = {};
    let confirmCancelId = null;
    let processingId = null;
    const filters = [
      { value: "pending_review", label: "Menunggu Review" },
      { value: "published", label: "Tayang" },
      { value: "draft", label: "Draf" },
      { value: "cancelled", label: "Dibatalkan" },
      { value: "all", label: "Semua" }
    ];
    head("15oiike", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Moderasi Event — Panel Admin</title>`);
      });
    });
    $$renderer2.push(`<div class="space-y-5"><div class="flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-2"><!--[-->`);
    const each_array = ensure_array_like(filters);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let f = each_array[$$index];
      $$renderer2.push(`<a${attr("href", `/admin/events?status=${stringify(f.value)}`)}${attr_class(`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${data.activeFilter === f.value ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"}`)}>${escape_html(f.label)}</a>`);
    }
    $$renderer2.push(`<!--]--></div> <p class="text-xs text-muted">Total ${escape_html(data.meta.total_items)} event</p></div> `);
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
        title: "Gagal memuat daftar event",
        description: data.loadError
      });
    } else if (data.events.length === 0) {
      $$renderer2.push("<!--[1-->");
      StateFeedback($$renderer2, {
        variant: "empty",
        title: "Tidak ada event pada filter ini",
        description: "Antrean moderasi event saat ini kosong."
      });
    } else {
      $$renderer2.push(`<!--[-1--><div class="space-y-4"><!--[-->`);
      const each_array_1 = ensure_array_like(data.events);
      for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
        let ev = each_array_1[$$index_2];
        $$renderer2.push(`<article class="rounded-2xl border border-border bg-surface p-5"><div class="flex flex-wrap items-start justify-between gap-4"><div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-2">`);
        StatusBadge($$renderer2, { status: ev.status });
        $$renderer2.push(`<!----> <span class="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[11px] font-semibold text-muted">${escape_html(getCategoryLabel(ev.category))}</span> <span class="text-xs font-semibold text-ink">${escape_html(ev.organizer_name)}</span></div> <h2 class="mt-2 text-lg font-extrabold text-ink">${escape_html(ev.title)}</h2> <p class="mt-0.5 text-xs text-muted">${escape_html(formatDateTime(ev.start_time))} • ${escape_html(ev.venue_name)}, ${escape_html(ev.city)}</p> <p class="mt-1 text-xs text-muted">Komisi: <strong>${escape_html(ev.fee_model)}</strong> (${escape_html(ev.platform_fee_rate_bps / 100)}%, min
								${escape_html(formatRupiah(ev.platform_fee_min_per_ticket))}/tiket)</p></div> `);
        if (ev.status === "published") {
          $$renderer2.push(`<!--[0--><div class="flex items-center gap-2"><a${attr("href", `/eo/events/${stringify(ev.id)}/scanner`)} class="rounded-lg border border-border bg-canvas px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-subtle">Bantu QR Scanner</a> <a${attr("href", `/events/${stringify(ev.slug)}`)} class="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink">Publik ↗</a></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div> `);
        if (ev.ticket_tiers.length > 0) {
          $$renderer2.push(`<!--[0--><div class="mt-3 flex flex-wrap gap-2"><!--[-->`);
          const each_array_2 = ensure_array_like(ev.ticket_tiers);
          for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
            let tier = each_array_2[$$index_1];
            $$renderer2.push(`<span class="rounded-lg border border-border bg-canvas px-2.5 py-1 text-xs"><strong class="text-ink">${escape_html(tier.name)}</strong>: <span class="font-mono text-brand">${escape_html(formatRupiah(tier.price, { freeLabel: true }))}</span> <span class="text-muted">(${escape_html(tier.quota_sold)}/${escape_html(tier.quota_total)})</span></span>`);
          }
          $$renderer2.push(`<!--]--></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (ev.moderation_note) {
          $$renderer2.push(`<!--[0--><p class="mt-3 rounded-xl bg-canvas px-3.5 py-2 text-xs text-muted"><strong class="text-ink">Catatan sebelumnya:</strong> ${escape_html(ev.moderation_note)}</p>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (ev.status !== "cancelled") {
          $$renderer2.push(`<!--[0--><div class="mt-4 space-y-2.5 border-t border-border pt-4"><input${attr("id", `moderation-note-${stringify(ev.id)}`)} name="moderation_note" type="text"${attr("aria-label", `Catatan moderasi untuk ${stringify(ev.title)}`)}${attr("value", notes[ev.id] ?? "")} placeholder="Catatan moderasi (wajib diisi untuk revisi atau pembatalan)..." class="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none"/> <div class="flex flex-wrap items-center gap-2">`);
          if (ev.status === "pending_review") {
            $$renderer2.push(`<!--[0--><button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-xl bg-success px-4 py-2 text-xs font-bold text-white hover:bg-success/90 disabled:opacity-60">${escape_html(processingId === ev.id ? "Memproses..." : "Setujui Tayang")}</button> <button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-xl border border-warning/40 bg-warning-soft px-4 py-2 text-xs font-bold text-warning hover:bg-warning-soft/70 disabled:opacity-60">Minta Revisi (Kembali ke Draf)</button>`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> `);
          if (confirmCancelId === ev.id) {
            $$renderer2.push(`<!--[0--><div class="flex flex-wrap items-center gap-2 rounded-xl border border-danger/30 bg-danger-soft px-3 py-1.5"><span class="text-xs font-bold text-danger">Batalkan event, bekukan payout aktif &amp; batalkan semua tiket valid?</span> <button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-lg bg-danger px-3 py-1 text-xs font-bold text-white">Ya, Batalkan Event</button> <button type="button" class="cursor-pointer rounded-lg bg-surface px-2.5 py-1 text-xs font-semibold text-muted">Batal</button></div>`);
          } else {
            $$renderer2.push(`<!--[-1--><button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-xl border border-danger/30 bg-surface px-4 py-2 text-xs font-bold text-danger hover:bg-danger-soft disabled:opacity-60">Batalkan Event (Batch Refund)</button>`);
          }
          $$renderer2.push(`<!--]--></div></div>`);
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
//# sourceMappingURL=_page.svelte.js-DiM9P1S4.js.map
