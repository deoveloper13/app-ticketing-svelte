import { $ as head, a2 as attr, a1 as escape_html } from '../../../chunks/index.js-BtEjJNNH.js';
import '../../../chunks/exports.js-CIIDrYLb.js';
import '../../../chunks/utils2.js-ejsMtG81.js';
import '../../../chunks/utils.js-CMmVKxCC.js';
import '../../../chunks/root.js-1oRd7CGk.js';
import '../../../chunks/state.svelte.js-T5SVog3r.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let name = "";
    let email = "";
    let password = "";
    let submitting = false;
    head("52fghe", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Daftar Akun — LokaTiket</title>`);
      });
    });
    $$renderer2.push(`<section class="mx-auto flex max-w-md flex-col px-4 py-14 sm:px-6"><div class="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8"><div class="mb-6"><h1 class="text-2xl font-extrabold text-ink">Buat Akun Baru</h1> <p class="mt-1 text-sm text-muted">Daftar untuk membeli tiket acara favorit atau mendaftar sebagai Event Organizer.</p></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <form class="space-y-4"><div><label for="reg-name" class="block text-sm font-semibold text-ink">Nama Lengkap</label> <input id="reg-name" type="text" required=""${attr("minlength", 2)}${attr("maxlength", 150)} autocomplete="name"${attr("value", name)} placeholder="Budi Santoso" class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-surface focus:outline-none"/></div> <div><label for="reg-email" class="block text-sm font-semibold text-ink">Email</label> <input id="reg-email" type="email" required="" autocomplete="email"${attr("value", email)} placeholder="nama@email.com" class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-surface focus:outline-none"/></div> <div><label for="reg-password" class="block text-sm font-semibold text-ink">Password</label> <input id="reg-password" type="password" required=""${attr("minlength", 8)}${attr("maxlength", 128)} autocomplete="new-password"${attr("value", password)} placeholder="Minimal 8 karakter" class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-surface focus:outline-none"/></div> <button type="submit"${attr("disabled", submitting, true)} class="mt-2 w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60">${escape_html("Daftar Akun")}</button></form> <p class="mt-6 text-center text-sm text-muted">Sudah punya akun? <a href="/login" class="font-semibold text-brand hover:underline">Masuk di sini</a></p></div></section>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte.js-BFjHvBXB.js.map
