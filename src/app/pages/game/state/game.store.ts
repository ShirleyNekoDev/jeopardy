import { DestroyRef, effect, inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';

import { makeError } from '../../../../utils/error.utils';
import { QUESTION_TYPE_INPUT_REGISTRY } from '../questions/inputs/question-input-component.registry';
import { Quiz } from '../quiz.types';
import { AssetPath, assetPathForQuiz } from './asset.utils';
import { getPersistedState, setPersistedState } from './storage.utils';

export type ActiveQuiz = {
	quizId: string;
	assetPath: AssetPath;
	quiz: Quiz;
};
export type QuestionId = `${number}:${number}`;
export type PersistedState = {
	openedQuestions: readonly QuestionId[];
	assignedPoints: Readonly<Partial<Record<QuestionId, number>>>;
};

type QuizLoadStatus = 'loading' | 'loaded' | 'error';
type QuizStoreState = {
	activeQuiz: ActiveQuiz | null;
	persistedState: PersistedState | null;
	status: QuizLoadStatus;
	error: Error | null;
};

const initialState: QuizStoreState = {
	activeQuiz: null,
	persistedState: null,
	status: 'loading',
	error: null,
};

export const QuizStore = signalStore(
	withState(initialState),
	withMethods(createQuizMethods),
	withHooks({
		onInit(store) {
			effect(() => {
				const active = store.activeQuiz();
				const persisted = store.persistedState();
				if (active && persisted) {
					setPersistedState(active.quizId, persisted);
				}
			});
		},
	})
);

type QuizStateSource = Parameters<typeof patchState<QuizStoreState>>[0];

function createQuizMethods(store: QuizStateSource) {
	let activeRequest: AbortController | undefined;
	const destroyRef = inject(DestroyRef);
	destroyRef.onDestroy(() => activeRequest?.abort());

	return {
		load: async (quizId: string): Promise<void> => {
			activeRequest?.abort();
			const request = new AbortController();
			activeRequest = request;
			const assetPath = assetPathForQuiz(quizId);

			patchState(store, {
				activeQuiz: null,
				persistedState: getPersistedState(quizId),
				status: 'loading',
				error: null,
			});

			try {
				const quiz = await fetchQuiz(assetPath, request.signal);
				if (request.signal.aborted || activeRequest !== request) {
					return;
				}
				patchState(store, {
					activeQuiz: {
						quizId,
						assetPath,
						quiz,
					},
					status: 'loaded',
				});
			} catch (error: unknown) {
				if (request.signal.aborted || activeRequest !== request) {
					return;
				}
				patchState(store, {
					activeQuiz: null,
					status: 'error',
					error: makeError(error),
				});
			}
		},

		openQuestion: (categoryIndex: number, questionIndex: number) =>
			patchState(store, ({ persistedState }) => {
				const questionId = questionIdFor(categoryIndex, questionIndex);
				if (!persistedState || persistedState.openedQuestions.includes(questionId)) {
					return {};
				}
				return {
					persistedState: {
						...persistedState,
						openedQuestions: [...persistedState.openedQuestions, questionId],
					},
				};
			}),

		assignPoints: (questionId: QuestionId, points: number) =>
			patchState(store, ({ persistedState }) =>
				persistedState
					? {
							persistedState: {
								...persistedState,
								assignedPoints: {
									...persistedState.assignedPoints,
									[questionId]: points,
								},
							},
						}
					: {}
			),
	};
}

export function questionIdFor(categoryIndex: number, questionIndex: number): QuestionId {
	return `${categoryIndex}:${questionIndex}`;
}

async function fetchQuiz(assetPath: AssetPath, signal: AbortSignal): Promise<Quiz> {
	const response = await fetch(assetPath + '/quiz.json', { signal });
	if (!response.ok) {
		throw new Error(`Quiz request failed with status ${response.status}`);
	}
	return parseQuiz(await response.json());
}

export function parseQuiz(value: unknown): Quiz {
	const quiz = value as Quiz;
	validateQuiz(quiz);
	return quiz;
}

function validateQuiz(quiz: Quiz): void {
	const { categories } = quiz;
	categories.forEach((category, categoryIndex) =>
		category.questions.forEach((question, questionIndex) => {
			const { type } = question;
			if (!(type in QUESTION_TYPE_INPUT_REGISTRY)) {
				throw new Error(
					`unknown question type=${type} in ${JSON.stringify({
						categoryIndex,
						category: category.title,
						questionIndex,
						question: question.question,
					})}`
				);
			}
		})
	);
}
