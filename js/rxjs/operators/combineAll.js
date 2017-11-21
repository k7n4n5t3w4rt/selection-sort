import { CombineLatestOperator } from '../operators/combineLatest.js';
export function combineAll(project) {
    return source => source.lift(new CombineLatestOperator(project));
}
//# sourceMappingURL=combineAll.js.map