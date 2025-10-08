import { History, ChevronRight, Trash2 } from 'lucide-react';

export default function SummaryHistory({ history, onSelectSummary, onClearHistory }) {
  if (history.length === 0) return null;

  return (
    <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <History className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-semibold text-slate-200">Summary History</h3>
          <span className="px-2 py-1 bg-amber-400/20 text-amber-400 text-xs font-semibold rounded-full">
            {history.length}
          </span>
        </div>
        <button
          onClick={onClearHistory}
          className="flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Clear All
        </button>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
        {history.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelectSummary(item)}
            className="w-full text-left p-4 bg-slate-900/50 hover:bg-slate-900 rounded-xl border border-slate-700 hover:border-amber-400/50 transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-200 font-medium">{item.page_range}</span>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-400 transition-colors" />
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span>Score: {item.confidence_score}%</span>
              <span>•</span>
              <span className="truncate flex-1">{item.summary.substring(0, 50)}...</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

