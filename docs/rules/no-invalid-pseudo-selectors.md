# no-invalid-pseudo-selectors

Disallow invalid pseudo-selectors.

## Background

In CSS, an unknown pseudo-class or pseudo-element (such as a typo like `:hoverr` or `::befor`) invalidates the entire selector list, causing browsers to silently ignore the rule.

## Rule Details

This rule reports pseudo-classes and pseudo-elements whose names are not defined in the CSS specifications, including:

- Misspelled or non-existent pseudo-classes and pseudo-elements
- Pseudo-elements written with a single colon (except the legacy CSS2 `:before`, `:after`, `:first-line`, and `:first-letter` forms) or pseudo-classes written with a double colon
- Functional pseudo-selectors used without parentheses (e.g. `:not`, `::part`) or non-functional pseudo-selectors called with parentheses (e.g. `:hover()`, `::before()`)

Vendor-prefixed pseudo-selectors (such as `::-webkit-scrollbar` or `:-moz-focusring`) are ignored.

Examples of **incorrect** code:

<!-- prettier-ignore -->
```css
/* eslint css/no-invalid-pseudo-selectors: "error" */

a:hoverr {
	color: red;
}

p::befor {
	content: "";
}

dialog:backdrop {
	background: black;
}

a::hover {
	color: red;
}

a:not {
	color: red;
}
```

Examples of **correct** code:

<!-- prettier-ignore -->
```css
/* eslint css/no-invalid-pseudo-selectors: "error" */

a:hover {
	color: red;
}

p::before {
	content: "";
}

p:before {
	content: "";
}

dialog::backdrop {
	background: black;
}

a:not(.disabled) {
	color: blue;
}

::-webkit-scrollbar {
	width: 8px;
}
```

## Options

This rule has no options.

## When Not to Use It

If you use non-standard or preprocessor-specific pseudo-classes or pseudo-elements (such as CSS Modules `:global` / `:local`), you may want to disable this rule.

## Prior Art

- [`selector-pseudo-class-no-unknown`](https://stylelint.io/user-guide/rules/selector-pseudo-class-no-unknown/)
- [`selector-pseudo-element-no-unknown`](https://stylelint.io/user-guide/rules/selector-pseudo-element-no-unknown/)
