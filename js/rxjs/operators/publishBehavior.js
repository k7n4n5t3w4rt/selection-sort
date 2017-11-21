import { BehaviorSubject } from '../BehaviorSubject.js';
import { multicast } from './multicast.js';
/**
 * @param value
 * @return {ConnectableObservable<T>}
 * @method publishBehavior
 * @owner Observable
 */
export function publishBehavior(value) {
  return source => multicast(new BehaviorSubject(value))(source);
}
//# sourceMappingURL=publishBehavior.js.map