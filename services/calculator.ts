
import { CalculationInput, CalculationResult } from '../types';
import { MANDATORY_RATIOS_ALL, REGION_COEFFICIENTS, USAGE_PER_SQM, RENEWABLE_STANDARDS } from '../constants';

export const calculateEnergyRatio = (input: CalculationInput): CalculationResult => {
  const { targetYear, buildingArea, buildingUse, buildingCategory, buildingScale, region, installations } = input;
  const yearKey = String(targetYear);

  // 1. 예상 에너지사용량 (A) 산정
  // Default to 200.0 if usage not found, though USAGE_PER_SQM is strongly typed
  const usagePerSqm = USAGE_PER_SQM[buildingUse] || 200.0;
  const regionCoeff = REGION_COEFFICIENTS[region] || 1.0;
  const expectedEnergyA = buildingArea * usagePerSqm * regionCoeff;

  // 2. 신재생에너지 생산량 (B) 산정
  let totalProductionB = 0.0;
  const installationsDetails = installations.map(install => {
    const standards = RENEWABLE_STANDARDS[install.type] || { 단위생산량: 0, 보정계수: 0 };
    const production = install.scale * standards.단위생산량 * standards.보정계수;
    totalProductionB += production;
    return {
      type: install.type,
      production
    };
  });

  // 3. 의무 비율 (Mandatory Ratio) 조회
  let mandatoryRatio = 0.0;
  let scaleLabel = "";

  if (buildingCategory === '공공') {
    mandatoryRatio = MANDATORY_RATIOS_ALL['공공']?.[yearKey] || 0.0;
    scaleLabel = "공공";
  } else if (buildingCategory === '주거' || buildingCategory === '비주거') {
    const categoryData = MANDATORY_RATIOS_ALL[buildingCategory];
    const scaleData = categoryData?.[buildingScale];
    mandatoryRatio = scaleData?.[yearKey] || 0.0;
    scaleLabel = `${buildingCategory}(${buildingScale})`;
  } else {
    scaleLabel = "알 수 없는 분류";
  }

  // 4. 최종 공급 비율 및 달성 여부 비교
  const calculatedRatio = expectedEnergyA > 0 ? (totalProductionB / expectedEnergyA) * 100 : 0.0;
  const isAchieved = calculatedRatio >= mandatoryRatio;

  return {
    targetYear,
    mandatoryRatio,
    calculatedRatio,
    expectedEnergyA,
    totalProductionB,
    isAchieved,
    targetCategoryAndScale: scaleLabel,
    installationsDetails
  };
};
