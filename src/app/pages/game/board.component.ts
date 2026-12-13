import { Component, computed, inject } from '@angular/core';

import { QuestionOverlayService } from './questions/question.overlay.service';
import { Category, Question } from './quiz.types';
import { QuizStore } from './state/game.store';

@Component({
	selector: 'jeopardy-board',
	imports: [],
	styles: `
		:host {
			display: flex;
			flex-direction: row;
			gap: 1em;
		}

		.category {
			flex: 1 1 auto;
			display: flex;
			flex-direction: column;
			align-items: stretch;
			gap: 1em;
			text-align: center;
		}

		.question {
			flex: 1 0 auto;
		}

		.category > * {
			border: thin solid black;
			border-radius: 1em;
			padding: 1em;
		}
	`,
	template: `
		@for (category of categories(); track $index) {
			@let categoryIndex = $index;
			<section class="category">
				<h2>{{ category.title }}</h2>
				@for (question of category.questions; let questionIndex = $index; track $index) {
					<button
						class="question"
						type="button"
						aria-haspopup="dialog"
						[attr.aria-label]="'Open question worth ' + question.value + ' in ' + category.title"
						(click)="showQuestion(categoryIndex, questionIndex, category, question)"
					>
						{{ question.value }}
					</button>
				}
			</section>
		}
	`,
})
export class BoardComponent {
	private readonly quizStore = inject(QuizStore);
	private readonly questionOverlayService = inject(QuestionOverlayService);
	readonly categories = computed(() => this.quizStore.activeQuiz()?.quiz.categories ?? []);

	protected showQuestion(categoryIndex: number, questionIndex: number, category: Category, question: Question): void {
		this.quizStore.openQuestion(categoryIndex, questionIndex);
		this.questionOverlayService.open(category, question);
	}
}
