import * as angular from 'angular-eslint';
import js from '@eslint/js';
import prettierConfig from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import tseslint from 'typescript-eslint';

export default tseslint.config(
	{
		ignores: [
			'dist/',
			'out-tsc/',
			'node_modules/',
			'eslint.config.ts',
			'src/environments/*.ts',
			'*.generated.ts',
			'.vscode/',
			'.idea/',
		],
	},
	{
		files: ['**/*.ts'],
		extends: [
			js.configs.recommended,
			...tseslint.configs.recommended,
			...tseslint.configs.stylistic,
			...angular.configs.tsRecommended,
		],
		languageOptions: {
			parserOptions: {
				project: './tsconfig.eslint.json',
				tsconfigRootDir: import.meta.dirname,
			},
		},
		plugins: {
			prettier: prettierPlugin,
			'simple-import-sort': simpleImportSort,
		},
		processor: angular.processInlineTemplates,
		rules: {
			'prettier/prettier': 'warn',
			'@angular-eslint/directive-selector': [
				'error',
				{
					type: 'attribute',
					prefix: 'jeopardy',
					style: 'camelCase',
				},
			],
			'@angular-eslint/component-selector': [
				'error',
				{
					type: 'element',
					prefix: 'jeopardy',
					style: 'kebab-case',
				},
			],
			'@angular-eslint/prefer-standalone': 'error',
			'@angular-eslint/prefer-signals': 'error',
			'@angular-eslint/no-output-on-prefix': 'error',
			'@angular-eslint/prefer-host-metadata-property': 'error',
			'@angular-eslint/use-lifecycle-interface': 'warn',
			'@angular-eslint/no-async-lifecycle-method': 'warn',
			'@angular-eslint/no-empty-lifecycle-method': 'warn',
			'@angular-eslint/use-component-selector': 'off',
			'@typescript-eslint/consistent-type-definitions': ['error', 'type'],
			'simple-import-sort/imports': 'warn',
			'simple-import-sort/exports': 'warn',
			'max-depth': ['warn', 4],
			'max-lines-per-function': ['warn', { max: 80 }],
			complexity: ['warn', { max: 20 }],
			'@typescript-eslint/no-unused-vars': ['warn', { args: 'all', ignoreRestSiblings: true }],
		},
	},
	{
		files: ['**/*.html'],
		extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
		rules: {
			'@angular-eslint/template/cyclomatic-complexity': ['warn', { maxComplexity: 5 }],
			'@angular-eslint/template/prefer-control-flow': 'error',
			'@angular-eslint/template/no-negated-async': 'error',
			'@angular-eslint/template/banana-in-box': 'error',
			// Template signal reads are cheap and automatically tracked.
			'@angular-eslint/template/no-call-expression': 'off',
			'@angular-eslint/template/no-duplicate-attributes': 'error',
			'@angular-eslint/template/eqeqeq': 'error',
		},
	},
	prettierConfig
);
