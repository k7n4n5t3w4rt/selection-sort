import { publishBehavior as higherOrder } from '../operators/publishBehavior.js'
/**
 * @param value
 * @return {ConnectableObservable<T>}
 * @method publishBehavior
 * @owner Observable
 */
export function publishBehavior (value) {
  return higherOrder(value)(this)
}
// # sourceMappingURL=publishBehavior.js.map
