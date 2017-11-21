import { root } from './root.js';
import { MapPolyfill } from './MapPolyfill.js';
export const Map = root.Map || (() => MapPolyfill)();
//# sourceMappingURL=Map.js.map