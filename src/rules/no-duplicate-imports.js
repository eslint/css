/**
 * @fileoverview Rule to prevent duplicate imports in CSS.
 * @author Nicholas C. Zakas
 */

//-----------------------------------------------------------------------------
// Type Definitions
//-----------------------------------------------------------------------------

/**
 * @import { CSSRuleDefinition } from "../types.js"
 * @typedef {"duplicateImport" | "removeDuplicateImportWithModifiers" | "removeDuplicateImportWithoutModifiers" | "mergeDuplicateImports"} NoDuplicateKeysMessageIds
 * @typedef {CSSRuleDefinition<{ RuleOptions: [], MessageIds: NoDuplicateKeysMessageIds }>} NoDuplicateImportsRuleDefinition
 */

//-----------------------------------------------------------------------------
// Helpers
//-----------------------------------------------------------------------------

/**
 * Get the end index of import statement including a following newline if present.
 * @param {string} text The full text of the source code.
 * @param {number} end The end index of the import statement.
 * @returns {number} The end index of the import statement including a following newline.
 */
function getImportEnd(text, end) {
	let removeEnd = end;

	// Remove the node, and also remove a following newline if present
	if (text[removeEnd] === "\r") {
		removeEnd += text[removeEnd + 1] === "\n" ? 2 : 1;
	} else if (text[removeEnd] === "\n" || text[removeEnd] === "\f") {
		removeEnd += 1;
	}

	return removeEnd;
}

/**
 * Get the modifiers of an import statement.
 * @param {Object} importNode The import node to get modifiers from.
 * @param {Object} sourceCode The source code object.
 * @returns {string[]} An array of modifiers for the import statement.
 */
function getImportModifiers(importNode, sourceCode) {
	const importModifiers = [];

	const importHasModifiers = importNode.prelude?.children.length > 1;

	if (importHasModifiers) {
		importNode.prelude?.children.slice(1).forEach(modifier => {
			const modifierText = sourceCode.getText(modifier).trim();
			importModifiers.push(modifierText);
		});
	}

	return importModifiers;
}

/**
 * Get the media query list of an import statement.
 * @param {Object} importNode The import node to get the media query list from.
 * @returns {Object|undefined} The media query list node, if the import statement has one.
 */
function getMediaQueryList(importNode) {
	return importNode.prelude.children.find(
		child => child.type === "MediaQueryList",
	);
}

/**
 * Get the media queries of a media query list.
 * @param {Object|undefined} mediaQueryList The media query list node.
 * @param {Object} sourceCode The source code object.
 * @returns {string[]} An array of media queries, empty if there is no media query list.
 */
function getMediaQueries(mediaQueryList, sourceCode) {
	return (
		mediaQueryList?.children.map(mediaQuery =>
			sourceCode.getText(mediaQuery).trim(),
		) ?? []
	);
}

/**
 * Check whether two lists of modifiers are the same.
 * @param {string[]} modifiers The first list of modifiers.
 * @param {string[]} otherModifiers The second list of modifiers.
 * @returns {boolean} `true` if both lists contain the same modifiers in the same order.
 */
function isSameModifiers(modifiers, otherModifiers) {
	return (
		modifiers.length === otherModifiers.length &&
		modifiers.every((modifier, index) => modifier === otherModifiers[index])
	);
}

/**
 * Get the fix for a duplicate import statement.
 * @param {Object} fixer The fixer object.
 * @param {string} text The full text of the source code.
 * @param {number} start The start index of the import statement to fix.
 * @param {number} end The end index of the import statement to fix.
 * @param {boolean} hasModifiers A boolean indicating whether the import statement has modifiers that differ from the original import.
 * @returns {Object|null} A fix object if a fix is applicable, or null if no fix should be applied.
 */
function getFixForImport(fixer, text, start, end, hasModifiers) {
	const removeEnd = getImportEnd(text, end);

	if (hasModifiers) {
		return fixer.removeRange([start, removeEnd]);
	}

	return null;
}

//-----------------------------------------------------------------------------
// Rule Definition
//-----------------------------------------------------------------------------

