import { Component, computed, inject, input } from '@angular/core';

import { QuestionEntry } from '../../quiz.types';
import { ASSET_PATH } from '../../state/asset.utils';

@Component({
	selector: 'jeopardy-question-entry',
	styles: `
		:host {
			max-height: 640px;
			margin: 0;
			display: flex;
			flex-direction: column;
			gap: 0.5em;
		}

		.image,
		img {
			display: block;
			flex: 1 0 320px;
			background-position: center bottom;
			background-size: contain;
			background-repeat: no-repeat;
		}

		span {
			font-weight: bold;
			text-align: center;
			display: block;
			flex: 0 0 auto;
			width: 100%;
		}
	`,
	template: `
		@if (src(); as imageSrc) {
			<div
				class="image"
				[style.background-image]="imageSrc"
			></div>
		}
		<span>{{ entry().text }}</span>
	`,
})
export class QuestionEntryComponent {
	readonly assetPath = inject(ASSET_PATH);
	readonly entry = input.required<QuestionEntry>();
	readonly src = computed(() => (this.entry().image ? `url(${this.assetPath}/${this.entry().image})` : undefined));
}
