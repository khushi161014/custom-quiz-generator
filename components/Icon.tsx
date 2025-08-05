import React from 'react';

// Defines the set of available icon names
type IconName = 'check' | 'x' | 'trophy' | 'loader' | 'error' | 'arrowLeft' | 'arrowRight' | 'exit' | 'share' | 'clipboard' | 'book' | 'university' | 'hashtag';

interface IconProps {
  name: IconName;
  className?: string;
}

// A map of icon names to their SVG path data or elements.
const ICONS: Record<IconName, React.ReactNode> = {
  check: <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />,
  x: <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />,
  trophy: (
    <>
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
      <path d="M12 6c-1.654 0-3 1.346-3 3v6h6V9c0-1.654-1.346-3-3-3zm1.5 5h-3V9c0-.827.673-1.5 1.5-1.5s1.5.673 1.5 1.5v2z" />
      <path d="M12 15c-2.206 0-4 1.794-4 4h8c0-2.206-1.794-4-4-4z" />
    </>
  ),
  loader: <path d="M12 3a9 9 0 0 1 9 9h-2a7 7 0 0 0-7-7V3z" />,
  error: <path strokeLinecap="round" strokeLinejoin="round"d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
  arrowLeft: <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />,
  arrowRight: <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />,
  exit: <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6-11v2a5 5 0 01-5 5H3" />,
  share: <path strokeLinecap="round" strokeLinejoin="round" d="M9 13h6m-3-1v8m-3-10a4 4 0 118 0 4 4 0 01-8 0z" />,
  clipboard: <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 012-2h4a2 2 0 012 2v1M8 5a2 2 0 00-2 2" />,
  book: <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h6a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM4 6h10M6 10h6" />,
  university: <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422A12.083 12.083 0 0112 21a12.083 12.083 0 01-6.16-10.422L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-8.59a12.083 12.083 0 016-2.084 12.083 12.083 0 016 2.084V21" />,
  hashtag: <path strokeLinecap="round" strokeLinejoin="round" d="M7 20l4-16m2 16l4-16M5 9h14M5 15h14" />,
};

const Icon: React.FC<IconProps> = ({ name, className }) => {
  const isLoader = name === 'loader';
  const finalClassName = `inline-block h-6 w-6 stroke-current ${className || ''}`;

  if (name === 'trophy') {
      return (
          <svg xmlns="http://www.w3.org/2000/svg" className={finalClassName} viewBox="0 0 24 24" fill="currentColor" stroke="none">
             {ICONS[name]}
          </svg>
      );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`${finalClassName} ${isLoader ? 'animate-spin' : ''}`}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
    >
      {ICONS[name]}
    </svg>
  );
};

export default Icon;
