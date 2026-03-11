import type { HighlightItem } from "@/components/PdfHighlightTypes";

// 개인정보 수집 및 이용 동의서 예시 (2페이지라고 가정)
export const privacyHighlights: HighlightItem[] = [
  {
    id: "privacyYes",
    label: "①",
    page: 2,
    // TL: x≈0.764, y=0.401 / BR: x≈0.828, y=0.422
    x: 0.764,
    y: 0.401,
    width: 0.828 - 0.764,
    height: 0.422 - 0.401,
    priority: "warning",
    title: "동의 여부 - 예",
    description:
      "개인정보 수집 및 이용 동의서에서는 반드시 ‘예’에 동그라미 하세요.",
    extraTips: ["예에 표시가 없으면 동의로 보기 어렵습니다."]
  },
  {
    id: "privacyName",
    label: "②",
    page: 2,
    // TL: x≈0.648, y=0.434 / BR: x≈0.783, y=0.450
    x: 0.648,
    y: 0.434,
    width: 0.783 - 0.648,
    height: 0.45 - 0.434,
    priority: "normal",
    title: "성명",
    description: "성명 칸에는 본인 이름을 적으세요.",
    extraTips: ["동의서에 적은 이름과 똑같이 적으세요."]
  },
  {
    id: "privacyFingerprint",
    label: "③",
    page: 2,
    // TL: x≈0.801, y=0.435 / BR: x≈0.863, y=0.458
    x: 0.801,
    y: 0.435,
    width: 0.863 - 0.801,
    height: 0.458 - 0.435,
    priority: "critical",
    title: "지장(손도장) - 매우 중요",
    description:
      "여기도 반드시 지장(손도장)을 찍어야 합니다. 도장이나 인감은 안 됩니다.",
    extraTips: [
      "메인 동의서와 마찬가지로 손도장을 꼭 찍으세요.",
      "빨간 도장, 인감, 서명만 하는 것은 안 됩니다."
    ]
  }
];

