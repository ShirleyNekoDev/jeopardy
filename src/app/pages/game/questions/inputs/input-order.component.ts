import { Component, input } from '@angular/core';

import { OrderQuestion } from '../../quiz.types';
import { QuestionInput } from './question-input-component.registry';

@Component({
	selector: 'jeopardy-input-order',
	template: `
		<!--asdf-->
	`,
	imports: [],
})
export class InputOrderComponent implements QuestionInput<'order', OrderQuestion> {
	readonly question = input.required<OrderQuestion>();
	readonly revealAnswer = input.required<boolean>();
}
