import React, { useCallback } from 'react';

interface UploaderProps {
  onImageSelected: (base64: string) => void;
  disabled?: boolean;
}

const Uploader: React.FC<UploaderProps> = ({ onImageSelected, disabled }) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        onImageSelected(base64String);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageSelected]);

  return (
    <div className="w-full max-w-xl mx-auto mb-8">
      <label
        htmlFor="photo-upload"
        className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300
          ${disabled 
            ? 'border-slate-700 bg-slate-800/50 cursor-not-allowed opacity-50' 
            : 'border-slate-600 bg-slate-800/50 hover:bg-slate-800 hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-500/10'
          }
        `}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <svg className={`w-12 h-12 mb-4 ${disabled ? 'text-slate-600' : 'text-slate-400'}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
          </svg>
          <p className="mb-2 text-sm text-slate-300"><span className="font-semibold">Click to upload</span> or drag and drop</p>
          <p className="text-xs text-slate-500">SVG, PNG, JPG or GIF (MAX. 5MB)</p>
        </div>
        <input 
          id="photo-upload" 
          type="file" 
          accept="image/*"
          className="hidden" 
          onChange={handleFileChange}
          disabled={disabled}
        />
      </label>
    </div>
  );
};

export default Uploader;
