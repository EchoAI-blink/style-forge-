import React from 'react';
import Spinner from './Spinner';

interface OutputDisplayProps {
  isLoading: boolean;
  isEditing: boolean;
  generatedImage: string | null;
  error: string | null;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ isLoading, isEditing, generatedImage, error }) => {
  return (
    <div className="w-full aspect-square relative flex flex-col items-center justify-center bg-gray-900/50 rounded-lg border-2 border-dashed border-gray-600 p-4">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center text-center">
          <Spinner />
          <p className="mt-4 text-gray-400 animate-pulse">Generating your new style...</p>
        </div>
      ) : error ? (
        <div className="text-center text-red-400">
          <p className="font-semibold">Operation Failed</p>
          <p className="text-sm mt-2">{error}</p>
        </div>
      ) : generatedImage ? (
        <div className="w-full h-full rounded-lg overflow-hidden relative">
          <img src={generatedImage} alt="Generated style" className="w-full h-full object-cover" />
           {isEditing && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center backdrop-blur-sm">
              <Spinner />
              <p className="mt-4 text-gray-200 animate-pulse">Refining your image...</p>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center text-gray-500">
          <p>Your Generated Image</p>
          <p>Will Appear Here</p>
        </div>
      )}
    </div>
  );
};

export default OutputDisplay;