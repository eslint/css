# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project Overview

`@eslint/css` is the official ESLint plugin for linting CSS. It provides:

- A CSS language implementation (`css/css`) built on [`@eslint/css-tree`](https://github.com/eslint/csstree), a fork of CSSTree.
- A set of CSS lint rules and a `recommended` config.

The package is ESM-only, written in JavaScript with JSDoc type annotations, and published to npm and JSR. Type definitions are generated from the JSDoc with `tsc`.

## Repository Layout

- `src/index.js` - Plugin entry point (meta, languages, rules, configs).
- `src/languages/` - `CSSLanguage`, `CSSSourceCode`, and visitor keys.
- `src/rules/` - One file per rule.
- `src/data/` - Data used by rules. `baseline-data.js` is auto-generated (see `src/data/README.md`); do not edit it by hand.
- `src/build/` - **Generated** by `npm run build:rules` (`rules.js`, `recommended-config.js`). Git-ignored; never edit.
- `src/types.ts` / `src/types.js` - Public types.
- `docs/rules/` - One Markdown doc per rule.
- `tests/rules/` - One `*.test.js` per rule, using ESLint's `RuleTester`.
- `tests/languages/`, `tests/plugin/`, `tests/package/`, `tests/types/` - Language, integration, package export, and type tests.
- `tools/` - Build scripts (rule index generation, README rules table, baseline data).
- `dist/` - Build output. Git-ignored; never edit.

## Common Commands

```shell
npm install                # install dependencies (also runs the build via `prepare`)
npm run build              # generate src/build, types in dist, and README rules table
npm test                   # run all mocha tests (runs build first)
npm run test:coverage      # tests with c8 coverage
npm run test:types         # type tests
npm run lint               # ESLint
npm run lint:unused        # knip (unused files, deps, exports)
npm run fmt                # Prettier write
npm run fmt:check          # Prettier check
```

Before considering a change complete, run `npm test`, `npm run lint`, and `npm run fmt:check`. If you changed types or public APIs, also run `npm run test:types`.

## Code Conventions

- ES modules only; use `.js` extensions in relative imports.
- Tabs for indentation; formatting is enforced by Prettier. Linting uses `eslint-config-eslint`.
- Every source file starts with a `@fileoverview` JSDoc block, and files are split into sections with comment banners (e.g. `// Type Definitions`, `// Helpers`, `// Rule Definition`). Follow the existing pattern.
- Regular expressions must use the `u` (or `v`) flag.
- Use JSDoc types; the code is type-checked by `tsc`.

## Adding or Changing a Rule

1. **Rule:** Create `src/rules/<rule-name>.js`. Import `CSSRuleDefinition` from `../types.js`, define a file-local typedef such as `@typedef {CSSRuleDefinition<{ RuleOptions: [], MessageIds: MyRuleMessageIds }>} MyRuleDefinition`, and export a default object annotated with `/** @satisfies {MyRuleDefinition} */`, with `meta.type`, `meta.languages: ["css/css"]`, `meta.docs` (`description`, `dialects`, `recommended`, `url` pointing to `https://github.com/eslint/css/blob/main/docs/rules/<rule-name>.md`), and `meta.messages`. Use `src/rules/no-important.js` as a reference.
2. **Tests:** Create `tests/rules/<rule-name>.test.js` using `RuleTester` with `plugins: { css }` and `language: "css/css"`. Cover all new code paths with both `valid` and `invalid` cases.
3. **Docs:** Create `docs/rules/<rule-name>.md` following the structure of existing rule docs (title, description, Background, Rule Details with correct/incorrect examples, Options, When Not to Use It, and optionally Prior Art and Further Reading).
4. **Build:** Run `npm run build`. This regenerates `src/build/` and updates the rules table in `README.md`. Commit the `README.md` change; do not edit the rules table by hand.

## Pull Requests and Commits

Follow the ESLint pull request conventions for agents, which are the source of truth for PR titles, commit messages, PR descriptions, scope, tests, and AI disclosure:

**https://raw.githubusercontent.com/eslint/.github/refs/heads/master/docs/agents/pull-requests.md**

Read that document before creating a commit or pull request. Key points (the linked document takes precedence if it differs):

- PR titles and commit messages start with a prefix such as `feat:`, `fix:`, `docs:`, `test:`, `perf:`, `refactor:`, `chore:`, or `ci:`. Use `!` before the colon for breaking changes (e.g. `feat!:`).
- Don't put issue numbers in PR titles; reference them in the commit body with `fixes`/`closes`.
- One atomic change per pull request; no unrelated changes.
- All features and bug fixes require tests.
- Disclose AI involvement as described in that document, including the model name.

Releases and `CHANGELOG.md` are managed by release-please; do not edit `CHANGELOG.md`, version numbers, or `.release-please-manifest.json` manually.
