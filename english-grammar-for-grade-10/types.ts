
export interface GrammarTopic {
    id: string;
    title: string;
    vietnameseTitle: string;
    content: ContentSection[];
}

export type ContentSection = 
    | { type: 'heading'; text: string }
    | { type: 'paragraph'; text: string }
    | { type: 'list'; items: string[] }
    | { type: 'table'; headers: string[]; rows: string[][] };

export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswerIndex: number;
}

export enum ViewMode {
    THEORY = 'THEORY',
    QUIZ = 'QUIZ',
}
