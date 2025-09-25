import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Check, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FloatingNotificationProps {
  title: string;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
  duration?: number;
  onClose?: () => void;
  actions?: Array<{
    label: string;
    action: () => void;
    variant?: 'default' | 'outline' | 'destructive';
  }>;
}

export const FloatingNotification: React.FC<FloatingNotificationProps> = ({
  title,
  message,
  type = 'info',
  duration = 5000,
  onClose,
  actions = []
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev <= 0) {
          clearInterval(progressInterval);
          setIsVisible(false);
          onClose?.();
          return 0;
        }
        return prev - (100 / (duration / 100));
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [duration, onClose]);

  const typeStyles = {
    info: 'border-blue-200 bg-blue-50 text-blue-900',
    success: 'border-green-200 bg-green-50 text-green-900',
    warning: 'border-orange-200 bg-orange-50 text-orange-900',
    error: 'border-red-200 bg-red-50 text-red-900'
  };

  const iconMap = {
    info: Bell,
    success: Check,
    warning: Bell,
    error: X
  };

  const Icon = iconMap[type];

  if (!isVisible) return null;

  return (
    <Card className={cn(
      'fixed top-4 right-4 w-80 z-50 transition-all duration-300',
      'animate-slide-in-right shadow-lg',
      typeStyles[type]
    )}>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Icon className="w-5 h-5" />
            <h4 className="font-semibold">{title}</h4>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setIsVisible(false);
              onClose?.();
            }}
            className="h-6 w-6 p-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        <p className="text-sm mb-3">{message}</p>
        
        {actions.length > 0 && (
          <div className="flex space-x-2">
            {actions.map((action, index) => (
              <Button
                key={index}
                variant={action.variant || 'default'}
                size="sm"
                onClick={action.action}
                className="text-xs"
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
        
        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/10 rounded-b">
          <div 
            className="h-full bg-current rounded-b transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </Card>
  );
};