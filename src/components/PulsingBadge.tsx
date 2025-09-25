import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface PulsingBadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  className?: string;
  pulse?: boolean;
}

export const PulsingBadge: React.FC<PulsingBadgeProps> = ({
  children,
  variant = 'default',
  className,
  pulse = false
}) => {
  return (
    <Badge 
      variant={variant} 
      className={cn(
        pulse && 'animate-pulse',
        'transition-all duration-300',
        className
      )}
    >
      {children}
    </Badge>
  );
};