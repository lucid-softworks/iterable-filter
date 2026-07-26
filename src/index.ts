export type IterablePredicate<TValue> = (
  value: TValue,
  index: number,
) => boolean;

export function filterIterable<TValue, TMatch extends TValue>(
  values: Iterable<TValue>,
  predicate: (value: TValue, index: number) => value is TMatch,
): Generator<TMatch, void, undefined>;
export function filterIterable<TValue>(
  values: Iterable<TValue>,
  predicate: IterablePredicate<TValue>,
): Generator<TValue, void, undefined>;
/** Lazily yields values accepted by the predicate. */
export function* filterIterable<TValue>(
  values: Iterable<TValue>,
  predicate: IterablePredicate<TValue>,
): Generator<TValue, void, undefined> {
  let index = 0;
  for (const value of values) {
    if (predicate(value, index)) {
      yield value;
    }
    index += 1;
  }
}
