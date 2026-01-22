/**
 * 懸浮提示內容導出
 */

export * from "./platform-design";
export * from "./painpoints";
export * from "./platform-slides";
export * from "./recruitment-paper";

import { platformDesignTooltips, TooltipContent } from "./platform-design";
import { painpointTooltips, PainpointTooltip } from "./painpoints";
import { allPlatformSlideTooltips } from "./platform-slides";
import { recruitmentPaperTooltips, getRecruitmentPaperTooltipId } from "./recruitment-paper";

// 合併所有模塊的 tooltips（用於導航欄）
export const allTooltips: Record<string, TooltipContent> = {
  ...platformDesignTooltips,
};

// 合併所有內容區的 tooltips（用於 slide 內容）
export const allSlideContentTooltips: Record<string, PainpointTooltip> = {
  ...painpointTooltips,
  ...allPlatformSlideTooltips,
  ...recruitmentPaperTooltips,
};

/**
 * 全局獲取懸浮提示內容
 */
export function getTooltipById(id: string): TooltipContent | null {
  return allTooltips[id] || null;
}

/**
 * 獲取 slide 內容的 tooltip
 */
export function getSlideContentTooltip(id: string): PainpointTooltip | null {
  return allSlideContentTooltips[id] || null;
}

// 導出論文精讀模塊的 tooltip ID 獲取函數
export { getRecruitmentPaperTooltipId };
