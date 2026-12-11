import { $ as head, a2 as attr, a0 as attr_class, a3 as ensure_array_like, a1 as escape_html, X as derived, a4 as stringify } from '../../chunks/index.js-BtEjJNNH.js';
import '../../chunks/exports.js-CIIDrYLb.js';
import '../../chunks/utils2.js-ejsMtG81.js';
import '../../chunks/utils.js-CMmVKxCC.js';
import '../../chunks/root.js-1oRd7CGk.js';
import '../../chunks/state.svelte.js-T5SVog3r.js';
import { E as EVENT_CATEGORIES, a as getCategoryLabel, f as formatDateShort, b as formatRupiah } from '../../chunks/format.js-B09e5LlX.js';
import { S as StateFeedback } from '../../chunks/StateFeedback.js-C3uBtNgr.js';

function EventCard($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { event } = $$props;
    const priceLabel = derived(() => event.min_price === null ? "Cek tiket" : event.min_price === 0 ? "Gratis" : `Mulai ${formatRupiah(event.min_price)}`);
    $$renderer2.push(`<a${attr("href", `/events/${stringify(event.slug)}`)} class="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-md"><div class="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">`);
    if (event.banner_url) {
      $$renderer2.push(`<!--[0--><img${attr("src", event.banner_url)}${attr("alt", event.title)} class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" loading="lazy"/>`);
    } else {
      $$renderer2.push(`<!--[-1--><div class="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink via-[#222733] to-[#342322] p-5 text-white"><span class="w-fit rounded-full bg-white/12 px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase backdrop-blur-xs">${escape_html(getCategoryLabel(event.category))}</span> <p class="line-clamp-2 text-lg font-extrabold tracking-tight text-white/95">${escape_html(event.title)}</p></div>`);
    }
    $$renderer2.push(`<!--]--> `);
    if (event.banner_url) {
      $$renderer2.push(`<!--[0--><span class="absolute top-3 left-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">${escape_html(getCategoryLabel(event.category))}</span>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <div class="flex flex-1 flex-col p-4"><div class="flex items-center gap-2 text-xs font-medium text-muted"><span>${escape_html(formatDateShort(event.start_time))}</span> <span aria-hidden="true">•</span> <span class="truncate">${escape_html(event.city)}</span></div> <h3 class="mt-1.5 line-clamp-2 text-base font-bold text-ink transition group-hover:text-brand">${escape_html(event.title)}</h3> <p class="mt-1 truncate text-xs text-muted">${escape_html(event.venue_name)}</p> <p class="mt-2 text-xs font-medium text-muted">Oleh ${escape_html(event.organizer_name)}</p> <div class="ticket-divider mt-auto pt-3.5 mt-4 flex items-center justify-between"><span class="font-mono text-sm font-semibold tabular-nums text-ink">${escape_html(priceLabel())}</span> <span class="text-xs font-semibold text-brand group-hover:underline">Lihat Tiket →</span></div></div></a>`);
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let searchQuery = "";
    let cityQuery = "";
    function buildFilterUrl(overrides) {
      const params = new URLSearchParams();
      const q = overrides.q ?? searchQuery.trim();
      const category = overrides.category ?? data.filters.category;
      const city = overrides.city ?? cityQuery.trim();
      const nextPage = overrides.page ?? 1;
      if (q) params.set("q", q);
      if (category) params.set("category", category);
      if (city) params.set("city", city);
      if (nextPage > 1) params.set("page", String(nextPage));
      const qs = params.toString();
      return qs ? `/?${qs}` : "/";
    }
    const hasActiveFilters = derived(() => Boolean(data.filters.q || data.filters.category || data.filters.city));
    head("1uha8ag", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Jelajah Event — LokaTiket</title>`);
      });
    });
    $$renderer2.push(`<section class="border-b border-border bg-surface"><div class="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"><div class="max-w-2xl"><span class="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand"><span class="h-1.5 w-1.5 rounded-full bg-brand"></span> Katalog Event Terkurasi &amp; E-Ticket QR Instan</span> <h1 class="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">Temukan konser, workshop, dan event terbaik di kotamu.</h1> <p class="mt-3 text-base text-muted sm:text-lg">Kuota terkunci aman 15 menit saat checkout, pembayaran transparan, dan e-ticket QR siap
				dipindai di pintu masuk.</p></div> <form class="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-border bg-canvas p-3 sm:grid-cols-12"><div class="sm:col-span-6"><label for="search-q" class="sr-only">Cari judul event atau venue</label> <input id="search-q" type="search"${attr("value", searchQuery)} placeholder="Cari konser, seminar, atau nama venue..." class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"/></div> <div class="sm:col-span-4"><label for="search-city" class="sr-only">Kota</label> <input id="search-city" type="text"${attr("value", cityQuery)} placeholder="Filter kota (mis. Jakarta, Bandung)" class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"/></div> <div class="sm:col-span-2"><button type="submit" class="w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover">Cari Event</button></div></form> <div class="mt-5 flex flex-wrap items-center gap-2"><a${attr("href", buildFilterUrl({ category: "", page: 1 }))}${attr_class(`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${data.filters.category === "" ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"}`)}>Semua Kategori</a> <!--[-->`);
    const each_array = ensure_array_like(EVENT_CATEGORIES);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let cat = each_array[$$index];
      $$renderer2.push(`<a${attr("href", buildFilterUrl({ category: cat.value, page: 1 }))}${attr_class(`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${data.filters.category === cat.value ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"}`)}>${escape_html(cat.label)}</a>`);
    }
    $$renderer2.push(`<!--]--></div></div></section> <section class="mx-auto max-w-6xl px-4 py-10 sm:px-6"><div class="mb-6 flex flex-wrap items-center justify-between gap-3"><div><h2 class="text-xl font-bold text-ink">Event Tayang</h2> <p class="mt-0.5 text-sm text-muted">Menampilkan ${escape_html(data.events.length)} dari ${escape_html(data.meta.total_items)} acara aktif</p></div> `);
    if (hasActiveFilters()) {
      $$renderer2.push(`<!--[0--><a href="/" class="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-border-strong hover:text-ink">Reset Filter</a>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> `);
    if (data.loadError) {
      $$renderer2.push("<!--[0-->");
      {
        let action = function($$renderer3) {
          $$renderer3.push(`<a${attr("href", buildFilterUrl({ page: data.filters.page }))} class="inline-flex rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ink/90">Coba Lagi</a>`);
        };
        StateFeedback($$renderer2, {
          variant: "error",
          title: "Tidak dapat memuat katalog event",
          description: data.loadError,
          action
        });
      }
    } else if (data.events.length === 0) {
      $$renderer2.push("<!--[1-->");
      {
        let action = function($$renderer3) {
          if (hasActiveFilters()) {
            $$renderer3.push(`<!--[0--><a href="/" class="inline-flex rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover">Lihat Semua Event</a>`);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]-->`);
        };
        StateFeedback($$renderer2, {
          variant: "empty",
          title: hasActiveFilters() ? "Tidak ada event yang cocok" : "Belum ada event yang tayang",
          description: hasActiveFilters() ? "Coba ubah kata kunci pencarian, kota, atau kategori yang dipilih." : "Event baru dari penyelenggara terverifikasi akan segera hadir di sini.",
          action
        });
      }
    } else {
      $$renderer2.push(`<!--[-1--><div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
      const each_array_1 = ensure_array_like(data.events);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let eventItem = each_array_1[$$index_1];
        EventCard($$renderer2, { event: eventItem });
      }
      $$renderer2.push(`<!--]--></div> `);
      if (data.meta.total_pages > 1) {
        $$renderer2.push(`<!--[0--><nav class="mt-10 flex items-center justify-center gap-2" aria-label="Pagination katalog event">`);
        if (data.meta.page > 1) {
          $$renderer2.push(`<!--[0--><a${attr("href", buildFilterUrl({ page: data.meta.page - 1 }))} class="rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-semibold text-ink hover:bg-surface-subtle">← Sebelumnya</a>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <span class="px-3 font-mono text-xs font-medium text-muted">Halaman ${escape_html(data.meta.page)} / ${escape_html(data.meta.total_pages)}</span> `);
        if (data.meta.page < data.meta.total_pages) {
          $$renderer2.push(`<!--[0--><a${attr("href", buildFilterUrl({ page: data.meta.page + 1 }))} class="rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-semibold text-ink hover:bg-surface-subtle">Berikutnya →</a>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></nav>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></section>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-C2j5H65b.js.map
