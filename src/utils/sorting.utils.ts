/**
 * Creates a randomized permutation for presentation while avoiding clues from the
 * original order. At most `maxSameLocationEntries` items stay in their initial
 * positions, and no original consecutive run reaches `maxSameRunLength`.
 *
 * @throws {RangeError} If the limits are invalid or no permutation can satisfy them.
 */
export function randomizeOrder<T>(
	entries: readonly T[],
	config: {
		maxSameLocationEntries: number;
		maxSameRunLength: number;
	} = {
		maxSameLocationEntries: 2,
		maxSameRunLength: 3,
	}
): readonly T[] {
	const { maxSameLocationEntries, maxSameRunLength } = config;

	assertValidConfig(entries.length, maxSameLocationEntries, maxSameRunLength);

	const indexes = shuffledIndexes(entries.length);
	const result: number[] = [];
	const available = new Array<boolean>(entries.length).fill(true);

	if (!tryFindOrder(indexes, available, result, 0, 0, maxSameLocationEntries, maxSameRunLength)) {
		throw new RangeError('The randomization constraints cannot be satisfied.');
	}

	return result.map((index) => entries[index]!);
}

function assertValidConfig(entryCount: number, maxSameLocationEntries: number, maxSameRunLength: number): void {
	if (
		!Number.isInteger(maxSameLocationEntries) ||
		maxSameLocationEntries < 0 ||
		!Number.isInteger(maxSameRunLength) ||
		maxSameRunLength < 1
	) {
		throw new RangeError('Randomization limits must be non-negative integers.');
	}

	if (entryCount > 0 && maxSameRunLength === 1) {
		throw new RangeError('The randomization constraints cannot be satisfied.');
	}
}

function shuffledIndexes(length: number): number[] {
	const indexes: number[] = [];

	for (let index = 0; index < length; index++) {
		indexes.push(index);
	}

	for (let index = indexes.length - 1; index > 0; index--) {
		const swapIndex = Math.floor(Math.random() * (index + 1));
		const indexValue = indexes[index]!;
		indexes[index] = indexes[swapIndex]!;
		indexes[swapIndex] = indexValue;
	}

	return indexes;
}

function tryFindOrder(
	candidates: readonly number[],
	available: boolean[],
	result: number[],
	sameLocationCount: number,
	sameRunLength: number,
	maxSameLocationEntries: number,
	maxSameRunLength: number
): boolean {
	if (result.length === candidates.length) {
		return true;
	}

	for (const candidate of candidates) {
		if (!available[candidate]) {
			continue;
		}

		const isSameLocation = candidate === result.length;
		const nextSameLocationCount = sameLocationCount + Number(isSameLocation);
		const continuesRun = result.length > 0 && candidate === result[result.length - 1]! + 1;
		const nextSameRunLength = continuesRun ? sameRunLength + 1 : 1;

		if (nextSameLocationCount > maxSameLocationEntries || nextSameRunLength >= maxSameRunLength) {
			continue;
		}

		available[candidate] = false;
		result.push(candidate);

		if (
			tryFindOrder(
				candidates,
				available,
				result,
				nextSameLocationCount,
				nextSameRunLength,
				maxSameLocationEntries,
				maxSameRunLength
			)
		) {
			return true;
		}

		result.pop();
		available[candidate] = true;
	}

	return false;
}
