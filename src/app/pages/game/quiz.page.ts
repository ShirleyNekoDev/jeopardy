import { Component, effect, inject, input } from '@angular/core';
import { Route } from '@angular/router';

import { BoardComponent } from './board.component';
import { QuestionOverlayService } from './questions/question.overlay.service';
import { QuizStore } from './state/game.store';

@Component({
	selector: 'jeopardy-game-quiz-page',
	imports: [BoardComponent],
	template: `
		@switch (quizStore.status()) {
			@case ('loading') {
				<p role="status">Loading quiz...</p>
			}
			@case ('error') {
				<section role="alert">
					<h1>Quiz could not be loaded</h1>
					<p>{{ quizStore.error() }}</p>
				</section>
			}
			@case ('loaded') {
				@if (quizStore.activeQuiz()!.quiz; as quiz) {
					<h1>{{ quiz.title }}</h1>
					<p>{{ quiz.description }}</p>
					<jeopardy-board />
				}
			}
		}
	`,
})
export class GameQuizPage {
	static ROUTE: Route = {
		path: 'game/:quizId',
		component: GameQuizPage,
		providers: [QuizStore, QuestionOverlayService],
	};

	readonly quizId = input.required<string>();
	readonly quizStore = inject(QuizStore);
	private readonly loadQuiz = effect(() => this.quizStore.load(this.quizId()));
}
