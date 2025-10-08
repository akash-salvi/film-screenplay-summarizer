import { Upload, Film } from 'lucide-react';
import { useState } from 'react';

export default function FileUpload({ onFileSelect, selectedFile }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type === 'application/pdf') {
      onFileSelect(files[0]);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      onFileSelect(file);
    }
  };

  return (
    <div
      className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
        isDragging
          ? 'border-amber-400 bg-amber-400/10 scale-[1.02]'
          : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        id="file-upload"
        className="hidden"
        accept=".pdf"
        onChange={handleFileChange}
      />
      
      <label htmlFor="file-upload" className="cursor-pointer block">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-amber-400/20 blur-xl rounded-full" />
            <div className="relative bg-gradient-to-br from-amber-400 to-amber-600 p-4 rounded-full">
              {selectedFile ? (
                <Film className="w-8 h-8 text-slate-900" />
              ) : (
                <Upload className="w-8 h-8 text-slate-900" />
              )}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-slate-200 mb-2">
              {selectedFile ? selectedFile.name : 'Upload Screenplay'}
            </h3>
            <p className="text-slate-400 text-sm">
              {selectedFile
                ? 'Click to change file or drag a new one'
                : 'Drag & drop your screenplay PDF or click to browse'}
            </p>
          </div>
          
          {selectedFile && (
            <div className="mt-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
              <p className="text-green-400 text-sm font-medium">
                ✓ File loaded successfully
              </p>
            </div>
          )}
        </div>
      </label>
    </div>
  );
}

