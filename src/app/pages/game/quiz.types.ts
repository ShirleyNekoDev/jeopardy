export type Quiz = {
	title: string;
	description: string;
	categories: Category[];
};

export type Category = {
	title: string;
	path: string;
	questions: Question[];
};

export type BaseQuestion<T extends string> = {
	value: number;
	type: T;
	question: string;
};
export type OrderQuestion = BaseQuestion<'order'> & {
	entries: {
		entry: QuestionEntry;
		target: QuestionEntry;
	}[];
};
export type MultiAnswerQuestion = BaseQuestion<'multi-answer'> & {
	entries: {
		entry: QuestionEntry;
		answer: QuestionEntry;
	}[];
};
export type AssignQuestion = BaseQuestion<'assign'> & {
	entries: {
		entry: QuestionEntry;
		target: QuestionEntry;
	}[];
};
export type Question = OrderQuestion | MultiAnswerQuestion | AssignQuestion;

export type QuestionEntry = {
	text: string;
	image?: string;
};
