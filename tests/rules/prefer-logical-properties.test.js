//------------------------------------------------------------------------------
// Imports
//------------------------------------------------------------------------------

import rule from "../../src/rules/prefer-logical-properties.js";
import css from "../../src/index.js";
import { RuleTester } from "eslint";

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester({
	plugins: {
		css,
	},
	language: "css/css",
});

ruleTester.run("prefer-logical-properties", rule, {
	valid: [
		"a { margin-block: 10px; }",
		"a { MARGIN-BLOCK: 10px; }",
		"a { padding-inline: 20px; }",
		"a { PADDING-INLINE: 20PX; }",
		"a { margin: 10px; }",
		"a { padding: 20px; }",
		"a { corner-start-start-shape: scoop; }",
		"a { text-align: start }",
		"a { TEXT-ALIGN: START }",
		"a { caption-side: left; }",
		"a { caption-side: right; }",
		"a { box-orient: horizontal; }",
		"a { box-orient: vertical; }",
		"@supports (text-align: left) {}",
		"@supports (padding-left: 10px) {}",
		"@supports (height: 100dvh) {}",
		"@supports (height: calc(100dvh + 10px)) {}",
		"@supports not (width: 100vw) {}",
		"@SUPPORTS (height: 100dvh) {}",
		"@supports (height: 100dvh) and (width: 100dvh) {}",
		"@supports (height: 100dvh) or (width: 100vw) {}",
		"@supports ((height: 100dvh) and (width: 100vw)) or (not (height: 100vh)) {}",
		"@import url('x.css') supports(height: 100dvh);",
		"@IMPORT url('x.css') SUPPORTS(height: 100dvh);",
		"@import url('x.css') supports((height: 100dvh) and (width: 100vw));",
		{
			code: "@import url('x.css') supports((height: 100dvh) and future(100vw));",
			languageOptions: { tolerant: true },
		},
		{
			code: "@import url('x.css') supports(future(100vw) and (height: 100dvh));",
			languageOptions: { tolerant: true },
		},
		{
			code: "@supports future(100vw) and (height: 100dvh) {}",
			languageOptions: { tolerant: true },
		},
		{
			code: "@supports (height: 100dvh) and future(100vw) {}",
			languageOptions: { tolerant: true },
		},
		{
			code: "a { padding-left: 20px; }",
			options: [
				{
					allowProperties: ["padding-left"],
				},
			],
		},
		{
			code: "a { PADDING-LEFT: 20px; }",
			options: [
				{
					allowProperties: ["padding-left"],
				},
			],
		},
		{
			code: "a { inline-size: 100vw; }",
			options: [
				{
					allowUnits: ["vw"],
				},
			],
		},
		{
			code: "a { inline-size: 100VW; }",
			options: [
				{
					allowUnits: ["vw"],
				},
			],
		},
		"@page { margin-left: 1in; }",
		"@page { @top-left { text-align: left; } }",
		"@PAGE { margin-left: 1in; }",
		"@page { margin: 10vw; }",
		"@page { @top-left { margin: 10vw; } }",
		"@PAGE { margin: 10vw; }",
		{
			code: "a { transition: margin-left 1s; }",
			options: [
				{
					allowProperties: ["margin-left"],
				},
			],
		},
		"a { float: ; }",
	],
	invalid: [
		{
			code: "a { margin-top: 10px; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 15,
					data: {
						property: "margin-top",
						replacement: "margin-block-start",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "margin-top",
								replacement: "margin-block-start",
							},
							output: "a { margin-block-start: 10px; }",
						},
					],
				},
			],
		},
		{
			code: "a { MARGIN-TOP: 10px; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 15,
					data: {
						property: "MARGIN-TOP",
						replacement: "margin-block-start",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "MARGIN-TOP",
								replacement: "margin-block-start",
							},
							output: "a { margin-block-start: 10px; }",
						},
					],
				},
			],
		},
		{
			code: "a { padding-top: 20px; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 16,
					data: {
						property: "padding-top",
						replacement: "padding-block-start",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "padding-top",
								replacement: "padding-block-start",
							},
							output: "a { padding-block-start: 20px; }",
						},
					],
				},
			],
		},
		{
			code: "a { corner-bottom-left-shape: scoop; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 29,
					data: {
						property: "corner-bottom-left-shape",
						replacement: "corner-end-start-shape",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "corner-bottom-left-shape",
								replacement: "corner-end-start-shape",
							},
							output: "a { corner-end-start-shape: scoop; }",
						},
					],
				},
			],
		},
		{
			code: "a { corner-bottom-right-shape: scoop; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 30,
					data: {
						property: "corner-bottom-right-shape",
						replacement: "corner-end-end-shape",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "corner-bottom-right-shape",
								replacement: "corner-end-end-shape",
							},
							output: "a { corner-end-end-shape: scoop; }",
						},
					],
				},
			],
		},
		{
			code: "a { corner-bottom-shape: scoop; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 24,
					data: {
						property: "corner-bottom-shape",
						replacement: "corner-block-end-shape",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "corner-bottom-shape",
								replacement: "corner-block-end-shape",
							},
							output: "a { corner-block-end-shape: scoop; }",
						},
					],
				},
			],
		},
		{
			code: "a { corner-left-shape: scoop; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 22,
					data: {
						property: "corner-left-shape",
						replacement: "corner-inline-start-shape",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "corner-left-shape",
								replacement: "corner-inline-start-shape",
							},
							output: "a { corner-inline-start-shape: scoop; }",
						},
					],
				},
			],
		},
		{
			code: "a { corner-right-shape: scoop; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 23,
					data: {
						property: "corner-right-shape",
						replacement: "corner-inline-end-shape",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "corner-right-shape",
								replacement: "corner-inline-end-shape",
							},
							output: "a { corner-inline-end-shape: scoop; }",
						},
					],
				},
			],
		},
		{
			code: "a { corner-top-left-shape: scoop; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 26,
					data: {
						property: "corner-top-left-shape",
						replacement: "corner-start-start-shape",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "corner-top-left-shape",
								replacement: "corner-start-start-shape",
							},
							output: "a { corner-start-start-shape: scoop; }",
						},
					],
				},
			],
		},
		{
			code: "a { corner-top-right-shape: scoop; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 27,
					data: {
						property: "corner-top-right-shape",
						replacement: "corner-start-end-shape",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "corner-top-right-shape",
								replacement: "corner-start-end-shape",
							},
							output: "a { corner-start-end-shape: scoop; }",
						},
					],
				},
			],
		},
		{
			code: "a { corner-top-shape: scoop; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 5,
					endLine: 1,
					endColumn: 21,
					data: {
						property: "corner-top-shape",
						replacement: "corner-block-start-shape",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "corner-top-shape",
								replacement: "corner-block-start-shape",
							},
							output: "a { corner-block-start-shape: scoop; }",
						},
					],
				},
			],
		},
		{
			code: "a { text-align: left }",
			errors: [
				{
					messageId: "notLogicalValue",
					line: 1,
					column: 17,
					endLine: 1,
					endColumn: 21,
					data: {
						value: "left",
						replacement: "start",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalValue",
							data: {
								value: "left",
								replacement: "start",
							},
							output: "a { text-align: start }",
						},
					],
				},
			],
		},
		{
			code: "a { TEXT-ALIGN: LEFT }",
			errors: [
				{
					messageId: "notLogicalValue",
					line: 1,
					column: 17,
					endLine: 1,
					endColumn: 21,
					data: {
						value: "LEFT",
						replacement: "start",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalValue",
							data: {
								value: "LEFT",
								replacement: "start",
							},
							output: "a { TEXT-ALIGN: start }",
						},
					],
				},
			],
		},
		{
			code: "a { text-align-last: right }",
			errors: [
				{
					messageId: "notLogicalValue",
					line: 1,
					column: 22,
					endLine: 1,
					endColumn: 27,
					data: {
						value: "right",
						replacement: "end",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalValue",
							data: {
								value: "right",
								replacement: "end",
							},
							output: "a { text-align-last: end }",
						},
					],
				},
			],
		},
		{
			code: "a { block-size: 100vh }",
			errors: [
				{
					messageId: "notLogicalUnit",
					line: 1,
					column: 17,
					endLine: 1,
					endColumn: 22,
					data: {
						unit: "vh",
						replacement: "vb",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalUnit",
							data: {
								unit: "vh",
								replacement: "vb",
							},
							output: "a { block-size: 100vb }",
						},
					],
				},
			],
		},
		{
			code: "a { BLOCK-SIZE: 100VH }",
			errors: [
				{
					messageId: "notLogicalUnit",
					line: 1,
					column: 17,
					endLine: 1,
					endColumn: 22,
					data: {
						unit: "VH",
						replacement: "vb",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalUnit",
							data: {
								unit: "VH",
								replacement: "vb",
							},
							output: "a { BLOCK-SIZE: 100vb }",
						},
					],
				},
			],
		},
		{
			code: "@page {} a { margin-left: 0; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 14,
					endLine: 1,
					endColumn: 25,
					data: {
						property: "margin-left",
						replacement: "margin-inline-start",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "margin-left",
								replacement: "margin-inline-start",
							},
							output: "@page {} a { margin-inline-start: 0; }",
						},
					],
				},
			],
		},
		{
			code: "@supports (height: 100dvh) { a { block-size: 100dvh; } }",
			errors: [
				{
					messageId: "notLogicalUnit",
					line: 1,
					column: 46,
					endLine: 1,
					endColumn: 52,
					data: {
						unit: "dvh",
						replacement: "dvb",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalUnit",
							data: {
								unit: "dvh",
								replacement: "dvb",
							},
							output: "@supports (height: 100dvh) { a { block-size: 100dvb; } }",
						},
					],
				},
			],
		},
		{
			code: "@import url('x.css') supports(height: 100dvh); a { block-size: 100dvh; }",
			errors: [
				{
					messageId: "notLogicalUnit",
					line: 1,
					column: 64,
					endLine: 1,
					endColumn: 70,
					data: {
						unit: "dvh",
						replacement: "dvb",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalUnit",
							data: {
								unit: "dvh",
								replacement: "dvb",
							},
							output: "@import url('x.css') supports(height: 100dvh); a { block-size: 100dvb; }",
						},
					],
				},
			],
		},
		{
			code: "@import url('x.css') supports(height: 100dvh) screen and (max-width: 100vw);",
			errors: [
				{
					messageId: "notLogicalUnit",
					line: 1,
					column: 70,
					endLine: 1,
					endColumn: 75,
					data: {
						unit: "vw",
						replacement: "vi",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalUnit",
							data: {
								unit: "vw",
								replacement: "vi",
							},
							output: "@import url('x.css') supports(height: 100dvh) screen and (max-width: 100vi);",
						},
					],
				},
			],
		},
		{
			code: "a { transition: margin-left 1s; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 17,
					endLine: 1,
					endColumn: 28,
					data: {
						property: "margin-left",
						replacement: "margin-inline-start",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "margin-left",
								replacement: "margin-inline-start",
							},
							output: "a { transition: margin-inline-start 1s; }",
						},
					],
				},
			],
		},
		{
			code: "a { TRANSITION: MARGIN-LEFT 1s; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 17,
					endLine: 1,
					endColumn: 28,
					data: {
						property: "MARGIN-LEFT",
						replacement: "margin-inline-start",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "MARGIN-LEFT",
								replacement: "margin-inline-start",
							},
							output: "a { TRANSITION: margin-inline-start 1s; }",
						},
					],
				},
			],
		},
		{
			code: "a { transition-property: width, top; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 26,
					endLine: 1,
					endColumn: 31,
					data: {
						property: "width",
						replacement: "inline-size",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "width",
								replacement: "inline-size",
							},
							output: "a { transition-property: inline-size, top; }",
						},
					],
				},
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 33,
					endLine: 1,
					endColumn: 36,
					data: {
						property: "top",
						replacement: "inset-block-start",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "top",
								replacement: "inset-block-start",
							},
							output: "a { transition-property: width, inset-block-start; }",
						},
					],
				},
			],
		},
		{
			code: "a { will-change: left; }",
			errors: [
				{
					messageId: "notLogicalProperty",
					line: 1,
					column: 18,
					endLine: 1,
					endColumn: 22,
					data: {
						property: "left",
						replacement: "inset-inline-start",
					},
					suggestions: [
						{
							messageId: "replaceWithLogicalProperty",
							data: {
								property: "left",
								replacement: "inset-inline-start",
							},
							output: "a { will-change: inset-inline-start; }",
						},
					],
				},
			],
		},
	],
});
