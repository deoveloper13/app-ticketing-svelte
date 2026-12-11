import { $ as head, a3 as ensure_array_like, a2 as attr, a4 as stringify, a0 as attr_class, a1 as escape_html } from '../../../../chunks/index.js-BtEjJNNH.js';
import '../../../../chunks/exports.js-CIIDrYLb.js';
import '../../../../chunks/utils2.js-ejsMtG81.js';
import '../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../chunks/root.js-1oRd7CGk.js';
import '../../../../chunks/state.svelte.js-T5SVog3r.js';
import { S as StateFeedback } from '../../../../chunks/StateFeedback.js-C3uBtNgr.js';
import { S as StatusBadge } from '../../../../chunks/StatusBadge.js-CYZfyLDY.js';
import { c as formatDateTime } from '../../../../chunks/format.js-B09e5LlX.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let notes = {};
    let processingId = null;
    const filters = [
      { value: "pending", label: "Menunggu Review" },
      { value: "verified", label: "Terverifikasi" },
      { value: "rejected", label: "Ditolak" },
      { value: "all", label: "Semua" }
    ];
    head("1x9jk9f", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Verifikasi KYC EO — Panel Admin</title>`);
      });
    });
    $$renderer2.push(`<div class="space-y-5"><div class="flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-2"><!--[-->`);
    const each_array = ensure_array_like(filters);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let f = each_array[$$index];
      $$renderer2.push(`<a${attr("href", `/admin/organizers?kyc_status=${stringify(f.value)}`)}${attr_class(`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${data.activeFilter === f.value ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"}`)}>${escape_html(f.label)}</a>`);
    }
    $$renderer2.push(`<!--]--></div> <p class="text-xs text-muted">Total ${escape_html(data.meta.total_items)} EO</p></div> `);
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
        title: "Gagal memuat daftar EO",
        description: data.loadError
      });
    } else if (data.organizers.length === 0) {
      $$renderer2.push("<!--[1-->");
      StateFeedback($$renderer2, {
        variant: "empty",
        title: "Tidak ada pengajuan KYC EO",
        description: "Tidak ada data penyelenggara pada filter status yang dipilih."
      });
    } else {
      $$renderer2.push(`<!--[-1--><div class="space-y-4"><!--[-->`);
      const each_array_1 = ensure_array_like(data.organizers);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let org = each_array_1[$$index_1];
        $$renderer2.push(`<article class="rounded-2xl border border-border bg-surface p-5"><div class="flex flex-wrap items-start justify-between gap-4"><div><div class="flex flex-wrap items-center gap-2">`);
        StatusBadge($$renderer2, { status: org.kyc_status });
        $$renderer2.push(`<!----> <span class="text-xs text-muted">Diajukan ${escape_html(formatDateTime(org.created_at))}</span></div> <h2 class="mt-2 text-lg font-extrabold text-ink">${escape_html(org.organization_name)}</h2> <p class="text-xs text-muted">Pemilik Akun: <strong class="text-ink">${escape_html(org.user_name)}</strong> (${escape_html(org.user_email)})</p></div> <div class="rounded-xl border border-border bg-canvas px-4 py-3 text-xs"><p class="font-bold text-ink">Rekening Tujuan Pencairan</p> <p class="mt-1"><span class="font-semibold">${escape_html(org.bank_name)}</span> — <span class="font-mono font-bold text-ink">${escape_html(org.bank_account_number)}</span></p> <p class="text-muted">a.n. <strong class="text-ink">${escape_html(org.bank_account_holder)}</strong></p></div></div> `);
        if (org.kyc_note) {
          $$renderer2.push(`<!--[0--><p class="mt-3 rounded-xl bg-canvas px-3.5 py-2 text-xs text-muted"><strong class="text-ink">Catatan sebelumnya:</strong> ${escape_html(org.kyc_note)}</p>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <div class="mt-4 flex flex-col gap-2.5 border-t border-border pt-4 sm:flex-row sm:items-center"><input${attr("id", `kyc-note-${stringify(org.id)}`)} name="kyc_note" type="text"${attr("aria-label", `Catatan verifikasi KYC untuk ${stringify(org.organization_name)}`)}${attr("value", notes[org.id] ?? "")} placeholder="Catatan verifikasi (wajib diisi jika menolak)..." class="flex-1 rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none"/> <div class="flex items-center gap-2"><button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-xl bg-success px-4 py-2 text-xs font-bold text-white hover:bg-success/90 disabled:opacity-60">${escape_html(processingId === org.id ? "Memproses..." : "Setujui KYC")}</button> <button type="button"${attr("disabled", processingId !== null, true)} class="cursor-pointer rounded-xl border border-danger/30 bg-danger-soft px-4 py-2 text-xs font-bold text-danger hover:bg-danger/15 disabled:opacity-60">Tolak KYC</button></div></div></article>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-D4aS8FzW.js.map
