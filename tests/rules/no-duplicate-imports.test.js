/**
 * @fileoverview Tests for no-duplicate-imports rule.
 * @author Nicholas C. Zakas
 */

//------------------------------------------------------------------------------
// Imports
//------------------------------------------------------------------------------

import rule from "../../src/rules/no-duplicate-imports.js";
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

ruleTester.run("no-duplicate-imports", rule, {
	valid: [
		"@import url('x.css');",
		"@import url('x.css'); @import url('y.css');",
		"@import 'x.css'; @import url('y.css'); @import 'z.css';",
		"@IMPORT url('x.css');",
		"@imPort url('x.css'); @IMport url('y.css');",
		"@IMPORT 'x.css'; @import url('y.css'); @IMport 'z.css';",
		"@import url('x.css'); @import;",
		"@import url('x.css'); @import url('../x.css');",
		"@import url('../x.css'); @import url('x.css');",
		"@import 'x.css'; @import '../x.css';",
		"@import '../x.css'; @import 'x.css';",
		"@import url('../x.css'); @import 'x.css';",
		"@import url('./y/x.css'); @import 'x.css';",
		"@import;\n@import;",
		"@import;\n@import 'x.css';",
		{
			code: "@import foo;",
			languageOptions: { tolerant: true },
		},
		{
			code: "@import foo;\n@import foo;",
			languageOptions: { tolerant: true },
		},
		{
			code: "@import layer(foo);\n@import (width > 500px);",
			languageOptions: { tolerant: true },
		},
	],
	invalid: [
		{
			code: "@import url('x.css');\n@import url('x.css');",
			output: "@import url('x.css');\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 22,
				},
			],
		},
		{
			code: "@import url('x.css');@import url('x.css');",
			output: "@import url('x.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 1,
					column: 22,
					endLine: 1,
					endColumn: 43,
				},
			],
		},
		{
			code: "@import url('x.css');@import url('x.css');@import url('y.css')",
			output: "@import url('x.css');@import url('y.css')",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 1,
					column: 22,
					endLine: 1,
					endColumn: 43,
				},
			],
		},
		{
			code: "@import url('x.css');\n@import 'x.css';",
			output: "@import url('x.css');\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 17,
				},
			],
		},
		{
			code: "@import url('x.css');\n@import 'x.css';\n@import 'x.css';",
			output: "@import url('x.css');\n@import 'x.css';",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 17,
				},
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 3,
					column: 1,
					endLine: 3,
					endColumn: 17,
				},
			],
		},
		{
			code: "@import url('x.css');\n@import 'x.css';\n@import url('y.css');\n@import 'y.css';",
			output: "@import url('x.css');\n@import url('y.css');\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 17,
				},
				{
					messageId: "duplicateImport",
					data: { url: "y.css" },
					line: 4,
					column: 1,
					endLine: 4,
					endColumn: 17,
				},
			],
		},
		{
			code: "@import url('a.css');\n@import url('b.css');\n@import url('c.css');\n@import url('a.css');\n@import url('d.css');",
			output: "@import url('a.css');\n@import url('b.css');\n@import url('c.css');\n@import url('d.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 4,
					column: 1,
					endLine: 4,
					endColumn: 22,
				},
			],
		},
		{
			code: "@import url('a.css');\n@import url('b.css');\n/* comment */\n@import 'a.css';",
			output: "@import url('a.css');\n@import url('b.css');\n/* comment */\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 4,
					column: 1,
					endLine: 4,
					endColumn: 17,
				},
			],
		},
		{
			code: "@IMPORT url('x.css');\n@IMPORT url('x.css');",
			output: "@IMPORT url('x.css');\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 22,
				},
			],
		},
		{
			code: "@IMport url('x.css');@IMPORT url('x.css');",
			output: "@IMport url('x.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 1,
					column: 22,
					endLine: 1,
					endColumn: 43,
				},
			],
		},
		{
			code: "@IMPORT url('x.css');@IMPORT url('x.css');@IMPORT url('y.css')",
			output: "@IMPORT url('x.css');@IMPORT url('y.css')",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 1,
					column: 22,
					endLine: 1,
					endColumn: 43,
				},
			],
		},
		{
			code: "@IMPORT url('x.css');\n@IMPORT 'x.css';\n@IMPORT 'x.css';",
			output: "@IMPORT url('x.css');\n@IMPORT 'x.css';",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 17,
				},
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 3,
					column: 1,
					endLine: 3,
					endColumn: 17,
				},
			],
		},
		{
			code: "@IMPORT url('a.css');\n@import url('b.css');\n@IMPORT url('c.css');\n@import url('a.css');\n@IMPORT url('d.css');",
			output: "@IMPORT url('a.css');\n@import url('b.css');\n@IMPORT url('c.css');\n@IMPORT url('d.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 4,
					column: 1,
					endLine: 4,
					endColumn: 22,
				},
			],
		},
		{
			code: "@import url('a.css');\r\n@import url('a.css');\r\n@import url('b.css');",
			output: "@import url('a.css');\r\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 22,
				},
			],
		},
		{
			code: "@import url('a.css');\r@import url('a.css');\r@import url('b.css');",
			output: "@import url('a.css');\r@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 22,
				},
			],
		},
		{
			code: "@import url('a.css');\f@import url('a.css');\f@import url('b.css');",
			output: "@import url('a.css');\f@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 22,
				},
			],
		},
		{
			code: "@import url('a.css') print;\n@import url('a.css') print;\n@import url('b.css');",
			output: "@import url('a.css') print;\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 28,
				},
			],
		},
		{
			code: "@import 'a.css' print;\n@import url('a.css') print;\n@import url('b.css');",
			output: "@import 'a.css' print;\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 28,
				},
			],
		},
		{
			code: "@import url('a.css') print;\n@import url('a.css');\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 22,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print" },
							output: "@import url('a.css');\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithoutModifiers",
							output: "@import url('a.css') print;\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css');\n@import url('a.css') print;\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 28,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithoutModifiers",
							output: "@import url('a.css') print;\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print" },
							output: "@import url('a.css');\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') print, screen;\n@import url('a.css');\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 22,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print, screen" },
							output: "@import url('a.css');\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithoutModifiers",
							output: "@import url('a.css') print, screen;\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css');\n@import url('a.css') print, screen;\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 36,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithoutModifiers",
							output: "@import url('a.css') print, screen;\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print, screen" },
							output: "@import url('a.css');\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') print, screen;\n@import url('a.css') print, screen and (width > 800px);\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 56,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print, screen" },
							output: "@import url('a.css') print, screen and (width > 800px);\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers: "print, screen and (width > 800px)",
							},
							output: "@import url('a.css') print, screen;\n@import url('b.css');",
						},
						{
							messageId: "mergeDuplicateImports",
							data: {
								modifiers:
									"print, screen, screen and (width > 800px)",
							},
							output: "@import url('a.css') print, screen, screen and (width > 800px);\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') print;\n@import url('a.css') screen and (width > 800px);\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 49,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print" },
							output: "@import url('a.css') screen and (width > 800px);\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "screen and (width > 800px)" },
							output: "@import url('a.css') print;\n@import url('b.css');",
						},
						{
							messageId: "mergeDuplicateImports",
							data: {
								modifiers: "print, screen and (width > 800px)",
							},
							output: "@import url('a.css') print, screen and (width > 800px);\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') print;\n@import url('a.css') print and (width > 800px);",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 48,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print" },
							output: "@import url('a.css') print and (width > 800px);",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print and (width > 800px)" },
							output: "@import url('a.css') print;\n",
						},
						{
							messageId: "mergeDuplicateImports",
							data: {
								modifiers: "print, print and (width > 800px)",
							},
							output: "@import url('a.css') print, print and (width > 800px);\n",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') print, screen;\n@import 'a.css' screen, (width > 800px), tv;",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 45,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print, screen" },
							output: "@import 'a.css' screen, (width > 800px), tv;",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "screen, (width > 800px), tv" },
							output: "@import url('a.css') print, screen;\n",
						},
						{
							messageId: "mergeDuplicateImports",
							data: {
								modifiers: "print, screen, (width > 800px), tv",
							},
							output: "@import url('a.css') print, screen, (width > 800px), tv;\n",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') print, screen;\n@import url('a.css') print;",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 28,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print, screen" },
							output: "@import url('a.css') print;",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print" },
							output: "@import url('a.css') print, screen;\n",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') print;\n@import url('a.css') print, screen;",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 36,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print" },
							output: "@import url('a.css') print, screen;",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print, screen" },
							output: "@import url('a.css') print;\n",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') layer(foo) supports(display: grid) print;\n@import url('a.css') layer(foo) supports(display: grid) screen;",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 64,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers:
									"layer(foo) supports(display: grid) print",
							},
							output: "@import url('a.css') layer(foo) supports(display: grid) screen;",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers:
									"layer(foo) supports(display: grid) screen",
							},
							output: "@import url('a.css') layer(foo) supports(display: grid) print;\n",
						},
						{
							messageId: "mergeDuplicateImports",
							data: {
								modifiers:
									"layer(foo) supports(display: grid) print, screen",
							},
							output: "@import url('a.css') layer(foo) supports(display: grid) print, screen;\n",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') layer(foo) print;\n@import url('a.css') layer(bar) screen;",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 40,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "layer(foo) print" },
							output: "@import url('a.css') layer(bar) screen;",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "layer(bar) screen" },
							output: "@import url('a.css') layer(foo) print;\n",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') supports(display: grid) print;\n@import url('a.css') screen;",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 29,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers: "supports(display: grid) print",
							},
							output: "@import url('a.css') screen;",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "screen" },
							output: "@import url('a.css') supports(display: grid) print;\n",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') print;\n@import url('b.css');\n@import url('a.css') screen;",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 3,
					column: 1,
					endLine: 3,
					endColumn: 29,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print" },
							output: "@import url('b.css');\n@import url('a.css') screen;",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "screen" },
							output: "@import url('a.css') print;\n@import url('b.css');\n",
						},
					],
				},
			],
		},
		{
			code: "@import url('b.css');\n@import url('a.css') print;\n@import url('b.css');\n@import url('a.css') screen;",
			output: "@import url('b.css');\n@import url('a.css') print;\n@import url('a.css') screen;",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "b.css" },
					line: 3,
					column: 1,
					endLine: 3,
					endColumn: 22,
				},
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 4,
					column: 1,
					endLine: 4,
					endColumn: 29,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "print" },
							output: "@import url('b.css');\n@import url('b.css');\n@import url('a.css') screen;",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: { modifiers: "screen" },
							output: "@import url('b.css');\n@import url('a.css') print;\n@import url('b.css');\n",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') layer(foo);\n@import url('a.css') layer(foo);\n@import url('b.css');",
			output: "@import url('a.css') layer(foo);\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 33,
				},
			],
		},
		{
			code: "@import url('a.css');\n@import url('a.css') layer(foo);\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 33,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithoutModifiers",
							output: "@import url('a.css') layer(foo);\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers: "layer(foo)",
							},
							output: "@import url('a.css');\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') layer(foo);\n@import url('a.css');\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 22,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers: "layer(foo)",
							},
							output: "@import url('a.css');\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithoutModifiers",
							output: "@import url('a.css') layer(foo);\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') layer;\n@import url('a.css') layer(foo);\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 33,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers: "layer",
							},
							output: "@import url('a.css') layer(foo);\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers: "layer(foo)",
							},
							output: "@import url('a.css') layer;\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') supports(display: grid);\n@import url('a.css') supports(display: grid);\n@import url('b.css');",
			output: "@import url('a.css') supports(display: grid);\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 46,
				},
			],
		},
		{
			code: "@import url('a.css');\n@import url('a.css') supports(display: grid);\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 46,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithoutModifiers",
							output: "@import url('a.css') supports(display: grid);\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers: "supports(display: grid)",
							},
							output: "@import url('a.css');\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') supports(display: grid);\n@import url('a.css');\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 22,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers: "supports(display: grid)",
							},
							output: "@import url('a.css');\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithoutModifiers",
							output: "@import url('a.css') supports(display: grid);\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') layer(foo) supports(display: grid);\n@import url('a.css') layer(foo);\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 33,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers: "layer(foo) supports(display: grid)",
							},
							output: "@import url('a.css') layer(foo);\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers: "layer(foo)",
							},
							output: "@import url('a.css') layer(foo) supports(display: grid);\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import url('a.css') layer(foo) supports(display: grid) screen and (width > 600px);\n@import url('a.css') layer(foo) supports(display: grid);\n@import url('b.css');",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "a.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 57,
					suggestions: [
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers:
									"layer(foo) supports(display: grid) screen and (width > 600px)",
							},
							output: "@import url('a.css') layer(foo) supports(display: grid);\n@import url('b.css');",
						},
						{
							messageId: "removeDuplicateImportWithModifiers",
							data: {
								modifiers: "layer(foo) supports(display: grid)",
							},
							output: "@import url('a.css') layer(foo) supports(display: grid) screen and (width > 600px);\n@import url('b.css');",
						},
					],
				},
			],
		},
		{
			code: "@import 'x.css';\n@import './x.css';",
			output: "@import 'x.css';\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "./x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 19,
				},
			],
		},
		{
			code: "@import './x.css';\n@import 'x.css';",
			output: "@import './x.css';\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 17,
				},
			],
		},
		{
			code: "@import './x.css';\n@import './x.css';",
			output: "@import './x.css';\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "./x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 19,
				},
			],
		},
		{
			code: "@import url('./x.css');\n@import url('./x.css')",
			output: "@import url('./x.css');\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "./x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 23,
				},
			],
		},
		{
			code: "@import url('x.css');\n@import url('././x.css');",
			output: "@import url('x.css');\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "././x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 26,
				},
			],
		},
		{
			code: "@import url('y/x.css');\n@import url('./y/x.css')",
			output: "@import url('y/x.css');\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "./y/x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 25,
				},
			],
		},
		{
			code: "@import url('./y/x.css');\n@import url('./y/x.css')",
			output: "@import url('./y/x.css');\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "./y/x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 25,
				},
			],
		},
		{
			code: "@import url('./x.css');\n@import 'x.css';",
			output: "@import url('./x.css');\n",
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 2,
					column: 1,
					endLine: 2,
					endColumn: 17,
				},
			],
		},
		{
			code: "@import foo;\n@import 'x.css';\n@import 'x.css';",
			output: "@import foo;\n@import 'x.css';\n",
			languageOptions: { tolerant: true },
			errors: [
				{
					messageId: "duplicateImport",
					data: { url: "x.css" },
					line: 3,
					column: 1,
					endLine: 3,
					endColumn: 17,
				},
			],
		},
	],
});
