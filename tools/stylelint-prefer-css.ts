import stylelint from 'stylelint';

const ruleName = 'local/prefer-css-over-featureless-scss';

const sassAtRules = new Set([
	'mixin',
	'include',
	'function',
	'use',
	'forward',
	'if',
	'else',
	'for',
	'each',
	'while',
	'error',
	'warn',
	'debug',
	'at-root',
	'nest',
	'extend',
]);

type SassSyntaxNode = {
	type: string;
	prop?: string;
	value?: string;
	selector?: string;
	params?: string;
	name?: string;
};
type SassSyntaxRoot = {
	walk: (callback: (node: SassSyntaxNode) => boolean | void) => void;
};

function containsSassSyntax(source: string | undefined): boolean {
	return source !== undefined && (source.includes('$') || source.includes('#{') || source.includes(':extend('));
}

// Do not treat nesting or `&` as Sass; both are valid in modern plain CSS.
function hasSassFeatures(root: SassSyntaxRoot): boolean {
	let found = false;

	root.walk((node) => {
		switch (node.type) {
			case 'decl':
				found = found || (node.prop ?? '').startsWith('$') || containsSassSyntax(node.value);
				break;
			case 'rule':
				found = found || containsSassSyntax(node.selector);
				break;
			case 'atrule':
				found = found || sassAtRules.has(node.name ?? '') || containsSassSyntax(node.params);
				break;
		}

		return !found;
	});

	return found;
}

const rule = stylelint.createPlugin(ruleName, () => (root, result) => {
	if (!hasSassFeatures(root)) {
		stylelint.utils.report({
			message: 'This file does not use any Sass features; use a .css file instead.',
			node: root,
			result,
			ruleName,
		});
	}
});

export default rule;
