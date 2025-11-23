
import { GoogleGenAI } from "@google/genai";
import { CalculationInput, CalculationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getExpertAdvice = async (
  input: CalculationInput, 
  result: CalculationResult
): Promise<string> => {
  try {
    const prompt = `
      당신은 대한민국 정부 정책에 정통한 '신재생에너지 공급의무 비율 산출 전문가(공공/민수 통합)'입니다.
      아래의 건축물 데이터와 산출 결과를 분석하여 전문적인 검토 의견을 한국어로 작성해 주세요.

      [건축물 정보]
      - 대상 연도: ${input.targetYear}
      - 지역: ${input.region}
      - 대분류: ${input.buildingCategory} ${input.buildingCategory !== '공공' ? `(${input.buildingScale} 등급)` : ''}
      - 상세 용도: ${input.buildingUse}
      - 연면적: ${input.buildingArea} m²
      - 설치된 설비: ${input.installations.map(i => `${i.type} ${i.scale}kW`).join(', ')}

      [산출 결과]
      - 적용 기준(규모): ${result.targetCategoryAndScale}
      - 의무 비율: ${result.mandatoryRatio}%
      - 산출 비율: ${result.calculatedRatio.toFixed(2)}%
      - 결과: ${result.isAchieved ? '달성 (PASS)' : '미달성 (FAIL)'}
      - 예상 에너지 사용량: ${result.expectedEnergyA.toFixed(2)} kWh/년
      - 신재생 생산량: ${result.totalProductionB.toFixed(2)} kWh/년

      [요청 사항]
      1. 현재 결과에 대한 간략한 총평을 해주세요. (가장 먼저 큰 글씨로 합격 여부를 언급할 것)
      2. 만약 미달성(FAIL)이라면, 현재 지역 계수와 설비 효율을 고려할 때 어떤 신재생 에너지원을 얼마나 더 추가하는 것이 효율적인지 구체적으로 조언해주세요. (공공은 비율이 높고 민수는 상대적으로 낮음을 고려)
      3. 달성했다면, 유지 관리 측면에서의 조언을 한 줄 덧붙여주세요.
      4. 답변은 **마크다운 표**와 **굵은 글씨**를 사용하여 가독성을 높여주세요.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "전문가 분석을 불러올 수 없습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "현재 전문가 AI 서비스 연결이 원활하지 않습니다. 잠시 후 다시 시도해 주세요.";
  }
};
