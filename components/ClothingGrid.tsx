import React, { useRef } from 'react';

interface GarmentUploaderProps {
  onImageUpload: (file: File) => void;
  uploadedImage: string | null;
}

const UploadIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

const GarmentUploader: React.FC<GarmentUploaderProps> = ({ onImageUpload, uploadedImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full aspect-square flex items-center justify-center mt-4">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      {uploadedImage ? (
        <div className="w-full h-full rounded-lg overflow-hidden border-2 border-indigo-500 shadow-lg">
          <img src={uploadedImage} alt="User garment" className="w-full h-full object-cover" />
        </div>
      ) : (
        <button
          onClick={handleClick}
          className="w-full h-full flex flex-col items-center justify-center bg-gray-900/50 rounded-lg border-2 border-dashed border-gray-600 hover:border-indigo-500 hover:bg-gray-800/50 transition-colors duration-300 cursor-pointer"
        >
          <UploadIcon />
          <span className="text-gray-400 font-semibold">Upload Garment</span>
          <span className="text-xs text-gray-500 mt-1">PNG, JPG, WEBP</span>
        </button>
      )}
    </div>
  );
};

export default GarmentUploader;
