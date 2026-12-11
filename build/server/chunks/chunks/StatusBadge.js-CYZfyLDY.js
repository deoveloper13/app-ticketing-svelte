import { a0 as attr_class, a4 as stringify, a1 as escape_html, X as derived } from './index.js-BtEjJNNH.js';
import { g as getStatusMeta } from './format.js-B09e5LlX.js';

function StatusBadge($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { status, label, tone } = $$props;
    const meta = derived(() => getStatusMeta(status));
    const resolvedLabel = derived(() => label ?? meta().label);
    const resolvedTone = derived(() => tone ?? meta().tone);
    const toneClasses = {
      neutral: "bg-surface-subtle text-muted border-border",
      brand: "bg-brand-soft text-brand border-brand/20",
      success: "bg-success-soft text-success border-success/20",
      warning: "bg-warning-soft text-warning border-warning/20",
      danger: "bg-danger-soft text-danger border-danger/20"
    };
    $$renderer2.push(`<span${attr_class(`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight ${stringify(toneClasses[resolvedTone()])}`)}>${escape_html(resolvedLabel())}</span>`);
  });
}

export { StatusBadge as S };
//# sourceMappingURL=StatusBadge.js-CYZfyLDY.js.map
