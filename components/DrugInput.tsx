import React, { useState, useCallback } from 'react';
import { Plus, Pill } from 'lucide-react';

interface DrugInputProps {
  onAddDrug: (name: string) => void;
  disabled?: boolean;
}

export const DrugInput: React.FC<DrugInputProps> = ({ onAddDrug, disabled }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddDrug(inputValue.trim());
      setInputValue('');
    }
  }, [inputValue, onAddDrug]);

  return (
    <form onSubmit={handleSubmit} className="w-full relative z-10">
      <div className="relative group">
        {/* Icon container - start side in RTL is Right */}
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
          <Pill className="h-6 w-6 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
        </div>
        
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={disabled}
          dir="auto"
          placeholder="اكتب اسم الدواء (مثال: Aspirin, Panadol)..."
          className="block w-full py-4 pr-12 pl-24 bg-white border border-slate-300 rounded-xl 
                     text-slate-900 placeholder-slate-400 shadow-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                     disabled:bg-slate-50 disabled:text-slate-500
                     text-lg transition-all duration-200"
        />
        
        {/* Button container - end side in RTL is Left */}
        <div className="absolute inset-y-1.5 left-1.5">
          <button
            type="submit"
            disabled={!inputValue.trim() || disabled}
            className="h-full flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg 
                       text-base font-bold shadow-sm disabled:opacity-50 disabled:cursor-not-allowed 
                       transition-all active:scale-95"
          >
            <Plus className="h-5 w-5 ml-1" />
            إضافة
          </button>
        </div>
      </div>
    </form>
  );
};