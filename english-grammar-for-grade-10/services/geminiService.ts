
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
    console.error("Gemini API key is not set. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY! });

const quizSchema = {
    type: Type.OBJECT,
    properties: {
        questions: {
            type: Type.ARRAY,
            description: "An array of 5 multiple-choice questions.",
            items: {
                type: Type.OBJECT,
                properties: {
                    question: {
                        type: Type.STRING,
                        description: "The question text. Should be a fill-in-the-blank style question."
                    },
                    options: {
                        type: Type.ARRAY,
                        description: "An array of 4 possible answers.",
                        items: { type: Type.STRING }
                    },
                    correctAnswerIndex: {
                        type: Type.INTEGER,
                        description: "The 0-based index of the correct answer in the options array."
                    }
                },
                required: ["question", "options", "correctAnswerIndex"]
            }
        }
    },
    required: ["questions"]
};

export const generateQuiz = async (topicTitle: string): Promise<QuizQuestion[]> => {
    try {
        const prompt = `
            Please act as an English teacher creating a quiz.
            Generate 5 unique multiple-choice questions in English to test a student's understanding of the grammar topic: "${topicTitle}".
            The questions should be in a "fill-in-the-blank" format.
            For each question, provide 4 options. Ensure only one option is correct.
            Return the result in a JSON format matching the provided schema.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: quizSchema,
                temperature: 0.8,
            }
        });
        
        const jsonString = response.text.trim();
        const parsedJson = JSON.parse(jsonString);

        if (parsedJson.questions && Array.isArray(parsedJson.questions)) {
            return parsedJson.questions as QuizQuestion[];
        } else {
            throw new Error("Invalid JSON structure received from API.");
        }

    } catch (error) {
        console.error("Error generating quiz:", error);
        throw new Error("Failed to generate quiz questions. Please try again.");
    }
};
