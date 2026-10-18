import { Routes } from '@angular/router';
import { GameSelectPage } from './pages/game-select.page';
import { GameQuizPage } from './pages/game/quiz.page';

export const ROUTES: Routes = [
	{
		path: '',
		component: GameSelectPage,
		title: 'Select Jeopardy Quiz',
	},
	{
		path: 'game/:id',
		component: GameQuizPage,
		resources: GameQuizPage.LOADER,
	},
];
