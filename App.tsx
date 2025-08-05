import React, { useState, useCallback } from 'react';
import { Question, GameState, QuizConfig, GroundingSource } from './types';
import { generateQuizQuestions } from './services/geminiService';
import QuizConfigScreen from './components/QuizConfigScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import ConfirmationModal from './components/ConfirmationModal';
import Icon from './components/Icon';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('config');
  const [quizConfig, setQuizConfig] = useState<QuizConfig | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [showExitModal, setShowExitModal] = useState(false);

  const startQuiz = useCallback(async (config: QuizConfig) => {
    setGameState('loading');
    setQuizConfig(config);
    setError(null);
    setQuestions([]);
    setSources([]);
    setUserAnswers([]);
    setCurrentQuestionIndex(0);
    try {
      const { questions: fetchedQuestions, sources: fetchedSources } = await generateQuizQuestions(config);
      setQuestions(fetchedQuestions);
      setSources(fetchedSources);
      setUserAnswers(new Array(fetchedQuestions.length).fill(null));
      setGameState('quiz');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setGameState('error');
    }
  }, []);

  const handleAnswerSelect = (selectedOption: string) => {
    setUserAnswers(prev => {
        const newAnswers = [...prev];
        newAnswers[currentQuestionIndex] = selectedOption;
        return newAnswers;
    });
  };
  
  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handleBack = () => {
      if (currentQuestionIndex > 0) {
          setCurrentQuestionIndex(prev => prev - 1);
      }
  };

  const handleFinish = () => {
      setGameState('summary');
  };

  const handleReturnHome = () => {
    setGameState('config');
    setQuizConfig(null);
    setQuestions([]);
    setSources([]);
    setUserAnswers([]);
    setCurrentQuestionIndex(0);
  };
  
  const handleExitRequest = () => {
    setShowExitModal(true);
  };

  const handleConfirmExit = () => {
    setShowExitModal(false);
    handleReturnHome();
  };
  
  const handleCancelExit = () => {
    setShowExitModal(false);
  };

  const handleRetakeQuiz = () => {
    if (quizConfig) {
      startQuiz(quizConfig);
    }
  };

  const renderContent = () => {
    switch (gameState) {
      case 'config':
        return <QuizConfigScreen onStartQuiz={startQuiz} />;
      
      case 'loading':
        return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900">
            <Icon name="loader" className="h-12 w-12 text-purple-400 mb-4" />
            <p className="text-xl text-slate-300">Generating your {quizConfig?.topic} quiz...</p>
            <p className="text-sm text-slate-500 mt-2">This may take a moment.</p>
          </div>
        );

      case 'error':
         return (
          <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center bg-slate-900">
             <div className="bg-slate-800 p-8 rounded-lg shadow-lg max-w-md w-full">
                <Icon name="error" className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-slate-100 mb-2">Oops! Something went wrong.</h2>
                <p className="text-slate-400 mb-6">{error}</p>
                <button onClick={handleReturnHome} className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg transition">
                    Try Again
                </button>
             </div>
          </div>
        );

      case 'quiz':
        if (!quizConfig || questions.length === 0) {
            handleReturnHome();
            return null;
        }
        return <QuizScreen 
                 config={quizConfig}
                 questions={questions}
                 userAnswers={userAnswers}
                 currentQuestionIndex={currentQuestionIndex}
                 onAnswerSelect={handleAnswerSelect}
                 onNext={handleNext}
                 onBack={handleBack}
                 onFinish={handleFinish}
                 onExit={handleExitRequest}
               />;
      
      case 'summary':
        if (!quizConfig || questions.length === 0) {
            handleReturnHome();
            return null;
        }
        return <ResultScreen
                 config={quizConfig}
                 questions={questions}
                 userAnswers={userAnswers}
                 sources={sources}
                 onRetakeQuiz={handleRetakeQuiz}
                 onReturnHome={handleReturnHome}
                />;
      
      default:
        return <QuizConfigScreen onStartQuiz={startQuiz} />;
    }
  };

  return (
    <>
      <main>{renderContent()}</main>
      <ConfirmationModal 
        isOpen={showExitModal}
        onConfirm={handleConfirmExit}
        onCancel={handleCancelExit}
        title="Exit Quiz?"
        message="Are you sure you want to exit? Your progress will be lost."
        confirmText="Yes, Exit"
        cancelText="No, Continue"
      />
    </>
  );
};

export default App;