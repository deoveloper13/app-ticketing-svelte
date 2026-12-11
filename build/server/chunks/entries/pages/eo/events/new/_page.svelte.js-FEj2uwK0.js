import { $ as head, a2 as attr, a3 as ensure_array_like, a1 as escape_html, a0 as attr_class } from '../../../../../chunks/index.js-BtEjJNNH.js';
import '../../../../../chunks/exports.js-CIIDrYLb.js';
import '../../../../../chunks/utils2.js-ejsMtG81.js';
import '../../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../../chunks/root.js-1oRd7CGk.js';
import '../../../../../chunks/state.svelte.js-T5SVog3r.js';
import { t as toDateTimeLocalValue, E as EVENT_CATEGORIES } from '../../../../../chunks/format.js-B09e5LlX.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const defaultStart = toDateTimeLocalValue(new Date(Date.now() + 7 * 864e5).toISOString());
    const defaultEnd = toDateTimeLocalValue(new Date(Date.now() + 7 * 864e5 + 4 * 36e5).toISOString());
    let title = "";
    let category = "music";
    let city = "";
    let venueName = "";
    let bannerUrl = "";
    let startTime = defaultStart;
    let endTime = defaultEnd;
    let feeModel = "buyer_pays";
    let description = "";
    let submitting = false;
    head("5jr2ou", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Buat Event Baru — Dashboard EO</title>`);
      });
    });
    $$renderer2.push(`<div class="mx-auto max-w-3xl"><div class="mb-4"><a href="/eo" class="text-xs font-semibold text-muted hover:text-ink">← Kembali ke Event Saya</a></div> <form class="space-y-5 rounded-2xl border border-border bg-surface p-6 sm:p-8"><div><h2 class="text-xl font-extrabold text-ink">Buat Draf Event Baru</h2> <p class="mt-1 text-xs text-muted">Setelah draf tersimpan, Anda dapat menambahkan kategori tiket lalu mengajukan moderasi ke
				Admin.</p></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <div><label for="ev-title" class="block text-sm font-semibold text-ink">Judul Acara</label> <input id="ev-title" type="text" required=""${attr("minlength", 3)}${attr("maxlength", 200)}${attr("value", title)} placeholder="Konser Senja Jakarta 2026" class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"><div><label for="ev-cat" class="block text-sm font-semibold text-ink">Kategori</label> `);
    $$renderer2.select(
      {
        id: "ev-cat",
        value: category,
        class: "mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
      },
      ($$renderer3) => {
        $$renderer3.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(EVENT_CATEGORIES);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let cat = each_array_1[$$index_1];
          $$renderer3.option({ value: cat.value }, ($$renderer4) => {
            $$renderer4.push(`${escape_html(cat.label)}`);
          });
        }
        $$renderer3.push(`<!--]-->`);
      }
    );
    $$renderer2.push(`</div> <div><label for="ev-city" class="block text-sm font-semibold text-ink">Kota</label> <input id="ev-city" type="text" required=""${attr("minlength", 2)}${attr("maxlength", 100)}${attr("value", city)} placeholder="Jakarta" class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"><div><label for="ev-venue" class="block text-sm font-semibold text-ink">Nama Venue</label> <input id="ev-venue" type="text" required=""${attr("minlength", 2)}${attr("maxlength", 200)}${attr("value", venueName)} placeholder="GBK Madya Stadium" class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div> <div><label for="ev-banner" class="block text-sm font-semibold text-ink">URL Banner <span class="font-normal text-muted">(opsional)</span></label> <input id="ev-banner" type="url"${attr("value", bannerUrl)} placeholder="https://cdn.example.com/banner.jpg" class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"><div><label for="ev-start" class="block text-sm font-semibold text-ink">Waktu Mulai</label> <input id="ev-start" type="datetime-local" required=""${attr("value", startTime)} class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div> <div><label for="ev-end" class="block text-sm font-semibold text-ink">Waktu Selesai</label> <input id="ev-end" type="datetime-local" required=""${attr("value", endTime)} class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div></div> <div><span class="block text-sm font-semibold text-ink">Model Pembebanan Komisi Platform</span> <div class="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2"><label${attr_class(`cursor-pointer rounded-xl border p-3.5 transition ${"border-brand bg-brand-soft/35"}`)}><div class="flex items-center gap-2"><input type="radio" name="fee_model" value="buyer_pays"${attr("checked", feeModel === "buyer_pays", true)} class="accent-brand"/> <span class="text-sm font-bold text-ink">Ditanggung Pembeli</span></div> <p class="mt-1 text-xs text-muted">Harga tiket masuk penuh 100% ke EO; biaya platform (5%, min Rp 3.000/tiket) ditambahkan
						ke tagihan pembeli.</p></label> <label${attr_class(`cursor-pointer rounded-xl border p-3.5 transition ${"border-border bg-canvas"}`)}><div class="flex items-center gap-2"><input type="radio" name="fee_model" value="eo_absorbs"${attr("checked", feeModel === "eo_absorbs", true)} class="accent-brand"/> <span class="text-sm font-bold text-ink">Ditanggung EO</span></div> <p class="mt-1 text-xs text-muted">Pembeli hanya melihat harga tiket (+ biaya PG); biaya layanan platform dipotong dari
						dana pencairan EO.</p></label></div></div> <div><label for="ev-desc" class="block text-sm font-semibold text-ink">Deskripsi Lengkap</label> <textarea id="ev-desc"${attr("rows", 5)} required=""${attr("minlength", 10)}${attr("maxlength", 1e4)} placeholder="Jelaskan lineup, jadwal penukaran tiket, peraturan acara, dan informasi penting lainnya..." class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">`);
    const $$body = escape_html(description);
    if ($$body) {
      $$renderer2.push(`${$$body}`);
    }
    $$renderer2.push(`</textarea></div> <button type="submit"${attr("disabled", submitting, true)} class="w-full cursor-pointer rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-hover disabled:opacity-60">${escape_html("Simpan Draf & Lanjut Tambah Tiket →")}</button></form></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-FEj2uwK0.js.map
