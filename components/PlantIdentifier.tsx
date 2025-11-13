
import React, { useState, useCallback } from 'react';
import { analyzeImage } from '../services/geminiService';
import { UploadIcon, Spinner } from './common/Icons';

const PlantIdentifier: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please upload a valid image file (JPEG, PNG, etc.).');
        return;
      }
      setError('');
      setImageFile(file);
      setResult('');
      setPreviewUrl(URL.createObjectURL(file));
    }
  };
  
  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('border-green-500');
    const file = event.dataTransfer.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please upload a valid image file (JPEG, PNG, etc.).');
        return;
      }
      setError('');
      setImageFile(file);
      setResult('');
      setPreviewUrl(URL.createObjectURL(file));
    }
  }, []);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.add('border-green-500');
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('border-green-500');
  };

  const handleAnalyze = async () => {
    if (!imageFile) {
      setError('Please select an image first.');
      return;
    }
    setIsLoading(true);
    setError('');
    setResult('');
    try {
      const analysisResult = await analyzeImage(imageFile);
      setResult(analysisResult);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {!previewUrl && (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className="w-full h-64 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex flex-col justify-center items-center text-center cursor-pointer hover:border-green-400 transition-colors duration-300 bg-gray-50 dark:bg-gray-700/50"
        >
          <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="file-upload" />
          <label htmlFor="file-upload" className="w-full h-full flex flex-col justify-center items-center cursor-pointer">
            <UploadIcon className="w-12 h-12 text-gray-400 dark:text-gray-500" />
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              <span className="font-semibold text-green-500">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500">PNG, JPG, GIF up to 10MB</p>
          </label>
        </div>
      )}

      {previewUrl && (
        <div className="w-full max-w-md">
          <img src={previewUrl} alt="Plant preview" className="rounded-lg shadow-lg w-full h-auto object-cover" />
          <div className="flex justify-center mt-4">
             <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="file-upload-replace" />
             <label htmlFor="file-upload-replace" className="text-sm text-green-600 dark:text-green-400 hover:underline cursor-pointer">
                Choose a different photo
            </label>
          </div>
        </div>
      )}

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        onClick={handleAnalyze}
        disabled={!imageFile || isLoading}
        className="w-full max-w-xs px-6 py-3 text-lg font-semibold text-white bg-green-500 rounded-full shadow-md hover:bg-green-600 disabled:bg-gray-400 dark:disabled:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 dark:focus:ring-offset-gray-800 transition-all duration-200 ease-in-out flex items-center justify-center gap-2"
      >
        {isLoading ? <><Spinner /> Analyzing...</> : 'Identify Plant'}
      </button>

      {result && (
        <div className="w-full mt-6 p-6 bg-gray-50 dark:bg-gray-900/50 rounded-lg shadow-inner">
          <h3 className="text-2xl font-bold text-green-600 dark:text-green-400 mb-4">Analysis Result</h3>
          <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none whitespace-pre-wrap text-gray-700 dark:text-gray-300">
            {result}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlantIdentifier;
