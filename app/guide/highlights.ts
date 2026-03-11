import type { HighlightItem } from "@/components/PdfHighlightTypes";

// 실제 좌표는 PDF 레이아웃에 맞게 추후 보정 가능
// 지금은 대략적인 예시 비율 값으로 구성
export const consentHighlights: HighlightItem[] = [
  {
    id: "name",
    label: "①",
    page: 1,
    // TL: x=0.209, y=0.093 / BR: x=0.57, y=0.104
    x: 0.209,
    y: 0.093,
    width: 0.57 - 0.209,
    height: 0.104 - 0.093,
    priority: "normal",
    title: "이름",
    description: "이름 칸에는 동의서를 작성하는 본인의 이름을 적으세요.",
    extraTips: ["반드시 손으로 직접 적으세요.", "신분증에 적힌 이름과 똑같이 적으세요."]
  },
  {
    id: "address",
    label: "②",
    page: 1,
    // TL: x=0.213, y=0.110 / BR: x=0.645, y=0.124
    x: 0.213,
    y: 0.11,
    width: 0.645 - 0.213,
    height: 0.124 - 0.11,
    priority: "normal",
    title: "주소",
    description:
      "현재 거주 중인 주소를 정확하게 작성해 주세요. 동, 호수까지 빠짐없이 적어야 합니다.",
    extraTips: ["예) 서울시 동작구 사당동 424-xx 빌라 203호"]
  },
  {
    id: "birth",
    label: "③",
    page: 1,
    // TL: x≈0.588, y=0.092 / BR: x≈0.895, y=0.106
    x: 0.588,
    y: 0.092,
    width: 0.895 - 0.588,
    height: 0.106 - 0.092,
    priority: "normal",
    title: "생년월일",
    description:
      "생년월일 칸에는 주민등록번호 앞자리 6자리만 적어 주세요. 예: 901010",
    extraTips: ["주민등록번호 전체를 쓰지 마시고, 앞 6자리(생년월일)만 적으시면 됩니다."]
  },
  {
    id: "participation",
    label: "④",
    page: 1,
    // TL: x=0.681, y=0.145 / BR: x=0.898, y=0.157
    x: 0.681,
    y: 0.145,
    width: 0.898 - 0.681,
    height: 0.157 - 0.145,
    priority: "warning",
    title: "참여 여부 (찬성 표시)",
    description:
      "참여 여부 칸에서는 반드시 찬성에 동그라미 하거나 체크 표시를 하세요.",
    extraTips: ["찬성에 표시가 없으면 동의로 보기 어렵습니다."]
  },
  {
    id: "date",
    label: "⑤",
    page: 1,
    // TL: x=0.643, y=0.240 / BR: x=0.89, y=0.25
    x: 0.643,
    y: 0.24,
    width: 0.89 - 0.643,
    height: 0.25 - 0.24,
    priority: "normal",
    title: "날짜",
    description:
      "작성한 날짜를 적으세요. 예: 2026년 3월 11일",
    extraTips: ["동의서를 실제로 작성한 날짜를 적으시면 됩니다."]
  },
  {
    id: "signerName",
    label: "⑥",
    page: 1,
    // TL: x=0.516, y=0.249 / BR: x=0.769, y=0.266
    x: 0.516,
    y: 0.249,
    width: 0.769 - 0.516,
    height: 0.266 - 0.249,
    priority: "warning",
    title: "동의자 이름 (자필 필수)",
    description:
      "동의자 이름은 반드시 직접 손으로 적으세요. 다른 사람이 대신 써 주면 안 됩니다.",
    extraTips: ["본인이 직접 또박또박 적어 주세요."]
  },
  {
    id: "fingerprint",
    label: "⑦",
    page: 1,
    // TL: x=0.807, y=0.249 / BR: x=0.894, y=0.275
    x: 0.807,
    y: 0.249,
    width: 0.894 - 0.807,
    height: 0.275 - 0.249,
    priority: "critical",
    title: "지장(손도장) - 매우 중요",
    description:
      "이 칸에는 반드시 지장(손도장)을 찍어야 합니다. 도장, 인감, 서명만 하는 것은 안 됩니다.",
    extraTips: [
      "빨간 도장, 인감도 안 됩니다.",
      "손가락에 도장을 묻혀 꼭 찍어 주세요.",
      "지장이 없으면 동의가 인정되기 어렵습니다."
    ]
  },
  {
    id: "area",
    label: "⑩",
    page: 1,
    // TL: x≈0.212, y=0.146 / BR: x≈0.573, y≈0.158
    x: 0.212,
    y: 0.146,
    width: 0.573 - 0.212,
    height: 0.158 - 0.146,
    priority: "warning",
    title: "구역 이름 자필 기입",
    description:
      "이 칸에는 반드시 ‘서울시 중구 신당동 432번지 일대’라고 자필로 정확히 적어 주세요.",
    extraTips: [
      "글자를 빼먹지 말고 그대로 따라 적어 주세요.",
      "다른 주소나 약어를 쓰지 말고, 안내 문구 그대로 적는 것이 가장 안전합니다."
    ]
  },
  {
    id: "ownership",
    label: "⑧",
    page: 1,
    // TL: x=0.338, y=0.301 / BR: x=0.663, y=0.312
    x: 0.338,
    y: 0.301,
    width: 0.663 - 0.338,
    height: 0.312 - 0.301,
    priority: "normal",
    title: "소유권 현황",
    description:
      "현재 소유하고 있는 지번과 면적을 적으세요. 예: 432-20xx / 면적 기입",
    extraTips: ["등기부등본, 등기 서류를 참고하시면 더 정확합니다."]
  },
  {
    id: "areaSize",
    label: "⑩",
    page: 1,
    // TL: x≈0.769, y=0.301 / BR: x≈0.9, y≈0.311
    x: 0.769,
    y: 0.301,
    width: 0.9 - 0.769,
    height: 0.311 - 0.301,
    priority: "normal",
    title: "면적 기입",
    description:
      "면적 칸에는 현재 소유하고 있는 면적(m²)을 적어 주세요.",
    extraTips: [
      "등기부등본이나 재산세 고지서에 적힌 면적을 참고하시면 편합니다."
    ]
  },
  {
    id: "shared",
    label: "⑨",
    page: 1,
    // TL: x≈0.672, y=0.302 / BR: x≈0.760, y=0.313
    x: 0.672,
    y: 0.302,
    width: 0.76 - 0.672,
    height: 0.313 - 0.302,
    priority: "warning",
    title: "공유지분 여부",
    description:
      "공유지분이면 공유지분에 동그라미 하세요. 공유지분이 아니면 표시하지 말고 본인 소유만 적으세요.",
    extraTips: ["공유지분이 아닌데 표시하면 안 됩니다."]
  }
];

