import type { Meta, StoryObj } from '@storybook/angular-vite';

import { HoldButtonComponent } from './hold-button.component';

const meta: Meta<HoldButtonComponent> = {
	title: 'Components/HoldButtonComponent',
	component: HoldButtonComponent,
	args: {
		holdDelay: Temporal.Duration.from({ seconds: 1, milliseconds: 500 }),
	},
	render: (args) => ({
		props: {
			...args,
			triggered: () => alert('triggered'),
		},
		template: `
			<jeopardy-hold-button
				[holdDelay]="holdDelay"
				(triggered)="triggered()">
				Hold to submit
			</jeopardy-hold-button>
		`,
	}),
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
