import React from 'react';
import { AlertTriangle, Info, ShieldCheck, AlertOctagon, Activity, Stethoscope, FileText } from 'lucide-react';
import { AnalysisResult, SeverityLevel, Interaction } from '../types';

interface InteractionResultProps {
  result: AnalysisResult;
}

const SeverityBadge: React.FC<{ level: SeverityLevel }> = ({ level }) => {
  switch (level) {
    case SeverityLevel.HIGH:
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-red-100 text-red-700 border border-red-200 shadow-sm">
          <AlertOctagon className="w-4 h-4 ml-1.5" />
          خطير جداً
        </span>
      );
    case SeverityLevel.MODERATE:
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-orange-100 text-orange-800 border border-orange-200 shadow-sm">
          <AlertTriangle className="w-4 h-4 ml-1.5" />
          متوسط الخطورة
        </span>
      );
    case SeverityLevel.LOW:
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-yellow-100 text-yellow-800 border border-yellow-200 shadow-sm">
          <Info className="w-4 h-4 ml-1.5" />
          منخفض الخطورة
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-slate-100 text-slate-800 border border-slate-200 shadow-sm">
          غير محدد
        </span>
      );
  }
};

const InteractionCard: React.FC<{ interaction: Interaction }> = ({ interaction }) => {
  const borderColor = 
    interaction.severity === SeverityLevel.HIGH ? 'border-r-red-500' :
    interaction.severity === SeverityLevel.MODERATE ? 'border-r-orange-500' :
    'border-r-yellow-400';

  return (
    <div className={`bg-white rounded-xl border border-slate-100 border-r-[6px] shadow-sm hover:shadow-md transition-shadow p-6 mb-6 ${borderColor}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
        <div className="flex items-center flex-wrap gap-2">
          <span className="font-bold text-lg text-slate-800 bg-slate-50 px-3 py-1 rounded-lg border border-slate-200">{interaction.drug1}</span>
          <span className="text-slate-400 font-bold text-xl px-1">+</span>
          <span className="font-bold text-lg text-slate-800 bg-slate-50 px-3 py-1 rounded-lg border border-slate-200">{interaction.drug2}</span>
        </div>
        <SeverityBadge level={interaction.severity} />
      </div>
      
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <div className="flex items-start gap-2 mb-2">
            <Activity className="w-5 h-5 text-blue-600 mt-0.5" />
            <h4 className="font-bold text-slate-800">التأثير المتوقع:</h4>
          </div>
          <p className="text-slate-700 leading-relaxed pr-7">{interaction.description}</p>
        </div>
        
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
          <div className="flex items-start gap-2 mb-2">
            <FileText className="w-4 h-4 text-slate-500 mt-1" />
            <h4 className="font-bold text-sm text-slate-600">الآلية العلمية:</h4>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">{interaction.mechanism}</p>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="flex items-start gap-2 mb-2">
            <Stethoscope className="w-4 h-4 text-blue-600 mt-1" />
            <h4 className="font-bold text-sm text-blue-700">التوصية الطبية:</h4>
          </div>
          <p className="text-sm text-slate-800 leading-relaxed font-medium">
            {interaction.management}
          </p>
        </div>
      </div>
    </div>
  );
};

export const InteractionResult: React.FC<InteractionResultProps> = ({ result }) => {
  const hasInteractions = result.interactions.length > 0;

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Summary Section */}
      <div className={`rounded-xl p-6 border-2 ${hasInteractions ? 'bg-white border-red-100 shadow-sm' : 'bg-green-50 border-green-200'}`}>
        <div className="flex flex-col sm:flex-row items-start gap-5">
          <div className={`p-4 rounded-full shrink-0 ${hasInteractions ? 'bg-red-50 text-red-600' : 'bg-green-100 text-green-600'}`}>
            {hasInteractions ? <AlertTriangle className="h-8 w-8" /> : <ShieldCheck className="h-8 w-8" />}
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">ملخص التقرير</h2>
            <p className="text-slate-700 text-lg leading-loose">{result.summary}</p>
          </div>
        </div>
      </div>

      {/* Interactions List */}
      {hasInteractions && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-8 w-1 bg-blue-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-slate-900">
              التداخلات المكتشفة ({result.interactions.length})
            </h2>
          </div>
          <div>
            {result.interactions.map((interaction, idx) => (
              <InteractionCard key={idx} interaction={interaction} />
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-sm text-slate-500 text-center max-w-2xl mx-auto">
        <p className="font-bold mb-1 text-slate-700">⚠️ تنويه هام:</p>
        <p>{result.disclaimer}</p>
      </div>
    </div>
  );
};