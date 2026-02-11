import React from 'react';
import { Loader2 } from 'lucide-react';

const Loading = ({ 
  size = 'medium', 
  text = 'Loading...', 
  fullScreen = false,
  className = '' 
}) => {
  const sizeClasses = {
    small: 'h-4 w-4',
    medium: 'h-8 w-8',
    large: 'h-12 w-12'
  };

  const textSizes = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg'
  };

  const containerClasses = fullScreen 
    ? 'fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50'
    : 'flex items-center justify-center';

  return (
    <div className={`${containerClasses} ${className}`}>
      <div className="flex flex-col items-center space-y-3">
        <Loader2 className={`loading-spinner ${sizeClasses[size]}`} />
        {text && (
          <span className={`text-gray-600 ${textSizes[size]} ${fullScreen ? 'text-lg' : ''}`}>
            {text}
          </span>
        )}
      </div>
    </div>
  );
};

export default Loading;
