import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InteractiveRatingProps {
  initialRating?: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  readonly?: boolean;
  onRatingChange?: (rating: number) => void;
  className?: string;
}

export const InteractiveRating: React.FC<InteractiveRatingProps> = ({
  initialRating = 0,
  maxRating = 5,
  size = 'md',
  readonly = false,
  onRatingChange,
  className
}) => {
  const [rating, setRating] = useState(initialRating);
  const [hoverRating, setHoverRating] = useState(0);

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const handleClick = (value: number) => {
    if (readonly) return;
    setRating(value);
    onRatingChange?.(value);
  };

  const handleMouseEnter = (value: number) => {
    if (readonly) return;
    setHoverRating(value);
  };

  const handleMouseLeave = () => {
    if (readonly) return;
    setHoverRating(0);
  };

  const currentRating = hoverRating || rating;

  return (
    <div className={cn("flex items-center space-x-1", className)}>
      {Array.from({ length: maxRating }, (_, i) => {
        const starValue = i + 1;
        const isFilled = starValue <= currentRating;
        
        return (
          <Star
            key={i}
            className={cn(
              sizeClasses[size],
              "transition-colors duration-200",
              readonly ? "cursor-default" : "cursor-pointer",
              isFilled 
                ? "text-yellow-500 fill-current" 
                : "text-gray-300 hover:text-yellow-400"
            )}
            onClick={() => handleClick(starValue)}
            onMouseEnter={() => handleMouseEnter(starValue)}
            onMouseLeave={handleMouseLeave}
          />
        );
      })}
      {!readonly && (
        <span className="text-sm text-muted-foreground ml-2">
          {currentRating > 0 ? `${currentRating}/${maxRating}` : 'Rate this item'}
        </span>
      )}
    </div>
  );
};