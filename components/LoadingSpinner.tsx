
import React from 'react';

interface LoadingSpinnerProps {
    large?: boolean;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ large = false }) => {
  const sizeClass = large ? 'h-8 w-8' : 'h-5 w-5';
  return (
    <div className={`animate-spin rounded-full ${sizeClass} border-b-2 border-white`}></div>
  );
};

export default LoadingSpinner;
