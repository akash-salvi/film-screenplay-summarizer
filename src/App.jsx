import { useState, useEffect } from "react";
import axios from "axios";
import { Film, AlertCircle } from "lucide-react";
import FileUpload from "./components/FileUpload";
import PageRangeInput from "./components/PageRangeInput";
import SummaryDisplay from "./components/SummaryDisplay";
import SummaryHistory from "./components/SummaryHistory";
import LoadingSpinner from "./components/LoadingSpinner";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";
const STORAGE_KEY = "screenplay_summary_history";
const CURRENT_SUMMARY_KEY = "screenplay_current_summary";
const APP_STATE_KEY = "screenplay_app_state";

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [pageRange, setPageRange] = useState({ start: 1, end: 20 });
  const [isLoading, setIsLoading] = useState(false);
  const [currentSummary, setCurrentSummary] = useState(null);
  const [summaryHistory, setSummaryHistory] = useState([]);
  const [error, setError] = useState(null);
  const [includeContext, setIncludeContext] = useState(false);
  const [restoredFromStorage, setRestoredFromStorage] = useState(false);

  // Load all data from localStorage on mount
  useEffect(() => {
    try {
      let hasData = false;

      // Load history
      const storedHistory = localStorage.getItem(STORAGE_KEY);
      if (storedHistory) {
        const parsed = JSON.parse(storedHistory);
        setSummaryHistory(parsed);
        if (parsed.length > 0) hasData = true;
      }

      // Load current summary
      const storedSummary = localStorage.getItem(CURRENT_SUMMARY_KEY);
      if (storedSummary) {
        const parsed = JSON.parse(storedSummary);
        setCurrentSummary(parsed);
        hasData = true;
      }

      // Load app state (page range, context toggle, file metadata)
      const storedState = localStorage.getItem(APP_STATE_KEY);
      if (storedState) {
        const parsed = JSON.parse(storedState);
        if (parsed.pageRange) setPageRange(parsed.pageRange);
        if (typeof parsed.includeContext === "boolean")
          setIncludeContext(parsed.includeContext);
        // Note: We can't restore the actual File object, but we can show metadata
      }

      // Show notification if data was restored
      if (hasData) {
        setRestoredFromStorage(true);
        setTimeout(() => setRestoredFromStorage(false), 5000);
      }
    } catch (err) {
      console.error("[App] Error loading data from localStorage:", err);
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(summaryHistory));
    } catch (err) {
      console.error("[App] Error saving history to localStorage:", err);
    }
  }, [summaryHistory]);

  // Save current summary to localStorage whenever it changes
  useEffect(() => {
    try {
      if (currentSummary) {
        localStorage.setItem(
          CURRENT_SUMMARY_KEY,
          JSON.stringify(currentSummary)
        );
      } else {
        localStorage.removeItem(CURRENT_SUMMARY_KEY);
      }
    } catch (err) {
      console.error("[App] Error saving current summary to localStorage:", err);
    }
  }, [currentSummary]);

  // Save app state to localStorage
  useEffect(() => {
    try {
      const state = {
        pageRange,
        includeContext,
        fileName: selectedFile?.name || null,
      };
      localStorage.setItem(APP_STATE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error("Error saving app state to localStorage:", err);
    }
  }, [pageRange, includeContext, selectedFile]);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setError(null);
  };

  const handleRangeChange = (start, end) => {
    setPageRange({ start, end });
  };

  const handleSubmit = async () => {
    if (!selectedFile) {
      setError("Please select a PDF file first");
      return;
    }

    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("start_page", pageRange.start);
    formData.append("end_page", pageRange.end);

    // Include previous summary context if toggle is enabled and we have a current summary
    if (includeContext && currentSummary) {
      formData.append("previous_summary", currentSummary.summary);
      formData.append("previous_page_range", currentSummary.page_range);
    }

    try {
      const response = await axios.post(`${API_URL}/summarize`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const summaryData = response.data;
      setCurrentSummary(summaryData);

      // Add to history (keep last 10)
      setSummaryHistory((prev) => [summaryData, ...prev].slice(0, 10));
    } catch (err) {
      console.error("Error:", err);
      setError(
        err.response?.data?.error ||
          "Failed to generate summary. Please ensure the backend is running and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistoryItem = (item) => {
    setCurrentSummary(item);
    // Scroll to summary
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearHistory = () => {
    setSummaryHistory([]);
    setCurrentSummary(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(CURRENT_SUMMARY_KEY);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-amber-400/20 blur-lg rounded-full" />
                <div className="relative bg-gradient-to-br from-amber-400 to-amber-600 p-3 rounded-full">
                  <Film className="w-6 h-6 text-slate-900" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                  Film Screenplay Summarizer
                </h1>
                <p className="text-slate-400 text-sm mt-1">
                  AI-powered screenplay analysis with confidence scoring
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-12">
          {/* Restored from storage notification */}
          {restoredFromStorage && (
            <div className="mb-6 space-y-3">
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 animate-fadeIn">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  <div className="flex-1">
                    <p className="text-blue-300 text-sm font-medium">
                      ✓ Session restored - Your previous summaries and settings
                      have been loaded
                    </p>
                  </div>
                </div>
              </div>
              {!selectedFile && currentSummary && (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 animate-fadeIn">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-amber-300 text-sm font-medium mb-1">
                        PDF file needs to be re-uploaded
                      </p>
                      <p className="text-amber-300/80 text-xs">
                        To generate new summaries, please upload your PDF file
                        again. Your previous summaries are still available.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Upload & Input */}
            <div className="lg:col-span-1 space-y-6">
              <FileUpload
                onFileSelect={handleFileSelect}
                selectedFile={selectedFile}
              />

              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
                <PageRangeInput
                  onRangeChange={handleRangeChange}
                  onSubmit={handleSubmit}
                  isLoading={isLoading}
                  hasPreviousSummary={currentSummary !== null}
                  includeContext={includeContext}
                  onContextToggle={setIncludeContext}
                  lastPageRange={currentSummary?.page_range}
                />
              </div>

              {/* History */}
              {summaryHistory.length > 0 && (
                <SummaryHistory
                  history={summaryHistory}
                  onSelectSummary={handleSelectHistoryItem}
                  onClearHistory={handleClearHistory}
                />
              )}
            </div>

            {/* Right Column - Summary Display */}
            <div className="lg:col-span-2">
              {error && (
                <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-2xl p-6 animate-shake">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-red-400 font-semibold mb-1">Error</h3>
                      <p className="text-red-300 text-sm">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {isLoading ? (
                <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
                  <LoadingSpinner />
                </div>
              ) : currentSummary ? (
                <SummaryDisplay summary={currentSummary} />
              ) : (
                <div className="bg-slate-800/50 rounded-2xl p-12 border border-slate-700 text-center">
                  <div className="max-w-md mx-auto">
                    <div className="w-20 h-20 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Film className="w-10 h-10 text-slate-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-300 mb-3">
                      Ready to Analyze
                    </h3>
                    <p className="text-slate-400">
                      Upload a screenplay PDF and select a page range to
                      generate an AI-powered summary with confidence scoring.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800 mt-16">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <p className="text-center text-slate-500 text-sm">
              Powered by DSPy & Gemini • Built with React & Tailwind CSS
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
