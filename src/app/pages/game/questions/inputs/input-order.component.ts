import { CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { Component, effect, input, linkedSignal } from '@angular/core';

import { randomizeOrder } from '../../../../../utils/sorting.utils';
import { OrderQuestion } from '../../quiz.types';
import { QuestionEntryComponent } from './question-entry.component';
import { QuestionInput } from './question-input-component.registry';

@Component({
	selector: 'jeopardy-input-order',
	styles: `
		.entries {
			display: flex;
			flex-direction: column;

			& > li {
				display: flex;
				padding: 0.75em;
				gap: 0.5em;
				touch-action: none;
				user-select: none;
				cursor: grab;

				&:active {
					cursor: grabbing;
				}

				&::before {
					content: attr(data-solution raw-string, '⠿');
					flex: 0 0 auto;
					min-width: 2em;
				}

				jeopardy-question-entry {
					flex: 1 0 auto;
				}
			}

			&:not(.cdk-drop-list-dragging) > li:nth-child(2n) {
				background-color: lightgray;
			}
		}

		.cdk-drag-placeholder {
			visibility: hidden;
		}

		.cdk-drag-preview {
			display: block;
			padding: 0.75em;
			list-style: none;
			background-color: alpha(from lightgray / 50%);
			box-shadow: 2px 2px 4px 0px alpha(from black / 50%);
		}

		.cdk-drag-animating {
			transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
		}

		.cdk-drop-list-dragging jeopardy-question-entry:not(.cdk-drag-placeholder) {
			transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
		}
	`,
	template: `
		<ol
			class="entries"
			cdkDropList
			cdkDropListOrientation="vertical"
			role="list"
			aria-label="Order question entries"
			(cdkDropListDropped)="drop($event)"
		>
			@for (entry of orderableEntries(); track entry) {
				<li
					cdkDrag
					cdkDragLockAxis="y"
					role="listitem"
					tabindex="0"
					[attr.aria-label]="'Reorder entry: ' + entry.entry.text"
					/* [attr.data-solution]="entry.target.text" */
				>
					<!-- <span class="handle">
						{{  }}
					</span> -->
					<jeopardy-question-entry [entry]="entry.entry" />
				</li>
			}
		</ol>
	`,
	imports: [CdkDrag, CdkDropList, QuestionEntryComponent],
})
export class InputOrderComponent implements QuestionInput<'order', OrderQuestion> {
	readonly question = input.required<OrderQuestion>();
	readonly revealAnswer = input.required<boolean>();

	readonly orderableEntries = linkedSignal({
		source: () => this.question().entries,
		computation: (entries) => randomizeOrder(entries),
	});

	protected drop(event: CdkDragDrop<OrderQuestion['entries']>): void {
		this.orderableEntries.update((entries) => {
			const reorderedEntries = [...entries];
			moveItemInArray(reorderedEntries, event.previousIndex, event.currentIndex);
			return reorderedEntries;
		});
	}

	_e = effect(() => console.log(this.orderableEntries().map(({ entry }) => entry.text)));
}
