/**
 * @fileoverview Tests for no-invalid-pseudo-selectors rule.
 * @author Ylin07
 */

//------------------------------------------------------------------------------
// Imports
//------------------------------------------------------------------------------

import rule from "../../src/rules/no-invalid-pseudo-selectors.js";
import css from "../../src/index.js";
import { RuleTester } from "eslint";

//------------------------------------------------------------------------------
// Tests
//------------------------------------------------------------------------------

const ruleTester = new RuleTester({
	plugins: { css },
	language: "css/css",
});

ruleTester.run("no-invalid-pseudo-selectors", rule, {
	valid: [
		// Standard non-functional pseudo-classes
		"a:hover { color: red; }",
		"button:focus-visible { outline: 2px solid blue; }",
		"input:checked { opacity: 1; }",
		":root { --color: black; }",
		"a:any-link { text-decoration: underline; }",
		"dialog:modal { border: none; }",
		"[popover]:popover-open { display: block; }",
		"input:user-invalid { border-color: red; }",

		// Standard functional pseudo-classes
		"a:not(.disabled) { color: blue; }",
		":is(h1, h2, h3) { font-weight: bold; }",
		":where(ul, ol) li { margin: 0; }",
		"div:has(> img) { display: flex; }",
		"li:nth-child(2n + 1) { background: #eee; }",
		"p:lang(en) { quotes: '\"' '\"'; }",
		"p:dir(rtl) { text-align: right; }",
		"custom-el:state(checked) { color: green; }",

		// Pseudo-classes that have both functional and non-functional forms
		":host { display: block; }",
		":host(.active) { display: flex; }",
		":host-context(.dark) { color: white; }",
		":current { color: yellow; }",
		":current(p) { color: yellow; }",

		// Legacy single-colon CSS2 pseudo-elements
		"p:before { content: ''; }",
		"p:after { content: ''; }",
		"p:first-line { font-weight: bold; }",
		"p:first-letter { font-size: 2em; }",

		// @page pseudo-classes
		"@page :first { margin: 2cm; }",
		"@page :left { margin-left: 3cm; }",
		"@page :right { margin-right: 3cm; }",
		"@page :blank { margin: 0; }",

		// Standard non-functional pseudo-elements
		"p::before { content: ''; }",
		"p::after { content: ''; }",
		"input::placeholder { color: gray; }",
		"dialog::backdrop { background: rgba(0, 0, 0, 0.5); }",
		"li::marker { color: red; }",
		"p::selection { background: yellow; }",
		"input::file-selector-button { font-weight: bold; }",
		"details::details-content { padding: 1rem; }",

		// Standard functional pseudo-elements
		"custom-el::part(button) { color: blue; }",
		"::slotted(span) { font-weight: bold; }",
		"::highlight(search-results) { background: yellow; }",
		"::cue { color: white; }",
		"::cue(v[voice='Alice']) { color: cyan; }",
		"::view-transition-new(root) { animation-duration: 0.3s; }",

		// Case-insensitivity
		"a:HOVER { color: red; }",
		"a:Not(.disabled) { color: blue; }",
		"p::BEFORE { content: ''; }",
		"custom-el::Part(button) { color: blue; }",

		// Vendor-prefixed pseudo-classes and pseudo-elements
		"input:-webkit-autofill { background: yellow; }",
		"button:-moz-focusring { outline: 1px dotted; }",
		"a:-webkit-any(.foo, .bar) { color: red; }",
		"::-webkit-scrollbar { width: 8px; }",
		"input::-webkit-slider-thumb { appearance: none; }",
		"button::-moz-focus-inner { border: 0; }",
		"select::-ms-expand { display: none; }",

		// CSS nesting
		"a { &:hover { color: red; } &::after { content: ''; } }",
	],
	invalid: [
		// Unknown pseudo-class typos
		{
			code: "a:hoverr { color: red; }",
			errors: [
				{
					messageId: "unknownPseudoClass",
					data: { name: "hoverr" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 9,
				},
			],
		},
		{
			code: "a:HOVERR { color: red; }",
			errors: [
				{
					messageId: "unknownPseudoClass",
					data: { name: "HOVERR" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 9,
				},
			],
		},

		// Unknown functional pseudo-class
		{
			code: "a:unknown(.foo) { color: red; }",
			errors: [
				{
					messageId: "unknownPseudoClass",
					data: { name: "unknown()" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 16,
				},
			],
		},

		// Non-functional pseudo-class mistakenly called as function
		{
			code: "a:hover(foo) { color: red; }",
			errors: [
				{
					messageId: "unknownPseudoClass",
					data: { name: "hover()" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 13,
				},
			],
		},

		// Functional pseudo-class missing parentheses
		{
			code: "a:not { color: red; }",
			errors: [
				{
					messageId: "unknownPseudoClass",
					data: { name: "not" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 6,
				},
			],
		},

		// Pseudo-element mistakenly written with single colon (not legacy CSS2)
		{
			code: "dialog:backdrop { background: black; }",
			errors: [
				{
					messageId: "unknownPseudoClass",
					data: { name: "backdrop" },
					line: 1,
					column: 7,
					endLine: 1,
					endColumn: 16,
				},
			],
		},
		{
			code: "input:placeholder { color: gray; }",
			errors: [
				{
					messageId: "unknownPseudoClass",
					data: { name: "placeholder" },
					line: 1,
					column: 6,
					endLine: 1,
					endColumn: 18,
				},
			],
		},

		// Leading hyphen that is NOT a vendor prefix
		{
			code: "a:-hover { color: red; }",
			errors: [
				{
					messageId: "unknownPseudoClass",
					data: { name: "-hover" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 9,
				},
			],
		},

		// Unknown pseudo-element typos
		{
			code: "p::befor { content: ''; }",
			errors: [
				{
					messageId: "unknownPseudoElement",
					data: { name: "befor" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 9,
				},
			],
		},
		{
			code: "p::BEFOR { content: ''; }",
			errors: [
				{
					messageId: "unknownPseudoElement",
					data: { name: "BEFOR" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 9,
				},
			],
		},

		// Unknown functional pseudo-element
		{
			code: "p::unknown(foo) { color: red; }",
			errors: [
				{
					messageId: "unknownPseudoElement",
					data: { name: "unknown()" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 16,
				},
			],
		},

		// Non-functional pseudo-element mistakenly called as function
		{
			code: "p::before(foo) { content: ''; }",
			errors: [
				{
					messageId: "unknownPseudoElement",
					data: { name: "before()" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 15,
				},
			],
		},

		// Functional pseudo-element missing parentheses
		{
			code: "custom-el::part { color: red; }",
			errors: [
				{
					messageId: "unknownPseudoElement",
					data: { name: "part" },
					line: 1,
					column: 10,
					endLine: 1,
					endColumn: 16,
				},
			],
		},

		// Pseudo-class mistakenly written with double colon
		{
			code: "a::hover { color: red; }",
			errors: [
				{
					messageId: "unknownPseudoElement",
					data: { name: "hover" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 9,
				},
			],
		},

		// Leading hyphen that is NOT a vendor prefix
		{
			code: "p::-before { content: ''; }",
			errors: [
				{
					messageId: "unknownPseudoElement",
					data: { name: "-before" },
					line: 1,
					column: 2,
					endLine: 1,
					endColumn: 11,
				},
			],
		},

		// Nested selectors and multiple errors
		{
			code: "a:is(:hoverr, ::befor) { color: red; }",
			errors: [
				{
					messageId: "unknownPseudoClass",
					data: { name: "hoverr" },
					line: 1,
					column: 6,
					endLine: 1,
					endColumn: 13,
				},
				{
					messageId: "unknownPseudoElement",
					data: { name: "befor" },
					line: 1,
					column: 15,
					endLine: 1,
					endColumn: 22,
				},
			],
		},
		{
			code: "a { &:hoverr { color: red; } &::befor { content: ''; } }",
			errors: [
				{
					messageId: "unknownPseudoClass",
					data: { name: "hoverr" },
					line: 1,
					column: 6,
					endLine: 1,
					endColumn: 13,
				},
				{
					messageId: "unknownPseudoElement",
					data: { name: "befor" },
					line: 1,
					column: 31,
					endLine: 1,
					endColumn: 38,
				},
			],
		},
	],
});
