import { Component, input } from '@angular/core';

import { AssignQuestion } from '../../quiz.types';
import { QuestionInput } from './question-input-component.registry';

@Component({
	selector: 'jeopardy-input-assign',
	template: `
		<!--asdf-->
	`,
	imports: [],
})
export class InputAssignComponent implements QuestionInput<'assign', AssignQuestion> {
	readonly question = input.required<AssignQuestion>();
	readonly revealAnswer = input.required<boolean>();
}
