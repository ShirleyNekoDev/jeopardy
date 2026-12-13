import { Component, input } from '@angular/core';
@Component({
	selector: 'jeopardy-error-page',
	template: `
		<h1>Error</h1>
		<p>{{ error()?.message }}</p>
	`,
})
export class ErrorPage {
	readonly error = input<Error>();
}
