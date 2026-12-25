/**
 * @fileoverview Rule to disallow unknown pseudo-classes and pseudo-elements in CSS selectors.
 * @author Ylin07
 */

//-----------------------------------------------------------------------------
// Imports
//-----------------------------------------------------------------------------

import { pseudoClasses, pseudoElements } from "../data/pseudo-selectors.js";

//-----------------------------------------------------------------------------
// Type Definitions
//-----------------------------------------------------------------------------

/**
 * @import { PseudoClassSelectorPlain, PseudoElementSelectorPlain } from "@eslint/css-tree"
 * @import { CSSRuleDefinition } from "../types.js"
 * @typedef {"unknownPseudoClass" | "unknownPseudoElement"} NoInvalidPseudoSelectorsMessageIds
 * @typedef {CSSRuleDefinition<{ RuleOptions: [], MessageIds: NoInvalidPseudoSelectorsMessageIds }>} NoInvalidPseudoSelectorsRuleDefinition
 */

//-----------------------------------------------------------------------------
// Helpers
//-----------------------------------------------------------------------------

const vendorPrefixPattern = /^-[a-z]+-/iu;

/**
 * Formats a pseudo-selector name with trailing `()` when it is functional.
 * @param {PseudoClassSelectorPlain | PseudoElementSelectorPlain} node The pseudo-selector AST node.
 * @returns {string} The formatted pseudo-selector name.
 */
function formatPseudoName(node) {
	return node.children !== null ? `${node.name}()` : node.name;
}

//-----------------------------------------------------------------------------
// Rule Definition
//-----------------------------------------------------------------------------

export default /** @satisfies {NoInvalidPseudoSelectorsRuleDefinition} */ ({
	meta: {
		type: "problem",
		languages: ["css/css"],

		docs: {
			description: "Disallow invalid pseudo-selectors",
			dialects: ["CSS"],
			recommended: false,
			url: "https://github.com/eslint/css/blob/main/docs/rules/no-invalid-pseudo-selectors.md",
		},

		messages: {
			unknownPseudoClass: "Unknown pseudo-class ':{{name}}' found.",
			unknownPseudoElement: "Unknown pseudo-element '::{{name}}' found.",
		},
	},

	create(context) {
		return {
			PseudoClassSelector(node) {
				if (vendorPrefixPattern.test(node.name)) {
					return;
				}

				const formattedName = formatPseudoName(node);

				if (!pseudoClasses.has(formattedName.toLowerCase())) {
					context.report({
						loc: node.loc,
						messageId: "unknownPseudoClass",
						data: {
							name: formattedName,
						},
					});
				}
			},

			PseudoElementSelector(node) {
				if (vendorPrefixPattern.test(node.name)) {
					return;
				}

				const formattedName = formatPseudoName(node);

				if (!pseudoElements.has(formattedName.toLowerCase())) {
					context.report({
						loc: node.loc,
						messageId: "unknownPseudoElement",
						data: {
							name: formattedName,
						},
					});
				}
			},
		};
	},
});
