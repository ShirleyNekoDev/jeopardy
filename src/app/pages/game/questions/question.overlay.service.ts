import { CdkTrapFocus } from '@angular/cdk/a11y';
import { createBlockScrollStrategy, createGlobalPositionStrategy, Overlay } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { inject, Injector, inputBinding, OnDestroy, outputBinding, Service } from '@angular/core';

import { Category, Question } from '../quiz.types';
import { ASSET_PATH } from '../state/asset.utils';
import { QuizStore } from '../state/game.store';
import { QuestionOverlayComponent } from './question.overlay.component';

type QuestionOverlayRef = {
	close(): void;
};

@Service({ autoProvided: false })
export class QuestionOverlayService implements OnDestroy {
	private readonly injector = inject(Injector);
	private readonly overlay = inject(Overlay);
	private readonly quizStore = inject(QuizStore);

	private readonly overlayRef = this.overlay.create({
		positionStrategy: createGlobalPositionStrategy(this.injector).centerHorizontally().centerVertically(),
		scrollStrategy: createBlockScrollStrategy(this.injector),
		hasBackdrop: true,
		backdropClass: 'cdk-overlay-dark-backdrop',
	});

	open(category: Category, question: Question): QuestionOverlayRef {
		this.close();
		const close = () => {
			this.close();
		};
		this.overlayRef.attach(
			new ComponentPortal(
				QuestionOverlayComponent,
				undefined,
				Injector.create({
					providers: [
						{
							provide: ASSET_PATH,
							useValue: `${this.quizStore.activeQuiz()?.assetPath}/${category.path}/${question.value}`,
						},
					],
					parent: this.injector,
				}),
				undefined,
				[
					inputBinding('target', () => ({
						category,
						question,
					})),
					outputBinding('closed', close),
				],
				[
					{
						type: CdkTrapFocus,
						bindings: [inputBinding('cdkTrapFocusAutoCapture', () => true)],
					},
				]
			)
		);
		return {
			close,
		};
	}

	ngOnDestroy(): void {
		this.close();
		this.overlayRef.dispose();
	}

	private close(): void {
		if (this.overlayRef.hasAttached()) {
			this.overlayRef.detach();
		}
	}
}
