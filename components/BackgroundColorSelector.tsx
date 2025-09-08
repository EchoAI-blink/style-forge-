import React, { useRef } from 'react';
import { BACKGROUND_COLOR_OPTIONS } from '../constants';
import type { BackgroundColorOption } from '../types';

interface BackgroundSelectorProps {
  mode: 'color' | 'image';
  onModeChange: (mode: 'color' | 'image') => void;
  selectedColor: BackgroundColorOption;
  onColorChange: (value: string) => void;
  uploadedBackground: string | null;
  onBackgroundUpload: (file: File) => void;
}

const UploadIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

const BackgroundSelector: React.FC<BackgroundSelectorProps> = ({
  mode,
  onModeChange,
  selectedColor,
  onColorChange,
  uploadedBackground,
  onBackgroundUpload,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onBackgroundUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div className="flex border-b border-gray-700 mb-4">
        <button
          onClick={() => onModeChange('color')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            mode === 'color'
              ? 'border-b-2 border-indigo-500 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
          aria-pressed={mode === 'color'}
        >
          Solid Color
        </button>
        <button
          onClick={() => onModeChange('image')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            mode === 'image'
              ? 'border-b-2 border-indigo-500 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
          aria-pressed={mode === 'image'}
        >
          Upload Image
        </button>
      </div>
      
      {mode === 'color' && (
        <div className="flex items-center gap-3">
          {BACKGROUND_COLOR_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              title={option.label}
              aria-label={option.label}
              onClick={() => onColorChange(option.value)}
              className={`w-10 h-10 rounded-full border-2 transition-transform transform hover:scale-110 focus:outline-none ${
                selectedColor.value === option.value ? 'border-indigo-400 ring-2 ring-indigo-400' : 'border-gray-600'
              }`}
              style={{ backgroundColor: option.color }}
            />
          ))}
        </div>
      )}

      {mode === 'image' && (
        <div className="w-full">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/png, image/jpeg, image/webp"
          />
          {uploadedBackground ? (
            <div className="w-full h-32 rounded-lg overflow-hidden border-2 border-indigo-500 shadow-lg relative group">
              <img src={uploadedBackground} alt="Uploaded background" className="w-full h-full object-cover" />
              <button 
                onClick={handleClick}
                className="absolute inset-0 bg-black/60 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Change background image"
              >
                Change Background
              </button>
            </div>
          ) : (
            <button
              onClick={handleClick}
              className="w-full h-32 flex flex-col items-center justify-center bg-gray-900/50 rounded-lg border-2 border-dashed border-gray-600 hover:border-indigo-500 hover:bg-gray-800/50 transition-colors duration-300 cursor-pointer"
            >
              <UploadIcon />
              <span className="text-gray-400 font-semibold text-sm">Upload Background</span>
              <span className="text-xs text-gray-500 mt-1">PNG, JPG, WEBP</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default BackgroundSelector;