export default /** @satisfies {NoDuplicateImportsRuleDefinition} */ ({
	meta: {
		type: "problem",
		languages: ["css/css"],

		fixable: "code",
		hasSuggestions: true,

		docs: {
			description: "Disallow duplicate @import rules",
			dialects: ["CSS"],
			recommended: true,
			url: "https://github.com/eslint/css/blob/main/docs/rules/no-duplicate-imports.md",
		},

		messages: {
			duplicateImport: "Unexpected duplicate @import rule for '{{url}}'.",
			removeDuplicateImportWithModifiers:
				"Remove duplicate @import rule with modifier(s) - {{modifiers}}.",
			removeDuplicateImportWithoutModifiers:
				"Remove duplicate @import rule without modifiers.",
			mergeDuplicateImports:
				"Merge duplicate @import rules into one with modifier(s) - {{modifiers}}.",
		},
	},

	create(context) {
		const { sourceCode } = context;
		const imports = [];
		const leadingDotSlashPattern = /^(?:\.\/)+/u;

		return {
			"Atrule[name=/^import$/i]"(node) {
				if (!node.prelude || node.prelude.type === "Raw") {
					return;
				}

				const url = node.prelude.children[0].value;
				const implicitUrl = url.replace(leadingDotSlashPattern, "");
				const hasImport = imports.some(
					importNode =>
						importNode.prelude?.children[0].value.replace(
							leadingDotSlashPattern,
							"",
						) === implicitUrl,
				);

				if (hasImport) {
					const firstImportNode = imports.find(
						importNode =>
							importNode.prelude?.children[0].value.replace(
								leadingDotSlashPattern,
								"",
							) === implicitUrl,
					);
					const [firstImportStart, firstImportEnd] =
						sourceCode.getRange(firstImportNode);

					const firstImportHasModifiers =
						firstImportNode.prelude?.children.length > 1;
					const nodeHasModifiers = node.prelude?.children.length > 1;

					const [start, end] = sourceCode.getRange(node);
					const text = sourceCode.text;

					const firstImportModifiers = getImportModifiers(
						firstImportNode,
						sourceCode,
					);
					const duplicateImportModifiers = getImportModifiers(
						node,
						sourceCode,
					);

					const hasSameModifiers = isSameModifiers(
						firstImportModifiers,
						duplicateImportModifiers,
					);

					const firstMediaQueryList =
						getMediaQueryList(firstImportNode);
					const firstMediaQueries = getMediaQueries(
						firstMediaQueryList,
						sourceCode,
					);
					const duplicateMediaQueries = getMediaQueries(
						getMediaQueryList(node),
						sourceCode,
					);
					const missingMediaQueries = duplicateMediaQueries.filter(
						mediaQuery => !firstMediaQueries.includes(mediaQuery),
					);

					// `layer` and `supports()` can't be combined, so only media queries are merged
					// and only into an adjacent import, as moving past another @import changes the cascade order
					const canMergeMediaQueries =
						imports.at(-1) === firstImportNode &&
						missingMediaQueries.length > 0 &&
						firstMediaQueries.some(
							mediaQuery =>
								!duplicateMediaQueries.includes(mediaQuery),
						) &&
						isSameModifiers(
							firstImportModifiers.slice(0, -1),
							duplicateImportModifiers.slice(0, -1),
						);

					context.report({
						loc: node.loc,
						messageId: "duplicateImport",
						data: { url },
						fix(fixer) {
							const hasModifiers =
								(!firstImportHasModifiers &&
									!nodeHasModifiers) ||
								hasSameModifiers;

							return getFixForImport(
								fixer,
								text,
								start,
								end,
								hasModifiers,
							);
						},
						suggest: [
							{
								messageId: firstImportHasModifiers
									? "removeDuplicateImportWithModifiers"
									: "removeDuplicateImportWithoutModifiers",
								data: {
									modifiers: firstImportModifiers.join(" "),
								},
								fix(fixer) {
									const hasModifiers =
										(firstImportHasModifiers ||
											nodeHasModifiers) &&
										!hasSameModifiers;

									return getFixForImport(
										fixer,
										text,
										firstImportStart,
										firstImportEnd,
										hasModifiers,
									);
								},
							},
							{
								messageId: nodeHasModifiers
									? "removeDuplicateImportWithModifiers"
									: "removeDuplicateImportWithoutModifiers",
								data: {
									modifiers:
										duplicateImportModifiers.join(" "),
								},
								fix(fixer) {
									const hasModifiers =
										(firstImportHasModifiers ||
											nodeHasModifiers) &&
										!hasSameModifiers;

									return getFixForImport(
										fixer,
										text,
										start,
										end,
										hasModifiers,
									);
								},
							},
							{
								messageId: "mergeDuplicateImports",
								data: {
									modifiers: [
										firstImportModifiers.join(" "),
										...missingMediaQueries,
									].join(", "),
								},
								fix(fixer) {
									if (!canMergeMediaQueries) {
										return null;
									}

									return [
										fixer.insertTextAfter(
											firstMediaQueryList,
											`, ${missingMediaQueries.join(", ")}`,
										),
										fixer.removeRange([
											start,
											getImportEnd(text, end),
										]),
									];
								},
							},
						],
					});
				}

				imports.push(node);
			},
		};
	},
});
