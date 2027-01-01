# Changelog

## v5.0.0

### Breaking Changes

- `isPrime` now gives back `false` for anything that isn't a whole number
  - This includes numbers in a string, like `'7'`, you'll need to convert them to a `Number` first
- `sortBy` runs your function once per value instead of on every comparison
  - It also runs for a list with only one value, before it was skipped since there was nothing to compare
- `max` and `min` give back `NaN` when the list has one in it, like `Math.max` and `Math.min`
  - `maxBy` and `minBy` give back the first value your function returns `NaN` for
- `clamp` gives back `NaN` for `NaN` instead of the maximum
- `gcd` is never negative, `gcd(4, -6)` is now `2` instead of `-2`
- `omit` matches number keys like `pick` does, `omit([1], { 1: 'a', 2: 'b' })` is now `{ 2: 'b' }`
- `insert` counts back from the end with a negative index, like `adjust`, `update`, and `remove`. `insert(-1, 'x', [1, 2, 3])` is now `[1, 2, 'x', 3]` instead of adding to the end
- `prop` only gives back `undefined` for a `null` or `undefined` object, other falsy values are looked through like `path` does. `prop('length', '')` is now `0`
  - `propOr`, `propEq`, and `pluck` are built on it so they do the same
- `props` and `propSatisfies` treat a `null` or `undefined` object like `prop` does, instead of throwing
- `pick`, `plan`, `over`, `any`, `whole`, and `withDefaults` treat a `null` or `undefined` object as an empty one and return it instead of throwing
  - `pick` and `plan` give back `{}`, `withDefaults` gives back the defaults, and the others hand your functions `undefined`
- `max` and `min` keep the first value on a tie like `maxBy` and `minBy` do instead of keeping the last like they did
  - You'll only notice this with objects, like two dates for the same time
- `composeP` works with functions that aren't async, like `pipeP`
  - If the first function throws you get a rejected promise now, instead of an error right away
  - If the data is a promise it's waited for first, so your function is given its value instead of the promise

### Deprecated

- `sift` is deprecated and will be removed in `v6.0.0`, use `pickBy` instead. It takes the same arguments: `sift(fn, obj)` becomes `pickBy(fn, obj)`
  - `pickBy` also gives your function the key as a 2nd argument, so watch out for functions that do something with one

### New

- Kyanites fully tree shakable now, in the sense of only bringing in map, doesn't bring in all of the package because everything support partial execution
  - `import { add } from 'kyanite'` went from about 9.5 KB to 160 bytes minified with esbuild, and from 1.3 KB to 160 bytes with Rollup
- Added a small script to serve up the docs site on `localhost`

### Improved

- `factors` only looks up to the square root, so large numbers are hundreds of times faster
- `sortBy` is a lot faster when the function does real work, like parsing a date (about 10 times for 1,000 values)
- `height`, and `count` and `isEmpty` with objects, no longer read every value just to count the keys
- `filter`, `reject`, `partition`, `groupBy`, `countBy`, `chunk`, `path`, `propEq`, `notEq`, `mod`, `tail`, `isPrime`, `max`, `min`, `sum`, and `omit` with a lot of keys are faster as well

How much less time each one takes compared to `v4.1.0`:

| Function | Time saved | Before | After | Faster |
| --- | --- | ---: | ---: | ---: |
| `factors(1000000)` | `████████████████████` >99% | 2.2 ms | 4.4 µs | 495x |
| `height`, 20 keys | `███████████████████░` 95% | 711 ns | 35 ns | 20x |
| `isEmpty`, object with 20 keys | `██████████████████░░` 92% | 731 ns | 55 ns | 13x |
| `sortBy` a parsed date, 1,000 items | `██████████████████░░` 89% | 4.0 ms | 424 µs | 9.5x |
| `filter` with `propEq`, 1,000 items | `█████████████████░░░` 83% | 88 µs | 15 µs | 6.0x |
| `max`, 1,000 items | `████████████████░░░░` 81% | 21 µs | 4.0 µs | 5.4x |
| `omit` 300 of 600 keys | `████████████████░░░░` 78% | 320 µs | 72 µs | 4.5x |
| `tail`, 1,000 items | `███████████████░░░░░` 76% | 5.9 µs | 1.4 µs | 4.2x |
| `path`, 4 levels deep | `█████████████░░░░░░░` 66% | 116 ns | 40 ns | 2.9x |
| `sum`, 1,000 items | `████████████░░░░░░░░` 59% | 29 µs | 12 µs | 2.4x |
| `chunk`, 1,000 items | `███████████░░░░░░░░░` 54% | 6.3 µs | 2.9 µs | 2.2x |
| `isPrime(1000000007)` | `██████████░░░░░░░░░░` 50% | 87 µs | 43 µs | 2.0x |
| `countBy`, 1,000 items | `████████░░░░░░░░░░░░` 42% | 67 µs | 39 µs | 1.7x |
| `filter`, 1,000 items | `████████░░░░░░░░░░░░` 39% | 29 µs | 18 µs | 1.6x |
| `partition`, 1,000 items | `████████░░░░░░░░░░░░` 38% | 45 µs | 28 µs | 1.6x |
| `groupBy`, 1,000 items | `███████░░░░░░░░░░░░░` 35% | 77 µs | 50 µs | 1.5x |
| `sortBy` a property, 1,000 items | `████░░░░░░░░░░░░░░░░` 18% | 301 µs | 246 µs | 1.2x |

Measured on Node 24, your numbers will depend on your machine and data. Really small inputs can be slightly slower, like `factors(36)` or using `sortBy` on a few items, but only by a fraction of a microsecond

### Fixed

- `factors(Infinity)` gives back an empty array instead of never finishing
- `round` works with really small and really large numbers like `1e-7` and `1e21`, and with a negative precision like `round(-2, 1234)`
  - They all came back with `NaN` before
- `lcm(0, 0)` gives back `0` instead of `NaN`
- `isEven` gives back `true` for negative even numbers like `-2`, and for `-0`
- `isZero(-0)` gives back `true`

### Chore

