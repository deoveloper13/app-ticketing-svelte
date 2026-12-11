import { a5 as attr_style, a4 as stringify } from './index.js-BtEjJNNH.js';

function QrCode($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { value, size = 180, alt = "QR Code E-Ticket" } = $$props;
    $$renderer2.push(`<div class="inline-flex items-center justify-center overflow-hidden rounded-xl border border-border bg-white p-2"${attr_style(`width: ${stringify(size + 16)}px; height: ${stringify(size + 16)}px;`)}>`);
    {
      $$renderer2.push(`<!--[-1--><div class="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-brand"></div>`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { QrCode as Q };
//# sourceMappingURL=QrCode.js-BlIAUMcJ.js.map
