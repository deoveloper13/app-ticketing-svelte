import { $ as head, a1 as escape_html, a2 as attr } from '../../../../chunks/index.js-BtEjJNNH.js';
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
    let organizationName = "";
    let bankName = "";
    let bankAccountNumber = "";
    let bankAccountHolder = "";
    let saving = false;
    head("v1iyuv", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Profil &amp; Rekening KYC EO — LokaTiket</title>`);
      });
    });
    if (data.loadError || !data.profile) {
      $$renderer2.push("<!--[0-->");
      StateFeedback($$renderer2, {
        variant: "error",
        title: "Gagal memuat profil EO",
        description: data.loadError ?? "Data profil EO tidak ditemukan."
      });
    } else {
      $$renderer2.push(`<!--[-1--><div class="grid grid-cols-1 gap-6 lg:grid-cols-12"><div class="lg:col-span-7"><form class="rounded-2xl border border-border bg-surface p-6 space-y-4"><div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4"><div><h2 class="text-lg font-bold text-ink">Profil &amp; Rekening Pencairan</h2> <p class="text-xs text-muted">Terakhir diperbarui ${escape_html(formatDateTime(data.profile.updated_at))}</p></div> `);
      StatusBadge($$renderer2, { status: data.profile.kyc_status });
      $$renderer2.push(`<!----></div> `);
      if (data.profile.kyc_note) {
        $$renderer2.push(`<!--[0--><div class="rounded-xl border border-border bg-canvas px-4 py-3 text-xs text-ink"><span class="font-bold text-muted">Catatan Review Admin:</span> ${escape_html(data.profile.kyc_note)}</div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div><label for="prof-org" class="block text-sm font-semibold text-ink">Nama Organisasi</label> <input id="prof-org" type="text" required=""${attr("minlength", 2)}${attr("maxlength", 150)}${attr("value", organizationName)} class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"><div><label for="prof-bank" class="block text-sm font-semibold text-ink">Nama Bank</label> <input id="prof-bank" type="text" required=""${attr("minlength", 2)}${attr("maxlength", 50)}${attr("value", bankName)} class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div> <div><label for="prof-acc" class="block text-sm font-semibold text-ink">Nomor Rekening</label> <input id="prof-acc" type="text" required=""${attr("minlength", 5)}${attr("maxlength", 50)}${attr("value", bankAccountNumber)} class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div></div> <div><label for="prof-holder" class="block text-sm font-semibold text-ink">Nama Pemilik Rekening</label> <input id="prof-holder" type="text" required=""${attr("minlength", 2)}${attr("maxlength", 150)}${attr("value", bankAccountHolder)} class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div> <button type="submit"${attr("disabled", saving, true)} class="w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-hover disabled:opacity-60">${escape_html("Simpan Perubahan Profil")}</button></form></div> <aside class="lg:col-span-5"><div class="rounded-2xl border border-border bg-surface p-6 text-sm"><h3 class="font-bold text-ink">Aturan Keamanan Rekening (Guardrail KYC)</h3> <ul class="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-muted"><li>Jika Anda memiliki pengajuan pencairan dana berstatus <strong>Diajukan</strong> atau <strong>Disetujui</strong>, perubahan data rekening dikunci sementara hingga transfer
						selesai diproses.</li> <li>Mengubah data rekening bank saat status KYC sudah <strong>Terverifikasi</strong> akan
						otomatis mengembalikan status KYC menjadi <strong>Menunggu</strong> agar Admin dapat
						memverifikasi ulang kepemilikan rekening baru.</li> <li>Event yang sudah selesai dengan seluruh termin payout berstatus <strong>Ditransfer</strong>: <strong class="font-mono text-ink">${escape_html(data.profile.completed_events_count)}</strong> event.</li></ul></div></aside></div>`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-CcFVhSx7.js.map
