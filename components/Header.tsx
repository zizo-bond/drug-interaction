import React from 'react';
import { Activity } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-blue-600">
          <Activity className="h-8 w-8" />
          <h1 className="text-2xl font-bold text-slate-800">دليل التداخلات الدوائية</h1>
        </div>
        <div className="hidden sm:block text-sm text-slate-500">
          معلومات طبية موثوقة ومدعومة بالذكاء الاصطناعي
        </div>
      </div>
    </header>
  );
};