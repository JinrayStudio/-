import React, { useState } from 'react';
import { Leaf, Info } from 'lucide-react';
import { InputForm } from './components/InputForm';
import { ResultDashboard } from './components/ResultDashboard';
import { calculateEnergyRatio } from './services/calculator';
import { CalculationInput, CalculationResult } from './types';

const App: React.FC = () => {
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [inputData, setInputData] = useState<CalculationInput | null>(null);

  const handleCalculate = (data: CalculationInput) => {
    const calculated = calculateEnergyRatio(data);
    setInputData(data);
    setResult(calculated);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-teal-600 p-2 rounded-lg">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-none">EcoCalc Korea</h1>
              <p className="text-xs text-slate-500">신재생에너지 공급의무 비율 산출 시스템</p>
            </div>
          </div>
          <div className="hidden sm:block text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
            v1.0.0 | 2024 정책 기준 적용
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input */}
          <div className="lg:col-span-4 xl:col-span-3 space-y-6">
            <InputForm onCalculate={handleCalculate} />
            
            <div className="bg-blue-50 p-4 rounded-xl text-blue-800 text-xs leading-relaxed flex gap-2">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <p>
                본 시스템은 2024년 기준 정부 예시 데이터를 기반으로 작동합니다. 실제 인허가 과정에서는 
                최신 고시(에너지관리공단 등)를 반드시 확인하시기 바랍니다.
              </p>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-8 xl:col-span-9">
            {result && inputData ? (
              <ResultDashboard input={inputData} result={result} />
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white rounded-xl shadow-sm border border-slate-200 text-slate-400 space-y-4">
                <div className="p-4 bg-slate-50 rounded-full">
                  <Leaf className="w-12 h-12 text-slate-300" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-medium text-slate-600">데이터를 입력해주세요</p>
                  <p className="text-sm mt-1">좌측 패널에 건축물 정보를 입력하고 산출 버튼을 눌러주세요.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© 2024 EcoCalc Korea. All rights reserved.</p>
          <p className="mt-2 text-xs">
            Powered by Google Gemini API | Designed for Public Policy Compliance
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;