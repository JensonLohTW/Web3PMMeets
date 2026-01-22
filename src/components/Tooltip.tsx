"use client";

import { useState, useRef, useEffect, ReactNode } from "react";
import { TooltipContent } from "@/data/tooltips";

interface TooltipProps {
  content: TooltipContent;
  children: ReactNode;
  position?: "right" | "bottom";
}

export function Tooltip({ content, children, position = "right" }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, 300); // 300ms 延遲顯示
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsVisible(false);
    }, 100);
  };

  useEffect(() => {
    if (isVisible && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const tooltipWidth = 320;
      const tooltipHeight = 280;

      let top = rect.top;
      let left = rect.right + 12;

      // 檢查是否超出視窗右邊界
      if (left + tooltipWidth > window.innerWidth) {
        left = rect.left - tooltipWidth - 12;
      }

      // 檢查是否超出視窗底部
      if (top + tooltipHeight > window.innerHeight) {
        top = window.innerHeight - tooltipHeight - 20;
      }

      // 確保不超出頂部
      if (top < 20) {
        top = 20;
      }

      setTooltipPosition({ top, left });
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isVisible]);

  return (
    <div
      ref={triggerRef}
      className="tooltip-trigger"
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
    >
      {children}
      {isVisible && (
        <div
          ref={tooltipRef}
          className="tooltip-container"
          style={{
            position: "fixed",
            top: tooltipPosition.top,
            left: tooltipPosition.left,
          }}
          onMouseEnter={() => {
            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current);
            }
            setIsVisible(true);
          }}
          onMouseLeave={hideTooltip}
        >
          <div className="tooltip-header">
            <h4 className="tooltip-title">{content.title}</h4>
          </div>
          <p className="tooltip-summary">{content.summary}</p>
          <ul className="tooltip-points">
            {content.keyPoints.map((point, index) => (
              <li key={index} className="tooltip-point">
                {point}
              </li>
            ))}
          </ul>
          {content.keywords && content.keywords.length > 0 && (
            <div className="tooltip-keywords">
              {content.keywords.map((keyword, index) => (
                <span key={index} className="tooltip-keyword">
                  {keyword}
                </span>
              ))}
            </div>
          )}
          <div className="tooltip-arrow" />
        </div>
      )}
    </div>
  );
}
