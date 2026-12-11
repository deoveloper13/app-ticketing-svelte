import { $ as head, a2 as attr, a1 as escape_html, a3 as ensure_array_like, a0 as attr_class, a6 as ssr_context } from '../../../../../../chunks/index.js-BtEjJNNH.js';
import '../../../../../../chunks/format.js-B09e5LlX.js';
import '../../../../../../chunks/utils.js-CMmVKxCC.js';
import '../../../../../../chunks/utils2.js-ejsMtG81.js';

function onDestroy(fn) {
  /** @type {SSRContext} */
  ssr_context.r.on_destroy(fn);
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let checkedInCount = 0;
    let totalSold = 0;
    let manualToken = "";
    let validating = false;
    let cameraActive = false;
    let cameraStarting = false;
    let recentLogs = [];
    async function stopCamera() {
      {
        cameraActive = false;
        return;
      }
    }
    onDestroy(() => {
      void stopCamera();
    });
    head("4p43us", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>QR Scanner — ${escape_html(data.eventTitle)}</title>`);
      });
    });
    $$renderer2.push(`<div class="min-h-[calc(100vh-4rem)] bg-ink text-white"><div class="mx-auto max-w-xl px-4 py-6"><div class="flex items-center justify-between gap-3 border-b border-white/15 pb-4"><div class="min-w-0"><a${attr("href", data.user?.role === "admin" ? "/admin" : `/eo/events/${data.eventId}`)} class="text-xs font-semibold text-white/70 hover:text-white">← Kembali ke Event</a> <h1 class="mt-1 truncate text-lg font-extrabold">${escape_html(data.eventTitle)}</h1></div> <div class="flex items-center gap-3"><div class="rounded-xl bg-white/10 px-3 py-1.5 text-right"><p class="text-[10px] font-semibold uppercase tracking-wide text-white/70">Check-In</p> <p class="font-mono text-sm font-extrabold tabular-nums">${escape_html(checkedInCount)} / ${escape_html(totalSold)}</p></div> <button type="button" class="cursor-pointer rounded-xl border border-white/20 px-2.5 py-2 text-xs font-semibold text-white/85 hover:bg-white/10" title="Toggle suara notifikasi">${escape_html("🔊")}</button></div></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <section class="mt-5 rounded-2xl border border-white/15 bg-white/5 p-4"><div class="mb-3 flex items-center justify-between"><h2 class="text-sm font-bold">Pemindai Kamera QR</h2> `);
    if (cameraActive) {
      $$renderer2.push(`<!--[0--><button type="button" class="cursor-pointer rounded-lg bg-danger px-3 py-1.5 text-xs font-bold text-white">Hentikan Kamera</button>`);
    } else {
      $$renderer2.push(`<!--[-1--><button type="button"${attr("disabled", cameraStarting, true)} class="cursor-pointer rounded-lg bg-brand px-3.5 py-1.5 text-xs font-bold text-white hover:bg-brand-hover disabled:opacity-60">${escape_html("Aktifkan Kamera")}</button>`);
    }
    $$renderer2.push(`<!--]--></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <div id="qr-reader-region" class="min-h-[220px] w-full overflow-hidden rounded-xl bg-black/50"></div> `);
    if (!cameraActive && !cameraStarting) {
      $$renderer2.push(`<!--[0--><p class="mt-2.5 text-center text-xs text-white/60">Tekan <strong>Aktifkan Kamera</strong> untuk memindai QR Code e-ticket peserta secara
					otomatis.</p>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></section> <form class="mt-5 rounded-2xl border border-white/15 bg-white/5 p-4"><label for="manual-qr-input" class="block text-xs font-bold uppercase tracking-wide text-white/80">Fallback Input Kode Manual (UUIDv4)</label> <div class="mt-2 flex gap-2"><input id="manual-qr-input" type="text" required=""${attr("value", manualToken)} placeholder="550e8400-e29b-41d4-a716-446655440000" class="min-w-0 flex-1 rounded-xl border border-white/20 bg-black/40 px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-white/40 focus:border-brand focus:outline-none"/> <button type="submit"${attr("disabled", validating, true)} class="cursor-pointer rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-ink hover:bg-white/90 disabled:opacity-60">${escape_html("Validasi")}</button></div></form> `);
    if (recentLogs.length > 0) {
      $$renderer2.push(`<!--[0--><section class="mt-6"><h3 class="text-xs font-bold uppercase tracking-wide text-white/60">Riwayat Pemindaian Terakhir (${escape_html(recentLogs.length)})</h3> <div class="mt-2.5 space-y-2"><!--[-->`);
      const each_array = ensure_array_like(recentLogs);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let log = each_array[$$index];
        $$renderer2.push(`<div class="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs"><div class="min-w-0"><p class="truncate font-bold">${escape_html(log.attendeeName ?? log.headline)}</p> <p class="truncate text-[11px] text-white/65">${escape_html(log.tierName ? `${log.tierName} • ` : "")}${escape_html(log.detail)}</p></div> <span${attr_class(`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${log.kind === "success" ? "bg-success/25 text-emerald-300" : log.kind === "duplicate" ? "bg-warning/25 text-amber-300" : "bg-danger/25 text-red-300"}`)}>${escape_html(log.kind === "success" ? "OK" : log.kind === "duplicate" ? "DUPLIKAT" : "GAGAL")}</span></div>`);
      }
      $$renderer2.push(`<!--]--></div></section>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-CsNhYOHR.js.map
