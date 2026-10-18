import { Component, input } from '@angular/core';
import { Category } from '../../../quiz.types';

@Component({
	selector: 'jeopardy-questions',
	template: ``,
})
export class QuestionsComponent {
	readonly categories = input<Category[]>();
}
