# @lucid-softworks/iterable-filter

Lazily filter any iterable, including predicates that narrow types.

```ts
import { filterIterable } from "@lucid-softworks/iterable-filter";

const active = filterIterable(users, (user) => user.active);
```
