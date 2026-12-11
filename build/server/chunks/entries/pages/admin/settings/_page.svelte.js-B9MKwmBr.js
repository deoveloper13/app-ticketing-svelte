import { $ as head, a3 as ensure_array_like, a1 as escape_html, a2 as attr, a4 as stringify } from '../../../../chunks/index.js-BtEjJNNH.js';
import '../../../../chunks/exports.js-CIIDrYLb.js';
import '../../../../chunks/utils2.js-ejsMtG81.js';
import '../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../chunks/root.js-1oRd7CGk.js';
import '../../../../chunks/state.svelte.js-T5SVog3r.js';
import { S as StateFeedback } from '../../../../chunks/StateFeedback.js-C3uBtNgr.js';
import { c as formatDateTime } from '../../../../chunks/format.js-B09e5LlX.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let drafts = {};
    let savingKey = null;
    head("1gjcsm", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Pengaturan Platform — Panel Admin</title>`);
      });
    });
    $$renderer2.push(`<div class="space-y-5"><div class="rounded-2xl border border-border bg-surface p-5 text-xs text-muted"><strong class="text-ink">Catatan Operasional:</strong> Perubahan tarif komisi dan biaya PG hanya
		berlaku untuk event &amp; transaksi baru setelah disimpan. Snapshot komisi pada event yang sudah
		terdaftar tidak akan berubah secara retroaktif.</div> `);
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
        title: "Gagal memuat pengaturan platform",
        description: data.loadError
      });
    } else if (data.settings.length === 0) {
      $$renderer2.push("<!--[1-->");
      StateFeedback($$renderer2, {
        variant: "empty",
        title: "Belum ada pengaturan terdaftar",
        description: "Pastikan migrasi seed platform_settings telah diterapkan di database."
      });
    } else {
      $$renderer2.push(`<!--[-1--><div class="grid grid-cols-1 gap-5 lg:grid-cols-2"><!--[-->`);
      const each_array = ensure_array_like(data.settings);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        $$renderer2.push(`<section class="rounded-2xl border border-border bg-surface p-5"><div class="flex items-start justify-between gap-2"><div><h2 class="font-mono text-sm font-extrabold text-ink">${escape_html(item.key)}</h2> <p class="mt-0.5 text-[11px] text-muted">Terakhir diperbarui ${escape_html(formatDateTime(item.updated_at))}</p></div></div> <label${attr("for", `setting-${stringify(item.key)}`)} class="sr-only">JSON konfigurasi ${escape_html(item.key)}</label> <textarea${attr("id", `setting-${stringify(item.key)}`)}${attr("rows", 8)} class="mt-3 w-full rounded-xl border border-border bg-canvas p-3 font-mono text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none">`);
        const $$body = escape_html(drafts[item.key] ?? "");
        if ($$body) {
          $$renderer2.push(`${$$body}`);
        }
        $$renderer2.push(`</textarea> <div class="mt-3 flex justify-end"><button type="button"${attr("disabled", savingKey !== null, true)} class="cursor-pointer rounded-xl bg-brand px-4 py-2 text-xs font-bold text-white hover:bg-brand-hover disabled:opacity-60">${escape_html(savingKey === item.key ? "Menyimpan..." : "Simpan Pengaturan")}</button></div></section>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-B9MKwmBr.js.map
