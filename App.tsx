import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { DrugInput } from './components/DrugInput';
import { DrugList } from './components/DrugList';
import { InteractionResult } from './components/InteractionResult';
import { analyzeDrugInteractions } from './services/geminiService';
import { Drug, AnalysisResult } from './types';
import { Loader2, SearchCheck, Trash2 } from 'lucide-react';

export default function App() {
  const [drugs, setDrugs] = useState<Drug[]>([]);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddDrug = useCallback((name: string) => {
    // Basic duplicate check (case-insensitive)
    if (drugs.some(d => d.name.toLowerCase() === name.toLowerCase())) {
      return;
    }
    const newDrug: Drug = {
      id: crypto.randomUUID(),
      name: name
    };
    setDrugs(prev => [...prev, newDrug]);
    // Clear previous analysis when list changes to avoid confusion
    setAnalysis(null);
    setError(null);
  }, [drugs]);

  const handleRemoveDrug = useCallback((id: string) => {
    setDrugs(prev => prev.filter(d => d.id !== id));
    setAnalysis(null);
  }, []);
  
  const handleClearAll = useCallback(() => {
    setDrugs([]);
    setAnalysis(null);
    setError(null);
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (drugs.length < 2) return;

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const drugNames = drugs.map(d => d.name);
      const result = await analyzeDrugInteractions(drugNames);
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message || "حدث خطأ غير متوقع أثناء التحليل. يرجى المحاولة مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }, [drugs]);

  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans">
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Input Section */}
        <section className="mb-10">
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">قائمة الأدوية</h2>
              {drugs.length > 0 && (
                <button 
                  onClick={handleClearAll}
                  className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1 px-3 py-1 rounded-full hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                  مسح القائمة
                </button>
              )}
            </div>
            
            <DrugInput onAddDrug={handleAddDrug} disabled={loading} />
            
            <DrugList drugs={drugs} onRemoveDrug={handleRemoveDrug} />
            
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-end items-center gap-4">
              {drugs.length === 1 && (
                 <span className="text-sm text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                   يجب إضافة دواء آخر للتحليل
                 </span>
              )}
              <button
                onClick={handleAnalyze}
                disabled={drugs.length < 2 || loading}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg text-white transition-all transform active:scale-95 shadow-md
                  ${drugs.length < 2 || loading 
                    ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none' 
                    : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'}`}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-6 w-6 animate-spin" />
                    جاري فحص التداخلات...
                  </>
                ) : (
                  <>
                    <SearchCheck className="h-6 w-6" />
                    تحليل التداخلات الآن
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-700 animate-fade-in">
            <div className="p-2 bg-red-100 rounded-full shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="mt-1 font-medium">{error}</p>
          </div>
        )}

        {/* Results Section */}
        {analysis && (
          <section className="scroll-mt-24" id="results">
            <InteractionResult result={analysis} />
          </section>
        )}
      </main>
    </div>
  );
}