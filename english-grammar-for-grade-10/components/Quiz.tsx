
import React, { useState, useEffect, useCallback } from 'react';
import { GrammarTopic, QuizQuestion } from '../types';
import { generateQuiz } from '../services/geminiService';
import { CheckIcon, XIcon, RefreshIcon } from './icons/Icons';

interface QuizProps {
    topic: GrammarTopic;
}

const Quiz: React.FC<QuizProps> = ({ topic }) => {
    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
    const [quizState, setQuizState] = useState<'loading' | 'active' | 'finished'>('loading');
    const [error, setError] = useState<string | null>(null);

    const loadQuiz = useCallback(async () => {
        setQuizState('loading');
        setError(null);
        setSelectedAnswers({});
        setCurrentQuestionIndex(0);
        try {
            const quizQuestions = await generateQuiz(topic.title);
            if (quizQuestions.length > 0) {
                setQuestions(quizQuestions);
                setQuizState('active');
            } else {
                throw new Error("No questions were generated.");
            }
        } catch (err: any) {
            setError(err.message || "An unexpected error occurred.");
            setQuizState('active'); // Set to active to show error message
            setQuestions([]);
        }
    }, [topic.title]);

    useEffect(() => {
        loadQuiz();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [topic.id]);

    const handleAnswerSelect = (optionIndex: number) => {
        setSelectedAnswers({
            ...selectedAnswers,
            [currentQuestionIndex]: optionIndex,
        });
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };

    const handlePrev = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };

    const handleSubmit = () => {
        setQuizState('finished');
    };

    const renderLoading = () => (
        <div className="flex flex-col items-center justify-center p-8 bg-white rounded-xl shadow-lg">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
            <p className="mt-4 text-lg text-gray-600 font-semibold">Đang tạo bài tập cho bạn...</p>
            <p className="mt-2 text-sm text-gray-500">AI đang chuẩn bị các câu hỏi hay nhất!</p>
        </div>
    );
    
    const renderError = () => (
        <div className="flex flex-col items-center justify-center p-8 bg-white rounded-xl shadow-lg">
            <XIcon className="w-16 h-16 text-red-500" />
            <p className="mt-4 text-lg text-red-600 font-semibold">Oops! Đã có lỗi xảy ra.</p>
            <p className="mt-2 text-sm text-gray-500 text-center">{error}</p>
            <button
                onClick={loadQuiz}
                className="mt-6 flex items-center bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
            >
                <RefreshIcon />
                <span className="ml-2">Thử lại</span>
            </button>
        </div>
    );

    const renderQuiz = () => {
        if (error) return renderError();
        if (!questions.length) return renderError();

        const question = questions[currentQuestionIndex];
        return (
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg animate-fade-in">
                <div className="mb-4">
                    <p className="text-sm text-gray-500">Câu hỏi {currentQuestionIndex + 1} / {questions.length}</p>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}></div>
                    </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 my-6">{question.question}</h3>
                <div className="space-y-4">
                    {question.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswerSelect(index)}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${selectedAnswers[currentQuestionIndex] === index ? 'bg-blue-100 border-blue-500 font-semibold' : 'bg-gray-50 border-gray-200 hover:border-blue-400 hover:bg-blue-50'}`}
                        >
                            <span className="font-mono mr-3 text-blue-600">{String.fromCharCode(65 + index)}.</span>
                            {option}
                        </button>
                    ))}
                </div>
                <div className="flex justify-between mt-8">
                    <button onClick={handlePrev} disabled={currentQuestionIndex === 0} className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg font-semibold disabled:opacity-50 hover:bg-gray-400">Câu trước</button>
                    {currentQuestionIndex < questions.length - 1 ? (
                        <button onClick={handleNext} className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">Câu tiếp</button>
                    ) : (
                        <button onClick={handleSubmit} className="px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700">Nộp bài</button>
                    )}
                </div>
            </div>
        );
    };

    const renderResults = () => {
        const score = questions.reduce((acc, question, index) => {
            return selectedAnswers[index] === question.correctAnswerIndex ? acc + 1 : acc;
        }, 0);
        const percentage = Math.round((score / questions.length) * 100);

        return (
             <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg animate-fade-in">
                <h2 className="text-3xl font-bold text-center text-gray-800">Kết quả</h2>
                <div className="text-center my-6">
                    <p className="text-lg text-gray-600">Bạn đã trả lời đúng</p>
                    <p className="text-6xl font-bold text-blue-600 my-2">{score} / {questions.length}</p>
                    <p className="text-2xl font-semibold text-gray-700">{percentage}%</p>
                </div>
                <div className="space-y-6">
                    {questions.map((q, i) => (
                        <div key={i} className={`p-4 rounded-lg ${selectedAnswers[i] === q.correctAnswerIndex ? 'bg-green-50 border-l-4 border-green-500' : 'bg-red-50 border-l-4 border-red-500'}`}>
                            <p className="font-semibold text-gray-800 mb-2">{i+1}. {q.question}</p>
                            <p className="text-sm">Đáp án đúng: <span className="font-bold text-green-700">{q.options[q.correctAnswerIndex]}</span></p>
                            {selectedAnswers[i] !== q.correctAnswerIndex && (
                                <p className="text-sm">Bạn chọn: <span className="font-bold text-red-700">{q.options[selectedAnswers[i]]}</span></p>
                            )}
                        </div>
                    ))}
                </div>
                 <div className="text-center mt-8">
                    <button
                        onClick={loadQuiz}
                        className="flex items-center mx-auto bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors shadow-md"
                    >
                        <RefreshIcon />
                        <span className="ml-2">Làm lại bài khác</span>
                    </button>
                </div>
            </div>
        );
    };

    switch (quizState) {
        case 'loading': return renderLoading();
        case 'active': return renderQuiz();
        case 'finished': return renderResults();
        default: return renderError();
    }
};

export default Quiz;
