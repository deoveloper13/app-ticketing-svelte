import { O as noop } from './index.js-BtEjJNNH.js';
import './exports.js-CIIDrYLb.js';
import './utils.js-CMmVKxCC.js';
import './root.js-1oRd7CGk.js';

const is_legacy = noop.toString().includes("$$") || /function \w+\(\) \{\}/.test(noop.toString());
const placeholder_url = "a:";
if (is_legacy) {
  ({
    url: new URL(placeholder_url)
  });
} else {
  new class Page {
    data = {};
    form = null;
    error = null;
    params = {};
    route = { id: null };
    state = {};
    status = -1;
    url = new URL(placeholder_url);
  }();
}
//# sourceMappingURL=state.svelte.js-T5SVog3r.js.map
