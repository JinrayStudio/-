
import { Region, BuildingUsage, RenewableType, RenewableStandard } from './types';

// Unified Mandatory Ratios
// Public: Year -> Ratio
// Private (Res/Non-Res): Category -> Scale -> Year -> Ratio
export const MANDATORY_RATIOS_ALL: any = {
  '공공': {
    '2024': 34.0, '2025': 34.0, '2026': 36.0, '2027': 36.0, '2028': 38.0, '2029': 38.0, '2030': 40.0
  },
  '주거': {
    '가': {'2024': 10.5, '2025': 11.0, '2026': 11.5},
    '나': {'2024': 10.0, '2025': 10.5, '2026': 11.0},
    '다': {'2024': 9.5, '2025': 10.0, '2026': 10.5}
  },
  '비주거': {
    '가': {'2024': 14.5, '2025': 15.0, '2026': 15.5},
    '나': {'2024': 13.5, '2025': 14.0, '2026': 14.5},
    '다': {'2024': 12.5, '2025': 13.0, '2026': 13.5}
  }
};

export const REGION_COEFFICIENTS: Record<Region, number> = {
  '서울': 1.00,
  '인천': 0.97,
  '경기': 0.99,
  '강원 영서(춘천)': 1.00,
  '강원 영동(강릉)': 0.97,
  '대전': 1.00,
  '충북': 1.00,
  '전북': 1.04,
  '충남, 세종': 0.99,
  '광주': 1.01,
  '대구': 1.04,
  '부산': 0.93,
  '경남': 1.00,
  '울산': 0.93,
  '경북': 0.98,
  '전남': 0.99,
  '제주': 0.97
};

export const USAGE_PER_SQM: Record<BuildingUsage, number> = {
  '업무시설': 371.66,
  '주거시설': 150.0,
  '교육연구시설': 231.33,
  '판매시설': 408.45,
  '기타': 200.0
};

export const RENEWABLE_STANDARDS: Record<RenewableType, RenewableStandard> = {
  '태양광(고정식)': { 단위생산량: 1358.0, 보정계수: 0.95 },
  '건물일체형태양광(BIPV)': { 단위생산량: 1358.0, 보정계수: 3.5 }, // 정책적 인센티브(가중치) 반영
  '복합(PV+BIPV)': { 단위생산량: 1358.0, 보정계수: 2.5 },
  '지열': { 단위생산량: 864.0, 보정계수: 1.26 },
  '태양열': { 단위생산량: 596.0, 보정계수: 1.78 }
};

export const REGION_LIST: Region[] = Object.keys(REGION_COEFFICIENTS) as Region[];
export const USAGE_LIST: BuildingUsage[] = Object.keys(USAGE_PER_SQM) as BuildingUsage[];
export const RENEWABLE_TYPE_LIST: RenewableType[] = Object.keys(RENEWABLE_STANDARDS) as RenewableType[];
export const YEAR_LIST: number[] = [2024, 2025, 2026, 2027, 2028, 2029, 2030];
