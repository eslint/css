/**
 * @fileoverview Rule to disallow duplicate selectors within keyframe blocks.
 * @author Nitin Kumar
 */

//-----------------------------------------------------------------------------
// Type Definitions
//-----------------------------------------------------------------------------

/**
 * @import { SelectorPlain } from "@eslint/css-tree"
 * @import { CSSRuleDefinition } from "../types.js"
 * @typedef {"duplicateKeyframeSelector"} NoDuplicateKeyframeSelectorsMessageIds
 * @typedef {CSSRuleDefinition<{ RuleOptions: [], MessageIds: NoDuplicateKeyframeSelectorsMessageIds }>} NoDuplicateKeyframeSelectorsRuleDefinition
 */

//-----------------------------------------------------------------------------
// Helpers
//-----------------------------------------------------------------------------

const keyframeSelectorAliases = new Map([
	["from", "0%"],
	["to", "100%"],
]);

//-----------------------------------------------------------------------------
// Rule Definition
//-----------------------------------------------------------------------------

export default /** @satisfies {NoDuplicateKeyframeSelectorsRuleDefinition} */ ({
	meta: {
		type: "problem",
		languages: ["css/css"],

		docs: {
			description: "Disallow duplicate selectors within keyframe blocks",
			dialects: ["CSS"],
			recommended: true,
			url: "https://github.com/eslint/css/blob/main/docs/rules/no-duplicate-keyframe-selectors.md",
		},

		messages: {
			duplicateKeyframeSelector:
				"Unexpected duplicate selector '{{selector}}' found within keyframe block.",
		},
	},

	create(context) {
		let insideKeyframes = false;
		const seen = new Set();

		return {
			"Atrule[name=/^(-(o|ms|moz|webkit)-)?keyframes$/i]"() {
				insideKeyframes = true;
				seen.clear();
			},

			"Atrule[name=/^(-(o|ms|moz|webkit)-)?keyframes$/i]:exit"() {
				insideKeyframes = false;
			},

			Rule(node) {
				if (!insideKeyframes || node.prelude.type === "Raw") {
					return;
				}

				const selectors = /** @type {SelectorPlain[]} */ (
					node.prelude.children
				);

				selectors.forEach(selector => {
					const value = [];

					selector.children.forEach(component => {
						if (component.type === "Percentage") {
							value.push(`${Number(component.value)}%`);
						} else if (component.type === "TypeSelector") {
							value.push(component.name);
						}
					});

					const key = value
						.map(selectorPart => {
							const part = selectorPart.toLowerCase();
							return keyframeSelectorAliases.get(part) ?? part;
						})
						.join(" ");

					if (seen.has(key)) {
						context.report({
							loc: selector.loc,
							messageId: "duplicateKeyframeSelector",
							data: {
								selector: selector.children
									.filter(component => component.loc !== null)
									.map(component =>
										context.sourceCode.getText(component),
									)
									.join(" "),
							},
						});
					} else {
						seen.add(key);
					}
				});
			},
		};
	},
});
