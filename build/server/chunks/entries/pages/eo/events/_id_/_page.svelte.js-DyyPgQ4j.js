import { $ as head, a1 as escape_html, a2 as attr, a4 as stringify, a0 as attr_class, a3 as ensure_array_like, a5 as attr_style, X as derived } from '../../../../../chunks/index.js-BtEjJNNH.js';
import '../../../../../chunks/exports.js-CIIDrYLb.js';
import '../../../../../chunks/utils2.js-ejsMtG81.js';
import '../../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../../chunks/root.js-1oRd7CGk.js';
import '../../../../../chunks/state.svelte.js-T5SVog3r.js';
import { S as StateFeedback } from '../../../../../chunks/StateFeedback.js-C3uBtNgr.js';
import { S as StatusBadge } from '../../../../../chunks/StatusBadge.js-CYZfyLDY.js';
import { t as toDateTimeLocalValue, c as formatDateTime, b as formatRupiah, f as formatDateShort, d as getPayoutTermLabel, E as EVENT_CATEGORIES } from '../../../../../chunks/format.js-B09e5LlX.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const ev = derived(() => data.event);
    const isPublished = derived(() => ev().status === "published");
    let editTitle = "";
    let editCategory = "other";
    let editCity = "";
    let editVenue = "";
    let editBannerUrl = "";
    let editStartTime = "";
    let editEndTime = "";
    let editFeeModel = "buyer_pays";
    let editDescription = "";
    let savingEvent = false;
    const defaultSalesStart = toDateTimeLocalValue((/* @__PURE__ */ new Date()).toISOString());
    const defaultSalesEnd = toDateTimeLocalValue(new Date(Date.now() + 6 * 864e5).toISOString());
    let newTierName = "";
    let newTierPrice = 1e5;
    let newTierQuota = 100;
    let newTierSalesStart = defaultSalesStart;
    let newTierSalesEnd = defaultSalesEnd;
    let creatingTier = false;
    let editingTierId = null;
    let editTierName = "";
    let editTierPrice = 0;
    let editTierQuota = 1;
    let editTierSalesStart = "";
    let editTierSalesEnd = "";
    let savingTier = false;
    let searchQ = "";
    let filterTierId = "";
    let filterStatus = "";
    let requestingTerm = null;
    function tabUrl(tab) {
      return tab === "manage" ? `/eo/events/${ev().id}` : `/eo/events/${ev().id}?tab=${tab}`;
    }
    const csvDownloadUrl = derived(() => {
      const params = new URLSearchParams({ format: "csv" });
      if (data.attendeeFilters.q) params.set("q", data.attendeeFilters.q);
      if (data.attendeeFilters.tier_id) params.set("tier_id", data.attendeeFilters.tier_id);
      if (data.attendeeFilters.status) params.set("status", data.attendeeFilters.status);
      return `/api/v1/eo/events/${ev().id}/attendees?${params.toString()}`;
    });
    head("icy2s3", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(ev().title)} — Kelola Event EO</title>`);
      });
    });
    $$renderer2.push(`<div class="space-y-6"><div><a href="/eo" class="text-xs font-semibold text-muted hover:text-ink">← Kembali ke Event Saya</a></div> <div class="rounded-2xl border border-border bg-surface p-6"><div class="flex flex-wrap items-start justify-between gap-4"><div><div class="flex flex-wrap items-center gap-2">`);
    StatusBadge($$renderer2, { status: ev().status });
    $$renderer2.push(`<!----> <span class="font-mono text-xs text-muted">/${escape_html(ev().slug)}</span></div> <h2 class="mt-2 text-2xl font-extrabold text-ink">${escape_html(ev().title)}</h2> <p class="mt-1 text-xs text-muted">${escape_html(formatDateTime(ev().start_time))} — ${escape_html(ev().venue_name)}, ${escape_html(ev().city)}</p></div> <div class="flex flex-wrap items-center gap-2">`);
    if (ev().status === "draft") {
      $$renderer2.push(`<!--[0--><button type="button"${attr("disabled", ev().ticket_tiers.length === 0, true)} class="cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"${attr("title", ev().ticket_tiers.length === 0 ? "Tambahkan minimal 1 kategori tiket dulu" : "")}>${escape_html("Ajukan Moderasi Admin →")}</button>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (ev().status === "published") {
      $$renderer2.push(`<!--[0--><a${attr("href", `/eo/events/${stringify(ev().id)}/scanner`)} class="rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-hover">Buka Mobile QR Scanner</a> <a${attr("href", `/events/${stringify(ev().slug)}`)} class="rounded-xl border border-border px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-surface-subtle">Halaman Publik ↗</a>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></div> `);
    if (ev().moderation_note) {
      $$renderer2.push(`<!--[0--><div class="mt-4 rounded-xl border border-warning/30 bg-warning-soft px-4 py-3 text-xs text-ink"><strong class="text-warning">Catatan Moderasi Admin:</strong> ${escape_html(ev().moderation_note)}</div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <div class="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4"><a${attr("href", tabUrl("manage"))}${attr_class(`rounded-lg px-3.5 py-2 text-xs font-bold transition ${data.tab === "manage" ? "bg-ink text-white" : "bg-canvas text-muted hover:text-ink"}`)}>Event &amp; Kategori Tiket (${escape_html(ev().ticket_tiers.length)})</a> <a${attr("href", tabUrl("monitoring"))}${attr_class(`rounded-lg px-3.5 py-2 text-xs font-bold transition ${data.tab === "monitoring" ? "bg-ink text-white" : "bg-canvas text-muted hover:text-ink"}`)}>Monitoring &amp; Peserta (${escape_html(data.summary?.total_sold ?? 0)})</a> <a${attr("href", tabUrl("payout"))}${attr_class(`rounded-lg px-3.5 py-2 text-xs font-bold transition ${data.tab === "payout" ? "bg-ink text-white" : "bg-canvas text-muted hover:text-ink"}`)}>Pencairan Dana (Payout)</a></div></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (data.tab === "manage") {
      $$renderer2.push(`<!--[0--><div class="grid grid-cols-1 gap-6 lg:grid-cols-12"><div class="space-y-6 lg:col-span-7"><section class="rounded-2xl border border-border bg-surface p-6"><h3 class="text-base font-bold text-ink">Kategori Tiket (${escape_html(ev().ticket_tiers.length)})</h3> <p class="mt-0.5 text-xs text-muted">Harga tier tidak bisa diubah jika sudah ada tiket terkunci/terjual. Kuota total minimal
						sebesar jumlah terkunci + terjual.</p> `);
      if (ev().ticket_tiers.length === 0) {
        $$renderer2.push(`<!--[0--><div class="mt-4">`);
        StateFeedback($$renderer2, {
          variant: "empty",
          title: "Belum ada kategori tiket",
          description: "Tambahkan minimal 1 kategori tiket di bawah ini sebelum mengajukan moderasi ke Admin."
        });
        $$renderer2.push(`<!----></div>`);
      } else {
        $$renderer2.push(`<!--[-1--><div class="mt-4 space-y-3"><!--[-->`);
        const each_array = ensure_array_like(ev().ticket_tiers);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let tier = each_array[$$index];
          const lockedOrSold = tier.quota_sold + tier.quota_locked;
          $$renderer2.push(`<div class="rounded-xl border border-border bg-canvas p-4">`);
          if (editingTierId === tier.id) {
            $$renderer2.push(`<!--[0--><div class="space-y-3"><div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><label${attr("for", `et-name-${stringify(tier.id)}`)} class="block text-xs font-semibold text-ink">Nama Tier</label> <input${attr("id", `et-name-${stringify(tier.id)}`)} type="text"${attr("value", editTierName)} class="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-1.5 text-sm"/></div> <div><label${attr("for", `et-price-${stringify(tier.id)}`)} class="block text-xs font-semibold text-ink">Harga (Rp) ${escape_html(lockedOrSold > 0 ? "(Terkunci)" : "")}</label> <input${attr("id", `et-price-${stringify(tier.id)}`)} type="number"${attr("min", 0)}${attr("disabled", lockedOrSold > 0, true)}${attr("value", editTierPrice)} class="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-sm disabled:opacity-50"/></div></div> <div class="grid grid-cols-1 gap-3 sm:grid-cols-3"><div><label${attr("for", `et-quota-${stringify(tier.id)}`)} class="block text-xs font-semibold text-ink">Kuota Total (min ${escape_html(lockedOrSold)})</label> <input${attr("id", `et-quota-${stringify(tier.id)}`)} type="number"${attr("min", Math.max(1, lockedOrSold))}${attr("value", editTierQuota)} class="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-sm"/></div> <div><label${attr("for", `et-start-${stringify(tier.id)}`)} class="block text-xs font-semibold text-ink">Mulai Jual</label> <input${attr("id", `et-start-${stringify(tier.id)}`)} type="datetime-local"${attr("value", editTierSalesStart)} class="mt-1 w-full rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs"/></div> <div><label${attr("for", `et-end-${stringify(tier.id)}`)} class="block text-xs font-semibold text-ink">Akhir Jual</label> <input${attr("id", `et-end-${stringify(tier.id)}`)} type="datetime-local"${attr("value", editTierSalesEnd)} class="mt-1 w-full rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs"/></div></div> <div class="flex items-center gap-2 pt-1"><button type="button"${attr("disabled", savingTier, true)} class="cursor-pointer rounded-lg bg-brand px-3.5 py-1.5 text-xs font-bold text-white hover:bg-brand-hover disabled:opacity-60">${escape_html("Simpan Tier")}</button> <button type="button" class="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted">Batal</button></div></div>`);
          } else {
            $$renderer2.push(`<!--[-1--><div class="flex flex-wrap items-start justify-between gap-3"><div><p class="font-bold text-ink">${escape_html(tier.name)}</p> <p class="font-mono text-sm font-bold text-brand">${escape_html(formatRupiah(tier.price, { freeLabel: true }))}</p> <p class="mt-1 text-xs text-muted">Penjualan: ${escape_html(formatDateShort(tier.sales_start))} – ${escape_html(formatDateShort(tier.sales_end))}</p> <div class="mt-2 flex flex-wrap gap-2 font-mono text-[11px]"><span class="rounded bg-surface px-2 py-0.5 text-ink">Total: ${escape_html(tier.quota_total)}</span> <span class="rounded bg-success-soft px-2 py-0.5 text-success">Terjual: ${escape_html(tier.quota_sold)}</span> <span class="rounded bg-warning-soft px-2 py-0.5 text-warning">Terkunci: ${escape_html(tier.quota_locked)}</span> <span class="rounded bg-surface px-2 py-0.5 text-muted">Sisa: ${escape_html(tier.quota_available)}</span></div></div> <button type="button" class="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-subtle">Edit</button></div>`);
          }
          $$renderer2.push(`<!--]--></div>`);
        }
        $$renderer2.push(`<!--]--></div>`);
      }
      $$renderer2.push(`<!--]--></section> <form class="space-y-4 rounded-2xl border border-border bg-surface p-6"><h3 class="text-base font-bold text-ink">+ Tambah Kategori Tiket</h3> <div class="grid grid-cols-1 gap-3 sm:grid-cols-3"><div class="sm:col-span-1"><label for="nt-name" class="block text-xs font-semibold text-ink">Nama Tier</label> <input id="nt-name" type="text" required=""${attr("minlength", 2)}${attr("maxlength", 100)}${attr("value", newTierName)} placeholder="Early Bird / VIP" class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm focus:border-brand focus:bg-surface focus:outline-none"/></div> <div><label for="nt-price" class="block text-xs font-semibold text-ink">Harga (Rp, 0 = Gratis)</label> <input id="nt-price" type="number" required=""${attr("min", 0)}${attr("value", newTierPrice)} class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 font-mono text-sm focus:border-brand focus:bg-surface focus:outline-none"/></div> <div><label for="nt-quota" class="block text-xs font-semibold text-ink">Kuota Total</label> <input id="nt-quota" type="number" required=""${attr("min", 1)}${attr("value", newTierQuota)} class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 font-mono text-sm focus:border-brand focus:bg-surface focus:outline-none"/></div></div> <div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><label for="nt-start" class="block text-xs font-semibold text-ink">Mulai Penjualan</label> <input id="nt-start" type="datetime-local" required=""${attr("value", newTierSalesStart)} class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm focus:border-brand focus:bg-surface focus:outline-none"/></div> <div><label for="nt-end" class="block text-xs font-semibold text-ink">Akhir Penjualan</label> <input id="nt-end" type="datetime-local" required=""${attr("value", newTierSalesEnd)} class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm focus:border-brand focus:bg-surface focus:outline-none"/></div></div> <button type="submit"${attr("disabled", creatingTier, true)} class="cursor-pointer rounded-xl bg-ink px-4 py-2.5 text-xs font-bold text-white hover:bg-ink/90 disabled:opacity-60">${escape_html("Tambahkan Kategori Tiket")}</button></form></div> <div class="lg:col-span-5"><form class="space-y-4 rounded-2xl border border-border bg-surface p-6"><h3 class="text-base font-bold text-ink">Edit Informasi Event</h3> <div><label for="ed-title" class="block text-xs font-semibold text-ink">Judul Acara</label> <input id="ed-title" type="text" required=""${attr("minlength", 3)}${attr("value", editTitle)} class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm focus:border-brand focus:bg-surface focus:outline-none"/></div> <div class="grid grid-cols-2 gap-3"><div><label for="ed-cat" class="block text-xs font-semibold text-ink">Kategori</label> `);
      $$renderer2.select(
        {
          id: "ed-cat",
          value: editCategory,
          class: "mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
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
      $$renderer2.push(`</div> <div><label for="ed-city" class="block text-xs font-semibold text-ink">Kota</label> <input id="ed-city" type="text" required=""${attr("value", editCity)} class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"/></div></div> <div><label for="ed-venue" class="block text-xs font-semibold text-ink">Nama Venue</label> <input id="ed-venue" type="text" required=""${attr("value", editVenue)} class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"/></div> <div><label for="ed-banner" class="block text-xs font-semibold text-ink">URL Banner</label> <input id="ed-banner" type="url"${attr("value", editBannerUrl)} class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"/></div> <div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><label for="ed-start" class="block text-xs font-semibold text-ink">Mulai</label> <input id="ed-start" type="datetime-local" required=""${attr("value", editStartTime)} class="mt-1 w-full rounded-xl border border-border bg-canvas px-2.5 py-2 text-xs"/></div> <div><label for="ed-end" class="block text-xs font-semibold text-ink">Selesai</label> <input id="ed-end" type="datetime-local" required=""${attr("value", editEndTime)} class="mt-1 w-full rounded-xl border border-border bg-canvas px-2.5 py-2 text-xs"/></div></div> <div><label for="ed-fee" class="block text-xs font-semibold text-ink">Model Komisi ${escape_html(isPublished() ? "(Terkunci setelah Tayang)" : "")}</label> `);
      $$renderer2.select(
        {
          id: "ed-fee",
          disabled: isPublished(),
          value: editFeeModel,
          class: "mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm disabled:opacity-50"
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "buyer_pays" }, ($$renderer4) => {
            $$renderer4.push(`Ditanggung Pembeli (buyer_pays)`);
          });
          $$renderer3.option({ value: "eo_absorbs" }, ($$renderer4) => {
            $$renderer4.push(`Ditanggung EO (eo_absorbs)`);
          });
        }
      );
      $$renderer2.push(`</div> <div><label for="ed-desc" class="block text-xs font-semibold text-ink">Deskripsi</label> <textarea id="ed-desc"${attr("rows", 4)} required=""${attr("minlength", 10)} class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm">`);
      const $$body = escape_html(editDescription);
      if ($$body) {
        $$renderer2.push(`${$$body}`);
      }
      $$renderer2.push(`</textarea></div> <button type="submit"${attr("disabled", savingEvent, true)} class="w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-hover disabled:opacity-60">${escape_html("Simpan Perubahan Event")}</button></form></div></div>`);
    } else if (data.tab === "monitoring") {
      $$renderer2.push("<!--[1-->");
      if (data.summary) {
        $$renderer2.push(`<!--[0--><div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"><div class="rounded-2xl border border-border bg-surface p-4"><p class="text-xs font-semibold text-muted">Penjualan Kotor (Gross)</p> <p class="mt-1 font-mono text-xl font-extrabold tabular-nums text-ink">${escape_html(formatRupiah(data.summary.gross_sales))}</p></div> <div class="rounded-2xl border border-border bg-surface p-4"><p class="text-xs font-semibold text-muted">Estimasi Dana Bersih EO</p> <p class="mt-1 font-mono text-xl font-extrabold tabular-nums text-success">${escape_html(formatRupiah(data.summary.estimated_net_revenue))}</p> <p class="mt-0.5 text-[11px] text-muted">Potongan komisi EO: ${escape_html(formatRupiah(data.summary.platform_fee_eo_portion))}</p></div> <div class="rounded-2xl border border-border bg-surface p-4"><p class="text-xs font-semibold text-muted">Tiket Terjual / Kuota</p> <p class="mt-1 font-mono text-xl font-extrabold tabular-nums text-ink">${escape_html(data.summary.total_sold)} / ${escape_html(data.summary.total_quota)}</p> <p class="mt-0.5 text-[11px] text-warning">Terkunci (pending): ${escape_html(data.summary.total_locked)}</p></div> <div class="rounded-2xl border border-border bg-surface p-4"><p class="text-xs font-semibold text-muted">Rasio Check-In</p> <p class="mt-1 font-mono text-xl font-extrabold tabular-nums text-brand">${escape_html(data.summary.total_checked_in)} (${escape_html(data.summary.check_in_rate_percent.toFixed(1))}%)</p> <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle"><div class="h-full rounded-full bg-brand"${attr_style(`width: ${stringify(Math.min(100, data.summary.check_in_rate_percent))}%`)}></div></div></div></div> `);
        if (data.summary.tiers.length > 0) {
          $$renderer2.push(`<!--[0--><section class="rounded-2xl border border-border bg-surface p-5"><h3 class="text-sm font-bold text-ink">Performa per Kategori Tiket</h3> <div class="mt-3 overflow-x-auto"><table class="w-full text-left text-xs"><thead class="border-b border-border text-muted"><tr><th class="py-2 pr-4 font-semibold">Kategori</th><th class="py-2 pr-4 font-semibold">Kuota</th><th class="py-2 pr-4 font-semibold">Terkunci</th><th class="py-2 pr-4 font-semibold">Terjual</th><th class="py-2 font-semibold">Check-In</th></tr></thead><tbody class="divide-y divide-border font-mono"><!--[-->`);
          const each_array_2 = ensure_array_like(data.summary.tiers);
          for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
            let t = each_array_2[$$index_2];
            $$renderer2.push(`<tr><td class="py-2.5 pr-4 font-sans font-semibold text-ink">${escape_html(t.name)}</td><td class="py-2.5 pr-4">${escape_html(t.quota_total)}</td><td class="py-2.5 pr-4 text-warning">${escape_html(t.quota_locked)}</td><td class="py-2.5 pr-4 text-success">${escape_html(t.quota_sold)}</td><td class="py-2.5 text-brand">${escape_html(t.checked_in)}</td></tr>`);
          }
          $$renderer2.push(`<!--]--></tbody></table></div></section>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <section class="rounded-2xl border border-border bg-surface p-6"><div class="flex flex-wrap items-center justify-between gap-3"><div><h3 class="text-base font-bold text-ink">Daftar Peserta (${escape_html(data.attendeesMeta.total_items)})</h3> <p class="text-xs text-muted">Cari nama, email, atau kode invoice peserta.</p></div> <a${attr("href", csvDownloadUrl())} download="" class="rounded-xl border border-border-strong bg-canvas px-3.5 py-2 text-xs font-bold text-ink hover:bg-surface-subtle">Unduh CSV Peserta ↓</a></div> <form class="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-12"><input id="attendee-search-q" name="q" type="search" aria-label="Cari peserta"${attr("value", searchQ)} placeholder="Cari nama, email, atau INV-..." class="rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs sm:col-span-5"/> `);
      $$renderer2.select(
        {
          id: "attendee-filter-tier",
          name: "tier_id",
          "aria-label": "Filter kategori tiket",
          value: filterTierId,
          class: "rounded-xl border border-border bg-canvas px-3 py-2 text-xs sm:col-span-3"
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "" }, ($$renderer4) => {
            $$renderer4.push(`Semua Kategori`);
          });
          $$renderer3.push(`<!--[-->`);
          const each_array_3 = ensure_array_like(ev().ticket_tiers);
          for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
            let t = each_array_3[$$index_3];
            $$renderer3.option({ value: t.id }, ($$renderer4) => {
              $$renderer4.push(`${escape_html(t.name)}`);
            });
          }
          $$renderer3.push(`<!--]-->`);
        }
      );
      $$renderer2.push(` `);
      $$renderer2.select(
        {
          id: "attendee-filter-status",
          name: "status",
          "aria-label": "Filter status tiket",
          value: filterStatus,
          class: "rounded-xl border border-border bg-canvas px-3 py-2 text-xs sm:col-span-2"
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "" }, ($$renderer4) => {
            $$renderer4.push(`Semua Status`);
          });
          $$renderer3.option({ value: "valid" }, ($$renderer4) => {
            $$renderer4.push(`Valid`);
          });
          $$renderer3.option({ value: "checked_in" }, ($$renderer4) => {
            $$renderer4.push(`Checked-In`);
          });
          $$renderer3.option({ value: "cancelled" }, ($$renderer4) => {
            $$renderer4.push(`Dibatalkan`);
          });
        }
      );
      $$renderer2.push(` <button type="submit" class="cursor-pointer rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white sm:col-span-2">Filter</button></form> `);
      if (data.attendees.length === 0) {
        $$renderer2.push(`<!--[0--><div class="mt-5">`);
        StateFeedback($$renderer2, {
          variant: "empty",
          title: "Belum ada data peserta",
          description: "Peserta yang telah melunasi pesanan tiket akan tampil otomatis di sini."
        });
        $$renderer2.push(`<!----></div>`);
      } else {
        $$renderer2.push(`<!--[-1--><div class="mt-5 overflow-x-auto"><table class="w-full text-left text-xs"><thead class="border-b border-border text-muted"><tr><th class="py-2.5 pr-4 font-semibold">Peserta</th><th class="py-2.5 pr-4 font-semibold">Invoice</th><th class="py-2.5 pr-4 font-semibold">Kategori</th><th class="py-2.5 pr-4 font-semibold">Status</th><th class="py-2.5 font-semibold">Waktu Check-In</th></tr></thead><tbody class="divide-y divide-border"><!--[-->`);
        const each_array_4 = ensure_array_like(data.attendees);
        for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
          let att = each_array_4[$$index_4];
          $$renderer2.push(`<tr><td class="py-3 pr-4"><p class="font-semibold text-ink">${escape_html(att.attendee_name)}</p> <p class="text-[11px] text-muted">${escape_html(att.attendee_email)}</p></td><td class="py-3 pr-4 font-mono text-[11px] text-ink">${escape_html(att.order_code)}</td><td class="py-3 pr-4 font-medium text-ink">${escape_html(att.tier_name)}</td><td class="py-3 pr-4">`);
          StatusBadge($$renderer2, { status: att.status });
          $$renderer2.push(`<!----></td><td class="py-3 text-[11px] text-muted">${escape_html(att.checked_in_at ? formatDateTime(att.checked_in_at) : "-")}</td></tr>`);
        }
        $$renderer2.push(`<!--]--></tbody></table></div>`);
      }
      $$renderer2.push(`<!--]--></section>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      if (!data.payoutEligibility) {
        $$renderer2.push("<!--[0-->");
        StateFeedback($$renderer2, {
          variant: "empty",
          title: "Informasi payout belum tersedia",
          description: "Pastikan event sudah berstatus Tayang dan memiliki penjualan lunas."
        });
      } else {
        $$renderer2.push("<!--[-1-->");
        const elig = data.payoutEligibility;
        $$renderer2.push(`<section class="rounded-2xl border border-border bg-surface p-6"><div class="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4"><div><h3 class="text-base font-bold text-ink">Kelayakan Pencairan Dana (Escrow)</h3> <p class="mt-0.5 text-xs text-muted">Acara selesai pada <strong>${escape_html(formatDateTime(elig.event_end_time))}</strong> • Skema: <strong>${escape_html(elig.is_new_organizer ? "EO Baru (80% H+1 & 20% H+5)" : "EO Berpengalaman (100% H+1)")}</strong></p></div> <div class="text-right"><p class="text-xs text-muted">Total Dana Bersih Event</p> <p class="font-mono text-xl font-extrabold text-success">${escape_html(formatRupiah(elig.event_net_revenue))}</p></div></div> <div class="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2"><!--[-->`);
        const each_array_5 = ensure_array_like(elig.terms);
        for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
          let term = each_array_5[$$index_5];
          $$renderer2.push(`<div class="rounded-2xl border border-border bg-canvas p-5"><div class="flex items-start justify-between gap-2"><div><p class="text-sm font-extrabold text-ink">${escape_html(getPayoutTermLabel(term.payout_term))}</p> <p class="mt-0.5 text-xs text-muted">Layak mulai: ${escape_html(formatDateTime(term.eligible_at))}</p></div> `);
          if (term.existing_status) {
            $$renderer2.push("<!--[0-->");
            StatusBadge($$renderer2, { status: term.existing_status });
          } else if (term.is_eligible_now) {
            $$renderer2.push("<!--[1-->");
            StatusBadge($$renderer2, { status: "verified", label: "Layak Diajukan", tone: "success" });
          } else {
            $$renderer2.push("<!--[-1-->");
            StatusBadge($$renderer2, {
              status: "pending",
              label: "Belum Jatuh Tempo",
              tone: "neutral"
            });
          }
          $$renderer2.push(`<!--]--></div> <div class="mt-4 space-y-1.5 text-xs"><div class="flex justify-between text-muted"><span>Nominal Kotor</span> <span class="font-mono text-ink">${escape_html(formatRupiah(term.gross_amount))}</span></div> <div class="flex justify-between text-muted"><span>Potongan Komisi Platform</span> <span class="font-mono text-ink">${escape_html(formatRupiah(term.platform_fee_total))}</span></div> <div class="flex justify-between border-t border-border pt-2 text-sm font-bold text-ink"><span>Dana Ditransfer</span> <span class="font-mono text-success">${escape_html(formatRupiah(term.net_amount))}</span></div></div> <div class="mt-4">`);
          if (term.existing_status) {
            $$renderer2.push(`<!--[0--><a href="/eo/payouts" class="block w-full rounded-xl border border-border bg-surface px-4 py-2 text-center text-xs font-semibold text-ink hover:bg-surface-subtle">Pantau di Riwayat Payout →</a>`);
          } else {
            $$renderer2.push(`<!--[-1--><button type="button"${attr("disabled", !term.is_eligible_now || term.net_amount <= 0 || requestingTerm !== null, true)} class="w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50">`);
            if (requestingTerm === term.payout_term) {
              $$renderer2.push(`<!--[0-->Mengajukan Pencairan...`);
            } else if (term.net_amount <= 0) {
              $$renderer2.push(`<!--[1-->Belum Ada Dana untuk Dicairkan`);
            } else if (!term.is_eligible_now) {
              $$renderer2.push(`<!--[2-->Menunggu Jadwal Cair`);
            } else {
              $$renderer2.push(`<!--[-1-->Ajukan Pencairan ${escape_html(formatRupiah(term.net_amount))}`);
            }
            $$renderer2.push(`<!--]--></button>`);
          }
          $$renderer2.push(`<!--]--></div></div>`);
        }
        $$renderer2.push(`<!--]--></div></section>`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-DyyPgQ4j.js.map
