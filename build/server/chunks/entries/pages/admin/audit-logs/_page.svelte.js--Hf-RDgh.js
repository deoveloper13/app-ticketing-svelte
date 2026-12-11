import { $ as head, a2 as attr, a3 as ensure_array_like, a1 as escape_html } from '../../../../chunks/index.js-BtEjJNNH.js';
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
    let entityType = "";
    let actionQuery = "";
    let expandedId = null;
    function buildUrl(nextPage) {
      const params = new URLSearchParams();
      if (entityType.trim()) params.set("entity_type", entityType.trim());
      if (actionQuery.trim()) params.set("action", actionQuery.trim());
      if (nextPage > 1) params.set("page", String(nextPage));
      const qs = params.toString();
      return qs ? `/admin/audit-logs?${qs}` : "/admin/audit-logs";
    }
    head("j8xf1e", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Audit Logs — Panel Admin</title>`);
      });
    });
    $$renderer2.push(`<div class="space-y-5"><form class="grid grid-cols-1 gap-2.5 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-12"><input id="audit-entity-type" name="entity_type" type="text" aria-label="Filter entity_type"${attr("value", entityType)} placeholder="Filter entity_type (mis. organizer_profile, event, payout)" class="rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs sm:col-span-5"/> <input id="audit-action" name="action" type="text" aria-label="Filter action"${attr("value", actionQuery)} placeholder="Filter action (mis. kyc_approved, event_published)" class="rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs sm:col-span-5"/> <button type="submit" class="cursor-pointer rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white sm:col-span-2">Terapkan Filter</button></form> `);
    if (data.loadError) {
      $$renderer2.push("<!--[0-->");
      StateFeedback($$renderer2, {
        variant: "error",
        title: "Gagal memuat audit logs",
        description: data.loadError
      });
    } else if (data.logs.length === 0) {
      $$renderer2.push("<!--[1-->");
      StateFeedback($$renderer2, {
        variant: "empty",
        title: "Tidak ada log audit yang cocok",
        description: "Coba ubah kata kunci filter entity_type atau action."
      });
    } else {
      $$renderer2.push(`<!--[-1--><div class="space-y-2.5"><!--[-->`);
      const each_array = ensure_array_like(data.logs);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let log = each_array[$$index];
        const expanded = expandedId === log.id;
        $$renderer2.push(`<article class="rounded-2xl border border-border bg-surface p-4"><div class="flex flex-wrap items-center justify-between gap-2 text-xs"><div class="flex flex-wrap items-center gap-2"><span class="rounded bg-surface-subtle px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-ink">${escape_html(log.actor_role)}</span> <span class="font-mono font-bold text-brand">${escape_html(log.action)}</span> <span class="font-mono text-muted">${escape_html(log.entity_type)} `);
        if (log.entity_id) {
          $$renderer2.push(`<!--[0-->• ${escape_html(log.entity_id)}`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></span></div> <div class="flex items-center gap-3 text-[11px] text-muted"><span class="font-mono">${escape_html(log.ip_address ?? "-")}</span> <span>${escape_html(formatDateTime(log.created_at))}</span> `);
        if (log.before_data || log.after_data) {
          $$renderer2.push(`<!--[0--><button type="button" class="cursor-pointer font-semibold text-ink hover:underline">${escape_html(expanded ? "Sembunyikan Diff" : "Lihat Payload")}</button>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div></div> `);
        if (expanded) {
          $$renderer2.push(`<!--[0--><div class="mt-3 grid grid-cols-1 gap-3 border-t border-border pt-3 md:grid-cols-2"><div><p class="text-[11px] font-bold uppercase text-muted">Before</p> <pre class="mt-1 max-h-56 overflow-auto rounded-xl bg-canvas p-3 font-mono text-[11px] text-ink">${escape_html(log.before_data ? JSON.stringify(log.before_data, null, 2) : "null")}</pre></div> <div><p class="text-[11px] font-bold uppercase text-muted">After</p> <pre class="mt-1 max-h-56 overflow-auto rounded-xl bg-canvas p-3 font-mono text-[11px] text-ink">${escape_html(log.after_data ? JSON.stringify(log.after_data, null, 2) : "null")}</pre></div></div>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></article>`);
      }
      $$renderer2.push(`<!--]--></div> `);
      if (data.meta.total_pages > 1) {
        $$renderer2.push(`<!--[0--><nav class="flex items-center justify-center gap-2 pt-2" aria-label="Pagination audit logs">`);
        if (data.meta.page > 1) {
          $$renderer2.push(`<!--[0--><a${attr("href", buildUrl(data.meta.page - 1))} class="rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-subtle">← Sebelumnya</a>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <span class="px-3 font-mono text-xs text-muted">Halaman ${escape_html(data.meta.page)} / ${escape_html(data.meta.total_pages)}</span> `);
        if (data.meta.page < data.meta.total_pages) {
          $$renderer2.push(`<!--[0--><a${attr("href", buildUrl(data.meta.page + 1))} class="rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-subtle">Berikutnya →</a>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></nav>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js--Hf-RDgh.js.map
