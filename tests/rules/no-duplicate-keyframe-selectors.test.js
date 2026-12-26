/**
 * @fileoverview Tests for no-duplicate-keyframe-selectors rule.
 * @author Nitin Kumar
 */

//------------------------------------------------------------------------------
// Imports
//------------------------------------------------------------------------------

import rule from "../../src/rules/no-duplicate-keyframe-selectors.js";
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

ruleTester.run("no-duplicate-keyframe-selectors", rule, {
	valid: [
		dedent`@keyframes test {
            from { opacity: 0; }
            to { opacity: 1; }
        }`,
		dedent`@-webkit-keyframes test {
            from { opacity: 0; }
            to { opacity: 1; }
        }`,
		dedent`@-moz-keyframes test {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }`,
		dedent`@-o-keyframes test {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }`,
		dedent`@-ms-keyframes test {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }`,
		dedent`@keyframes test {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }`,
		dedent`@keyframes test {
            0% { opacity: 0; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
        }`,
		dedent`@keyframes test {
            0%, 20% { opacity: 0; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
        }`,
		dedent`@keyframes test {
            0%, 10%, 20% { opacity: 0; }
            50%, 100% { opacity: 1; }
        }`,
		dedent`@keyframes test {
            from { opacity: 0; }
            50% { opacity: 0.5; }
            to { opacity: 1; }
        }`,
		dedent`@keyframes test {
            from, 30% { opacity: 0; }
            50% { opacity: 0.5; }
            to { opacity: 1; }
        }`,
		dedent`@keyframes test {
        }`,
		dedent`@keyframes test {
            0% { opacity: 0; }
        }`,
		dedent`@keyframes test {
            0% { opacity: 0; }
            0.5% { opacity: 0.25; }
            5% { opacity: 0.5; }
            50% { opacity: 1; }
        }`,
		dedent`@KEYFRAMES test {
			from { opacity: 0; }
			to { opacity: 1; }
		}`,
		dedent`@KeYFrames test {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }`,
		dedent`@Keyframes test {
            from { opacity: 0; }
            50% { opacity: 0.5; }
            to { opacity: 1; }
        }`,
		dedent`@keyframes test {
            entry 0% { opacity: 0; }
            entry 100% { opacity: 1; }
            exit 0% { opacity: 1; }
            exit 100% { opacity: 0; }
        }`,
		dedent`@keyframes test {
            entry 0%, 30% { opacity: 0; }
            entry 100% { opacity: 1; }
            exit 0%, 50% { opacity: 1; }
            exit 100% { opacity: 0; }
        }`,
		dedent`@keyframes test {
            entry 0%, 0% { opacity: 0; }
            exit 100%, 100% { opacity: 1; }
        }`,
		{
			code: dedent`@keyframes fade {
                from, { opacity: 0; }
            }`,
			languageOptions: {
				tolerant: true,
			},
		},
		{
			code: dedent`@keyframes fade {
                { opacity: 0; }
            }`,
			languageOptions: {
				tolerant: true,
			},
		},
	],
	invalid: [
		{
			code: dedent`@keyframes test {
                0% { opacity: 0; }
                0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@-webkit-keyframes test {
                0% { opacity: 0; }
                0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@-moz-keyframes test {
                0% { opacity: 0; }
                0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@-o-keyframes test {
                0% { opacity: 0; }
                0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@-ms-keyframes test {
                0% { opacity: 0; }
                0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                0% { opacity: 0; }
                10.5% { opacity: 0.15; }
                10.5% { opacity: 0.25; }
                100% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "10.5%" },
					line: 4,
					column: 5,
					endLine: 4,
					endColumn: 10,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from { opacity: 0; }
                from { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "from" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 9,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from { opacity: 0; }
                From { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "From" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 9,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from { opacity: 0; }
                FROM { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "FROM" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 9,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from { opacity: 0; }
                to { opacity: 1; }
                to { opacity: 2; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "to" },
					line: 4,
					column: 5,
					endLine: 4,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from { opacity: 0; }
                to { opacity: 1; }
                TO { opacity: 2; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "TO" },
					line: 4,
					column: 5,
					endLine: 4,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                0% { opacity: 0; }
                50% { opacity: 0.5; }
                50% { opacity: 0.75; }
                100% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "50%" },
					line: 4,
					column: 5,
					endLine: 4,
					endColumn: 8,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                0% {
                    opacity: 0;
                }

                0% {
                    opacity: 1;
                }

                50% {
                    opacity: 0.5;
                }

                50% {
                    opacity: 0.75;
                }

                50% {
                    opacity: 0.5;
                }

            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 6,
					column: 5,
					endLine: 6,
					endColumn: 7,
				},
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "50%" },
					line: 14,
					column: 5,
					endLine: 14,
					endColumn: 8,
				},
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "50%" },
					line: 18,
					column: 5,
					endLine: 18,
					endColumn: 8,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                /* Start */
                0% { opacity: 0; }
                /* Middle */
                0% { opacity: 1; }
                /* End */
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 5,
					column: 5,
					endLine: 5,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@KEYFRAMES test {
                0% { opacity: 0; }
                0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@KEYFRAMES test {
                0% { opacity: 0; }
                0%, 50% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@KEYFRAMES test {
                0%, 50% { opacity: 0; }
                50% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "50%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 8,
				},
			],
		},
		{
			code: dedent`@KEYFRAMES test {
                50% { opacity: 0; }
                0%, 50% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "50%" },
					line: 3,
					column: 9,
					endLine: 3,
					endColumn: 12,
				},
			],
		},
		{
			code: dedent`@KEYFRAMES test {
                0%, 50% { opacity: 0; }
                70%, 100%, 0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 16,
					endLine: 3,
					endColumn: 18,
				},
			],
		},
		{
			code: dedent`@KEYFRAMES test {
                0%, 0% { top: 0; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 2,
					column: 9,
					endLine: 2,
					endColumn: 11,
				},
			],
		},
		{
			code: dedent`@Keyframes test {
                0% {
                    opacity: 0;
                }

                0% {
                    opacity: 1;
                }

                50% {
                    opacity: 0.5;
                }

                50% {
                    opacity: 0.75;
                }

                50% {
                    opacity: 0.5;
                }

            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 6,
					column: 5,
					endLine: 6,
					endColumn: 7,
				},
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "50%" },
					line: 14,
					column: 5,
					endLine: 14,
					endColumn: 8,
				},
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "50%" },
					line: 18,
					column: 5,
					endLine: 18,
					endColumn: 8,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                entry 0% { opacity: 0; }
                entry 0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "entry 0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 13,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                entry 0% { opacity: 0; }
                entry  0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "entry 0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 14,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                exit 100% { opacity: 0; }
                exit /* comment */ 100% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "exit 100%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 28,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                ENTRY 0% { opacity: 0; }
                entry 0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "entry 0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 13,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                entry 0% { opacity: 0; }
                entry 0%, 50% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "entry 0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 13,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                entry 0% { opacity: 0; }
                50%, entry 0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "entry 0%" },
					line: 3,
					column: 10,
					endLine: 3,
					endColumn: 18,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                entry 0% { opacity: 0; }
                50%, 100%, entry 0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "entry 0%" },
					line: 3,
					column: 16,
					endLine: 3,
					endColumn: 24,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                entry 0%, Entry 0% { opacity: 0; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "Entry 0%" },
					line: 2,
					column: 15,
					endLine: 2,
					endColumn: 23,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                entry 0%, exit 100% { opacity: 0; }
                exit 100% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "exit 100%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 14,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                entry 0%, exit 100% { opacity: 0; }
                50%, 100%, exit 100% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "exit 100%" },
					line: 3,
					column: 16,
					endLine: 3,
					endColumn: 25,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                entry 0%, Exit 100% { opacity: 0; }
                exit 100% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "exit 100%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 14,
				},
			],
		},
		{
			code: dedent`@keyframes test {
			    from { opacity: 0; }
			    0% { opacity: 0.25; }
			    to { opacity: 1; }
			    100% { opacity: 0.75; }
			}`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "100%" },
					line: 5,
					column: 5,
					endLine: 5,
					endColumn: 9,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                FROM { opacity: 0; }
                0% { opacity: 0.25; }
                To { opacity: 1; }
                100% { opacity: 0.75; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "100%" },
					line: 5,
					column: 5,
					endLine: 5,
					endColumn: 9,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                0% { opacity: 0; }
                From { opacity: 0.25; }
                100% { opacity: 1; }
                TO { opacity: 0.75; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "From" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 9,
				},
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "TO" },
					line: 5,
					column: 5,
					endLine: 5,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from, 0% { opacity: 0; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 2,
					column: 11,
					endLine: 2,
					endColumn: 13,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                0%, from { opacity: 0; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "from" },
					line: 2,
					column: 9,
					endLine: 2,
					endColumn: 13,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from { opacity: 0; }
                0%, 50% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from { opacity: 0; }
                50%, 100%, 0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0%" },
					line: 3,
					column: 16,
					endLine: 3,
					endColumn: 18,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from { opacity: 0; }
                to, 100% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "100%" },
					line: 3,
					column: 9,
					endLine: 3,
					endColumn: 13,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from, 100% { opacity: 0; }
                to { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "to" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from { opacity: 0; }
                100%, to { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "to" },
					line: 3,
					column: 11,
					endLine: 3,
					endColumn: 13,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from { opacity: 0; }
                50%, 100%, to { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "to" },
					line: 3,
					column: 16,
					endLine: 3,
					endColumn: 18,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                0% { opacity: 0; }
                0.0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0.0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 9,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                50% { opacity: 0; }
                50.0% { opacity: 0.25; }
                050% { opacity: 0.5; }
                +50% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "50.0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 10,
				},
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "050%" },
					line: 4,
					column: 5,
					endLine: 4,
					endColumn: 9,
				},
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "+50%" },
					line: 5,
					column: 5,
					endLine: 5,
					endColumn: 9,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                0.5% { opacity: 0; }
                .5% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: ".5%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 8,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                100% { opacity: 0; }
                1e2% { opacity: 0.5; }
                100.00% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "1e2%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 9,
				},
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "100.00%" },
					line: 4,
					column: 5,
					endLine: 4,
					endColumn: 12,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                from { opacity: 0; }
                0.0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0.0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 9,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                100.0% { opacity: 0; }
                to { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "to" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 7,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                0%, 0.0% { opacity: 0; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "0.0%" },
					line: 2,
					column: 9,
					endLine: 2,
					endColumn: 13,
				},
			],
		},
		{
			code: dedent`@keyframes test {
                entry 0% { opacity: 0; }
                entry 0.0% { opacity: 1; }
            }`,
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "entry 0.0%" },
					line: 3,
					column: 5,
					endLine: 3,
					endColumn: 15,
				},
			],
		},
		{
			code: dedent`@keyframes fade {
                from { opacity: 0; }
                from, { opacity: 0.5; }
                from { opacity: 1; }
            }`,
			languageOptions: {
				tolerant: true,
			},
			errors: [
				{
					messageId: "duplicateKeyframeSelector",
					data: { selector: "from" },
					line: 4,
					column: 5,
					endLine: 4,
					endColumn: 9,
				},
			],
		},
	],
});
