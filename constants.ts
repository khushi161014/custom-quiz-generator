import { Topic } from './types';

// Pre-defined list of topics for the user to choose from as suggestions.
export const TOPICS: Topic[] = [
  { name: 'World History', emoji: '📜', description: 'From ancient civilizations to modern times.' },
  { name: 'Science & Nature', emoji: '🔬', description: 'Explore biology, physics, and the cosmos.' },
  { name: 'Movies & Cinema', emoji: '🎬', description: 'Test your knowledge of blockbuster hits.' },
  { name: 'Data Structures', emoji: '💻', description: 'Fundamental concepts in computer science.' },
  { name: 'Pop Music', emoji: '🎵', description: 'From chart-toppers to iconic artists.' },
  { name: 'World Geography', emoji: '🌍', description: 'Discover capitals, landmarks, and cultures.' },
];

export const DIFFICULTIES: ('Easy' | 'Medium' | 'Hard')[] = ['Easy', 'Medium', 'Hard'];

// Number of questions to be generated for each quiz round.
export const QUESTIONS_PER_QUIZ = 10;
