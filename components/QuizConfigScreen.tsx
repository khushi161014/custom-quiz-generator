import React, { useState, useMemo } from 'react';
import { QuizConfig } from '../types';
import { TOPICS, DIFFICULTIES } from '../constants';
import Icon from './Icon';

// This type is a subset of IconName from Icon.tsx, specific to this component's needs.
type InputIconName = 'book' | 'hashtag' | 'university';

interface InputFieldProps {
    id: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
    icon: InputIconName;
    required?: boolean;
}

// Moved InputField outside the component to prevent re-creation on render.
// This fixes the bug where users can't type continuously.
const InputField: React.FC<InputFieldProps> = ({ id, name, value, onChange, placeholder, icon, required = true }) => (
    <div className="relative">
      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <input
        type="text"
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full pl-10 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
      />
    </div>
);

interface QuizConfigScreenProps {
  onStartQuiz: (config: QuizConfig) => void;
}

const QuizConfigScreen: React.FC<QuizConfigScreenProps> = ({ onStartQuiz }) => {
  const [config, setConfig] = useState<QuizConfig>({
    subjectName: '',
    subjectCode: '',
    universityName: '',
    topic: '',
    difficulty: 'Medium',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({ ...prev, [name]: value }));
  };
  
  const handleTopicSelect = (topicName: string) => {
    setConfig(prev => ({ ...prev, topic: topicName }));
  };

  const handleDifficultySelect = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
    setConfig(prev => ({ ...prev, difficulty }));
  };

  const isFormValid = useMemo(() => {
    return Object.values(config).every(value => typeof value === 'string' ? value.trim() !== '' : true);
  }, [config]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onStartQuiz(config);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 p-4 sm:p-6">
      <div className="w-full max-w-2xl mx-auto text-center">
         <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-2">
           Custom Quiz Generator
        </h1>
        <p className="text-slate-400 text-lg sm:text-xl mb-8">
            Personalize your quiz and test your knowledge with Gemini.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-slate-800/60 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField id="subjectName" name="subjectName" value={config.subjectName} onChange={handleChange} placeholder="e.g., Data Structures" icon="book" />
          <InputField id="subjectCode" name="subjectCode" value={config.subjectCode} onChange={handleChange} placeholder="e.g., CS201" icon="hashtag" />
        </div>
        <InputField id="universityName" name="universityName" value={config.universityName} onChange={handleChange} placeholder="e.g., Stanford University" icon="university" />
        
        <div className="space-y-3">
            <label htmlFor="topic" className="block text-lg font-semibold text-slate-200">Quiz Topic</label>
            <InputField id="topic" name="topic" value={config.topic} onChange={handleChange} placeholder="Enter a topic or select one below" icon="book" />
            <div className="flex flex-wrap gap-2 pt-2">
                {TOPICS.map(t => (
                    <button type="button" key={t.name} onClick={() => handleTopicSelect(t.name)} className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-full text-sm font-medium text-slate-200 transition-colors">
                        {t.emoji}<span>{t.name}</span>
                    </button>
                ))}
            </div>
        </div>

        <div className="space-y-3">
          <label className="block text-lg font-semibold text-slate-200">Difficulty Level</label>
          <div className="grid grid-cols-3 gap-3">
            {DIFFICULTIES.map(level => (
              <button
                type="button"
                key={level}
                onClick={() => handleDifficultySelect(level)}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                  config.difficulty === level 
                    ? 'bg-purple-600 text-white shadow-lg' 
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!isFormValid}
          className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold py-3.5 px-4 rounded-lg shadow-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
        >
          Start Quiz
        </button>
      </form>
    </div>
  );
};

export default QuizConfigScreen;