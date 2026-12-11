import './state.svelte.js-T5SVog3r.js';
import './exports.js-CIIDrYLb.js';
import './utils2.js-ejsMtG81.js';
import './utils.js-CMmVKxCC.js';
import './root.js-1oRd7CGk.js';
import { _ as getContext } from './index.js-BtEjJNNH.js';

function context() {
  return getContext("__request__");
}
const page$1 = {
  get error() {
    return context().page.error;
  },
  get status() {
    return context().page.status;
  },
  get url() {
    return context().page.url;
  }
};
const page = page$1;

export { page as p };
//# sourceMappingURL=index2.js-CYvdIV18.js.map
