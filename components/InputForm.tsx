
import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Calculator, AlertCircle } from 'lucide-react';
import { CalculationInput, RenewableInstallation, Region, BuildingUsage, RenewableType, BuildingCategory, BuildingScale } from '../types';
import { REGION_LIST, USAGE_LIST, RENEWABLE_TYPE_LIST, YEAR_LIST } from '../constants';

interface InputFormProps {
  onCalculate: (data: CalculationInput) => void;
}

export const InputForm: React.FC<InputFormProps> = ({ onCalculate }) => {
  const [targetYear, setTargetYear] = useState<number>(2024);
  const [buildingArea, setBuildingArea] = useState<string>('4500');
  const [buildingUse, setBuildingUse] = useState<BuildingUsage>('업무시설');
  const [buildingCategory, setBuildingCategory] = useState<BuildingCategory>('비주거');
  const [buildingScale, setBuildingScale] = useState<BuildingScale>('가');
  const [region, setRegion] = useState<Region>('부산');
  const [installations, setInstallations] = useState<RenewableInstallation[]>([
    { id: '1', type: '태양광(고정식)', scale: 800 }
  ]);

  // Auto-calculate on mount with default scenario
  useEffect(() => {
    onCalculate({
      targetYear: 2024,
      buildingArea: 4500,
      buildingUse: '업무시설',
      buildingCategory: '비주거',
      buildingScale: '가',
      region: '부산',
      installations: [{ id: '1', type: '태양광(고정식)', scale: 800 }]
    });
  }, []);

  const handleAddInstallation = () => {
    setInstallations([
      ...installations,
      { id: Date.now().toString(), type: '태양광(고정식)', scale: 0 }
    ]);
  };

  const handleRemoveInstallation = (id: string) => {
    setInstallations(installations.filter(inst => inst.id !== id));
  };

  const handleInstallationChange = (id: string, field: keyof RenewableInstallation, value: any) => {
    setInstallations(installations.map(inst => 
      inst.id === id ? { ...inst, [field]: value } : inst
    ));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate({
      targetYear,
      buildingArea: parseFloat(buildingArea) || 0,
      buildingUse,
      buildingCategory,
      buildingScale,
      region,
      installations: installations.filter(i => i.scale > 0)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
          <Calculator className="w-6 h-6 text-teal-600" />
          건축물 정보 입력
        </h2>
      </div>
      
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-6 text-xs text-amber-800 flex items-start gap-2">
        <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
        <p>가독성을 위해 AI Studio 테마를 '라이트 모드'로 설정해주세요.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Year */}
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">대상 연도</label>
          <select 
            value={targetYear}
            onChange={(e) => setTargetYear(parseInt(e.target.value))}
            className="w-full p-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm"
          >
            {YEAR_LIST.map(y => (
              <option key={y} value={y}>{y}년</option>
            ))}
          </select>
        </div>

        {/* Region */}
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">지역 구분</label>
          <select 
            value={region}
            onChange={(e) => setRegion(e.target.value as Region)}
            className="w-full p-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm shadow-sm"
          >
            {REGION_LIST.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        {/* Category & Scale */}
        <div className="grid grid-cols-2 gap-2">
           <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">대분류</label>
            <select 
              value={buildingCategory}
              onChange={(e) => setBuildingCategory(e.target.value as BuildingCategory)}
              className="w-full p-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm"
            >
              <option value="공공">공공</option>
              <option value="주거">주거 (민수)</option>
              <option value="비주거">비주거 (민수)</option>
            </select>
           </div>
           <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              규모 
              {buildingCategory === '공공' && <span className="text-slate-400 font-normal text-xs ml-1">(공공 해당없음)</span>}
            </label>
            <select 
              value={buildingScale}
              onChange={(e) => setBuildingScale(e.target.value as BuildingScale)}
              disabled={buildingCategory === '공공'}
              className={`w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm ${
                buildingCategory === '공공' ? 'bg-slate-100 text-slate-400' : 'bg-white'
              }`}
            >
              <option value="가">가</option>
              <option value="나">나</option>
              <option value="다">다</option>
            </select>
           </div>
        </div>

        {/* Detailed Usage */}
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">상세 용도 (단위 부하)</label>
          <select 
            value={buildingUse}
            onChange={(e) => setBuildingUse(e.target.value as BuildingUsage)}
            className="w-full p-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm"
          >
            {USAGE_LIST.map(u => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>

        {/* Area */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-600 mb-2">연면적 (m²)</label>
          <input 
            type="number" 
            value={buildingArea}
            onChange={(e) => setBuildingArea(e.target.value)}
            className="w-full p-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm"
            placeholder="예: 4500"
            min="0"
          />
        </div>
      </div>

      {/* Installations */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-600 mb-2 flex justify-between items-center">
          신재생에너지 설비 목록
          <button 
            type="button"
            onClick={handleAddInstallation}
            className="text-xs flex items-center gap-1 text-teal-600 hover:text-teal-700 font-semibold"
          >
            <Plus className="w-3 h-3" /> 설비 추가
          </button>
        </label>
        
        <div className="space-y-3">
          {installations.map((inst) => (
            <div key={inst.id} className="flex gap-3 items-center">
              <select 
                value={inst.type}
                onChange={(e) => handleInstallationChange(inst.id, 'type', e.target.value as RenewableType)}
                className="flex-1 p-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm"
              >
                {RENEWABLE_TYPE_LIST.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <input 
                type="number"
                value={inst.scale}
                onChange={(e) => handleInstallationChange(inst.id, 'scale', parseFloat(e.target.value) || 0)}
                className="w-32 p-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm"
                placeholder="규모"
                min="0"
              />
              <span className="text-slate-500 text-sm w-8">kW</span>
              <button 
                type="button" 
                onClick={() => handleRemoveInstallation(inst.id)}
                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          {installations.length === 0 && (
            <div className="text-center text-slate-400 text-sm py-4 border border-dashed rounded-lg bg-slate-50">
              설비가 없습니다. 추가해주세요.
            </div>
          )}
        </div>
      </div>

      <button 
        type="submit"
        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-xl shadow transition-all duration-200 flex justify-center items-center gap-2"
      >
        <Calculator className="w-5 h-5" />
        비율 산출하기
      </button>
    </form>
  );
};
