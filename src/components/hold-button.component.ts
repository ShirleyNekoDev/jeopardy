import { Component, computed, effect, input, OnDestroy, output, signal } from '@angular/core';

@Component({
	selector: 'jeopardy-hold-button',
	host: {
		role: 'button',
		tabindex: '0',
		'[style.--remaining-fraction]': `remainingFraction()`,
		'[attr.data-remaining-string]': `remainingString()`,
		'[class.is-holding]': `startHoldInstance() !== undefined`,
		'(pointerdown)': `startHold($event)`,
		'(pointerup)': `cancelHold()`,
		'(pointercancel)': `cancelHold()`,
		'(lostpointercapture)': `cancelHold()`,
		'(blur)': `cancelHold()`,
		'(keydown)': `startKeyboardHold($event)`,
		'(keyup)': `cancelKeyboardHold($event)`,
	},
	styles: `
		:host {
			box-sizing: border-box;
			display: inline-block;
			position: relative;
			isolation: isolate;
			overflow: hidden;
			padding: 0.2em 0.5em;
			border: thin solid black;
			text-align: center;
			cursor: pointer;
			user-select: none;
		}

		:host(:focus-visible) {
			outline: 2px solid Highlight;
		}

		:host::before {
			content: '';
			position: absolute;
			inset: 0 auto 0 0;
			width: calc((1 - var(--remaining-fraction, 1)) * 100%);
			background: currentcolor;
			opacity: 0.2;
			z-index: -1;
		}
		:host(.is-holding) .content,
		:host(:active) .content {
			visibility: hidden;
		}
		:host(.is-holding)::after,
		:host(:active)::after {
			content: attr(data-remaining-string);
			inset: auto 0;
			position: absolute;
			color: black;
		}
	`,
	template: `
		<span class="content"><ng-content /></span>
	`,
})
export class HoldButtonComponent implements OnDestroy {
	readonly triggered = output<void>();

	readonly holdDelay = input<Temporal.Duration>(Temporal.Duration.from({ seconds: 1 }));

	readonly remainingDurationFormatter = input<(duration: Temporal.Duration) => string>(
		(duration) => `${duration.total('seconds').toFixed(2)}s`
	);

	readonly remainingDuration = signal<Temporal.Duration>(this.holdDelay());
	readonly remainingFraction = computed<number>(
		() => this.remainingDuration().total('seconds') / this.holdDelay().total('seconds')
	);
	readonly remainingString = computed<string>(() => this.remainingDurationFormatter()(this.remainingDuration()));

	private readonly startHoldInstance = signal<Temporal.Instant | undefined>(undefined);
	private animationFrameId: number | undefined = undefined;
	private keyboardHeld = false;

	ngOnDestroy() {
		this.cancelHold();
	}

	private _keepRemainingUpToDate = effect(() => {
		const holdDelay = this.holdDelay();
		if (!this.startHoldInstance()) {
			this.remainingDuration.set(holdDelay);
		}
	});

	protected startHold(event?: PointerEvent) {
		if (this.startHoldInstance()) return;

		if (event) {
			event.preventDefault();
			if (event.currentTarget instanceof HTMLElement) event.currentTarget.setPointerCapture(event.pointerId);
		}

		this.startHoldInstance.set(Temporal.Now.instant());
		this.remainingDuration.set(this.holdDelay());
		this.tickHold();
	}

	protected startKeyboardHold(event: KeyboardEvent) {
		if (event.key !== 'Enter' && event.key !== ' ') return;
		if (event.repeat || this.keyboardHeld) return;
		event.preventDefault();
		this.keyboardHeld = true;
		this.startHold();
	}

	protected cancelKeyboardHold(event: KeyboardEvent) {
		if (event.key !== 'Enter' && event.key !== ' ') return;
		this.cancelHold();
	}

	protected cancelHold() {
		if (this.animationFrameId !== undefined) {
			cancelAnimationFrame(this.animationFrameId);
			this.animationFrameId = undefined;
		}

		this.keyboardHeld = false;
		this.startHoldInstance.set(undefined);
		this.remainingDuration.set(this.holdDelay());
	}

	private tickHold = () => {
		const start = this.startHoldInstance();
		if (!start) return;

		const elapsed = start.until(Temporal.Now.instant());
		const remaining = this.holdDelay().subtract(elapsed);

		if (remaining.sign <= 0) {
			this.animationFrameId = undefined;
			this.remainingDuration.set(new Temporal.Duration());
			this.triggered.emit();
			return;
		}

		this.remainingDuration.set(remaining);
		this.animationFrameId = requestAnimationFrame(this.tickHold);
	};
}
