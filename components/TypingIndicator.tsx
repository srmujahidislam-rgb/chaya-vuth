
import React from 'react';

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-end gap-2 justify-start">
        <div className="w-8 h-8 rounded-full bg-red-900/50 flex items-center justify-center text-red-400 text-xs font-mono shadow-inner shadow-black">ছায়া</div>
      <div className="bg-gray-900 text-red-400 border border-red-900/50 shadow-md shadow-red-900/20 rounded-2xl rounded-tl-none px-4 py-3 flex items-center space-x-1.5">
        <span className="h-2 w-2 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></span>
        <span className="h-2 w-2 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
        <span className="h-2 w-2 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
      </div>
    </div>
  );
};

export default TypingIndicator;
