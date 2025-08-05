import React from 'react';
import { Question, QuizConfig } from '../types';
import Icon from './Icon';

interface QuizScreenProps {
  questions: Question[];
  config: QuizConfig;
  userAnswers: (string | null)[];
  currentQuestionIndex: number;
  onAnswerSelect: (selectedOption: string) => void;
  onNext: () => void;
  onBack: () => void;
  onFinish: () => void;
  onExit: () => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({
  questions,
  config,
  userAnswers,
  currentQuestionIndex,
  onAnswerSelect,
  onNext,
  onBack,
  onFinish,
  onExit,
}) => {
  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswer = userAnswers[currentQuestionIndex];
  const isAnswered = selectedAnswer !== null;

  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
  
  const score = userAnswers.reduce((acc, answer, index) => {
    if (answer === questions[index].correctAnswer) {
        return acc + 1;
    }
    return acc;
  }, 0);


  const getOptionClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-slate-700 hover:bg-slate-600';
    }
    if (option === currentQuestion.correctAnswer) {
      return 'bg-green-500/80 ring-2 ring-green-400';
    }
    if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
      return 'bg-red-500/80 ring-2 ring-red-400';
    }
    return 'bg-slate-700 opacity-60';
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 p-4 sm:p-6 text-white">
      {/* Header */}
      <header className="w-full max-w-5xl mx-auto mb-6">
        <div className="flex justify-between items-center mb-2 flex-wrap gap-2">
            <div className='flex items-center gap-2'>
              <h1 className="text-xl font-bold text-slate-100">{config.topic}</h1>
              <span className="text-sm bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-md">{config.difficulty}</span>
            </div>
          <button onClick={onExit} className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors font-semibold">
            <Icon name="exit" className="h-5 w-5" />
            Exit Quiz
          </button>
        </div>
        <div className="flex justify-between items-center text-slate-300 text-sm">
          <span>Question {currentQuestionIndex + 1}/{questions.length}</span>
          <span className="font-bold">Score: {score}</span>
        </div>
        <div className="mt-2 w-full bg-slate-700 rounded-full h-2">
          <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-2 rounded-full transition-all duration-300 ease-out" style={{ width: `${progressPercentage}%` }}></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-3xl">
          <div className="bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl mb-6 min-h-[10rem] flex flex-col justify-center">
            <p className="text-xl sm:text-2xl font-semibold text-center text-slate-100">{currentQuestion.question}</p>
            {isAnswered && (
                <div className='mt-4 p-3 bg-slate-700/50 rounded-lg text-center'>
                    <p className='text-sm text-slate-400'>
                        <span className='font-bold text-slate-300'>Explanation: </span>
                        {currentQuestion.explanation}
                    </p>
                </div>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => onAnswerSelect(option)}
                disabled={isAnswered}
                className={`p-4 rounded-lg text-left text-lg font-medium transition-all duration-300 flex items-center gap-4 ${getOptionClass(option)} ${isAnswered ? 'cursor-not-allowed' : 'transform hover:scale-105'}`}
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center font-bold text-slate-900 bg-slate-400">{String.fromCharCode(65 + index)}</span>
                <span className="flex-grow">{option}</span>
                {isAnswered && (option === currentQuestion.correctAnswer ? <Icon name="check" className="text-green-300 h-7 w-7"/> : option === selectedAnswer ? <Icon name="x" className="text-red-300 h-7 w-7"/> : null)}
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="w-full max-w-3xl mx-auto mt-8">
        <div className="flex justify-between">
          <button onClick={onBack} disabled={currentQuestionIndex === 0} className="flex items-center gap-2 bg-slate-600 hover:bg-slate-500 text-white font-bold py-2.5 px-6 rounded-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-slate-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100">
            <Icon name="arrowLeft" className="h-5 w-5" /> Back
          </button>
          {currentQuestionIndex < questions.length - 1 ? (
            <button onClick={onNext} disabled={!isAnswered} className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2.5 px-6 rounded-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100">
              Next <Icon name="arrowRight" className="h-5 w-5" />
            </button>
          ) : (
            <button onClick={onFinish} disabled={!isAnswered} className="bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold py-2.5 px-6 rounded-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100">
              Finish Quiz
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default QuizScreen;
