import { a2 as attr, a1 as escape_html } from './index.js-BtEjJNNH.js';

function StateFeedback($$renderer, $$props) {
  let { variant, title, description, action } = $$props;
  $$renderer.push(`<div class="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface px-6 py-12 text-center"${attr("role", variant === "error" ? "alert" : "status")}>`);
  if (variant === "loading") {
    $$renderer.push(`<!--[0--><div class="mb-4 h-9 w-9 animate-spin rounded-full border-3 border-border border-t-brand" aria-hidden="true"></div>`);
  } else if (variant === "error") {
    $$renderer.push(`<!--[1--><div class="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-danger-soft text-danger" aria-hidden="true"><svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v5" stroke-linecap="round"></path><circle cx="12" cy="16.5" r="0.8" fill="currentColor" stroke="none"></circle></svg></div>`);
  } else {
    $$renderer.push(`<!--[-1--><div class="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-subtle text-muted" aria-hidden="true"><svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9.5A2.5 2.5 0 0 1 6.5 7h11A2.5 2.5 0 0 1 20 9.5v1.2a1.8 1.8 0 0 0 0 3.6v1.2A2.5 2.5 0 0 1 17.5 18h-11A2.5 2.5 0 0 1 4 15.5v-1.2a1.8 1.8 0 0 0 0-3.6V9.5Z"></path><path d="M15 7.5v10" stroke-dasharray="2 2"></path></svg></div>`);
  }
  $$renderer.push(`<!--]--> <h3 class="text-base font-bold text-ink">${escape_html(title)}</h3> `);
  if (description) {
    $$renderer.push(`<!--[0--><p class="mt-1.5 max-w-md text-sm text-muted">${escape_html(description)}</p>`);
  } else {
    $$renderer.push("<!--[-1-->");
  }
  $$renderer.push(`<!--]--> `);
  if (action) {
    $$renderer.push(`<!--[0--><div class="mt-5">`);
    action($$renderer);
    $$renderer.push(`<!----></div>`);
  } else {
    $$renderer.push("<!--[-1-->");
  }
  $$renderer.push(`<!--]--></div>`);
}

export { StateFeedback as S };
//# sourceMappingURL=StateFeedback.js-C3uBtNgr.js.map
