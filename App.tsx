import React, { useState, useMemo } from 'react';
import ImageUploader from './components/ImageUploader';
import LightingSelector from './components/LightingSelector';
import GarmentUploader from './components/ClothingGrid';
import OutputDisplay from './components/OutputDisplay';
import GenerateButton from './components/GenerateButton';
import BackgroundSelector from './components/BackgroundColorSelector';

import { generateImage, editImage } from './services/geminiService';
import { LIGHTING_OPTIONS, BACKGROUND_COLOR_OPTIONS } from './constants';
import type { LightingOption, BackgroundColorOption, BackgroundInput } from './types';

const App: React.FC = () => {
  // Input states
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedGarment, setUploadedGarment] = useState<string | null>(null);
  const [selectedLighting, setSelectedLighting] = useState<LightingOption>(LIGHTING_OPTIONS.find(o => o.value === 'minimal') || LIGHTING_OPTIONS[0]);
  const [selectedBackgroundColor, setSelectedBackgroundColor] = useState<BackgroundColorOption>(BACKGROUND_COLOR_OPTIONS[0]);
  const [uploadedBackground, setUploadedBackground] = useState<string | null>(null);
  const [backgroundMode, setBackgroundMode] = useState<'color' | 'image'>('color');
  const [notes, setNotes] = useState('');

  // Output states
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [editInstruction, setEditInstruction] = useState('');

  // App status states
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleGarmentUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedGarment(reader.result as string);
    };
    reader.readAsDataURL(file);
  };
  
  const handleBackgroundUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedBackground(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const resetOutputs = () => {
    setGeneratedImage(null);
    setEditInstruction('');
    setError(null);
  };

  const handleGenerateClick = async () => {
    if (!uploadedImage || !uploadedGarment) {
      setError("Please upload a portrait and a garment.");
      return;
    }
     if (backgroundMode === 'image' && !uploadedBackground) {
      setError("Please upload a background image.");
      return;
    }
    setIsLoading(true);
    resetOutputs();
    try {
      const backgroundInput: BackgroundInput = {
        type: backgroundMode,
        value: backgroundMode === 'color' ? selectedBackgroundColor.value : uploadedBackground!,
      };
      const result = await generateImage(uploadedImage, uploadedGarment, backgroundInput, selectedLighting.value, notes);
      setGeneratedImage(result.image);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred during generation.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditClick = async () => {
    if (!generatedImage || !editInstruction) {
        setError("Cannot edit without a generated image and an instruction.");
        return;
    }
    setIsEditing(true);
    setError(null);
    try {
      const result = await editImage(generatedImage, editInstruction);
      setGeneratedImage(result.image);
      setEditInstruction('');
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred while editing.");
    } finally {
      setIsEditing(false);
    }
  };
  
  const isGenerateButtonDisabled = useMemo(() => {
    return !uploadedImage || !uploadedGarment || (backgroundMode === 'image' && !uploadedBackground) || isLoading || isEditing;
  }, [uploadedImage, uploadedGarment, backgroundMode, uploadedBackground, isLoading, isEditing]);

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center p-4 sm:p-8 font-sans">
      <header className="w-full max-w-7xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-600">
          Style Forge
        </h1>
        <p className="text-gray-400 mt-2">AI-Powered Portrait Retouching</p>
      </header>
      
      <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 flex flex-col items-center gap-6">
          <h2 className="text-xl font-semibold text-gray-200 self-start">1. Upload Portrait</h2>
          <ImageUploader onImageUpload={handleImageUpload} uploadedImage={uploadedImage} />
        </div>

        <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 flex flex-col gap-6">
          <h2 className="text-xl font-semibold text-gray-200">2. Choose Style</h2>
           <GarmentUploader 
            onImageUpload={handleGarmentUpload} 
            uploadedImage={uploadedGarment} 
          />
          <LightingSelector 
            selectedLighting={selectedLighting} 
            onLightingChange={(value) => setSelectedLighting(LIGHTING_OPTIONS.find(opt => opt.value === value) || LIGHTING_OPTIONS[0])}
          />
          <BackgroundSelector
            mode={backgroundMode}
            onModeChange={setBackgroundMode}
            selectedColor={selectedBackgroundColor}
            onColorChange={(value) => setSelectedBackgroundColor(BACKGROUND_COLOR_OPTIONS.find(opt => opt.value === value) || BACKGROUND_COLOR_OPTIONS[0])}
            uploadedBackground={uploadedBackground}
            onBackgroundUpload={handleBackgroundUpload}
          />
           <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-400 mb-2">
              Optional Notes
            </label>
            <textarea
              id="notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., photorealistic, oil painting style..."
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>
        </div>

        <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 flex flex-col gap-6">
           <h2 className="text-xl font-semibold text-gray-200">3. Get Result</h2>
          <OutputDisplay 
            isLoading={isLoading} 
            isEditing={isEditing}
            generatedImage={generatedImage}
            error={error}
          />
          {generatedImage && !isLoading && (
             <div className="flex flex-col gap-2">
                <input
                  id="edit-instruction-input"
                  type="text"
                  value={editInstruction}
                  onChange={(e) => setEditInstruction(e.target.value)}
                  placeholder="Type an edit, e.g., 'make the shirt blue'"
                  className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
                <button
                  onClick={handleEditClick}
                  disabled={isEditing || !editInstruction}
                  className="w-full py-2 px-4 rounded-lg font-bold text-white transition-colors bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed"
                >
                  Refine Image
                </button>
              </div>
          )}
        </div>
      </main>

      <footer className="w-full max-w-7xl mt-8">
        <GenerateButton 
          onClick={handleGenerateClick} 
          disabled={isGenerateButtonDisabled} 
        />
      </footer>
    </div>
  );
};

export default App;