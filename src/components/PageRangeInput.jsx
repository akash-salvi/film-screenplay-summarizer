import { useState, useEffect } from 'react';
import { BookOpen, Link, ArrowRight, Sparkles } from 'lucide-react';

export default function PageRangeInput({ onRangeChange, onSubmit, isLoading, hasPreviousSummary, includeContext, onContextToggle, lastPageRange }) {
  const [startPage, setStartPage] = useState('1');
  const [endPage, setEndPage] = useState('20');
  const [rangeSize, setRangeSize] = useState(20);
  
  // Calculate next sequential range based on last summary
  useEffect(() => {
    if (lastPageRange && hasPreviousSummary) {
      const match = lastPageRange.match(/Pages (\d+)-(\d+)/);
      if (match) {
        const lastEnd = parseInt(match[2]);
        const lastStart = parseInt(match[1]);
        const lastSize = lastEnd - lastStart + 1;
        setRangeSize(lastSize);
      }
    }
  }, [lastPageRange, hasPreviousSummary]);

  const handleSequentialRange = () => {
    if (lastPageRange) {
      const match = lastPageRange.match(/Pages (\d+)-(\d+)/);
      if (match) {
        const lastEnd = parseInt(match[2]);
        const newStart = lastEnd + 1;
        const newEnd = newStart + rangeSize - 1;
        setStartPage(String(newStart));
        setEndPage(String(newEnd));
        onRangeChange(newStart, newEnd);
      }
    }
  };

  const handleRangePreset = (size) => {
    setRangeSize(size);
    const start = parseInt(startPage) || 1;
    const end = start + size - 1;
    setEndPage(String(end));
    onRangeChange(start, end);
  };

  const handleStartFromBeginning = () => {
    setStartPage('1');
    setEndPage(String(rangeSize));
    onRangeChange(1, rangeSize);
  };

  const handleStartChange = (e) => {
    const value = e.target.value;
    setStartPage(value);
    if (value && endPage) {
      onRangeChange(parseInt(value), parseInt(endPage));
    }
  };

  const handleEndChange = (e) => {
    const value = e.target.value;
    setEndPage(value);
    if (startPage && value) {
      onRangeChange(parseInt(startPage), parseInt(value));
      const newSize = parseInt(value) - parseInt(startPage) + 1;
      if (newSize > 0) setRangeSize(newSize);
    }
  };

  const handleSubmit = () => {
    if (startPage && endPage && parseInt(startPage) <= parseInt(endPage)) {
      onSubmit();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <BookOpen className="w-5 h-5 text-amber-400" />
        <h3 className="text-lg font-semibold text-slate-200">Page Range</h3>
      </div>

      {/* Previous Range Info */}
      {hasPreviousSummary && lastPageRange && (
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-3">
          <div className="flex items-center gap-2 text-sm">
            <div className="text-blue-400 font-medium">Last analyzed: {lastPageRange}</div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleStartFromBeginning}
          className="px-4 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-slate-300 font-medium transition-all duration-200 flex items-center justify-center gap-2"
        >
          <BookOpen className="w-4 h-4" />
          Start from Page 1
        </button>
        
        {hasPreviousSummary && lastPageRange && (
          <button
            onClick={handleSequentialRange}
            className="px-4 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 hover:from-blue-500/30 hover:to-purple-500/30 border border-blue-500/30 rounded-xl text-blue-300 font-medium transition-all duration-200 flex items-center justify-center gap-2"
          >
            <ArrowRight className="w-4 h-4" />
            Continue Sequential
          </button>
        )}
      </div>

      {/* Range Size Presets */}
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-2">
          Range Size
        </label>
        <div className="grid grid-cols-4 gap-2">
          {[10, 20, 30, 40].map((size) => (
            <button
              key={size}
              onClick={() => handleRangePreset(size)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                rangeSize === size
                  ? 'bg-amber-400 text-slate-900'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Range Input */}
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-2">
          Custom Range
        </label>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <input
              type="number"
              min="1"
              value={startPage}
              onChange={handleStartChange}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-200 text-center text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
              placeholder="1"
            />
            <div className="text-xs text-slate-500 text-center mt-1">Start</div>
          </div>
          
          <div className="flex flex-col items-center">
            <ArrowRight className="w-5 h-5 text-slate-600" />
            <div className="text-xs text-slate-500 mt-1">
              {endPage && startPage ? parseInt(endPage) - parseInt(startPage) + 1 : 0} pages
            </div>
          </div>
          
          <div className="flex-1">
            <input
              type="number"
              min="1"
              value={endPage}
              onChange={handleEndChange}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-200 text-center text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
              placeholder="20"
            />
            <div className="text-xs text-slate-500 text-center mt-1">End</div>
          </div>
        </div>
      </div>

      {/* Include Context Toggle */}
      {hasPreviousSummary && (
        <div className={`border rounded-xl p-4 transition-all duration-300 ${
          includeContext 
            ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/30' 
            : 'bg-slate-800/30 border-slate-700'
        }`}>
          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative flex items-center justify-center mt-0.5">
              <input
                type="checkbox"
                checked={includeContext}
                onChange={(e) => onContextToggle(e.target.checked)}
                className="w-5 h-5 rounded border-slate-600 bg-slate-700 text-blue-500 focus:ring-2 focus:ring-blue-400 focus:ring-offset-0 cursor-pointer transition-all"
              />
              {includeContext && (
                <Sparkles className="w-3 h-3 text-blue-400 absolute pointer-events-none animate-pulse" />
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Link className={`w-4 h-4 transition-colors ${includeContext ? 'text-blue-400' : 'text-slate-400'}`} />
                <span className={`font-medium transition-colors ${includeContext ? 'text-blue-300' : 'text-slate-300'}`}>
                  Cumulative Summary
                </span>
              </div>
              <p className={`text-xs mt-1 transition-colors ${includeContext ? 'text-blue-400/80' : 'text-slate-500'}`}>
                {includeContext 
                  ? '✓ Creates CUMULATIVE summary including ALL content from start through current pages'
                  : 'Generate summary for ONLY the selected page range'
                }
              </p>
            </div>
          </label>
        </div>
      )}

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={isLoading || !startPage || !endPage || parseInt(startPage) > parseInt(endPage)}
        className={`w-full px-6 py-4 font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
          includeContext && hasPreviousSummary
            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-xl hover:shadow-blue-500/30'
            : 'bg-gradient-to-r from-amber-400 to-amber-600 text-slate-900 hover:shadow-xl hover:shadow-amber-400/30'
        }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
            Analyzing Pages {startPage}-{endPage}...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            {includeContext && hasPreviousSummary && <Link className="w-5 h-5" />}
            <span>
              Generate Summary
              {includeContext && hasPreviousSummary && ' (cumulative)'}
            </span>
          </span>
        )}
      </button>
    </div>
  );
}

