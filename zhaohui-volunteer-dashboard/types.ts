export interface NewsItem {
  id: number;
  title: string;
  source: string;
  date?: string;
}

export interface StatMetric {
  label: string;
  value: string | number;
  unit?: string;
  subValue?: string;
  icon?: any;
}

export interface ChartData {
  name: string;
  value: number;
  fullMark?: number;
}

export interface ProjectInfo {
  leader: string;
  phone: string;
  unit: string;
  target: string;
}
