import { describe, expect, expectTypeOf, it, vi } from "vitest";

import { filterIterable } from "../src/index.js";

describe("filterIterable", () => {
  it("filters lazily with source indexes", () => {
    const predicate = vi.fn<(value: number, index: number) => boolean>(
      (_, index) => index % 2 === 0,
    );
    const result = filterIterable([10, 20, 30], predicate);
    expect(predicate).not.toHaveBeenCalled();
    expect([...result]).toEqual([10, 30]);
    expect(predicate).toHaveBeenNthCalledWith(2, 20, 1);
  });

  it("supports type guards", () => {
    const result = filterIterable(
      [1, "two", 3],
      (value): value is string => typeof value === "string",
    );
    expectTypeOf(result).toEqualTypeOf<Generator<string, void, undefined>>();
    expect([...result]).toEqual(["two"]);
  });

  it("handles empty iterables", () => {
    expect([...filterIterable([], () => true)]).toEqual([]);
  });
});
