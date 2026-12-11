import { $ as head, a3 as ensure_array_like, a2 as attr, a1 as escape_html, a0 as attr_class, X as derived } from '../../../chunks/index.js-BtEjJNNH.js';
import { S as StateFeedback } from '../../../chunks/StateFeedback.js-C3uBtNgr.js';
import { c as formatDateTime } from '../../../chunks/format.js-B09e5LlX.js';
import '../../../chunks/utils.js-CMmVKxCC.js';
import '../../../chunks/utils2.js-ejsMtG81.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const queues = derived(() => [
      {
        title: "Antrean Verifikasi KYC EO",
        count: data.pendingKycCount,
        href: "/admin/organizers",
        hint: "Cocokkan nama rekening & identitas penyelenggara"
      },
      {
        title: "Event Menunggu Moderasi",
        count: data.pendingEventCount,
        href: "/admin/events",
        hint: "Setujui tayang atau minta revisi draf event"
      },
      {
        title: "Anomali Late Payment",
        count: data.pendingLatePaymentCount,
        href: "/admin/late-payments",
        hint: "Konversi ke tiket atau proses refund manual"
      },
      {
        title: "Pengajuan Payout EO",
        count: data.pendingPayoutCount,
        href: "/admin/payouts",
        hint: "Verifikasi termin H+1/H+5 & catat referensi transfer"
      }
    ]);
    head("1jef3w8", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Panel Admin — LokaTiket</title>`);
      });
    });
    $$renderer2.push(`<div class="space-y-8"><div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"><!--[-->`);
    const each_array = ensure_array_like(queues());
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let q = each_array[$$index];
      $$renderer2.push(`<a${attr("href", q.href)} class="group rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm"><p class="text-xs font-bold text-muted">${escape_html(q.title)}</p> <p${attr_class(`mt-2 font-mono text-3xl font-extrabold tabular-nums ${q.count > 0 ? "text-brand" : "text-ink"}`)}>${escape_html(q.count)}</p> <p class="mt-2 text-xs text-muted">${escape_html(q.hint)}</p> <p class="mt-3 text-xs font-bold text-brand group-hover:underline">Buka Antrean →</p></a>`);
    }
    $$renderer2.push(`<!--]--></div> <section class="rounded-2xl border border-border bg-surface p-6"><div class="flex items-center justify-between gap-3"><div><h2 class="text-base font-bold text-ink">Aktivitas Audit Terbaru</h2> <p class="text-xs text-muted">Catatan permanen aksi sensitif di seluruh platform.</p></div> <a href="/admin/audit-logs" class="text-xs font-bold text-brand hover:underline">Lihat Semua Log →</a></div> `);
    if (data.recentAudits.length === 0) {
      $$renderer2.push(`<!--[0--><div class="mt-4">`);
      StateFeedback($$renderer2, {
        variant: "empty",
        title: "Belum ada entri audit",
        description: "Setiap aksi KYC, moderasi, payout, dan perubahan tarif akan tercatat otomatis di sini."
      });
      $$renderer2.push(`<!----></div>`);
    } else {
      $$renderer2.push(`<!--[-1--><div class="mt-4 overflow-x-auto"><table class="w-full text-left text-xs"><thead class="border-b border-border text-muted"><tr><th class="py-2 pr-4 font-semibold">Waktu</th><th class="py-2 pr-4 font-semibold">Peran</th><th class="py-2 pr-4 font-semibold">Aksi</th><th class="py-2 pr-4 font-semibold">Entitas</th><th class="py-2 font-semibold">IP</th></tr></thead><tbody class="divide-y divide-border"><!--[-->`);
      const each_array_1 = ensure_array_like(data.recentAudits);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let log = each_array_1[$$index_1];
        $$renderer2.push(`<tr><td class="py-2.5 pr-4 whitespace-nowrap text-muted">${escape_html(formatDateTime(log.created_at))}</td><td class="py-2.5 pr-4 font-mono font-semibold uppercase text-ink">${escape_html(log.actor_role)}</td><td class="py-2.5 pr-4 font-mono font-bold text-brand">${escape_html(log.action)}</td><td class="py-2.5 pr-4 font-mono text-muted">${escape_html(log.entity_type)} `);
        if (log.entity_id) {
          $$renderer2.push(`<!--[0--><span class="text-[10px]">(${escape_html(log.entity_id.slice(0, 8))}…)</span>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></td><td class="py-2.5 font-mono text-[11px] text-muted">${escape_html(log.ip_address ?? "-")}</td></tr>`);
      }
      $$renderer2.push(`<!--]--></tbody></table></div>`);
    }
    $$renderer2.push(`<!--]--></section></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-QEpIunW5.js.map
