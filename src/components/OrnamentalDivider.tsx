import React from 'react';

interface OrnamentalDividerProps {
  className?: string;
}

export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({ className = '' }) => {
  return (
    <div
      className={`flex items-center justify-center gap-3 w-full max-w-xs mx-auto my-6 select-none ${className}`}
      aria-hidden="true"
    >
      <div className="h-[1px] flex-1 bg-gradient-to-l from-[#C5A46D]/70 to-transparent" />
      <svg
        width="36"
        height="16"
        viewBox="0 0 36 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C5A46D] shrink-0"
      >
        <path
          d="M18 2L20.8 8L18 14L15.2 8L18 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="#6E1E2F"
          fillOpacity="0.15"
        />
        <path
          d="M4 8C8 8 10.5 4.5 13 8C10.5 11.5 8 8 4 8Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M32 8C28 8 25.5 4.5 23 8C25.5 11.5 28 8 32 8Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-[#C5A46D]/70 to-transparent" />
    </div>
  );
};
