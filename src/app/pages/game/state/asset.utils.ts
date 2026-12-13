import { InjectionToken } from '@angular/core';

export type AssetPath = string;
export const ASSET_PATH = new InjectionToken<AssetPath>('game.asset_path');
export function assetPathForQuiz(quizId: string): AssetPath {
	return `/${encodeURIComponent(quizId)}`;
}