- New logo! A K made out of four kyanite crystals, it makes a good favicon too!
- Bump [pinet](https://github.com/dhershman1/pinet) to v2.2.1
- Renamed the internal mutating helpers to `_mutAppend` and `_mutAssoc`, so they can be typed on a normal keyboard

## v4.1.0

### New

- Added `through(xf, source)`, which runs async data like a stream or an async generator through the same transducers as `transduce` and `into`
  - It gives back the results one by one instead of collecting them, so it can go through more data than fits in memory
  - Once `take` has enough, or you stop reading, the source is closed
  - Normal lists and other iterables work too

## v4.0.0

### Breaking Changes

- Removed `fuzzySearch`, it was deprecated in `v3.2.0`
- Removed `deepEq`. It was by far the largest function in Kyanite (about 2 KB of the minified bundle), slow on large `Set`s and `Map`s, and gave wrong answers for some types
  - If you need deep equality, use a library built for it. Node has `isDeepStrictEqual` built into `node:util`, and `dequal`, lodash's `isEqual`, and Ramda's `equals` all work in the browser
- `startsWith` and `endsWith` compare array items with SameValueZero (like `includes`) instead of deep equality, so objects only match if they're the same object. `startsWith([{ a: 1 }], [{ a: 1 }, 2])` is now `false`
  - Strings work the same as before, they use `String.prototype.startsWith` and `endsWith`
- `omitBy` now omits the keys whose values pass the predicate, matching its name. Before, it kept them and dropped the rest
  - For the old behavior use the new `pickBy`, it takes the same arguments: `omitBy(fn, obj)` becomes `pickBy(fn, obj)`
- Kyanite is no longer transpiled down to ES5 with Babel
  - The bundles in `dist/` now ship modern JavaScript
  - Internet Explorer and other legacy browsers are no longer supported out of the box. If you still need them, transpile `kyanite` as part of your own build
- The IIFE (script tag) build now adds a global named `kyanite` instead of `K`, this is to avoid collisions with other scripts or globals when using the IIFE
  - Use `kyanite.map(...)`, or keep the short name with `const K = kyanite`
  - The types declare the global as `kyanite` to match
- The fallback `default` condition in `exports` now points at the ESM build instead of the IIFE build, which has no exports
- The published package now only contains `dist/`, the README, and the license
  - `src/` is no longer shipped, it was never reachable through `exports` anyway
- TypeScript types are now generated from the source and describe the real exports
  - They're built into `dist/kyanite.d.ts` (ESM) and `dist/kyanite.d.cts` (CommonJS), replacing the `types/` folder
  - The types no longer use `export =`, so `import K from 'kyanite'` is now a type error. There has never been a default export at runtime, use `import * as K from 'kyanite'` or named imports instead. `const K = require('kyanite')` still works
  - Shared types can be imported directly: `import type { Reduced, Ord, Path, Pred, Schema, KeyValuePair, Arity1Fn, Transformer, Transducer } from 'kyanite'`
  - `Omit` and `ObjFunc` are no longer exported. `Omit` shadowed TypeScript's built in `Omit`, which works the same way, and `ObjFunc` wasn't used by anything
  - `Schema` no longer allows nested schemas. `plan` calls every value in its schema as a function, so a nested schema threw at runtime. `any` and `whole` now use `Schema` too, instead of a plain `object`
  - Removed the types for `prime` and `size`, these functions don't exist in Kyanite
- Corrected types that didn't match how the functions behave
  - `on` now types `fn` as taking two arguments (it's called with both mapped values), and `on(fn, gn)` can be called with `(a, b)` or `(a)(b)`
  - `ap` is now typed as the S combinator it is, `ap(fn, gn, x)` returns `fn(x)(gn(x))`, instead of applying a list of functions to a list
  - `always(a)` now returns a function that accepts the ignored argument, instead of one that takes no arguments
  - `ascend` and `descend` no longer claim to be curried, they never were at runtime
  - `concatMap` now accepts functions that return arrays and returns the flattened result, matching what it does
  - `pipe` and `pipeP` now accept functions that change the type of the value as it moves through the pipeline. The result type defaults to `any`, and can be set with `pipe<number>([...], data)`
  - Functions curried over 3 or 4 arguments now type every way they can be called. A partial call accepts the rest of its arguments all at once or one at a time, so `adjust(1)(toUpper, list)` works alongside `adjust(1)(toUpper)(list)`
    - Generics move to the call that can infer them, so `adjust(1)` still infers the list type from the function you pass it next
  - `ascendBy` and `descendBy` can now be called with `(fn, a)(b)` and `(fn)(a)(b)`
  - `converge` accepts any number of branch functions instead of exactly one
  - `slice` accepts strings, returning a string
  - `propEq` and `propOr` accept objects that don't have the key, which is what `propOr`'s default is for. `propOr` now returns the property's type or the default's type
  - `prop` accepts numeric keys (like array indexes), keys the object doesn't have (`undefined`), and `null` or `undefined` objects, which it already handled at runtime
  - `pluck` returns the plucked values, not a list of the objects it was given
  - `difference` takes a list of lists, like `difference([[1, 2], [2, 3]])`, instead of a flat list
  - `multiples` returns the list of multiples instead of a `number`
  - `zip` returns the single object it builds instead of a list of objects
  - `match` can return `null` when nothing matches, and accepts a string pattern as well as a `RegExp`
  - `when` and `unless` return `T | U`, since they hand back the original value when they don't apply their function
  - `keys` returns `string[]` (like `Object.keys`) and accepts any value, instead of claiming `Array<keyof T>`
  - `fold` returns a value of the list's own type, `chunk` returns a list of the list's own values, and `adjust` and `update` accept readonly lists
  - `findIndex` accepts anything array like, including strings
  - `isNil` is now a type guard, so `if (!isNil(x))` narrows `x`
  - `path` accepts any value as its object, it already returned `undefined` for `null` and `undefined`
  - `omitBy` returns `Partial<T>`. Before, it returned `Omit<T, E>` with an `E` nothing could infer, which came out as `{}`
  - `applyN` types the list as the function's arguments, `applyN(fn: (...args: A) => R, args: A): R`
  - `has` accepts any key, since it checks array values and `Map`/`Set` entries as well as object keys
  - `max` and `min` accept any iterable, like `Set`, which they already handled at runtime
  - `reduce` accepts any iterable
  - `take`, `drop`, `takeWhile`, `dropWhile`, `takeLast`, and `dropLast` return a `string` for a string and an array for an array, instead of `T[] | string` for both
  - `concat` accepts an array value, which it joins in: `concat([4, 5], [1, 2, 3])` is `number[]`. `concat('bar')` can now be called with a string
  - `gt`, `gte`, `lt`, and `lte` accept any `Ord` (numbers, strings, booleans, and dates)
  - `groupBy`'s function can return a number, like `countBy`'s
  - `pick` returns only the picked keys, `Pick<U, K>`, instead of the whole object type
  - `and` and `or` return the type of one of their values, since they give back a value and not always a boolean. `and` no longer limits what its first value can be
  - `nth` accepts strings, returning `string | undefined`
  - `every` accepts readonly lists
  - `lcm` and `memoizeWith` can be called curried, which they already supported at runtime
- Overloads are now listed fewest arguments first. When a function is passed as a callback TypeScript reads its last overload, so curried functions like `add` and `ascend` now work in `reduce(add, 0, list)` or `on(ascend, fn)` instead of being read as their partial form
- Fixed bugs that change what some functions return
  - `uniq`, `uniqBy`, `intersection`, and `difference` now compare values with `SameValueZero` (the same as `Set`) instead of turning them into object keys
    - Numbers keep their original order. Before, they came back sorted, `uniq([3, 1, 2])` gave `[1, 2, 3]`
    - `1` and `'1'` are no longer treated as the same value
    - Objects are compared by reference. Before, every object became `'[object Object]'`, so `uniq([{ a: 1 }, { b: 2 }])` kept only the first
  - `max` of a list of only negative numbers now returns the largest number instead of `''`, and `max([])` returns `undefined` instead of `''`
  - `min([])` returns `undefined` instead of throwing. `max` and `min` are typed as returning `T | undefined`
  - `prepend` always adds its value as a single item. Before, an array value was flattened in, so `prepend([1], [[2]])` gave `[1, [2]]` instead of `[[1], [2]]`
  - `path` returns `null` when the value at the end of the path is `null`, instead of `undefined`
  - `dropWhile` on a string returns `''` when every character matches, instead of `[]`
  - `adjust` with an out of bounds index, and `takeWhile` when every value passes, return a copy of the list instead of the list itself
  - `take` with a negative number returns an empty list, the same as it does as a transducer. Before, it dropped values from the end like `slice`, so `take(-1, [1, 2, 3])` gave `[1, 2]`
  - `remove` with a negative index counts back from the end, like `adjust` and `update`, and an out of bounds index returns a copy of the list. Before, `remove(-1, [1, 2, 3])` gave `[1, 2, 1, 2, 3]`
  - `factors` of a negative number returns its positive factors, like its docs have always shown; Before, `factors(-36)` gave `[]`
  - `maxBy` and `minBy` return `undefined` for an empty list, like `max` and `min`, instead of throwing a TypeError. They also work with any iterable (like a `Set`), call your function once per value instead of twice per comparison, and are typed as returning `T | undefined`
  - `chunk` throws a RangeError when its size isn't a positive whole number. Before, sizes like `1.5` or `-1` silently lost values (`chunk(1.5, [1, 2, 3, 4])` gave `[[1], [4]]`), and `0` gave a list of empty lists
  - `multiples` includes every multiple up to and including the limit. Before, it stopped after `limit` values, so `multiples(5, 1)` left out `5` and `multiples(2, 0.5)` gave `[0, 0.5]`. `multiples(0, n)` is now `[0]`
    - A number that's 0 or less (or `NaN`), or a limit that isn't finite, returns `[]`
  - `includes` compares array items with SameValueZero (like `Array.prototype.includes`), so `includes(NaN, [NaN])` is `true`
  - `pick` only picks the object's own keys, like `omit` and `pickBy`. Before, it also picked inherited ones, so `pick(['toString'], {})` gave `{ toString: [Function] }`, and a `__proto__` key replaced the result's prototype instead of being kept as a key

### New

- Hovering any function in your editor now shows its full documentation and examples
- `startsWith` and `propSatisfies` now have types
- Added `pickBy`, the opposite of `omitBy`: It builds a new object with only the keys whose values pass the predicate, which is given the value and the key
- Transducers! Finally a fully fledged transducer flow built right into Kyanite! We finally made it Ma!
  - Run a list through several steps in a single pass, without building a new list for each step, and stop as soon as there's nothing left to do
  - Added `transduce(xf, fn, acc, list)`. `xf` is an array of transducers that each value goes through in order (like `pipe`), `fn` is a reducer like the one `reduce` takes
  - Added `into(acc, xf, list)`, which collects the results into a copy of an array, a string, or an object (from `[key, value]` pairs) without writing a reducer
  - `map`, `filter`, `reject`, `take`, `takeWhile`, `drop`, `dropWhile`, `uniq`, `uniqBy`, `concatMap`, and `pluck` work as transducers when used in `transduce` or `into`, with their list left off: `into([], [map(inc), filter(isEven), take(3)], list)`
    - `uniq` already takes just the list, so it goes in as is: `into([], [map(f), uniq], list)`
  - Both work with any iterable, including generators that never end, since `take` stops reading once it has enough
  - Kyanite follows the standard transducer protocol (`@@transducer/init`, `step`, and `result`), so transducers and transformers from other libraries that follow it work with `transduce`, and Kyanite's work with theirs
  - `reduced` can stop a `transduce` early from the reducer, the same way it stops `reduce`
  - The `Transformer` and `Transducer` types can be imported: `import type { Transformer, Transducer } from 'kyanite'`

### Changed

- Simplified the build: one Rollup config now produces the ESM, CommonJS, and IIFE bundles
  - The minified ESM bundle went from 19.9 KB (6.2 KB gzip) to 12.8 KB (4.6 KB gzip), even with transducers added
- Bundle sizes are now reported by a small inline Rollup plugin instead of `rollup-plugin-filesize`
- `scripts/create-export.js` now uses `node:fs` instead of `globby`
- Replaced `tape` and `tap-on` with the built in `node:test` runner and `node:assert/strict`
  - Promise based tests now `await` their results, so a failed assertion inside a `.then` can no longer be missed
- Swapped `standard` for `neostandard`, using ESLint's flat config. Tests are now linted along with `src/`
- Removed `@babel/*`, `@codecov/rollup-plugin`, `dotenv`, `globby`, `npm-run-all`, and `rollup-plugin-filesize`
- Moved to `pinet` 2.0.0, and the docs now render markdown in descriptions via jsdoc's `plugins/markdown`
- CI now runs on Node.js 22 and 24 with the latest GitHub Actions
- All files now use LF line endings, enforced through `.gitattributes`
- Replaced `.npmignore` with a `files` list in `package.json`
- `kyanite/package.json` can now be imported or required, for tools that read a package's version
- Type definitions are generated from the JSDoc in `src/` instead of being written by hand
  - Each function's public types sit right on its `export default`, so they live next to the code they describe
  - Each function's implementation is typed with its full signature too, and the source is checked with TypeScript's `strict` mode. This is what caught most of the corrected types above
  - `npm run build` now runs `tsc` first to check the source and generate declarations, then bundles them with `rollup-plugin-dts`
  - A small jsdoc plugin (`scripts/jsdoc-strip-types.cjs`) hides the TypeScript only comments from jsdoc, which can't parse them. jsdoc only needs each file's `@name` block
- Every docs example is now run as a test (`tests/examples.js`, part of `npm test` and run in CI). Each `// =>` result in an `@example` block is checked against what the function really gives back, so the docs can't drift from the code
  - It isn't counted toward coverage, `npm run test:cov` still only runs the unit tests
- Added type tests (`npm run test:types`, run in CI) that check every way of calling the functions curried over 3 or 4 arguments, using their documented examples, along with every corrected type
  - Known limitation: a literal passed in a partial call becomes the type for the rest of it, so `eqBy(Math.abs, 5)(-5)` is a type error. Widen it with `5 as number`
- `xor` and `round` were rewritten to pass type checking, they behave exactly the same
  - `xor` uses `!a !== !b` instead of `Boolean(!a ^ !b)`
  - `round` converts its string to a number with `Number()` before calling `Math.round`, which did that conversion implicitly before
- Performance! With the introduction of the transducer flows, `reduce`, `reduceRight`, and the functions built on them now call your reducer directly instead of going through a wrapper object
  - Measured on a 1000 item list, `filter` is about 40% faster, `find` about 4.5x, and `pipe` about 6x
  - `map` sets each value directly instead of through an internal curried helper, making it about twice as fast
  - `concatMap` adds to one result array instead of copying the whole result for every value, which made it slower the longer the list got. It's about 25x faster on a 100 item list, and 65x on a 1000 item list
- `eq` now uses `Object.is`, which is the same SameValue comparison it implemented by hand (`+0` and `-0` are different, `NaN` equals `NaN`)

### Fixed

- The `encase` docs example was missing its opening brace
- `groupBy`, `countBy`, and `fromPairs` now keep a `__proto__` key as a normal key. Before, it replaced the result's prototype and the data was lost
- `fromPairs` no longer drops the falsy keys `0` and `''`. Empty pairs like `[]` are still skipped
- `memoizeWith` caches falsy results (`0`, `false`, `''`, `null`) instead of calling the function again every time, and keys like `'constructor'` or `'toString'` no longer hit values inherited from `Object.prototype`
- `min` works with any iterable, like `max` always has. Before, it threw on a `Set`
- `endsWith` with an empty value returns `true`, like `String.prototype.endsWith` and Kyanite's own `startsWith`. `endsWith('', 'abc')` and `endsWith([], [1, 2])` returned `false`
- `isOdd` returns `false` for decimals, `isOdd(1.5)` returned `true`
- `test` gives the same answer every time it's called with a global (`/g`) or sticky (`/y`) regex. It used `reg.test`, which continues from the regex's `lastIndex`, so calling it twice with the same string could return `true` then `false`
- Removed `keys`'s fallback for environments without `Object.keys`, which every supported environment has
- Docs examples that didn't work
  - `composeP` called `compose`
  - `reduceRight` used `acc.push`, which returns a number instead of the list
  - `replace` named a variable `with`, which is a reserved word
  - `on` called its partial form with a string where it expected a function
  - `omitBy` passed a list of keys instead of a predicate function
  - `adjust` had a missing quote
  - `uniqBy` showed `[3, 4, 5]` as the result of `uniqBy(x => x > 2, [1, 2, 3, 4, 5])`, it's `[1, 3]`, the first value for `false` and the first for `true`
  - `divide` and `subtract` showed their results as if the arguments were the other way around, `divide(2, 1)` is `0.5` and `subtract(2, 1)` is `-1`
  - The curried `gt`, `gte`, `lt`, and `lte` examples had their results flipped, and `gt('b', 'a')` is `false`
  - `union` showed a list of lists being flattened in
  - `somePass` and `slice` showed results their examples don't give
  - `partition` used an `is` function Kyanite doesn't have
  - `range(NaN)`, `some`, and `curryN` left off or mixed up an argument, and `round` had a typo in its result
  - `fromPairs` and `has` were missing a closing parenthesis, `propOr` imported `propOR`, and `plan`'s example was missing its comment markers
  - Examples for `sortWith`, `pipe`, `prop`, and `reduced` now import every function they use
- Docs descriptions that didn't match the code
  - `reject` said it rejects the values that fail the predicate, it rejects the ones that pass
  - `update` said it adds an item, it replaces one. `insert` said its index was where to remove from
  - `take` and `takeLast` called their count an index, `map` said it could return an object, `difference` said it returns values missing from every list (it's the values in only one), and `has`, `complement`, `propSatisfies`, and `pathSatisfies` listed the wrong return type
  - `fold` now says it throws a TypeError on an empty list, like `Array.prototype.reduce`
  - `rem` had its parameter descriptions swapped, `within` described an inclusive check, and `mod` and `multiples` described their result the wrong way around
  - Corrected the signatures of `compose`, `uniq`, `difference`, `insert`, `update`, `partition`, `sortWith`, `join`, `branch`, `has`, and `last`, and added the missing ones for `min`, `minBy`, and `complement`
  - `isEmpty` claimed `NaN`, `true`, and `false` return `true`, this throws a TypeError now
- `concat`'s docs now show that an array value is joined in, the same way `Array.prototype.concat` works
- The tests for `isEmpty` and `count` throwing on unsupported types now use `assert.throws`. Before, they would also have passed if nothing was thrown

## v3.2.0

### New

- Added `objOf` function
  - Creates a new object based on the key value pair provided
- `fuzzySearch` has been `Deprecated` as of this version and will be removed in `v4.0.0`

### Improved

- `amend` now uses Object spread rather than `Object.assign` for that small performance boost
  - When using `Object.assign` with an empty object, Object spread is consistently faster
- Converted map to use a `while` loop assoc combo
- Moved `*.js` -> `*.spec.js` for unit tests
- Expanded upon some more tests to get to 100% coverage

## v3.1.0

### New

- Added new `memoizeWith` function
- Added new types for `memoizeWith`
- Added new unit tests for `memoizeWith`

## v3.0.0

### Breaking Changes

- `update` now uses `adjust` under the hood which gives it all the same rules
  - Meaning it will also return the list back with an out of bounds index

### New

- Added some a new test to `find` to test Set Data types
- Added new `adjust` function which applies a function to a supplied array data at a provided index
- Added new `keys` function which takes the keys of a provided object and gives them back as an array

### Improved

- `values` now uses the built in `keys` function instead of `Object.keys`
- `draft` now uses the built in `keys` function instead of `Object.keys`
- Converted `any`, `omit`, `omitBy`, `plan`, `sift`, `whole`, and `withDefaults` to use `keys` instead of `Object.keys`
- Greatly expanded the unit testing around `values`
- Expanded the unit tests for `groupBy`
- Expanded the unit tests for `gt` and `gte`
- Expanded the unit tests for `difference`
- Added an extra unit test for `plan`

### Fixed

- Documentation link in readme now goes to kyanites website instead of 404ing

## v2.1.0

### New

- Added new `takeLast` function
  - Which takes from the end of an array instead of the beginning
- Added new `dropLast` function
  - Returns a list containing all but the last n elements of the given list
- Added new `pick` function
  - Picks only the requested keys from a provided object

### Improved

- Updated `types` for `pathOr` so that it can be specified if needed (still defaults to `any`)

### Fixed

- Updated `drop` to use `Math.max` when deciding a starting index
  - This shouldn't affect the output of `drop` which is why its not a breaking change
  - It does however allow usage in other functions to work as expected

### Chore

- Updated Dependencies

## v2.0.0

### Breaking Changes

- Converted kyanite to a full blown javascript module
  - This may cause support issues for IE 11
- Converted from UMD to CJS support
  - This may cause support issues for IE 11
- The minified scripts now use `K` instead of `kyanite` as the TS files specificy
- Removed unminified version of the library in favor of breaking down supporting of multiple formats
- Removed "local copy" future support for direct html script tags

### Chore

- Export script completely re written
- Updated all dev dependencies

### Fixed

- Rollup build stuff to be easier to use on my end and offer more stable support when I run builds

## v1.6.3

### Changed

- Removed LGTM badge
- Fixed build badge
- Added preset to babel compiler

### Chore

- Dev dependency updates
- Removed unused dependency
- Removed `mean` type error test since this isn't really needed

## v1.6.2

### Fixed

- `reject` was in the wrong category

### Chore

- Updated dev dependencies

## v1.6.1

### Fixed

- Unreachable overloads in types
- Removed duplicated overloads in types

### Improved

- Replaced `tap-spec` with `tap-on`
- Replaced CircleCI with github Actions
- Replaced README badge

## v1.6.0

### New

- Added new `pathSatisfies` function, which runs a path to a value which is then passed through a function to see if it satisfies that condition and returns value of predicate
- Added new `propSatisfies` function, which pulls a prop from an object and runs a function on it, returns value of predicate

### Enhanced

- Created an internal `reducer` that is used by other functions, this should help reduce any circular dependencies with that function
- Created an internal `reduced` that should help reduce any circular dependencies issues internally
- Tweaked typings for `path` function to use a new `Path` type

### Fixed

- The documentation for `difference` was outdated and incorrect

## v1.5.0

### New

- Added new `omitBy` function which works like omit but uses a predicate `function` instead of a key list
- Added new `fromPairs` function which takes an array of arrays that contain key value pairs

### Enhanced

- Tweaked a bit of the typings to allow more strict control
- Updated [pinet](https://github.com/dhershman1/pinet) to v1.1.1 for improved documantation functionality
  - You can use the enter key with search now to find the function!
- The dist folder is no longer located on Github but it STILL exists with npm (it's built on upload to npm)

## v1.4.2

### Enhanced

- Removed commitizen and standard-version (It just wasn't working out with how far along this project already is and how I usually do changes/logs)
- Updated all dev dependencies
- Removed david-dm badges because it doesn't seem like david-dm is ever coming back

### Fixed

- Some linting errors with new version of standardjs
- Dropped unused scripts

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [1.4.1](https://github.com/dhershman1/kyanite/compare/v1.4.0...v1.4.1) (2020-07-02)

### Fixed

* Removed module property from `package.json` so webpack should bundle it properly using the ie compatible build

### Features

* 🎸 Added values type definition ([80ad6aa](https://github.com/dhershman1/kyanite/commit/80ad6aa26e079c4fa9b9ce087b78b2d5214ffba7))

## [1.4.0](https://github.com/dhershman1/kyanite/compare/v1.3.0...v1.4.0) (2020-05-28)


### Features

* **findindex:** made findindex IE 11 compatible and switched to using it ([0ec2cac](https://github.com/dhershman1/kyanite/commit/0ec2cac5bed48ba450a02edf7ec929cea70315f2)), closes [#149](https://github.com/dhershman1/kyanite/issues/149)
* **ie11:** added compatibility for IE11 ([0cc33db](https://github.com/dhershman1/kyanite/commit/0cc33dbc012bce41b22c53809be0cb7a79d52e92)), closes [#149](https://github.com/dhershman1/kyanite/issues/149)
* **ie11:** converted functions using Object.values over to just values ([71d5512](https://github.com/dhershman1/kyanite/commit/71d5512751b6cdf114293e9e1eb93ea777263ede)), closes [#149](https://github.com/dhershman1/kyanite/issues/149)
* **values:** created new values function ([c540b11](https://github.com/dhershman1/kyanite/commit/c540b11881be238fcb1d8c69aab4788518ab31b1)), closes [#149](https://github.com/dhershman1/kyanite/issues/149)

## [1.3.0](https://github.com/dhershman1/kyanite/compare/v1.2.0...v1.3.0) (2020-03-31)


### Features

* **converge:** added a converge function ([6d61d84](https://github.com/dhershman1/kyanite/commit/6d61d8429c08ce57dc5c1e9e04cd993d51aaea20))
* **function:** prop and propOr can now handle null values ([c46091d](https://github.com/dhershman1/kyanite/commit/c46091d1c1b9ff0a3e465e12d0018caf5126e9c6)), closes [#144](https://github.com/dhershman1/kyanite/issues/144)
* **tail:** added new tail function ([9dba3be](https://github.com/dhershman1/kyanite/commit/9dba3bea581b4cf603bb5dcc47e5540c2b062a74))
* **xor:** added new xor function ([8c4a4fb](https://github.com/dhershman1/kyanite/commit/8c4a4fb01f643f9b1950431d0403a1b928666d33))

## [1.2.0](https://github.com/dhershman1/kyanite/compare/v1.0.0...v1.2.0) (2020-02-27)


### Features

* **functions:** added T, F, tail, and cond Functions ([22a300d](https://github.com/dhershman1/kyanite/commit/22a300d6861fa5d86dcd7c6cbe345519809b9d67))
* **types:** added new functions to types file ([b0a9a98](https://github.com/dhershman1/kyanite/commit/b0a9a9881c00d83145c789453719381243abf967))

## v1.1.0

### Improved

- More typing improvements, most of the function params should now default to any, making the library easier to use in typescript lang
- More tests and examples for `reduce`

### New

- Added a `pluck` function which returns a new array by plucking the same named property off all objects in the array supplied

## Fixed

- Documentation types for `map`

## v1.0.2

### Improved

- Improved some of the typings for functions

## v1.0.1

### Improved

- Added more examples to `isNil`

### Fixed

- Typo in `isNil` examples

## v1.0.0

### BREAKING CHANGES

- `size` was removed you can use `count` instead
- `factors` no longer handles negative numbers (see improved section)
  - This can be accounted for with using the `negate` function
- `apply` only take a single param instead of an array of params now
  - You can use `applyN` instead if you wish to use the old functionality

### New

- Added a `withDefaults` function which will populate an object with default values if they don't exist within the data provided
- Added a `multiples` function
  - Stress testing seems to point that it can handle up to 300 million limits in about 1.4s, but anything 400mil+ breaks the stack heap
  - If you need to go that high may be wise to look into an arithmatic library
- Added `applyN` which is taking over `apply`'s old functionality

### Improved

- All dependencies upgraded and audit fixes added
- Added some extra unit tests
- Large optimizations for `factors` re wrote the function and it should be able to handle extremely large numbers now
  - You won't see a huge performance boost on normal numbers within the hundred thousands maybe a few miliseconds this change was mostly to enhance factors so it can handle big integers better
  - Note: This does not mean the new `BigInt` data type
- Switched over to use the [pinet](https://github.com/dhershman1/pinet#readme) engine for building the docs
- Cleaned up `isPrime` slightly, debating if the trial division approach is still best or not

### Fixed

- CI breaking the CNAME definitions

## v0.14.0

### BREAKING CHANGES

- Removed `memoizeWith` since it was more of a POC from ramda's code base
  - I will most likely look into re adding it with my own code if the need is there right now I just don't see it

### New

- Added `startsWith` function, which should work just like `endsWith` but with the beginning of a list.

### Fixed

- `isPrime` should handle edge cases like 0 a correctly now and return false instead of 0 (#121)
- `endsWith` signature to reflect list instead of Array

## v0.13.0

### BREAKING CHANGES

- `find` has gone back to returning `undefined` instead of `null` for not found values

### New

- Added `fold` function which runs a `reduce` without an initial accumulator
- Added the `propOr` Function which returns the value of a property from an object or the provided default value
- CircleCI will now handle publishing the documentation to the `gh-pages` branch

### Fixed

- Documentation for functions showing up `deprecated` when they were actually not
- Documentation for `join` moved it to the `Array` Category, and fixed a typo in it's example
- Documentation for `apply` showed incorrect curry examples

### Improved

- `min` is now using the `fold` function
- Finally improved the documentation process so now documentation changes won't flood the PRs!

## v0.12.2

### New

- Added `propEq` function which takes a object property value and compares it against a given value to see if it's equal
- Added `notEq` function which checks if the provided values are not equal to each other

### Fixed

- The documentation for `and` should now reflect correctly on the return and params

## v0.12.1

### Fixed

- `pathOr` and `path` breaking on `null` value

## v0.12.0

### BREAKING CHANGES

- `ascend` and `descend` are no longer curried since they're meant to be sort based functionality and will always be called with their 2 params
  - The reasoning behind this is primarily performance, when using the function as intended there is a significant drop in performance
  - **Note**: `ascendBy` and `descendBy` have kept their curried status

### New

- Added a `median` function which gets the median of an array of numbers
- Added a `mod` function which behaves like a modulo would in actual mathematics
- Added `somePass` function which takes an array of functions and passes a value through them until one passes or the end is reached
- Added `everyPass` function which takes an array of functions and passes a value through until one fails or the end is reached
- Added `chunk` function which chunks an array of data into smaller arrays

### Improved

- `pipe` & `pipeP` are now using the Kyanite `reduce` giving them a small performance boost

### Fixed

- Fixed a lot of signature displays through out the docs
- Documentation Fixes:
  - `addIndex` description tweaks
  - `memoizeWith` added [RamdaJs](https://ramdajs.com) credit since it's based mostly off their version
  - `lt`, `lte`, `gt`, and `gte` all had invalid examples in their documentation. This is addressed now
  - `find` and `deepEq` examples were incorrect

## v0.11.3

### New

- Added `sum` function which takes an array of numbers and adds them together
  - TS type added
- Added `product` function which takes an array of numbers and multiplies them together
  - TS type added
- Switched over to [Circleci](https://circleci.com/) and [Codecov](https://codecov.io/)

### Fixed

- TS types
  - Added `addIndex` type
  - Added `memoizeWith` type
- `addIndex` Documentation
- `slice` Documentation

## v0.11.2

### New

- Added a `addIndex` function which can be used on `map`, `filter`, or `reduce` like functions to have them return the index and full list back to your callback function
- Re added the `amend` function (for now?)
- Added `memoizeWith` function

## v0.11.0 (0.11.1)

### Breaking Changes

- `factors` output has changed to be inclusive, it also works with negative numbers now
  - Example: `factors(-36) // => [1, 2, 3, 4, 6, 9, 12, 18, 36]`
  - You can easily get negative factors with `negate` and `map`
    - e.g: `map(negate, factors(-36)) // => [-1, -2, -3, -4, -6, -9, -12, -18, -36]`
- `empty` (and `isEmpty` until its removed) will now throw a type error for unsupported types
  - `empty` supports the same types as `count` as well as `null` and `undefined`
  - e.g: `empty(1) // => TypeError: Unsupported type: Number`
- `juxt` functionality changes. It's now a 2 param curried function that takes arrays for data
  - e.g: `juxt([Math.min, Math.max], [3, 4, 9, -3]) // => [-3, 9]`
  - Also moved it to be in the array category
- `ap` re written to be a proper S combinator function
  - e.g: `ap(x => y => x + y, z => z * 2, 2) // => 6`
- Removed `amend` function since it's really just a limited `Object.assign` no real use for it

### New

- `reduce` now supports iterable types like `Map` and `Set`
- Added `inc` Function which increases a number by 1
- Added `dec` Function which decreases a number by 1
- Added `isZero` Function which checks if the number passed in is equal to the number zero
- Added `size` Function which takes a map or set data type and returns its size
  - **Note**: It is currently categorized under `Function` which may change in the future as I add more Map|Set friendly functions
- Added `count` Function which takes any collection based data and counts the values within
- Added `reduced` Function which should be used with `reduce` or `reduceRight` as a short circuit for the function (see improved)
- `has` is now generic for `Array`, `String`, `Object`, `Map`, and `Set` data types
- Added `within` Function which acts like `between` but is exclusive of the numbers provided

### Improved

- `isEmpty` now supports `Maps` and `Sets`
- Slight increase in `partition` performance
- Slight increase in `omit` performance
- Added import example onto each function, so it's visible within the examples
- `factors` had some typos in its docs
- Cleaned up `always` documentation
- Cleaned up `identity` documentation examples
- Cleaned up `type` to be more lightweight
- Completely re wrote `reduce` and `reduceRight`
  - No breaking changes
  - Both functions now support `reduced` which will short circuit out of the iteration and return the value
  - This is a good strategy for performance boosts
- `reduce`, `reduceRight`, and `reduced` are all using the `@@transducer` protocol
- Moved `every`, `some`, `reject`, `filter`, and `find` to use this new flow giving them decent performance improvements
- Tweaked `height` function for a tiny performance boost

## v0.10.3

### Fixed

- Updated **Dev** Dependency `npm-run-all` to fix the critical security vulnerability
- Homepage url to point to https://kyanite.dusty.codes

## v0.10.2

### New

- Added [TypeScript](https://www.typescriptlang.org/) Declarations file to bring in typings for functions
- Added `pathOr` function which works like path but allows a value to be returned rather than just `undefined`
- Added `test` function which runs a regex test against a provided string
- Added `match` function which will match a string against some regex and build an array of matching strings

### Improved

- README organization to help alleviate confusion
- Documentation for `partition`, `max`, `min`, `maxBy`, and `minBy` to be a bit easier to understand

### Fixed

- `range` will no longer show up under the `Function` category
- Docs for `find` so that the return is accurate
- Docs for `omit` so that the description is accurate and makes sense, also made the param more verbose
- Docs for `path` to correct the description
- Docs for `or` to have the correct types associated with the values
- Docs for `concat` to correct it's signature
- `List` type docs to depict String & Array signatures or "List" signatures

## v0.10.1

### Fixed

- `omit` documentation to show correct input

### New

- Added `over` function which applies a function over a object value

## v0.10.0

### Breaking Changes

#### Compatibility
- **Dropped IE support**
- **Dropped modularity support please see issue [#61](https://github.com/dhershman1/kyanite/issues/61) for more info**
  - In short, with the recent rollup versions currying is better supported for tree shaking

#### Removed
- All deprecated functions
  - `is`, `compact`, `compress`, `empty`, `deepClone`, `contains`, `strip`, `clone`, `head`, `tail`, `pluck`, and `words`
- `assign`, `entries`, and `values` Since we dropped IE support you shouldn't need these functions
- `unzip` - Rare use case limited usability
- `defaults` - Rare use case, you can achieve similar with `Object.assign` and small tweaking

#### Rename
- `sub` to `subtract`
- `mul` to `multiply`
- `div` to `divide`
- `identical` to `eq`
- `isEqual` to `deepEq`

#### Other
- `reduce` now expects a flipped reducer function `(x, acc)` rather than `(acc, x)`
- `add` No longer does type coercion to the values passed in
- `find` and `findIndex` now use the built in higher order functions
- Moved `last` and `first` into the list type rather than array
- Flipped the way `subtract` does math instead of `subtract(2, 1) === 2 - 1` it will now be `subtract(1, 2) === 2 - 1`
- `mean` has gone back to returning `NaN` if given an empty array and will throw a `Ref Error` if given no params
- `range` will not return a type error if given a string
- Re wrote `isEqual` again, making it far more flexible again as well as far more performant
- `omit` now requires you to send an array of keys even if it's just one
- `difference` no longer cares about array order, and accepts an array of arrays
- `apply` now always requires an array for values

### Improved

- **Huge performance gains, added internal curry backend since functions rely on each other so much**
- Replaced `uglify-js` with `terser`
- Moved `mean` to Number type rather than Array type
- Also cleaned up `mean`
- Cleaned up and fixed the `mean` documentation
- Cleaned up `complement` and `reject` documentation
- Param rename in `pipe` to be more verbose/accurate
- Cleaned up `sortBy`
- Cleaned up `gcd`
- Cleaned up `factors`
- Moved `length` to list type
- `isEqual`'s documentation needed more examples
- `isEqual` is able to handle `Set` data types
- `isEmpty` uses `isNil` now instead of `!x`
- `isOdd` and `isEven` both cleaned up nicely
- Moved `range` to number type
- `height` improvements to use `.values` vs `.keys`

### New

- Added `flip` function which flips the params sent to a given function
- Added `eqBy` function which compares two values after applying a function to both
- Added `negate` function which adds a negative to a given number
- Added `composeP` function which works like `compose` but with Promises
- Added `pipeP` function which works like `pipe` but with Promises
- Added `replace` function which takes a string and replaces a value within it
- Added `countBy` function which takes an array and counts the values
- Added `amend` function which amends a new object into an old to update data
- Added `clamp` function which clamps a number between 2 others
- Added `defaultTo` function which returns a value unless it is `NaN`, `undefined`, or `null` then it returns a default
- Added `reduceRight` function which works like `reduce` but starts from the right of the array

## v0.9.2

### Deprecated

- `is` There isn't a solid enough use case for this aside from maybe a test suite, this is also pretty messy data wise
  - Try using `type` instead
- `identical` As it is going to become the `eq` function in v0.10.0
- `compact` use `filter` instead
- `compress` use `sift` instead
- `words` The use case is basically just using `split` anyway

### Fixed

- Incorrect documentation on `compose`
- Typo in `includes` documentation

## v0.9.1

### Deprecated

- `clone` : There is no real need for this since every function already shallow clones data, and a deep clone is shaky ground at best
- `head` : Bad use case, objects are in no particular order
- `tail` : Bad use case, objects are in no particular order

### Fixed

- Added description to `compose` function

### Improved

- The documentation for `any` and `whole` didn't make a lot of sense
- `round` description needed a slight tweak
- Made `add`, `div`, `mul`, and `sub` descriptions a bit more strict

## v0.9.0

> **Notice:** All deprecated functions will be removed in the v0.10.0 release

### Breaking Changes

- `isEqual` now takes order of arrays into consideration and will return false if arrays do not match in order
- `when` is no longer a maybe return and should give back the original data passed in. It also supports only a single param passed in
- New `List` type for similar functions that apply to a List of characters (string) and a List of items (Array)
  - `slice` has been moved to this type
  - `includes` has been moved to this type
  - `concat` has been moved to this type
  - `reversed` has been moved to this type
  - `nth` has been moved to this type
- `concat` flow changed a little bit to work more like built in concat
  - In order to achieve array type simply use `concatMap` like so: `concatMap(x => x, [[1, 2], [3, 4], [5, 6]])`
- `range` now requires you to pass 2 params to it, it is curried out of the box as well.
- The parameters for `gt`, `gte`, `lt` and `lte` have been flipped to meet the proper data last structure

### Deprecated

- `pluck` : Shaky code stack, and lack of use cases that `props` and `prop` can't handle
- `strip` : No real use cases to benefit from this
- `empty` : No real use cases to benefit from this
- `contains` : Use `includes` within the list type

### Fixed

- `filter` had incorrect data types within its documentation
- `when` documentation typos and no longer hard to read

### New

- Added `always` function which takes 2 params and always returns the first one. Good for pipes since its curried
- Added `compose` function (finally)
- Added `unless` function which takes 3 params, and acts the opposite of `when`
- Added `split` function which takes a char and a string and splits the string based on the char
- Added `takeWhile` function which will take values from an array based on a function boolean
- Added `dropWhile` function which will drop values from an array based on a function boolean
- Added `apply` function which takes an array of data and applys a function to it
- Added `either` function which takes 2 functions and a value and if either function returns truthy will return true
- Added `endsWith` function which checks if the passed in list ends with the given value

### Improved

- Documentation for `includes` and `identity` functions
- Removed unused code (`circular` and `isObject`)
- Added handling for an edge case with `Object.keys` inside of `isEqual`

## v0.8.3

### New

- Added `isPrime` function which accepts a number and determines if its prime or not
- Added `factors` function which accepts a number and finds its factors

### Improved

- Tweaked `range` handling and flow to work better with `factors`

### Fixed

- Case where passing a string number to range might produce weird results

## v0.8.2

### Fixed

- No longer packaging unwanted items like coverage results

### Improved

- Slightly the build process of the module (pre-publish/release anyway)

## v0.8.1

### New

- Added 2nd level Modularity you can now request sections of the library by type
  - Example: `import KO from 'kyanite/object` See the `Modular By Datatype` section of the readme

### Fixed

- Documentation spelling error for `path`
- Documentation is now Consistent to the linter and the rest of the module

## v0.8.0

### Breaking Changes

- `assign` is now curried and expects a minimum of 2 values passed in

### Deprecated

- `deepClone` : Use `clone` instead, to mimic the deep clone functionality do this: `clone({ a: 1 }, true)`

### New

- Added new `clone` function, it can create a shallow clone for Objects however accepts a 2nd param to use deep clone capabilities
- New `unzip` function which takes an object and breaks down into two arrays one of keys and one of values

### Improved

- Re wrote the assign function using `Object.keys` to remove the need for `for in` looping and checking `hasOwnProperty`
- Slight tweaks to `has` and `assign` unit tests
- Added function names to descriptions of tests to verify what is testing what
- Further unit test improvements

### Fixed

- The documentation for `when` was missing a description, this has been addressed

## v0.7.1

### Improved

- Replaced null check within `defaults` with `isNil` to keep non strict to a minimum

## v0.7.0

### BREAKING CHANGES

- Swapped param usage for `div` functionality
  - Ex: `div(4, 2) // => 2` should now be `div(2, 4) // => 2`

### New

- Added number `pow` function which takes an exponent and base number and rises the number to the exponents value
- Added number `rem` function which finds the remainder of two numbers
- Added number `isOdd` function which checks if the provided number is odd or not
- Added number `isEven` function which checks if the provided number is even or not
- Added string `toUpper` function which transforms a string to all upper case
- Added string `toLower` function which transforms a string to all lower case

### Improved

- Removed unreachable code block from equals functionality

### Fixed

- Coverage for `tail` and `head` functions

## v0.6.0

### BREAKING CHANGES

- Completely re wrote `sift` to act as a for real filter, instead of another `omit`
- Complete re work of `isEqual` in an attempt to make it much more lightweight
  - IMPORTANT: This method will no longer handle/care about recursive data in objects so if you are comparing potential circular/recursive data you will get a memory stack error
  - It can still compare Primitive types, as well as Arrays, Objects, Dates, RegExp, and memory like Promises
  - Dropped support for items like Object based Booleans/Strings (`new Boolean`), Maps, Errors, And a lot of the really super rare edge cases

### Fixed

- Compatibility patch for using `isEqual` in IE
- Documentation bug not showing arguments for functions
- fuzzySearch param naming in documentation was inconsistent

### New

- Added a new `draft` function for objects which essentially applies a provided function to all of the values within an object (essentially an object map)
- Re categorized `fuzzySearch` as a String function rather than a normal function

### Improved

- `isEqual` gained a lot of improvements to performance, this is also dependent on the size/format of the data being compared
- `isEqual` file size has dropped by a lot with the new re write

## v0.5.0

### BREAKING CHANGES

- Tweaked how `max` was running it's comparisons
- Tweaked how `min` was running it's comparisons

### New

- Added `head` function for objects, which pulls the first value from it
- Added `tail` function for objects, which pulls the last value from it
- Added `maxBy` function which applies a function to each value before comparing the max
- Added `minBy` function which applies a function to each value before comparing the min
- Added `zip` function which takes two arrays and turns them into an object key value pair

## v0.4.1

### Fixed

- `fuzzySearch` algorithm is stable again and extremely more accurate than before
  - I may need to look into a better solution than I currently have for it however

### Improved

- Added more complex testing strings to `fuzzySearch` tests

## v0.4.0

### BREAKING CHANGES

- Renamed `gets` to `props` to meep the convention consistent
- Renamed `includes` to `contains` for strings (swapped with array)
- Renamed `contains` to `includes` for arrays (swapped with string)
- Removed `deepClone` because `assign` ultimately generates a brand new object when ran

### New

- Added `join` string function which accepts a string and an array to generate a joined string
- Added `branch` function which takes 3 functions and a value, and will run either the 2nd or 3rd function based on if the first passes
- Added `ap` function which takes an array of functions to be applied to an array of data, concating the results together
- Added `on` function which takes 2 functions and 2 values, applies the 2nd function to both values and then applies the first function onto those

### Changes

- Converted the function used by compact to just be `identity`
- Added some slight test additions to `pipe`
- Tweaked documentation automation to make sure the main site is always up to date

## v0.3.0

### Changes

- Re organized the `src` and `test` folder contents into seperate folders based on category
  - This is no way affects usage, you can still do `import isEmpty from 'kyanite/isEmpty'` it's more to make it easier to work with and avoid duplication
- `findIndex` returns a maybe, so instead of a -1 if no index is found it will return `undefined`
- The `src` folder is now included on install, so if you want to use the es6 versions of the module, you can import them from `kyanite/src/type/function`
  - An example might be for curry it'd be: `import curry from 'kyanite/src/function/curry'`

### Fixes

- A few documentation fixes which also involved some missing information/categories

## v0.2.2

### New

- Added `encase` which encases the provided function with try catch to safely execute the function
- Added `drop` which takes an array and drops the requested number of values from the front
- Added `take` which pulls values from an array up until the point specified (the opposite of drop)
- Added `sortWith` which takes an array of functions and goes through the array when it encounters ties with the data while sorting it

## v0.2.1

### New

- Added `findIndex` function which takes a function and array and returns the first value from the array that passes the function
- Added `groupBy` function which groups the values of an array into common properties of an object
- Added `sortBy` function which sorts an array based on the values when ran through a function
- Added `descendBy` function which accepts a function to run against values for sorting in descending order
- Added `ascendBy` function which accepts a function to run against values for sorting in ascending order

## v0.2.0

### New

- Added `ascend` function which can be used with sort for ascending order
- Added `descend` function which can be used with sort for descending order
- Added `both` function which accepts 2 functions and a value, returns true if both functions pass, otherwise returns false

### Improved

- Added ability to handle string numbers to `add` function

## v0.1.0

### BREAKING CHANGES (If converting from dusty-fns)

- `fuzzySearch` params have been swapped, so now its `fuzzySearch(needle, haystack)` instead
- Renamed `removeAt` to just  `remove`
- Renamed `replaceAt` to just `update`
- `flatten` has been removed, consider using `concat` and `concatMap` instead
- `uniq` now only looks for an array, use `uniqBy` in order to use the old functionality
- Removed `clone` since `assign` is essentially the same thing with more capabilities
- Function params passed to `juxt` should now be contained within a single array
- Changed the return of `mean` so it returns 0 instead of `NaN` for bad arguments passed in
- `isEmpty` now handles values such as `null`, `undefined`, `NaN`, and `Booleans` it will return `true` for ALL of these
- `empty` no longer throws an error for non "emptyables". Instead it returns `undefined`

### Fixed

- Addressed copy and paste errors for `prepend` docs
- Addressed several documentation errors

### Improved

- Some more tweaks to internal documentation scripts
- Replaced `ava` and converted back to `tape` (Yay!)
- `max` now uses `last` internally instead of `nth` should improve is seperate build size/performance
- `min` now uses `first` internally instead of `nth` should improve is seperate build size/performance
- Removed `functionName` internal since it's no longer being used
- Improved build size of `isEqual` by removing impossible logic
- Added onto `identical` documentation with more examples
- Re-wrote `assign` for better optimization,

### New

- Added `path` function to safely navigate objects that may or may not have properties
- Added `sift` function which works a lot like `filter` but with `Object` data types
- Added `whole` function which works a lot like `every` but with `Object` data types
- Added `any` function which works a lot like `some` but with `Object` data types
- Added `insert` function which inserts a data value into a specified index of an array
- Added `height` function which works like length, however it handles object data types
- Added `gets` function which goes through an object to pull values requested in an array
- Added `plan` function which takes a schema object of functions to apply to a matching object of data
- Added `gt` function which compares the passed in values to determine if one is greater than the other
- Added `gte` function which compares the passed in values to determine if one is greater than or equal to the other
- Added `lt` function which compares the passed in values to determine if one is less than the other
- Added `lte` function which compares the passed in values to determine if one is less than or equal to the other
- Added `when` function which uses a logic function to trigger an action function if the arguments are true
- Added `concat` function which concats the values of an array to a new array
- Added `concatMap` function which applies a function to the values of an array and concats them
- Added `compact` function which takes an array and removes all falsy values from it
- Added `uniqBy` function which does what the original `uniq` was built to do
