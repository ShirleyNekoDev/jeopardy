import { NgComponentOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import { Question } from '../../quiz.types';
import { getInputComponentForQuestionType } from './question-input-component.registry';

@Component({
	selector: 'jeopardy-question-input',
	imports: [NgComponentOutlet],
	host: {
		'[attr.data-type]': 'question().type',
	},
	template: `
		@let inputComponent = questionInputComponent();
		@if (inputComponent) {
			<ng-container
				*ngComponentOutlet="inputComponent; inputs: { question: question(), revealAnswer: revealAnswer() }"
			/>
		}
	`,
})
export class QuestionInputComponent {
	readonly question = input.required<Question>();
	readonly revealAnswer = input.required<boolean>();

	readonly questionInputComponent = computed(() => getInputComponentForQuestionType(this.question().type));
}
