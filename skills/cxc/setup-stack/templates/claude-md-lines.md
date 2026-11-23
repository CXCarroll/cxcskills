## Stack

SvelteKit 3 and Svelte 5 on Bun, TypeScript strict. Versions and why any are held back: `docs/STACK.md`.

- Svelte 5 runes only. Use the Svelte MCP's autofixer on every component you write or change.
- Import from `src/lib` through `#lib` with a file extension (`#lib/server/db.js`). SvelteKit 3 removed `$lib`.
- Environment variables are declared in `src/env.ts` and imported from `$app/env/private` or `$app/env/public`, never `process.env` or `$env/*`.
- Server-only code lives in `src/lib/server`; SvelteKit refuses to bundle it for the browser.
- Route handlers and components stay thin; logic lives in plain modules under `src/lib/server`.

## Browser support

**Browser Support:** Baseline widely available. A newer feature only behind feature detection, with the fallback its Modern Web Guidance guide gives.

- When Svelte's types lack a new HTML attribute (`interestfor`, `switch`), declare it on the matching interface in a `declare module 'svelte/elements'` block in `src/app.d.ts`. Never spread it through `as any`.
- Load polyfills and other browser-only code in an `{@attach}` or `onMount`, not `$effect`.

## Gates

- Before saying work is done, run `bun run check:all` and `bun run test:unit`.
- When a size limit fires (complexity, nesting, parameters, function length), restructure: split by responsibility into pieces that each hide real work, and pass an object instead of a fourth parameter. Don't scatter the code into shallow helpers that only move it around, and don't disable the rule.
- Delete what a change makes unused, including code, exports, dependencies and files; Knip fails the build on leftovers. Don't commit scratch scripts or notes: verify a change through the tests, and put a document you mean to keep in `docs/`.
- Never weaken a gate to get green: no `--no-verify`, no disabled rules, no `as` or `!` to quiet the type checker. If a rule looks wrong, ask.
- Pushes go to a branch, never `main`; changes reach `main` through a pull request.
