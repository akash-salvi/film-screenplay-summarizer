import { useState } from 'react';
import { FileText, Users, Sparkles, Palette, Link, ChevronDown, ChevronUp } from 'lucide-react';
import ConfidenceScore from './ConfidenceScore';

export default function SummaryDisplay({ summary }) {
  const [showDetails, setShowDetails] = useState(false);

  if (!summary) return null;

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Compact Header */}
      <div className="bg-gradient-to-r from-amber-400/10 to-amber-600/10 border border-amber-400/30 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <h2 className="text-lg font-bold text-slate-200">
              {summary.page_range}
            </h2>
            <span className="text-xs text-slate-400">({summary.total_pages} total pages)</span>
          </div>
          <div className="flex items-center gap-2">
            {summary.had_context && (
              <div className="flex items-center gap-1.5 px-2 py-1 bg-blue-500/10 border border-blue-500/30 rounded text-xs font-semibold text-blue-400">
                <Link className="w-3 h-3" />
                Cumulative
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Summary - Always Visible */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <h3 className="text-sm font-semibold text-slate-200">Synopsis</h3>
        </div>
        <p className="text-slate-300 leading-relaxed text-sm">{summary.summary}</p>
      </div>

      {/* Compact Grid - Characters, Tone, Events */}
      <div className="grid md:grid-cols-3 gap-3">
        {/* Characters */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-blue-400" />
            <h3 className="text-xs font-semibold text-slate-200">Characters</h3>
          </div>
          <p className="text-slate-300 text-sm line-clamp-3">{summary.main_characters}</p>
        </div>

        {/* Tone */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <div className="flex items-center gap-2 mb-2">
            <Palette className="w-4 h-4 text-purple-400" />
            <h3 className="text-xs font-semibold text-slate-200">Tone</h3>
          </div>
          <p className="text-slate-300 text-sm line-clamp-3">{summary.tone}</p>
        </div>

        {/* Key Events */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-green-400" />
            <h3 className="text-xs font-semibold text-slate-200">Key Events</h3>
          </div>
          <p className="text-slate-300 text-sm line-clamp-3">{summary.key_events}</p>
        </div>
      </div>

      {/* Confidence Score - Compact */}
      <ConfidenceScore 
        score={summary.confidence_score} 
        metrics={summary.confidence_metrics}
        lowScoreReasons={summary.low_score_reasons}
      />

      {/* Expandable Details */}
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="w-full px-4 py-2.5 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-xl text-slate-300 text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2"
      >
        {showDetails ? (
          <>
            <ChevronUp className="w-4 h-4" />
            Hide Full Details
          </>
        ) : (
          <>
            <ChevronDown className="w-4 h-4" />
            Show Full Details
          </>
        )}
      </button>

      {/* Expanded Details */}
      {showDetails && (
        <div className="space-y-3 animate-fadeIn">
          <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-blue-400" />
              <h3 className="text-sm font-semibold text-slate-200">Main Characters (Full)</h3>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">{summary.main_characters}</p>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-green-400" />
              <h3 className="text-sm font-semibold text-slate-200">Key Events (Full)</h3>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">{summary.key_events}</p>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
            <div className="flex items-center gap-2 mb-3">
              <Palette className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-semibold text-slate-200">Tone & Mood (Full)</h3>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">{summary.tone}</p>
          </div>
        </div>
      )}
    </div>
  );
}
