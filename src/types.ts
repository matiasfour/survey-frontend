export interface User {
	id: number;
	email: string;
	responses: any[];
}

export interface Question {
	id: number;
	title: string;
	description?: string;
	responses: any[];
}

export interface Response {
	id: number;
	answer: string;
	question: Question;
	createdAt: string;
}
