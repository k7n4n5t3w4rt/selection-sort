import { AsyncSubject } from '../AsyncSubject.js';
import { multicast } from './multicast.js';
export function publishLast() {
    return source => multicast(new AsyncSubject())(source);
}
//# sourceMappingURL=publishLast.js.map