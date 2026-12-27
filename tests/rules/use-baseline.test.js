/**
 * @fileoverview Tests for baseline rule.
 * @author Nicholas C. Zakas
 */

//------------------------------------------------------------------------------
// Imports
//------------------------------------------------------------------------------

import rule from "../../src/rules/use-baseline.js";
import css from "../../src/index.js";
import { RuleTester } from "eslint";
import dedent from "dedent";

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester({
	plugins: {
		css,
	},
	language: "css/css",
});

ruleTester.run("use-baseline", rule, {
	valid: [
		"a { color: red; }",
		"a { color: red; background-color: blue; }",
		"a { color: red; transition: none; }",
		"body { --custom-property: red; }",
		"body { padding: 0; }",
		"::before { content: attr(foo); }",
		"::before { content: string(foo); }",
		"a { color: red; -moz-transition: bar }",
		"@font-face { font-weight: 100 400 }",
		"@media (min-width: 800px) { a { color: red; } }",
		"@media (foo) { a { color: red; } }",
		"@media (prefers-color-scheme: dark) { a { color: red; } }",
		"@MEDIA (min-width: 800px) { a { color: red; } }",
		"@Media (foo) { a { color: red; } }",
		"@MeDia (prefers-color-scheme: dark) { a { color: red; } }",
		"@supports (accent-color: auto) { a { accent-color: auto; } }",
		"@supports (accent-color: red) { a { accent-color: red; } }",
		"@supports (accent-color: auto) { a { accent-color: red; } }",
		"@supports (image-rendering: smooth) { a { image-rendering: smooth; } }",
		`@supports (accent-color: auto) and (backdrop-filter: auto) {
			a { accent-color: auto; background-filter: auto }
		}`,
		`@supports (accent-color: auto) {
			@supports (backdrop-filter: auto) {
				a { accent-color: auto; background-filter: auto }
			}
		}`,
		"@SUPPORTS (image-rendering: smooth) { a { image-rendering: smooth; } }",
		`@Supports (accent-color: auto) and (backdrop-filter: auto) {
			a { accent-color: auto; background-filter: auto }
		}`,
		`@SUPPORTS (accent-color: auto) {
			@SuPpOrTs (backdrop-filter: auto) {
				a { accent-color: auto; background-filter: auto }
			}
		}`,
		`@supports (accent-color: auto) {
			@supports (accent-color: auto) {
				a { accent-color: auto; }
			}
			a { accent-color: auto; }
		}`,
		`@supports (width: abs(20% - 100px)) {
			a { width: abs(20% - 100px); }
		}`,
		`@supports (WIDTH: ABS(20% - 100px)) {
			a { width: abs(20% - 100px); }
		}`,
		`@supports selector(:fullscreen) {
				h1:fullscreen { color: red; }
		}`,
		`@supports at-rule(@scope) {
			@scope (.card) {
				a { color: red; }
			}
		}`,
		`@SUPPORTS AT-RULE(@SCOPE) {
			@scope (.card) {
				a { color: red; }
			}
		}`,
		{
			code: "@supports selector(&) {}",
			options: [{ available: 2022 }],
		},
		{
			code: `@supports selector(&) {
				label {
					& input { border: blue 2px dashed; }
				}
			}`,
			options: [{ available: 2022 }],
		},
		`@SUPPORTS SELECTOR(:fullscreen) {
			h1:fullscreen { color: red; }
		}`,
		`@supports selector(:FULLSCREEN) {
			h1:fullscreen { color: red; }
		}`,
		`@SUPPORTS (IMAGE-RENDERING: SMOOTH) {
			a { image-rendering: smooth; }
		}`,
		{
			code: "@supports selector() { a { color: red; } }",
			languageOptions: { tolerant: true },
		},
		{
			code: "@supports at-rule() { a { color: red; } }",
			languageOptions: { tolerant: true },
		},
		{
			code: "@supports at-rule(foo) { a { color: red; } }",
			languageOptions: { tolerant: true },
		},
		{
			code: "@supports selector() and (accent-color: auto) { a { accent-color: auto; } }",
			languageOptions: { tolerant: true },
		},
		"@supports ((accent-color: auto)) { a { accent-color: auto; } }",
		`@supports ((accent-color: auto) and (backdrop-filter: auto)) {
			a { accent-color: auto; backdrop-filter: auto; }
		}`,
		"@supports (not (display: flex)) and (accent-color: auto) { a { accent-color: auto; } }",
		`@supports (display: grid) and (selector(:fullscreen)) {
			h1:fullscreen { color: red; }
		}`,
		`@supports (at-rule(@scope)) {
			@scope (.card) {
				a { color: red; }
			}
		}`,
		"@supports (accent-color: auto) or (accent-color: red) { a { accent-color: red; } }",
		"@supports ((accent-color: auto) and (display: grid)) or ((accent-color: red) and (color: red)) { a { accent-color: red; } }",
		"@supports (image-rendering: smooth) or (image-rendering: smooth) { a { image-rendering: smooth; } }",
		"div { cursor: pointer; }",
		"pre { overflow: auto; }",
		".highlight, #highlight, highlight { color: red }",
		{
			code: `@property --foo {
				syntax: "*";
				inherits: false;
			}`,
			options: [{ available: "newly" }],
		},
		{
			code: "a { backdrop-filter: auto }",
			options: [{ available: "newly" }],
		},
		{
			code: "p { margin: .; }",
			languageOptions: {
				tolerant: true,
			},
		},
		{
			code: ".messages { text-align-last: center; }",
			options: [{ available: 2022 }],
		},
		{
			code: ".box { backdrop-filter: blur(10px); }",
			options: [{ available: 2024 }],
		},
		"@container (min-width: 800px) { a { color: red; } }",
		"@media (color-gamut: srgb) { a { color: red; } }",
		"@MEDIA (color-gamut: srgb) { a { color: red; } }",
		{
			code: "h1:fullscreen { margin: 0 0 0.25rem 0; }",
			options: [{ allowSelectors: ["fullscreen"] }],
		},
		{
			code: `label {
				& input {
					border: blue 2px dashed;
				}
			}`,
			options: [{ available: 2022, allowSelectors: ["nesting"] }],
		},
		{
			code: "@container (min-width: 800px) { a { color: red; } }",
			options: [{ available: 2022, allowAtRules: ["container"] }],
		},
		{
			code: "a { accent-color: bar; backdrop-filter: auto }",
			options: [{ allowProperties: ["accent-color", "backdrop-filter"] }],
		},
		{
			code: "a { color: color-mix(in srgb, plum, #123456); }",
			options: [{ allowFunctions: ["color-mix"] }],
		},
		{
			code: "@media (scripting: none) { a { color: red; } }",
			options: [{ allowMediaConditions: ["scripting"] }],
		},
		{
			code: "a { image-rendering: smooth; }",
			options: [
				{ allowPropertyValues: { "image-rendering": ["smooth"] } },
			],
		},
		{
			code: ".a { image-rendering: smooth; }\n.b { image-rendering: crisp-edges; }\n.c { max-height: stretch; }",
			options: [
				{
					allowPropertyValues: {
						"image-rendering": ["smooth", "crisp-edges"],
						"max-height": ["stretch"],
					},
				},
			],
		},
		{
			code: "@supports (image-rendering: smooth) { .a { image-rendering: smooth; }\n.b { image-rendering: crisp-edges; } }",
			options: [
				{
					allowPropertyValues: {
						"image-rendering": ["crisp-edges"],
					},
				},
			],
		},
		"a { height: 100vh; }",
		"a { width: 50vw; }",
		"a { height: 100svh; }",
		"a { height: 100px; }",
		"a { height: 100foo; }",
		"a { margin: 0; }",
		"@supports (height: 100svh) { a { height: 100svh; } }",
		{
			code: "@supports (HEIGHT: 100SVH) { a { height: 100svh; } }",
			options: [{ available: 2021 }],
		},
		{
			code: "a { height: 100svh; }",
			options: [{ allowUnits: ["svh"] }],
		},
		{
			code: "a { height: 100svh; }",
			options: [{ available: 2022 }],
		},
		{
			code: "a { font-size: revert; }",
			options: [{ available: 2021 }],
		},
		{
			code: "a { font-size: revert-layer; }",
			options: [{ available: 2022 }],
		},
		{
			code: "a { font-size: revert-layer; }",
			options: [
				{
					available: 2021,
					allowPropertyValues: { "font-size": ["revert-layer"] },
				},
			],
		},
		{
			code: "@supports (font-size: revert-layer) { a { font-size: revert-layer; } }",
			options: [{ available: 2021 }],
		},
		{
			code: "a { all: revert-layer; }",
			options: [
				{
					available: 2021,
					allowPropertyValues: { all: ["revert-layer"] },
				},
			],
		},
		"@supports (--css: variables) { a { color: red; } }",
		"@supports selector([popover]) { a { color: red; } }",
	],
	invalid: [
		{
			code: "a { accent-color: bar; backdrop-filter: auto }",
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "accent-color",
						availability: "widely",
					},
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 17,
				},
				{
					messageId: "notBaselineProperty",
					data: {
						property: "backdrop-filter",
						availability: "widely",
					},
					line: 1,
					column: 24,
					endLine: 1,
					endColumn: 39,
				},
			],
		},
		{
			code: "a { ACCENT-COLOR: AUTO; }",
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "ACCENT-COLOR",
						availability: "widely",
					},
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 17,
				},
			],
		},
		{
			code: "a { accent-color: bar; backdrop-filter: auto }",
			options: [{ available: "newly" }],
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "accent-color",
						availability: "newly",
					},
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 17,
				},
			],
		},
		{
			code: `@property --foo {
				syntax: "*";
				inherits: false;
			}
			@media (min-width: 800px) {
				a { color: red; }
			}`,
			options: [{ available: "widely" }],
			errors: [
				{
					messageId: "notBaselineAtRule",
					data: {
						atRule: "property",
						availability: "widely",
					},
					line: 1,
					column: 1,
					endLine: 1,
					endColumn: 10,
				},
			],
		},
		{
			code: "@custom-media --foo screen;\n@container (min-width: 800px) { a { color: red; } }",
			options: [{ available: "newly" }],
			errors: [
				{
					messageId: "notBaselineAtRule",
					data: {
						atRule: "custom-media",
						availability: "newly",
					},
					line: 1,
					column: 1,
					endLine: 1,
					endColumn: 14,
				},
			],
		},
		{
			code: "@CUSTOM-MEDIA --foo screen;",
			options: [{ available: "newly" }],
			errors: [
				{
					messageId: "notBaselineAtRule",
					data: {
						atRule: "CUSTOM-MEDIA",
						availability: "newly",
					},
					line: 1,
					column: 1,
					endLine: 1,
					endColumn: 14,
				},
			],
		},
		{
			code: dedent`@supports (accent-color: auto) {
				@supports (backdrop-filter: auto) {
					a { accent-color: red; }
				}

				a { backdrop-filter: auto; }
			}`,
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "backdrop-filter",
						availability: "widely",
					},
					line: 6,
					column: 6,
					endLine: 6,
					endColumn: 21,
				},
			],
		},
		{
			code: dedent`@SUPPORTS (accent-color: auto) {
				@SuPpOrTs (backdrop-filter: auto) {
					a { accent-color: red; }
				}

				a { backdrop-filter: auto; }
			}`,
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "backdrop-filter",
						availability: "widely",
					},
					line: 6,
					column: 6,
					endLine: 6,
					endColumn: 21,
				},
			],
		},
		{
			code: "@supports (image-rendering: smooth) { a { image-rendering: crisp-edges; } }",
			errors: [
				{
					messageId: "notBaselinePropertyValue",
					data: {
						property: "image-rendering",
						value: "crisp-edges",
						availability: "widely",
					},
					line: 1,
					column: 60,
					endLine: 1,
					endColumn: 71,
				},
			],
		},
		{
			code: "@SUPPORTS (image-rendering: smooth) { a { image-rendering: crisp-edges; } }",
			errors: [
				{
					messageId: "notBaselinePropertyValue",
					data: {
						property: "image-rendering",
						value: "crisp-edges",
						availability: "widely",
					},
					line: 1,
					column: 60,
					endLine: 1,
					endColumn: 71,
				},
			],
		},
		{
			code: "a { IMAGE-RENDERING: SMOOTH; }",
			errors: [
				{
					messageId: "notBaselinePropertyValue",
					data: {
						property: "IMAGE-RENDERING",
						value: "SMOOTH",
						availability: "widely",
					},
					line: 1,
					column: 22,
					endLine: 1,
					endColumn: 28,
				},
			],
		},
		{
			code: "a { font-size: revert-layer; }",
			options: [{ available: 2021 }],
			errors: [
				{
					messageId: "notBaselinePropertyValue",
					data: {
						property: "font-size",
						value: "revert-layer",
						availability: 2021,
					},
					line: 1,
					column: 16,
					endLine: 1,
					endColumn: 28,
				},
			],
		},
		{
			code: "a { FONT-SIZE: REVERT-LAYER; }",
			options: [{ available: 2021 }],
			errors: [
				{
					messageId: "notBaselinePropertyValue",
					data: {
						property: "FONT-SIZE",
						value: "REVERT-LAYER",
						availability: 2021,
					},
					line: 1,
					column: 16,
					endLine: 1,
					endColumn: 28,
				},
			],
		},
		{
			code: "a { all: revert-layer; }",
			options: [{ available: 2021 }],
			errors: [
				{
					messageId: "notBaselinePropertyValue",
					data: {
						property: "all",
						value: "revert-layer",
						availability: 2021,
					},
					line: 1,
					column: 10,
					endLine: 1,
					endColumn: 22,
				},
			],
		},
		{
			code: "@supports (accent-color: auto) { a { accent-color: abs(20% - 10px); } }",
			errors: [
				{
					messageId: "notBaselineFunction",
					data: {
						function: "abs",
						availability: "widely",
					},
					line: 1,
					column: 52,
					endLine: 1,
					endColumn: 67,
				},
			],
		},
		{
			code: "@supports not (accent-color: auto) { a { accent-color: auto } }",
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "accent-color",
						availability: "widely",
					},
					line: 1,
					column: 42,
					endLine: 1,
					endColumn: 54,
				},
			],
		},
		{
			code: "@supports NOT (accent-color: auto) { a { accent-color: auto; } }",
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "accent-color",
						availability: "widely",
					},
					line: 1,
					column: 42,
					endLine: 1,
					endColumn: 54,
				},
			],
		},
		{
			code: "@supports selector() { a { image-rendering: smooth; } }",
			languageOptions: { tolerant: true },
			errors: [
				{
					messageId: "notBaselinePropertyValue",
					data: {
						property: "image-rendering",
						value: "smooth",
						availability: "widely",
					},
					line: 1,
					column: 45,
					endLine: 1,
					endColumn: 51,
				},
			],
		},
		{
			code: "@supports at-rule(foo) { @scope { a { color: red; } } }",
			languageOptions: { tolerant: true },
			errors: [
				{
					messageId: "notBaselineAtRule",
					data: {
						atRule: "scope",
						availability: "widely",
					},
					line: 1,
					column: 26,
					endLine: 1,
					endColumn: 32,
				},
			],
		},
		{
			code: "@supports selector() { h1:fullscreen { color: red; } }",
			languageOptions: { tolerant: true },
			errors: [
				{
					messageId: "notBaselineSelector",
					data: {
						selector: "fullscreen",
						availability: "widely",
					},
					line: 1,
					column: 26,
					endLine: 1,
					endColumn: 37,
				},
			],
		},
		{
			code: "@supports (not (accent-color: auto)) { a { accent-color: auto; } }",
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "accent-color",
						availability: "widely",
					},
					line: 1,
					column: 44,
					endLine: 1,
					endColumn: 56,
				},
			],
		},
		{
			code: "@supports not ((accent-color: auto) and (display: grid)) { a { accent-color: auto; } }",
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "accent-color",
						availability: "widely",
					},
					line: 1,
					column: 64,
					endLine: 1,
					endColumn: 76,
				},
			],
		},
		{
			code: "@supports ((accent-color: auto) or (display: grid)) { a { accent-color: auto; } }",
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "accent-color",
						availability: "widely",
					},
					line: 1,
					column: 59,
					endLine: 1,
					endColumn: 71,
				},
			],
		},
		{
			code: "@supports (display: grid) and ((accent-color: auto) or (color: red)) { a { accent-color: auto; } }",
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "accent-color",
						availability: "widely",
					},
					line: 1,
					column: 76,
					endLine: 1,
					endColumn: 88,
				},
			],
		},
		{
			code: "@supports (image-rendering: smooth) or (image-rendering: crisp-edges) { a { image-rendering: smooth; } }",
			errors: [
				{
					messageId: "notBaselinePropertyValue",
					data: {
						property: "image-rendering",
						value: "smooth",
						availability: "widely",
					},
					line: 1,
					column: 94,
					endLine: 1,
					endColumn: 100,
				},
			],
		},
		{
			code: "a { width: abs(20% - 100px); }",
			errors: [
				{
					messageId: "notBaselineFunction",
					data: {
						function: "abs",
						availability: "widely",
					},
					line: 1,
					column: 12,
					endLine: 1,
					endColumn: 28,
				},
			],
		},
		{
			code: "a { color: contrast-color(black); }",
			errors: [
				{
					messageId: "notBaselineFunction",
					data: {
						function: "contrast-color",
						availability: "widely",
					},
					line: 1,
					column: 12,
					endLine: 1,
					endColumn: 33,
				},
			],
		},
		{
			code: "a { color: CONTRAST-COLOR(black); }",
			errors: [
				{
					messageId: "notBaselineFunction",
					data: {
						function: "CONTRAST-COLOR",
						availability: "widely",
					},
					line: 1,
					column: 12,
					endLine: 1,
					endColumn: 33,
				},
			],
		},
		{
			code: 'a { background-image: image("foo.png", red); }',
			errors: [
				{
					messageId: "notBaselineFunction",
					data: {
						function: "image",
						availability: "widely",
					},
					line: 1,
					column: 23,
					endLine: 1,
					endColumn: 44,
				},
			],
		},
		{
			code: "@media (inverted-colors: inverted) { a { color: red; } }",
			errors: [
				{
					messageId: "notBaselineMediaCondition",
					data: {
						condition: "inverted-colors",
						availability: "widely",
					},
					line: 1,
					column: 9,
					endLine: 1,
					endColumn: 24,
				},
			],
		},
		{
			code: "@MEDIA (INVERTED-COLORS: INVERTED) { a { color: red; } }",
			errors: [
				{
					messageId: "notBaselineMediaCondition",
					data: {
						condition: "INVERTED-COLORS",
						availability: "widely",
					},
					line: 1,
					column: 9,
					endLine: 1,
					endColumn: 24,
				},
			],
		},
		{
			code: "@media (device-posture: folded) { a { color: red; } }",
			options: [{ available: "newly" }],
			errors: [
				{
					messageId: "notBaselineMediaCondition",
					data: {
						condition: "device-posture",
						availability: "newly",
					},
					line: 1,
					column: 9,
					endLine: 1,
					endColumn: 23,
				},
			],
		},
		{
			code: "@media (height: 600px) and (inverted-colors: inverted) and (device-posture: folded) { a { color: red; } }",
			errors: [
				{
					messageId: "notBaselineMediaCondition",
					data: {
						condition: "inverted-colors",
						availability: "widely",
					},
					line: 1,
					column: 29,
					endLine: 1,
					endColumn: 44,
				},
				{
					messageId: "notBaselineMediaCondition",
					data: {
						condition: "device-posture",
						availability: "widely",
					},
					line: 1,
					column: 61,
					endLine: 1,
					endColumn: 75,
				},
			],
		},
		{
			code: "@media (foo) and (inverted-colors: inverted) { a { color: red; } }",
			errors: [
				{
					messageId: "notBaselineMediaCondition",
					data: {
						condition: "inverted-colors",
						availability: "widely",
					},
					line: 1,
					column: 19,
					endLine: 1,
					endColumn: 34,
				},
			],
		},
		{
			code: "h1:fullscreen { margin: 0 0 0.25rem 0; }",
			errors: [
				{
					messageId: "notBaselineSelector",
					data: {
						selector: "fullscreen",
						availability: "widely",
					},
					line: 1,
					column: 3,
					endLine: 1,
					endColumn: 14,
				},
			],
		},
		{
			code: "h1:FULLSCREEN { margin: 0; }",
			errors: [
				{
					messageId: "notBaselineSelector",
					data: {
						selector: "FULLSCREEN",
						availability: "widely",
					},
					line: 1,
					column: 3,
					endLine: 1,
					endColumn: 14,
				},
			],
		},
		{
			code: `@supports selector(:fullscreen) {}

			@supports (color: red) {
				h1:fullscreen {
					color: red;
				}
			}`,
			errors: [
				{
					messageId: "notBaselineSelector",
					data: {
						selector: "fullscreen",
						availability: "widely",
					},
					line: 4,
					column: 7,
					endLine: 4,
					endColumn: 18,
				},
			],
		},
		{
			code: "@supports at-rule(@scope) {}\n@supports (color: red) {\n@scope (.card) { a { color: red; } }\n}",
			errors: [
				{
					messageId: "notBaselineAtRule",
					data: {
						atRule: "scope",
						availability: "widely",
					},
					line: 3,
					column: 1,
					endLine: 3,
					endColumn: 7,
				},
			],
		},
		{
			code: "@supports at-rule(@scope) {\n@view-transition { navigation: auto; }\n}",
			errors: [
				{
					messageId: "notBaselineAtRule",
					data: {
						atRule: "view-transition",
						availability: "widely",
					},
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 17,
				},
			],
		},
		{
			code: "details::details-content { background-color: #a29bfe; }",
			errors: [
				{
					messageId: "notBaselineSelector",
					data: {
						selector: "details-content",
						availability: "widely",
					},
					line: 1,
					column: 8,
					endLine: 1,
					endColumn: 25,
				},
			],
		},
		{
			code: ".box { backdrop-filter: blur(10px); }",
			options: [{ available: 2021 }],
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "backdrop-filter",
						availability: 2021,
					},
					line: 1,
					column: 8,
					endLine: 1,
					endColumn: 23,
				},
			],
		},
		{
			code: ".p { font-stretch: condensed; }",
			options: [{ available: 2015 }],
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "font-stretch",
						availability: 2015,
					},
					line: 1,
					column: 6,
					endLine: 1,
					endColumn: 18,
				},
			],
		},
		{
			code: `label {
				& input {
					border: blue 2px dashed;
				}
			}`,
			options: [{ available: 2022 }],
			errors: [
				{
					messageId: "notBaselineSelector",
					data: {
						selector: "nesting",
						availability: 2022,
					},
					line: 2,
					column: 5,
					endLine: 2,
					endColumn: 6,
				},
			],
		},
		{
			code: "@view-transition { from-view: a; to-view: b; }\n@container (min-width: 800px) { a { color: red; } }",
			options: [{ allowAtRules: ["container"] }],
			errors: [
				{
					messageId: "notBaselineAtRule",
					data: {
						atRule: "view-transition",
						availability: "widely",
					},
					line: 1,
					column: 1,
					endLine: 1,
					endColumn: 17,
				},
			],
		},
		{
			code: "a { accent-color: red; backdrop-filter: blur(10px); }",
			options: [{ allowProperties: ["accent-color"] }],
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "backdrop-filter",
						availability: "widely",
					},
					line: 1,
					column: 24,
					endLine: 1,
					endColumn: 39,
				},
			],
		},
		{
			code: "h1:fullscreen { margin: 0; }\ninput:autofill { color: red; }",
			options: [{ allowSelectors: ["fullscreen"] }],
			errors: [
				{
					messageId: "notBaselineSelector",
					data: {
						selector: "autofill",
						availability: "widely",
					},
					line: 2,
					column: 6,
					endLine: 2,
					endColumn: 15,
				},
			],
		},
		{
			code: "a { width: abs(20% - 100px); }",
			options: [{ allowFunctions: ["color-mix"] }],
			errors: [
				{
					messageId: "notBaselineFunction",
					data: {
						function: "abs",
						availability: "widely",
					},
					line: 1,
					column: 12,
					endLine: 1,
					endColumn: 28,
				},
			],
		},
		{
			code: "@media (inverted-colors: inverted) { a { color: red; } }",
			options: [{ allowMediaConditions: ["scripting"] }],
			errors: [
				{
					messageId: "notBaselineMediaCondition",
					data: {
						condition: "inverted-colors",
						availability: "widely",
					},
					line: 1,
					column: 9,
					endLine: 1,
					endColumn: 24,
				},
			],
		},
		{
			code: "@supports (image-rendering: smooth) { a { image-rendering: crisp-edges; } }",
			options: [
				{ allowPropertyValues: { "image-rendering": ["smooth"] } },
			],
			errors: [
				{
					messageId: "notBaselinePropertyValue",
					data: {
						property: "image-rendering",
						value: "crisp-edges",
						availability: "widely",
					},
					line: 1,
					column: 60,
					endLine: 1,
					endColumn: 71,
				},
			],
		},
		{
			code: ".a { image-rendering: smooth; }\n.b { image-rendering: crisp-edges; }\n.c { max-height: stretch; }",
			options: [
				{ allowPropertyValues: { "image-rendering": ["smooth"] } },
			],
			errors: [
				{
					messageId: "notBaselinePropertyValue",
					data: {
						property: "image-rendering",
						value: "crisp-edges",
						availability: "widely",
					},
					line: 2,
					column: 23,
					endLine: 2,
					endColumn: 34,
				},
				{
					messageId: "notBaselinePropertyValue",
					data: {
						property: "max-height",
						value: "stretch",
						availability: "widely",
					},
					line: 3,
					column: 18,
					endLine: 3,
					endColumn: 25,
				},
			],
		},
		{
			code: "a { height: 100svh; }",
			options: [{ available: 2021 }],
			errors: [
				{
					messageId: "notBaselineUnit",
					data: {
						unit: "svh",
						availability: 2021,
					},
					line: 1,
					column: 13,
					endLine: 1,
					endColumn: 19,
				},
			],
		},
		{
			code: "a { height: 100dvh; }",
			options: [{ available: 2021 }],
			errors: [
				{
					messageId: "notBaselineUnit",
					data: {
						unit: "dvh",
						availability: 2021,
					},
					line: 1,
					column: 13,
					endLine: 1,
					endColumn: 19,
				},
			],
		},
		{
			code: "a { HEIGHT: 100DVH; }",
			options: [{ available: 2021 }],
			errors: [
				{
					messageId: "notBaselineUnit",
					data: {
						unit: "DVH",
						availability: 2021,
					},
					line: 1,
					column: 13,
					endLine: 1,
					endColumn: 19,
				},
			],
		},
		{
			code: "@supports (height: 100svh) { a { height: 100dvh; } }",
			options: [{ available: 2021 }],
			errors: [
				{
					messageId: "notBaselineUnit",
					data: {
						unit: "dvh",
						availability: 2021,
					},
					line: 1,
					column: 42,
					endLine: 1,
					endColumn: 48,
				},
			],
		},
		{
			code: "a { margin: 10cqw 0 20svh; }",
			options: [{ available: 2021 }],
			errors: [
				{
					messageId: "notBaselineUnit",
					data: {
						unit: "cqw",
						availability: 2021,
					},
					line: 1,
					column: 13,
					endLine: 1,
					endColumn: 18,
				},
				{
					messageId: "notBaselineUnit",
					data: {
						unit: "svh",
						availability: 2021,
					},
					line: 1,
					column: 21,
					endLine: 1,
					endColumn: 26,
				},
			],
		},
		{
			code: "@supports (--css: variables) { a { accent-color: auto; } }",
			errors: [
				{
					messageId: "notBaselineProperty",
					data: {
						property: "accent-color",
						availability: "widely",
					},
					line: 1,
					column: 36,
					endLine: 1,
					endColumn: 48,
				},
			],
		},
		{
			code: "@supports selector([popover]) { h1:fullscreen { color: red; } }",
			errors: [
				{
					messageId: "notBaselineSelector",
					data: {
						selector: "fullscreen",
						availability: "widely",
					},
					line: 1,
					column: 35,
					endLine: 1,
					endColumn: 46,
				},
			],
		},
	],
});
