import { PersistedState } from './game.store';

export function getLocalStorage(): Storage {
	const storage = window.localStorage;
	if (!storage) {
		throw new Error('localStorage is unavailable for quiz session persistence');
	}
	return storage;
}

export function setPersistedState(
	quizId: string,
	persistedState: PersistedState,
	storage: Storage = getLocalStorage()
) {
	storage.setItem(storageKeyForQuiz(quizId), JSON.stringify(persistedState));
}

export function getPersistedState(quizId: string, storage: Storage = getLocalStorage()): PersistedState {
	const stored = storage.getItem(storageKeyForQuiz(quizId));
	return stored
		? (JSON.parse(stored) as PersistedState)
		: {
				openedQuestions: [],
				assignedPoints: {},
			};
}

function storageKeyForQuiz(quizId: string): string {
	return `jeopardy-session:${encodeURIComponent(quizId)}`;
}
