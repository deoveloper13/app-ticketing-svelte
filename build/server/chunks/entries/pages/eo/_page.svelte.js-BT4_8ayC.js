import { $ as head, a2 as attr, a1 as escape_html, a3 as ensure_array_like, a0 as attr_class, a4 as stringify, X as derived } from '../../../chunks/index.js-BtEjJNNH.js';
import '../../../chunks/exports.js-CIIDrYLb.js';
import '../../../chunks/utils2.js-ejsMtG81.js';
import '../../../chunks/utils.js-CMmVKxCC.js';
import '../../../chunks/root.js-1oRd7CGk.js';
import '../../../chunks/state.svelte.js-T5SVog3r.js';
import { S as StateFeedback } from '../../../chunks/StateFeedback.js-C3uBtNgr.js';
import { S as StatusBadge } from '../../../chunks/StatusBadge.js-CYZfyLDY.js';
import { a as getCategoryLabel, f as formatDateShort } from '../../../chunks/format.js-B09e5LlX.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const user = derived(() => data.user);
    const isVerified = derived(() => user()?.organizer_profile?.kyc_status === "verified");
    let organizationName = "";
    let bankName = "BCA";
    let bankAccountNumber = "";
    let bankAccountHolder = "";
    let submitting = false;
    const statusFilters = [
      { value: "", label: "Semua" },
      { value: "draft", label: "Draf" },
      { value: "pending_review", label: "Menunggu Review" },
      { value: "published", label: "Tayang" },
      { value: "cancelled", label: "Dibatalkan" }
    ];
    head("ql5mlt", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Dashboard EO — LokaTiket</title>`);
      });
    });
    if (user()?.role === "buyer") {
      $$renderer2.push(`<!--[0--><div class="mx-auto max-w-xl"><div class="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8"><span class="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">Onboarding Event Organizer</span> <h1 class="mt-3 text-2xl font-extrabold text-ink">Daftar Sebagai Penyelenggara Event</h1> <p class="mt-1.5 text-sm text-muted">Lengkapi nama organisasi dan rekening pencairan dana untuk verifikasi KYC ringan oleh Admin.
				Nama pemilik rekening harus sesuai dengan identitas organisasi/penyelenggara.</p> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <form class="mt-6 space-y-4"><div><label for="org-name" class="block text-sm font-semibold text-ink">Nama Organisasi / Event Organizer</label> <input id="org-name" type="text" required=""${attr("minlength", 2)}${attr("maxlength", 150)}${attr("value", organizationName)} placeholder="Contoh: Nusantara Live Production" class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div> <div class="grid grid-cols-1 gap-4 sm:grid-cols-2"><div><label for="bank-name" class="block text-sm font-semibold text-ink">Nama Bank</label> <input id="bank-name" type="text" required=""${attr("minlength", 2)}${attr("maxlength", 50)}${attr("value", bankName)} placeholder="BCA / BNI / BRI / Mandiri" class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div> <div><label for="bank-acc" class="block text-sm font-semibold text-ink">Nomor Rekening</label> <input id="bank-acc" type="text" required=""${attr("minlength", 5)}${attr("maxlength", 50)}${attr("value", bankAccountNumber)} placeholder="1234567890" class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div></div> <div><label for="bank-holder" class="block text-sm font-semibold text-ink">Nama Pemilik Rekening</label> <input id="bank-holder" type="text" required=""${attr("minlength", 2)}${attr("maxlength", 150)}${attr("value", bankAccountHolder)} placeholder="PT Nusantara Live Indonesia" class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"/></div> <button type="submit"${attr("disabled", submitting, true)} class="mt-2 w-full cursor-pointer rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-hover disabled:opacity-60">${escape_html("Ajukan Profil EO & Verifikasi KYC")}</button></form></div></div>`);
    } else if (user()?.role === "admin") {
      $$renderer2.push("<!--[1-->");
      {
        let action = function($$renderer3) {
          $$renderer3.push(`<a href="/admin" class="inline-flex rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover">Buka Panel Admin →</a>`);
        };
        StateFeedback($$renderer2, {
          variant: "empty",
          title: "Anda sedang masuk sebagai Admin Platform",
          description: "Gunakan Panel Admin untuk meninjau KYC EO, memoderasi event, dan memproses payout.",
          action
        });
      }
    } else if (user()?.role === "eo") {
      $$renderer2.push(`<!--[2--><div class="grid grid-cols-1 gap-4 sm:grid-cols-3"><div class="rounded-2xl border border-border bg-surface p-4"><p class="text-xs font-semibold text-muted">Status Verifikasi KYC</p> <div class="mt-2">`);
      if (user().organizer_profile) {
        $$renderer2.push("<!--[0-->");
        StatusBadge($$renderer2, { status: user().organizer_profile.kyc_status });
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div></div> <div class="rounded-2xl border border-border bg-surface p-4"><p class="text-xs font-semibold text-muted">Total Event Dibuat</p> <p class="mt-1 font-mono text-2xl font-extrabold tabular-nums text-ink">${escape_html(data.meta.total_items)}</p></div> <div class="rounded-2xl border border-border bg-surface p-4"><p class="text-xs font-semibold text-muted">Skema Pencairan Dana</p> <p class="mt-1 text-sm font-bold text-ink">`);
      if ((user().organizer_profile?.completed_events_count ?? 0) === 0) {
        $$renderer2.push(`<!--[0-->EO Baru — Bertahap 80% (H+1) &amp; 20% (H+5)`);
      } else {
        $$renderer2.push(`<!--[-1-->EO Berpengalaman — Penuh 100% (H+1)`);
      }
      $$renderer2.push(`<!--]--></p></div></div> <div class="mt-8 flex flex-wrap items-center justify-between gap-4"><div class="flex flex-wrap items-center gap-2"><!--[-->`);
      const each_array_1 = ensure_array_like(statusFilters);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let f = each_array_1[$$index_1];
        $$renderer2.push(`<a${attr("href", f.value ? `/eo?status=${f.value}` : "/eo")}${attr_class(`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${data.statusFilter === f.value ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink"}`)}>${escape_html(f.label)}</a>`);
      }
      $$renderer2.push(`<!--]--></div> `);
      if (isVerified()) {
        $$renderer2.push(`<!--[0--><a href="/eo/events/new" class="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-hover">+ Buat Event Baru</a>`);
      } else {
        $$renderer2.push(`<!--[-1--><span class="cursor-not-allowed rounded-xl border border-border bg-surface-subtle px-4 py-2.5 text-xs font-semibold text-muted" title="Tunggu KYC disetujui Admin untuk membuat event">+ Buat Event (Menunggu KYC Verified)</span>`);
      }
      $$renderer2.push(`<!--]--></div> <div class="mt-6">`);
      if (data.loadError) {
        $$renderer2.push("<!--[0-->");
        StateFeedback($$renderer2, {
          variant: "error",
          title: "Gagal memuat daftar event EO",
          description: data.loadError
        });
      } else if (data.events.length === 0) {
        $$renderer2.push("<!--[1-->");
        {
          let action = function($$renderer3) {
            if (isVerified()) {
              $$renderer3.push(`<!--[0--><a href="/eo/events/new" class="inline-flex rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover">Buat Event Pertama</a>`);
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]-->`);
          };
          StateFeedback($$renderer2, {
            variant: "empty",
            title: "Belum ada event",
            description: isVerified() ? "Mulai buat draf event pertama Anda, tambahkan kategori tiket, lalu ajukan moderasi." : "Setelah KYC Anda disetujui Admin, Anda dapat membuat dan memublikasikan event di sini.",
            action
          });
        }
      } else {
        $$renderer2.push(`<!--[-1--><div class="space-y-4"><!--[-->`);
        const each_array_2 = ensure_array_like(data.events);
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let ev = each_array_2[$$index_2];
          $$renderer2.push(`<article class="rounded-2xl border border-border bg-surface p-5"><div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-2">`);
          StatusBadge($$renderer2, { status: ev.status });
          $$renderer2.push(`<!----> <span class="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[11px] font-semibold text-muted">${escape_html(getCategoryLabel(ev.category))}</span> <span class="text-xs text-muted">${escape_html(formatDateShort(ev.start_time))} • ${escape_html(ev.city)}</span></div> <h2 class="mt-2 text-lg font-extrabold text-ink">${escape_html(ev.title)}</h2> <p class="mt-0.5 text-xs text-muted">${escape_html(ev.venue_name)} • ${escape_html(ev.ticket_tiers.length)} kategori tiket • Model komisi: <strong>${escape_html(ev.fee_model === "buyer_pays" ? "Ditanggung Pembeli" : "Ditanggung EO")}</strong></p> `);
          if (ev.moderation_note) {
            $$renderer2.push(`<!--[0--><div class="mt-3 rounded-xl border border-warning/30 bg-warning-soft px-3.5 py-2 text-xs text-ink"><strong class="text-warning">Catatan Moderasi Admin:</strong> ${escape_html(ev.moderation_note)}</div>`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div> <div class="flex flex-wrap items-center gap-2"><a${attr("href", `/eo/events/${stringify(ev.id)}`)} class="rounded-xl bg-ink px-3.5 py-2 text-xs font-semibold text-white hover:bg-ink/90">Kelola &amp; Monitoring</a> `);
          if (ev.status === "published") {
            $$renderer2.push(`<!--[0--><a${attr("href", `/eo/events/${stringify(ev.id)}/scanner`)} class="rounded-xl bg-brand px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-hover">QR Scanner</a> <a${attr("href", `/events/${stringify(ev.slug)}`)} class="rounded-xl border border-border px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-subtle">Halaman Publik ↗</a>`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div></div></article>`);
        }
        $$renderer2.push(`<!--]--></div>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-BT4_8ayC.js.map
