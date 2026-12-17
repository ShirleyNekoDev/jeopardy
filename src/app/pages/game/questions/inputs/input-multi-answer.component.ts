import { Component, computed, input } from '@angular/core';

import { MultiAnswerQuestion } from '../../quiz.types';
import { QuestionEntryComponent } from './question-entry.component';
import { QuestionInput } from './question-input-component.registry';

@Component({
	selector: 'jeopardy-input-multi-answer',
	imports: [QuestionEntryComponent],
	styles: `
		:host {
			height: 100%;
			display: grid;
			grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
			gap: 1em;
			row-gap: 1.5em;
		}
	`,
	template: `
		@let key = shownEntryKey();
		@for (entry of question().entries; track $index) {
			<jeopardy-question-entry [entry]="entry[key]" />
		}
	`,
})
export class InputMultiAnswerComponent implements QuestionInput<'multi-answer', MultiAnswerQuestion> {
	readonly question = input.required<MultiAnswerQuestion>();
	readonly revealAnswer = input.required<boolean>();

	readonly shownEntryKey = computed<'entry' | 'answer'>(() => (this.revealAnswer() ? 'answer' : 'entry'));
}
