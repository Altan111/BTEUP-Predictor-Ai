import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, GraduationCap, Sparkles, Loader2, AlertCircle, FileText, ChevronRight, BrainCircuit } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { generatePrediction } from './services/geminiService';
import { cn } from './lib/utils';

export default function App() {
  const [branch, setBranch] = useState('');
  const [semester, setSemester] = useState('');
  const [subject, setSubject] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!branch || !semester || !subject) {
      setError("Please fill in all fields.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const result = await generatePrediction(branch, semester, subject);
      setPrediction(result);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <BrainCircuit className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight text-slate-900">BTEUP Predictor AI</h1>
              <p className="text-xs text-slate-500 font-medium">Data-Driven Exam Intelligence</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="mb-6">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  Generate Prediction
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Enter your subject details to get AI-analyzed high-probability questions and topics.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="branch" className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-slate-400" />
                    Branch
                  </label>
                  <input
                    id="branch"
                    type="text"
                    placeholder="e.g., Computer Science, Civil..."
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="semester" className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    Semester
                  </label>
                  <select
                    id="semester"
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors appearance-none"
                  >
                    <option value="" disabled>Select Semester</option>
                    {[1, 2, 3, 4, 5, 6].map((sem) => (
                      <option key={sem} value={`${sem}th Semester`}>{sem}th Semester</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-slate-400" />
                    Subject Name
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="e.g., Data Structures, Applied Math..."
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                  />
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600 flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <p>{error}</p>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing Patterns...
                    </>
                  ) : (
                    <>
                      Generate Analysis
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
            
            {/* Info Card */}
            <div className="bg-indigo-50 rounded-2xl border border-indigo-100 p-5">
              <h3 className="text-sm font-semibold text-indigo-900 mb-2">How it works</h3>
              <ul className="text-xs text-indigo-800 space-y-2">
                <li className="flex gap-2"><span className="text-indigo-400">•</span> Analyzes 10-15 years of BTEUP past papers.</li>
                <li className="flex gap-2"><span className="text-indigo-400">•</span> Identifies repetition patterns and high-weight units.</li>
                <li className="flex gap-2"><span className="text-indigo-400">•</span> Generates Top 30, 15, and 10 MUST-DO questions.</li>
                <li className="flex gap-2"><span className="text-indigo-400">•</span> Suggests smart attempt strategies for maximum marks.</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 lg:p-12 flex flex-col items-center justify-center min-h-[500px] text-center"
                >
                  <div className="relative w-20 h-20 mb-6">
                    <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                    <BrainCircuit className="absolute inset-0 m-auto w-8 h-8 text-indigo-600 animate-pulse" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Processing BTEUP Data</h3>
                  <p className="text-slate-500 max-w-md mx-auto">
                    Our AI is analyzing syllabus structures, past paper trends, and question frequencies for {subject || 'your subject'}...
                  </p>
                </motion.div>
              ) : prediction ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
                >
                  <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
                    <div>
                      <h2 className="text-white font-semibold flex items-center gap-2">
                        <FileText className="w-5 h-5 text-indigo-400" />
                        Prediction Report
                      </h2>
                      <p className="text-slate-400 text-xs mt-1">
                        {branch} • {semester} • {subject}
                      </p>
                    </div>
                    <div className="bg-indigo-500/20 text-indigo-300 text-xs font-medium px-2.5 py-1 rounded-full border border-indigo-500/30">
                      AI Generated
                    </div>
                  </div>
                  
                  <div className="p-6 lg:p-8 prose prose-slate max-w-none prose-headings:font-semibold prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-h2:text-indigo-900 prose-h3:text-slate-800 prose-a:text-indigo-600 prose-li:marker:text-indigo-400 prose-strong:text-slate-900">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {prediction}
                    </ReactMarkdown>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-2xl shadow-sm border border-slate-200 border-dashed p-8 lg:p-12 flex flex-col items-center justify-center min-h-[500px] text-center"
                >
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                    <Sparkles className="w-8 h-8 text-slate-300" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 mb-2">Ready to Predict</h3>
                  <p className="text-slate-500 max-w-sm mx-auto text-sm">
                    Fill out the form on the left to generate a comprehensive, data-driven exam prediction report.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </main>
    </div>
  );
}
