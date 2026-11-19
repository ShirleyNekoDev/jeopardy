import { Component, input } from '@angular/core';
import { ResourceContext, Route } from '@angular/router';
import { httpResource } from '@angular/common/http';

import { QuestionsComponent } from './questions/questions.component';
import { Quiz } from '../../quiz.types';

@Component({
	selector: 'jeopardy-game-quiz-page',
	template: `
		<h1>{{ game().title }}</h1>
		<p>{{ game().description }}</p>
		<jeopardy-questions [categories]="game().categories" />
	`,
	imports: [QuestionsComponent],
})
export class GameQuizPage {
	static LOADER = (ctx: ResourceContext) => {
		return {
			game: httpResource<Quiz>(() => `/${encodeURIComponent(ctx.params()['gameID'])}/quiz.json`),
		};
	};
	static ROUTE: Route = {
		path: 'game/:gameID',
		component: GameQuizPage,
		resources: GameQuizPage.LOADER,
	};

	readonly game = input.required<Quiz>();
}
