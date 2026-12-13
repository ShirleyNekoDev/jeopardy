import { InputSignal, Type } from '@angular/core';

import { BaseQuestion, Question } from '../../quiz.types';
import { InputAssignComponent } from './input-assign.component';
import { InputMultiAnswerComponent } from './input-multi-answer.component';
import { InputOrderComponent } from './input-order.component';

export type QuestionInput<T extends Question['type'], Q extends BaseQuestion<T>> = {
	readonly question: InputSignal<Q>;
	readonly revealAnswer: InputSignal<boolean>;
};
export type QuestionInputComponent<T extends Question['type']> = Type<
	QuestionInput<T, Extract<Question, BaseQuestion<T>>>
>;

export type QuestionTypeInputRegistry = {
	[T in Question['type']]: QuestionInputComponent<T>;
};

export const QUESTION_TYPE_INPUT_REGISTRY: Readonly<QuestionTypeInputRegistry> = {
	order: InputOrderComponent,
	assign: InputAssignComponent,
	'multi-answer': InputMultiAnswerComponent,
};

export function getInputComponentForQuestionType<T extends Question['type']>(
	type: T
): QuestionInputComponent<T> | undefined {
	return QUESTION_TYPE_INPUT_REGISTRY[type];
}
