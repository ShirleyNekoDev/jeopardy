import { GameQuizPage } from './pages/game/quiz.page';
import { GameSelectPage } from './pages/game-select.page';
import { Routes } from '@angular/router';

export const ROUTES: Routes = [
	{
		path: '',
		component: GameSelectPage,
		title: 'Select Jeopardy Quiz',
	},
	GameQuizPage.ROUTE,
];
