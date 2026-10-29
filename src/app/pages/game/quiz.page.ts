import { Component, input } from '@angular/core';
import { ResourceContext, Route } from '@angular/router';
import { httpResource } from '@angular/common/http';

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
