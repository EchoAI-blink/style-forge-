
import React from 'react';

interface GenerateButtonProps {
  onClick: () => void;
  disabled: boolean;
}

const GenerateButton: React.FC<GenerateButtonProps> = ({ onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full py-4 px-6 rounded-xl text-lg font-bold text-white transition-all duration-300 ease-in-out
        focus:outline-none focus:ring-4 focus:ring-opacity-50
        ${disabled
          ? 'bg-gray-600 cursor-not-allowed'
          : 'bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 transform hover:scale-105 focus:ring-indigo-400'
        }
      `}
    >
      {disabled ? 'Ready when you are...' : 'Generate Style'}
    </button>
  );
};

export default GenerateButton;
