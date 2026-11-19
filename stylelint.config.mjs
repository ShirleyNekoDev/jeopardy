/** @type {import('stylelint').Config} */
export default {
	extends: ['stylelint-config-standard-scss', 'stylelint-config-recess-order'],
	rules: {
		'selector-class-pattern': null,
		'no-descending-specificity': null,
		'scss/dollar-variable-pattern': null,
		'max-nesting-depth': 8,
		'selector-max-compound-selectors': 6,
		'scss/no-duplicate-dollar-variables': true,
		'scss/no-duplicate-mixins': true,
		'scss/load-no-partial-leading-underscore': true,
		'at-rule-disallowed-list': ['import'],
		'selector-max-id': 0,
		'color-named': 'never',
	},
};
