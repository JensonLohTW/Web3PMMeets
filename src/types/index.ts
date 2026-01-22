export interface Section {
  id: string;
  title: string;
  subtitle?: string;
  children?: Section[];
}

export interface SlideContent {
  title: string;
  subtitle?: string;
  bullets?: string[];
  highlights?: string[];
  image?: string;
  code?: string;
  chart?: ChartData;
}

export interface ChartData {
  type: "bar" | "line" | "pie";
  labels: string[];
  data: number[];
}

export interface PresentationConfig {
  title: string;
  subtitle?: string;
  author?: string;
  date?: string;
  sections: Section[];
}
