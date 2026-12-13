export function makeError(error: unknown): Error {
	if (typeof error === 'string') return new Error(error);
	if (error && typeof error === 'object') {
		if (error instanceof Error) return error;
		if ('message' in error) return makeError(error.message);
	}
	return new Error(undefined, { cause: error });
}
