import { Component, input } from '@angular/core';
import { Quiz } from '../../quiz.types';
import { QuestionsComponent } from './questions/questions.component';

@Component({
	template: `
		<h1>{{ game().title }}</h1>
		<p>{{ game().description }}</p>
		<jeopardy-questions [categories]="game().categories" />
	`,
	imports: [QuestionsComponent],
})
export class GameQuizPage {
	readonly game = input.required<Quiz>();

	static LOADER = () => {};
}
