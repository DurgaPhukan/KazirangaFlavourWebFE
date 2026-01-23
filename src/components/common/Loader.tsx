import React from 'react';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'spinner' | 'dots' | 'bar';
  className?: string;
}

const Loader: React.FC<LoaderProps> = ({
  size = 'md',
  variant = 'spinner',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  if (variant === 'spinner') {
    return (
      <div className={`animate-spin ${sizeClasses[size]} ${className}`}>
        <svg
          className="h-full w-full text-blue-600"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'dots') {
    return (
      <div className={`flex gap-1 ${className}`}>
        <div
          className={`${sizeClasses[size]} bg-blue-600 rounded-full animate-bounce`}
          style={{ animationDelay: '0s' }}
        />
        <div
          className={`${sizeClasses[size]} bg-blue-600 rounded-full animate-bounce`}
          style={{ animationDelay: '0.1s' }}
        />
        <div
          className={`${sizeClasses[size]} bg-blue-600 rounded-full animate-bounce`}
          style={{ animationDelay: '0.2s' }}
        />
      </div>
    );
  }

  return (
    <div className={`w-full bg-gray-200 rounded-full h-1 ${className}`}>
      <div className="bg-blue-600 h-1 rounded-full animate-pulse w-1/3" />
    </div>
  );
};

export default Loader;
