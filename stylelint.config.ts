import type { Config } from 'stylelint';

const config: Config = {
	extends: ['stylelint-config-standard-scss'],
	plugins: ['./tools/stylelint-prefer-css.ts'],
	rules: {
		'selector-class-pattern': null,
		'no-descending-specificity': null,
		'scss/dollar-variable-pattern': null,
		'max-nesting-depth': 8,
		'selector-max-compound-selectors': 6,
		'scss/no-duplicate-dollar-variables': true,
		'scss/no-duplicate-mixins': true,
		'scss/load-no-partial-leading-underscore': true,
		'selector-max-id': 0,
		'color-named': 'never',
	},
	overrides: [
		{
			files: ['**/*.scss'],
			rules: {
				'at-rule-disallowed-list': ['import'],
				'local/prefer-css-over-featureless-scss': true,
			},
		},
	],
};

export default config;
