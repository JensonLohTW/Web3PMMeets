"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  PainpointTooltip, 
  getPainpointId, 
  painpointTooltips,
  getSlideTooltipId,
  allPlatformSlideTooltips,
  recruitmentPaperTooltips,
  getRecruitmentPaperTooltipId
} from "@/data/tooltips";

interface BulletWithTooltipProps {
  items: string[];
  variant?: "default" | "numbered" | "check";
  enableTooltips?: boolean;
  slideId?: string; // 新增：用於識別當前頁面
}

interface DetailedTooltipProps {
  content: PainpointTooltip;
  isVisible: boolean;
  position: { top: number; left: number };
}

function DetailedTooltip({ content, isVisible, position }: DetailedTooltipProps) {
  if (!isVisible) return null;

  return (
    <div
      className="detailed-tooltip"
      style={{ top: position.top, left: position.left }}
    >
      <div className="detailed-tooltip-header">
        <h4 className="detailed-tooltip-title">{content.title}</h4>
      </div>
      <p className="detailed-tooltip-summary">{content.summary}</p>
      <ul className="detailed-tooltip-details">
        {content.details.map((detail, idx) => (
          <li key={idx}>{detail}</li>
        ))}
      </ul>
      {content.solution && (
        <div className="detailed-tooltip-solution">
          <span className="solution-label">解決方案：</span>
          <span className="solution-text">{content.solution}</span>
        </div>
      )}
      {content.keywords && content.keywords.length > 0 && (
        <div className="detailed-tooltip-keywords">
          {content.keywords.map((keyword, idx) => (
            <span key={idx} className="keyword-tag">{keyword}</span>
          ))}
        </div>
      )}
    </div>
  );
}

// 合併所有 tooltip 數據源
const allTooltipSources: Record<string, PainpointTooltip> = {
  ...painpointTooltips,
  ...allPlatformSlideTooltips,
  ...recruitmentPaperTooltips,
};

// 論文精讀模塊的頁面 ID 列表
const recruitmentPaperSlideIds = [
  "paper-overview",
  "problem-definition",
  "nsm-funnel",
  "data-strategy",
  "two-stage-algorithm",
  "matching-methods",
  "multi-objective",
  "experiment-validation",
  "risk-explainability",
];

// 根據 slideId 和文本獲取 tooltip ID
function getTooltipIdForItem(slideId: string | undefined, itemText: string): string | null {
  // 如果是痛點頁面，使用 getPainpointId
  if (slideId === "vision-painpoints") {
    return getPainpointId(itemText);
  }
  
  // 如果是論文精讀模塊頁面，使用 getRecruitmentPaperTooltipId
  if (slideId && recruitmentPaperSlideIds.includes(slideId)) {
    return getRecruitmentPaperTooltipId(itemText, slideId) || null;
  }
  
  // 其他頁面使用 getSlideTooltipId
  if (slideId) {
    return getSlideTooltipId(slideId, itemText);
  }
  
  return null;
}

export function BulletWithTooltip({ 
  items, 
  variant = "default",
  enableTooltips = true,
  slideId
}: BulletWithTooltipProps) {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const itemRefs = useRef<Map<string, HTMLLIElement>>(new Map());
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (itemText: string, element: HTMLLIElement) => {
    const tooltipId = getTooltipIdForItem(slideId, itemText);
    if (!tooltipId || !enableTooltips) return;

    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set a small delay before showing tooltip
    timeoutRef.current = setTimeout(() => {
      const rect = element.getBoundingClientRect();
      
      // Calculate position
      let top = rect.bottom + 10;
      let left = rect.left;

      // Adjust if too close to bottom
      if (top + 300 > window.innerHeight) {
        top = rect.top - 310;
      }

      // Adjust if too close to right edge
      if (left + 400 > window.innerWidth) {
        left = window.innerWidth - 420;
      }

      // Ensure left is not negative
      if (left < 10) {
        left = 10;
      }

      setTooltipPosition({ top, left });
      setActiveTooltip(tooltipId);
    }, 200);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setActiveTooltip(null);
    }, 100);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      <ul className={`bullet-list bullet-${variant}`}>
        {items.map((item, index) => {
          const tooltipId = getTooltipIdForItem(slideId, item);
          const hasTooltip = tooltipId && enableTooltips;

          return (
            <li
              key={index}
              className={`bullet-item ${hasTooltip ? "has-tooltip" : ""}`}
              ref={(el) => {
                if (el) {
                  itemRefs.current.set(item, el);
                }
              }}
              onMouseEnter={(e) => handleMouseEnter(item, e.currentTarget)}
              onMouseLeave={handleMouseLeave}
            >
              {variant === "numbered" && (
                <span className="bullet-number">{index + 1}</span>
              )}
              {variant === "check" && <span className="bullet-check">&#10003;</span>}
              <span className="bullet-text">
                {item}
                {hasTooltip && (
                  <span className="tooltip-indicator" title="懸浮查看詳細解釋">
                    <svg 
                      width="14" 
                      height="14" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                      <line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>

      {activeTooltip && allTooltipSources[activeTooltip] && (
        <DetailedTooltip
          content={allTooltipSources[activeTooltip]}
          isVisible={true}
          position={tooltipPosition}
        />
      )}
    </>
  );
}
