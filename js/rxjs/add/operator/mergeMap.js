import { Observable } from '../../Observable.js';
import { mergeMap } from '../../operator/mergeMap.js';
Observable.prototype.mergeMap = mergeMap;
Observable.prototype.flatMap = mergeMap;
//# sourceMappingURL=mergeMap.js.map