import { Component, inject, Injector, input } from '@angular/core';
import { Category } from '../../../quiz.types';
import { CdkConnectedOverlay, createBlockScrollStrategy, createGlobalPositionStrategy } from '@angular/cdk/overlay';

@Component({
	selector: 'jeopardy-questions',
	imports: [CdkConnectedOverlay],
	template: `
		@for (category of categories(); track $index) {
			<section class="category">
				<h2>{{ category.title }}</h2>
				@for (question of category.questions; track $index) {
					<button class="question">
						{{ question.value }}
					</button>
				}
			</section>
		}

		<ng-template
			cdkConnectedOverlay
			[cdkConnectedOverlayOrigin]="trigger"
			[cdkConnectedOverlayOpen]="isOpen"
			[cdkConnectedOverlayScrollStrategy]="scrollStrategy"
		>
			question
		</ng-template>
	`,
	styles: `
		:host {
			display: flex;
			flex-direction: row;
			gap: 1em;

			& > .category {
				flex: 1 1 auto;
				display: flex;
				flex-direction: column;
				align-items: stretch;
				gap: 1em;
				text-align: center;

				& > .question {
					flex: 0 0 auto;
				}

				& > * {
					border: thin solid black;
					border-radius: 1em;
					padding: 1em;
				}
			}
		}
	`,
})
export class QuestionsComponent {
	private readonly injector = inject(Injector);

	readonly categories = input<Category[]>();

	protected readonly positionStrategy = createGlobalPositionStrategy(this.injector);
	protected readonly scrollStrategy = createBlockScrollStrategy(this.injector);
}
