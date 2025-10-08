import { Film } from 'lucide-react';

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative">
        {/* Outer rotating ring */}
        <div className="absolute inset-0 border-4 border-amber-400/30 border-t-amber-400 rounded-full w-20 h-20 animate-spin" />
        
        {/* Inner pulsing circle */}
        <div className="flex items-center justify-center w-20 h-20">
          <div className="bg-amber-400/20 p-3 rounded-full animate-pulse">
            <Film className="w-8 h-8 text-amber-400" />
          </div>
        </div>
      </div>
      
      <p className="mt-6 text-slate-400 font-medium animate-pulse">
        Analyzing screenplay...
      </p>
      <p className="mt-2 text-slate-500 text-sm">
        This may take a few moments
      </p>
    </div>
  );
}

