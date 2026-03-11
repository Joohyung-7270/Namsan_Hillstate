export type HighlightPriority = "critical" | "warning" | "normal";

export type HighlightItem = {
  id: string;
  label: string;
  page: number;
  // 좌표는 0~1 사이 비율 (PDF 뷰어 컨테이너 기준)
  x: number;
  y: number;
  width: number;
  height: number;
  priority: HighlightPriority;
  title: string;
  description: string;
  extraTips?: string[];
};

