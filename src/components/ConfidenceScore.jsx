import { TrendingUp, AlertCircle } from 'lucide-react';

export default function ConfidenceScore({ score, metrics, lowScoreReasons }) {
  const getScoreColor = (score) => {
    if (score >= 80) return 'from-green-400 to-green-600';
    if (score >= 60) return 'from-amber-400 to-amber-600';
    return 'from-red-400 to-red-600';
  };

  const getScoreText = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Fair';
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-semibold text-slate-200">Confidence Score</h3>
        </div>
        <div className="text-right">
          <div className={`text-3xl font-bold bg-gradient-to-r ${getScoreColor(score)} bg-clip-text text-transparent`}>
            {score}%
          </div>
          <div className="text-sm text-slate-400">{getScoreText(score)}</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative w-full h-3 bg-slate-700 rounded-full overflow-hidden mb-6">
        <div
          className={`absolute top-0 left-0 h-full bg-gradient-to-r ${getScoreColor(score)} transition-all duration-1000 ease-out`}
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Metrics */}
      {metrics && (
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(metrics).map(([key, value]) => {
            // Ensure value is numeric
            const numericValue = typeof value === 'number' ? value : parseInt(value) || 0;
            const metricColor = numericValue >= 80 ? 'text-green-400' : numericValue >= 60 ? 'text-amber-400' : 'text-red-400';
            
            return (
              <div key={key} className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-xs text-slate-400 mb-1">
                  {key}
                </div>
                <div className={`text-2xl font-bold ${metricColor}`}>
                  {numericValue}
                  <span className="text-sm text-slate-500">%</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Low Score Reasons */}
      {lowScoreReasons && score < 80 && (
        <div className="mt-4 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-base font-bold text-amber-400 mb-3 flex items-center gap-2">
                Detailed Analysis: Why is this score below 80%?
              </h4>
              <div className="text-sm text-amber-200/95 space-y-2.5">
                {lowScoreReasons.split('\n').filter(line => line.trim()).map((reason, idx) => {
                  // Remove markdown formatting (**, *, etc.)
                  const cleanReason = reason
                    .replace(/\*\*/g, '')
                    .replace(/^\* /g, '')
                    .replace(/^- /g, '')
                    .replace(/^\d+\.\s*/g, '')  // Remove numbered lists
                    .trim();
                  
                  if (!cleanReason) return null;
                  
                  // Check if this is a category header (ends with :)
                  const isHeader = cleanReason.endsWith(':') || (cleanReason.length < 50 && !cleanReason.includes('score'));
                  
                  return (
                    <div key={idx} className={isHeader ? "mt-3 first:mt-0" : ""}>
                      {isHeader ? (
                        <div className="font-semibold text-amber-300 text-sm mb-1">
                          {cleanReason}
                        </div>
                      ) : (
                        <div className="flex items-start gap-2.5 ml-1">
                          <span className="text-amber-400 mt-1 flex-shrink-0">•</span>
                          <span className="leading-relaxed">{cleanReason}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              
              {/* Helpful tip */}
              <div className="mt-4 pt-4 border-t border-amber-500/20">
                <div className="flex items-start gap-2 text-xs text-amber-300/80 italic">
                  <span className="text-amber-400">💡</span>
                  <span>
                    Tip: Try analyzing a larger page range (e.g., 30-40 pages) or sequential sections with cumulative mode for better results.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

