
import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { CheckCircle2, XCircle, AlertTriangle, Zap, BrainCircuit } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { CalculationInput, CalculationResult } from '../types';
import { getExpertAdvice } from '../services/geminiService';

interface ResultDashboardProps {
  input: CalculationInput;
  result: CalculationResult;
}

export const ResultDashboard: React.FC<ResultDashboardProps> = ({ input, result }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  const chartData = [
    {
      name: '비율 비교',
      '의무 비율': result.mandatoryRatio,
      '산출 비율': parseFloat(result.calculatedRatio.toFixed(2)),
    }
  ];

  const handleGetAdvice = async () => {
    setLoadingAdvice(true);
    const response = await getExpertAdvice(input, result);
    setAdvice(response);
    setLoadingAdvice(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Main Status Card */}
      <div className={`p-6 rounded-xl shadow-md border-l-8 ${result.isAchieved ? 'bg-white border-green-500' : 'bg-white border-red-500'}`}>
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              {result.isAchieved ? (
                <>
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                  기준 달성 (PASS)
                </>
              ) : (
                <>
                  <XCircle className="w-8 h-8 text-red-500" />
                  기준 미달 (FAIL)
                </>
              )}
            </h2>
            <p className="text-slate-500 mt-1">
              {input.targetYear}년도 <strong>{result.targetCategoryAndScale}</strong> 기준 의무 비율: <strong>{result.mandatoryRatio}%</strong>
            </p>
          </div>
          <div className="text-right">
            <span className="block text-sm text-slate-500">최종 산출 비율</span>
            <span className={`text-4xl font-black ${result.isAchieved ? 'text-green-600' : 'text-red-600'}`}>
              {result.calculatedRatio.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Statistics */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
          <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            에너지 상세 산출 내역
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-600 text-sm">예상 에너지 사용량 (A)</span>
              <span className="font-mono font-bold text-slate-800">{result.expectedEnergyA.toLocaleString()} kWh/yr</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <span className="text-slate-600 text-sm">신재생 생산량 (B)</span>
              <span className="font-mono font-bold text-slate-800">{result.totalProductionB.toLocaleString()} kWh/yr</span>
            </div>
            <div className="border-t border-slate-200 pt-3 mt-2">
              <p className="text-xs text-slate-400 mb-2">설비별 생산량 기여도</p>
              {result.installationsDetails.map((detail, idx) => (
                <div key={idx} className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">• {detail.type}</span>
                  <span className="text-slate-800">{detail.production.toLocaleString()} kWh</span>
                </div>
              ))}
              {result.installationsDetails.length === 0 && <span className="text-xs text-slate-400">- 설비 없음</span>}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
          <h3 className="text-lg font-bold text-slate-700 mb-4">비율 달성 현황</h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, Math.max(result.mandatoryRatio + 5, result.calculatedRatio + 5)]} />
                <YAxis type="category" dataKey="name" hide />
                <Tooltip />
                <Legend />
                <Bar dataKey="의무 비율" fill="#94a3b8" barSize={20} radius={[0, 4, 4, 0]} />
                <Bar dataKey="산출 비율" fill={result.isAchieved ? "#10b981" : "#ef4444"} barSize={20} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {!result.isAchieved && (
            <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p>
                목표 달성을 위해 <strong>{((result.mandatoryRatio - result.calculatedRatio) / 100 * result.expectedEnergyA).toLocaleString()} kWh</strong>의 
                추가 생산량이 필요합니다.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* AI Expert Section */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl shadow-lg p-6 text-white">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold flex items-center gap-2 text-teal-300">
            <BrainCircuit className="w-6 h-6" />
            AI 전문가 검토
          </h3>
          {!advice && !loadingAdvice && (
            <button 
              onClick={handleGetAdvice}
              className="bg-teal-600 hover:bg-teal-500 text-white text-sm px-4 py-2 rounded-lg transition-colors"
            >
              전문가 의견 요청하기
            </button>
          )}
        </div>

        {loadingAdvice && (
          <div className="flex flex-col items-center justify-center py-8 space-y-3">
            <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-400 text-sm">민수 부문 정책 및 데이터를 분석 중입니다...</p>
          </div>
        )}

        {advice && (
          <div className="prose prose-invert max-w-none prose-sm bg-slate-800/50 p-4 rounded-lg border border-slate-700">
            <ReactMarkdown>{advice}</ReactMarkdown>
          </div>
        )}
        
        {!advice && !loadingAdvice && (
          <p className="text-slate-400 text-sm">
            버튼을 클릭하면 현재 산출 결과를 민수 부문 기준에 맞춰 분석하고 최적의 설비 증설 방안을 제안해 드립니다.
          </p>
        )}
      </div>
    </div>
  );
};
