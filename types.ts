
export type Region = 
  | '서울' | '인천' | '경기' | '강원 영서(춘천)' | '강원 영동(강릉)' 
  | '대전' | '충북' | '전북' | '충남, 세종' | '광주' 
  | '대구' | '부산' | '경남' | '울산' | '경북' | '전남' | '제주';

export type BuildingUsage = 
  | '업무시설' | '주거시설' | '교육연구시설' | '판매시설' | '기타';

export type BuildingCategory = '공공' | '주거' | '비주거';
export type BuildingScale = '가' | '나' | '다';

export type RenewableType = '태양광(고정식)' | '건물일체형태양광(BIPV)' | '복합(PV+BIPV)' | '지열' | '태양열';

export interface RenewableInstallation {
  id: string;
  type: RenewableType;
  scale: number;
}

export interface CalculationInput {
  targetYear: number;
  buildingArea: number;
  buildingUse: BuildingUsage; // Detailed usage for unit calculation
  buildingCategory: BuildingCategory; // Main category ('공공', '주거', '비주거')
  buildingScale: BuildingScale; // Scale code (ignored if Public)
  region: Region;
  installations: RenewableInstallation[];
}

export interface CalculationResult {
  targetYear: number;
  mandatoryRatio: number;
  calculatedRatio: number;
  expectedEnergyA: number;
  totalProductionB: number;
  isAchieved: boolean;
  targetCategoryAndScale: string;
  installationsDetails: {
    type: string;
    production: number;
  }[];
}

export interface RenewableStandard {
  단위생산량: number;
  보정계수: number;
}