import { $ as head, a1 as escape_html, a2 as attr, a3 as ensure_array_like, a0 as attr_class, a4 as stringify, X as derived } from '../../../../chunks/index.js-BtEjJNNH.js';
import '../../../../chunks/exports.js-CIIDrYLb.js';
import '../../../../chunks/utils2.js-ejsMtG81.js';
import '../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../chunks/root.js-1oRd7CGk.js';
import '../../../../chunks/state.svelte.js-T5SVog3r.js';
import { S as StateFeedback } from '../../../../chunks/StateFeedback.js-C3uBtNgr.js';
import { a as getCategoryLabel, c as formatDateTime, b as formatRupiah, f as formatDateShort } from '../../../../chunks/format.js-B09e5LlX.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const event = derived(() => data.event);
    const user = derived(() => data.user);
    let quantities = {};
    let attendeesByTier = {};
    const selectedItems = derived(() => event().ticket_tiers.map((tier) => ({ tier, quantity: quantities[tier.id] ?? 0 })).filter((entry) => entry.quantity > 0));
    const estimatedSubtotal = derived(() => selectedItems().reduce((sum, entry) => sum + entry.tier.price * entry.quantity, 0));
    head("1pckhrw", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(event().title)} — LokaTiket</title>`);
      });
    });
    $$renderer2.push(`<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6"><nav class="mb-6 flex items-center gap-2 text-xs font-semibold text-muted" aria-label="Breadcrumb"><a href="/" class="hover:text-ink">Jelajah Event</a> <span aria-hidden="true">/</span> <span class="truncate text-ink">${escape_html(event().title)}</span></nav> <form class="grid grid-cols-1 gap-8 lg:grid-cols-12"><div class="space-y-6 lg:col-span-7"><article class="overflow-hidden rounded-2xl border border-border bg-surface"><div class="relative aspect-[16/8] w-full overflow-hidden bg-surface-subtle">`);
    if (event().banner_url) {
      $$renderer2.push(`<!--[0--><img${attr("src", event().banner_url)}${attr("alt", event().title)} class="h-full w-full object-cover"/>`);
    } else {
      $$renderer2.push(`<!--[-1--><div class="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink via-[#222733] to-[#3c2420] p-6 text-white sm:p-8"><span class="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide uppercase">${escape_html(getCategoryLabel(event().category))}</span> <h1 class="text-2xl font-extrabold tracking-tight sm:text-3xl">${escape_html(event().title)}</h1></div>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="p-6"><div class="flex flex-wrap items-center gap-2"><span class="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">${escape_html(getCategoryLabel(event().category))}</span> <span class="rounded-full bg-surface-subtle px-3 py-1 text-xs font-semibold text-muted">Penyelenggara: ${escape_html(event().organizer.organization_name)}</span></div> <h1 class="mt-3 text-2xl font-extrabold text-ink sm:text-3xl">${escape_html(event().title)}</h1> <div class="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-border bg-canvas p-4 sm:grid-cols-2"><div><p class="text-xs font-semibold uppercase tracking-wide text-muted">Jadwal Acara</p> <p class="mt-1 text-sm font-semibold text-ink">${escape_html(formatDateTime(event().start_time))}</p> <p class="text-xs text-muted">s/d ${escape_html(formatDateTime(event().end_time))}</p></div> <div><p class="text-xs font-semibold uppercase tracking-wide text-muted">Lokasi</p> <p class="mt-1 text-sm font-semibold text-ink">${escape_html(event().venue_name)}</p> <p class="text-xs text-muted">${escape_html(event().city)}</p></div></div> <div class="mt-6"><h2 class="text-base font-bold text-ink">Tentang Acara</h2> <p class="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted">${escape_html(event().description)}</p></div></div></article> <section class="rounded-2xl border border-border bg-surface p-6"><div class="flex flex-wrap items-center justify-between gap-2"><div><h2 class="text-lg font-bold text-ink">Pilih Kategori Tiket</h2> <p class="text-xs text-muted">${escape_html(event().fee_model === "buyer_pays" ? "Biaya layanan platform ditanggung pembeli dan ditampilkan transparan sebelum bayar." : "Biaya layanan platform sudah ditanggung penyelenggara (EO).")}</p></div></div> `);
    if (event().ticket_tiers.length === 0) {
      $$renderer2.push(`<!--[0--><div class="mt-4">`);
      StateFeedback($$renderer2, {
        variant: "empty",
        title: "Belum ada kategori tiket tersedia",
        description: "Penyelenggara belum membuka kategori tiket untuk acara ini."
      });
      $$renderer2.push(`<!----></div>`);
    } else {
      $$renderer2.push(`<!--[-1--><div class="mt-4 space-y-3"><!--[-->`);
      const each_array = ensure_array_like(event().ticket_tiers);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let tier = each_array[$$index];
        const qty = quantities[tier.id] ?? 0;
        const maxSelectable = Math.min(20, tier.quota_available);
        const disabled = !tier.is_on_sale || tier.quota_available <= 0;
        $$renderer2.push(`<div${attr_class(`rounded-xl border p-4 transition ${qty > 0 ? "border-brand bg-brand-soft/25" : "border-border bg-canvas/60"}`)}><div class="flex flex-wrap items-start justify-between gap-4"><div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-2"><h3 class="text-base font-bold text-ink">${escape_html(tier.name)}</h3> `);
        if (!tier.is_on_sale) {
          $$renderer2.push(`<!--[0--><span class="rounded-full bg-surface-subtle px-2 py-0.5 text-[11px] font-semibold text-muted">Penjualan Belum/Sudah Ditutup</span>`);
        } else if (tier.quota_available <= 0) {
          $$renderer2.push(`<!--[1--><span class="rounded-full bg-danger-soft px-2 py-0.5 text-[11px] font-semibold text-danger">Habis Terjual</span>`);
        } else if (tier.quota_available <= 10) {
          $$renderer2.push(`<!--[2--><span class="rounded-full bg-warning-soft px-2 py-0.5 text-[11px] font-semibold text-warning">Tersisa ${escape_html(tier.quota_available)} tiket</span>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div> <p class="mt-1 font-mono text-base font-bold tabular-nums text-ink">${escape_html(formatRupiah(tier.price, { freeLabel: true }))}</p> <p class="mt-1 text-xs text-muted">Penjualan: ${escape_html(formatDateShort(tier.sales_start))} – ${escape_html(formatDateShort(tier.sales_end))} • Sisa kuota ${escape_html(tier.quota_available)} / ${escape_html(tier.quota_total)}</p></div> <div class="flex items-center gap-2"><button type="button"${attr("disabled", disabled || qty <= 0, true)} class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-base font-bold text-ink transition hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-40"${attr("aria-label", `Kurangi jumlah ${stringify(tier.name)}`)}>−</button> <span class="w-8 text-center font-mono text-sm font-bold tabular-nums text-ink">${escape_html(qty)}</span> <button type="button"${attr("disabled", disabled || qty >= maxSelectable, true)} class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-base font-bold text-ink transition hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-40"${attr("aria-label", `Tambah jumlah ${stringify(tier.name)}`)}>+</button></div></div></div>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></section> `);
    if (user() && selectedItems().length > 0) {
      $$renderer2.push(`<!--[0--><section class="rounded-2xl border border-border bg-surface p-6"><h2 class="text-lg font-bold text-ink">Data Pemegang E-Ticket</h2> <p class="mt-0.5 text-xs text-muted">Nama &amp; email peserta akan tercantum pada e-ticket QR dan divalidasi saat check-in.</p> <div class="mt-5 space-y-6"><!--[-->`);
      const each_array_1 = ensure_array_like(selectedItems());
      for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
        let entry = each_array_1[$$index_2];
        $$renderer2.push(`<div class="space-y-3"><h3 class="text-sm font-bold text-ink">${escape_html(entry.tier.name)} (${escape_html(entry.quantity)} tiket)</h3> <!--[-->`);
        const each_array_2 = ensure_array_like(attendeesByTier[entry.tier.id] ?? []);
        for (let idx = 0, $$length2 = each_array_2.length; idx < $$length2; idx++) {
          let attendee = each_array_2[idx];
          $$renderer2.push(`<div class="rounded-xl border border-border bg-canvas p-4"><div class="mb-3 flex items-center justify-between"><span class="text-xs font-bold uppercase tracking-wide text-muted">Pemegang Tiket #${escape_html(idx + 1)}</span> <button type="button" class="cursor-pointer text-xs font-semibold text-brand hover:underline">Isi pakai data akun saya</button></div> <div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><label${attr("for", `att-name-${stringify(entry.tier.id)}-${stringify(idx)}`)} class="block text-xs font-semibold text-ink">Nama Lengkap</label> <input${attr("id", `att-name-${stringify(entry.tier.id)}-${stringify(idx)}`)} type="text" required=""${attr("minlength", 2)}${attr("maxlength", 150)}${attr("value", attendee.name)} placeholder="Budi Santoso" class="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none"/></div> <div><label${attr("for", `att-email-${stringify(entry.tier.id)}-${stringify(idx)}`)} class="block text-xs font-semibold text-ink">Email Peserta</label> <input${attr("id", `att-email-${stringify(entry.tier.id)}-${stringify(idx)}`)} type="email" required=""${attr("value", attendee.email)} placeholder="peserta@email.com" class="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none"/></div></div></div>`);
        }
        $$renderer2.push(`<!--]--></div>`);
      }
      $$renderer2.push(`<!--]--></div></section>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <aside class="lg:col-span-5"><div class="sticky top-22 rounded-2xl border border-border bg-surface p-6 shadow-xs"><h2 class="text-lg font-bold text-ink">Ringkasan Pesanan</h2> `);
    if (selectedItems().length === 0) {
      $$renderer2.push(`<!--[0--><p class="mt-3 text-sm text-muted">Pilih minimal 1 tiket di sebelah kiri untuk melihat rincian biaya dan metode pembayaran.</p>`);
    } else {
      $$renderer2.push(`<!--[-1--><ul class="mt-4 space-y-2.5 text-sm"><!--[-->`);
      const each_array_3 = ensure_array_like(selectedItems());
      for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
        let entry = each_array_3[$$index_3];
        $$renderer2.push(`<li class="flex items-center justify-between gap-3"><span class="text-muted">${escape_html(entry.tier.name)} × <strong class="text-ink">${escape_html(entry.quantity)}</strong></span> <span class="font-mono font-semibold tabular-nums text-ink">${escape_html(formatRupiah(entry.tier.price * entry.quantity, { freeLabel: true }))}</span></li>`);
      }
      $$renderer2.push(`<!--]--></ul> `);
      if (!user()) {
        $$renderer2.push(`<!--[0--><div class="ticket-divider mt-5 pt-5"><div class="flex items-center justify-between text-base font-bold text-ink"><span>Estimasi Subtotal</span> <span class="font-mono tabular-nums">${escape_html(formatRupiah(estimatedSubtotal(), { freeLabel: true }))}</span></div> <p class="mt-2 text-xs text-muted">Masuk terlebih dahulu untuk melihat simulasi biaya layanan, memilih kanal pembayaran,
								dan mengunci kuota selama 15 menit.</p> <a${attr("href", `/login?next=${stringify(encodeURIComponent(`/events/${event().slug}`))}`)} class="mt-4 block w-full rounded-xl bg-brand px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-hover">Masuk untuk Melanjutkan Checkout</a></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
        {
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
        $$renderer2.push(`<!--]--> <button type="submit"${attr("disabled", true, true)} class="mt-5 w-full cursor-pointer rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60">`);
        {
          $$renderer2.push(`<!--[-1-->Kunci Tiket &amp; Lanjut Bayar (15 Menit)`);
        }
        $$renderer2.push(`<!--]--></button> <p class="mt-2.5 text-center text-[11px] text-muted">Kuota tiket akan dikunci khusus untuk Anda selama 15 menit setelah invoice terbit.</p>`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div></aside></form></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-h20XlQRx.js.map
