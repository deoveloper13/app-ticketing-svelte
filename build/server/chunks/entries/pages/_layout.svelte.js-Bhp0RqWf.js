import { $ as head, a0 as attr_class, a1 as escape_html, a2 as attr, X as derived } from '../../chunks/index.js-BtEjJNNH.js';
import '../../chunks/exports.js-CIIDrYLb.js';
import '../../chunks/utils2.js-ejsMtG81.js';
import '../../chunks/utils.js-CMmVKxCC.js';
import '../../chunks/root.js-1oRd7CGk.js';
import '../../chunks/state.svelte.js-T5SVog3r.js';
import { p as page } from '../../chunks/index2.js-CYvdIV18.js';

function Footer($$renderer) {
  $$renderer.push(`<footer class="mt-16 border-t border-border bg-surface"><div class="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6"><div><span class="font-bold text-ink">LokaTiket</span> <span class="mx-2 text-border-strong">•</span> <span>Marketplace Tiket Event dengan Anti-Overselling &amp; Escrow Aman</span></div> <div class="flex items-center gap-4 text-xs font-medium"><a href="/" class="hover:text-ink">Katalog</a> <a href="/eo" class="hover:text-ink">Untuk Penyelenggara</a> <a href="/my-tickets" class="hover:text-ink">E-Ticket Saya</a></div></div></footer>`);
}
function Navbar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { user } = $$props;
    let mobileOpen = false;
    let loggingOut = false;
    const currentPath = derived(() => page.url.pathname);
    function isActive(href) {
      if (href === "/") return currentPath() === "/";
      return currentPath().startsWith(href);
    }
    $$renderer2.push(`<header class="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur-md"><div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"><a href="/" class="flex items-center gap-2.5 text-ink"><span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white shadow-xs" aria-hidden="true"><svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9.5A2.5 2.5 0 0 1 6.5 7h11A2.5 2.5 0 0 1 20 9.5v1.2a1.8 1.8 0 0 0 0 3.6v1.2A2.5 2.5 0 0 1 17.5 18h-11A2.5 2.5 0 0 1 4 15.5v-1.2a1.8 1.8 0 0 0 0-3.6V9.5Z"></path><path d="M15 7.5v10" stroke-dasharray="2 2"></path></svg></span> <span class="text-lg font-extrabold tracking-tight">LokaTiket</span></a> <nav class="hidden items-center gap-1 md:flex" aria-label="Navigasi utama"><a href="/"${attr_class(`rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive("/") ? "bg-surface-subtle text-ink" : "text-muted hover:bg-surface-subtle/70 hover:text-ink"}`)}>Jelajah Event</a> `);
    if (user) {
      $$renderer2.push(`<!--[0--><a href="/my-tickets"${attr_class(`rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive("/my-tickets") ? "bg-surface-subtle text-ink" : "text-muted hover:bg-surface-subtle/70 hover:text-ink"}`)}>Tiket Saya</a> `);
      if (user.role === "eo" || user.role === "admin") {
        $$renderer2.push(`<!--[0--><a href="/eo"${attr_class(`rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive("/eo") ? "bg-surface-subtle text-ink" : "text-muted hover:bg-surface-subtle/70 hover:text-ink"}`)}>Dashboard EO</a>`);
      } else {
        $$renderer2.push(`<!--[-1--><a href="/eo" class="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition hover:bg-surface-subtle/70 hover:text-ink">Buat Event</a>`);
      }
      $$renderer2.push(`<!--]--> `);
      if (user.role === "admin") {
        $$renderer2.push(`<!--[0--><a href="/admin"${attr_class(`rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive("/admin") ? "bg-brand-soft text-brand" : "text-brand hover:bg-brand-soft/70"}`)}>Panel Admin</a>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></nav> <div class="hidden items-center gap-2.5 md:flex">`);
    if (user) {
      $$renderer2.push(`<!--[0--><div class="flex items-center gap-2 rounded-full border border-border bg-canvas px-3 py-1.5"><span class="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-white uppercase">${escape_html(user.name.slice(0, 1))}</span> <div class="max-w-[140px] truncate text-xs font-semibold text-ink">${escape_html(user.name)}</div> <span class="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-muted">${escape_html(user.role)}</span></div> <button type="button"${attr("disabled", loggingOut, true)} class="cursor-pointer rounded-lg border border-border px-3 py-1.5 text-sm font-semibold text-muted transition hover:border-border-strong hover:text-ink disabled:opacity-50">${escape_html("Keluar")}</button>`);
    } else {
      $$renderer2.push(`<!--[-1--><a href="/login" class="rounded-lg px-3.5 py-2 text-sm font-semibold text-ink transition hover:bg-surface-subtle">Masuk</a> <a href="/register" class="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover">Daftar</a>`);
    }
    $$renderer2.push(`<!--]--></div> <button type="button" class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink md:hidden" aria-label="Buka menu navigasi"${attr("aria-expanded", mobileOpen)}><svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">`);
    {
      $$renderer2.push(`<!--[-1--><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"></path>`);
    }
    $$renderer2.push(`<!--]--></svg></button></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></header>`);
  });
}
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data, children } = $$props;
    head("12qhfyh", $$renderer2, ($$renderer3) => {
      $$renderer3.push(`<link rel="icon" type="image/svg+xml" href="/favicon.svg"/>`);
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>LokaTiket — Marketplace Tiket Event</title>`);
      });
    });
    $$renderer2.push(`<div class="flex min-h-screen flex-col">`);
    Navbar($$renderer2, { user: data.user });
    $$renderer2.push(`<!----> <main class="flex-1">`);
    children($$renderer2);
    $$renderer2.push(`<!----></main> `);
    Footer($$renderer2);
    $$renderer2.push(`<!----></div>`);
  });
}

export { _layout as default };
//# sourceMappingURL=_layout.svelte.js-Bhp0RqWf.js.map
