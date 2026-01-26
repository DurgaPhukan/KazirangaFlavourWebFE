import React, { useMemo, useCallback } from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onChange?: (rating: number) => void;
  className?: string;
}

const Rating = React.memo<RatingProps>(function Rating({
  value,
  max = 5,
  size = 'md',
  interactive = false,
  onChange,
  className = '',
}) {
  const sizeClasses = useMemo(() => ({
    sm: 'h-3 w-3',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  }), []);

  const stars = useMemo(() => Array.from({ length: max }, (_, i) => i + 1), [max]);

  const handleClick = useCallback((rating: number) => {
    if (interactive && onChange) {
      onChange(rating);
    }
  }, [interactive, onChange]);

  return (
    <div className={`flex gap-1 ${className}`}>
      {stars.map((star) => (
        <button
          key={star}
          onClick={() => handleClick(star)}
          disabled={!interactive}
          className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
        >
          <Star
            className={`${sizeClasses[size]} ${
              star <= Math.floor(value)
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        </button>
      ))}
    </div>
  );
});

export default Rating;
