import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
	selector: 'jeopardy-game-select-page',
	template: `
		<h1>Jeopardy</h1>
		<a [routerLink]="['game', 'anime-jeopardy-shirley-1']">Shirley Jeopardy 1</a>
	`,
	imports: [RouterLink],
})
export class GameSelectPage {}
