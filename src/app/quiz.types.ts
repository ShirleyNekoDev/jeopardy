export type Quiz = {
	title: string;
	description: string;
	categories: Category[];
};

export type Category = {
	name: string;
	path: string;
	questions: Question[];
};

export type Question =
	| {
			value: number;
			type: 'order';
			question: string;
			entries: QuestionEntry[];
			answers: QuestionEntry[];
	  }
	| {
			value: number;
			type: 'multi-answer';
			question: string;
			entries: QuestionEntry[];
			answers: QuestionEntry[];
	  };

export type QuestionEntry =
	| string
	| {
			text: string;
			image: string;
	  };
