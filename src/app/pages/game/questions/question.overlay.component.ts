import { Component, computed, input, output, signal } from '@angular/core';

import { Category, Question } from '../quiz.types';
import { QuestionInputComponent } from './inputs/question-input.component';
import { HoldButtonComponent } from '../../../../components/hold-button.component';

@Component({
	host: {
		role: `dialog`,
		'aria-modal': `true`,
		'aria-labelledby': `title()`,
		'(keydown.Escape)': `closed.emit()`,
	},
	styles: `
		:host {
			display: flex;
			flex-direction: column;
			gap: 1rem;

			--margin: 1rem;
			margin: var(--margin);
			height: calc(100vh - 2 * var(--margin));
			width: calc(100vw - 2 * var(--margin));

			border-radius: 1rem;
			padding: 1.5rem;
			background: white;
			box-shadow: 0 0.5rem 2rem rgb(0 0 0 / 25%);
		}

		header {
			display: flex;
			justify-content: space-between;
			padding-bottom: 0.4em;
			border-bottom: thin solid black;

			& > button.close {
				width: 2.5em;
				height: 2.5em;
			}
		}

		main {
			flex: 1 1 auto;
			display: flex;
			flex-direction: column;
			gap: 1rem;

			& > jeopardy-question-input {
				flex: 1 1 auto;
				align-content: center;
			}
		}

		footer {
			height: 2em;
			display: flex;
			flex-direction: row-reverse;

			& > button {
				padding: 0 1em;
			}
		}
	`,
	template: `
		@let question = target().question;
		<header>
			<h1>{{ title() }}</h1>
			<button
				type="button"
				class="close"
				(click)="closed.emit()"
			>
				✕
			</button>
		</header>
		<main>
			<h2>{{ question.question }}</h2>
			<jeopardy-question-input
				[question]="question"
				[revealAnswer]="revealAnswer()"
			/>
		</main>
		<footer>
			@if (!revealAnswer()) {
				<jeopardy-hold-button (triggered)="revealAnswer.set(true)">Reveal Answer</jeopardy-hold-button>
			}
		</footer>
	`,
	imports: [QuestionInputComponent, HoldButtonComponent],
})
export class QuestionOverlayComponent {
	public readonly target = input.required<{
		category: Category;
		question: Question;
	}>();

	readonly revealAnswer = signal<boolean>(false);

	public readonly closed = output<void>();

	readonly title = computed(() => {
		const { category, question } = this.target();
		return `Question "${category.title}" for ${question.value}`;
	});
}
