/**
 * 簡報內容數據類型定義
 */
export interface SlideContentData {
  title: string;
  subtitle?: string;
  tag?: string;
  bullets?: string[];
  highlights?: string[];
  stats?: Array<{
    label: string;
    value: string;
    description?: string;
  }>;
  image?: string;
  code?: string;
}

/**
 * 章節配置類型
 */
export interface SectionConfig {
  id: string;
  title: string;
  subtitle?: string;
  children?: SectionConfig[];
}

/**
 * 簡報配置類型
 */
export interface PresentationConfigType {
  title: string;
  subtitle?: string;
  author?: string;
  date?: string;
  sections: SectionConfig[];
}
