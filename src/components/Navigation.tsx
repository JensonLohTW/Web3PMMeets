"use client";

import { Section } from "@/types";
import { Tooltip } from "./Tooltip";
import { getTooltipById } from "@/data/tooltips";

interface NavigationProps {
  sections: Section[];
  activeSection: string;
  onSectionChange: (sectionId: string) => void;
}

export function Navigation({
  sections,
  activeSection,
  onSectionChange,
}: NavigationProps) {
  const renderNavItem = (
    section: Section,
    isChild: boolean = false,
    index?: number
  ) => {
    const tooltipContent = getTooltipById(section.id);
    const isActive = activeSection === section.id;

    const buttonContent = (
      <button
        onClick={() => onSectionChange(section.id)}
        className={`${isChild ? "nav-subitem" : "nav-item"} ${isActive ? "active" : ""}`}
      >
        {!isChild && index !== undefined && (
          <span className="nav-index">{String(index + 1).padStart(2, "0")}</span>
        )}
        <span className="nav-text">{section.title}</span>
        {tooltipContent && !isChild && (
          <span className="nav-tooltip-indicator" title="懸浮查看詳情">
            ?
          </span>
        )}
      </button>
    );

    // 子項目如果有 tooltip，包裝在 Tooltip 組件中
    if (tooltipContent) {
      return (
        <Tooltip content={tooltipContent}>
          {buttonContent}
        </Tooltip>
      );
    }

    return buttonContent;
  };

  return (
    <nav className="nav-sidebar">
      <div className="nav-header">
        <div className="nav-logo">W3</div>
        <span className="nav-title">Web3 PM</span>
      </div>
      <ul className="nav-list">
        {sections.map((section, index) => (
          <li key={section.id}>
            {renderNavItem(section, false, index)}
            {section.children && section.children.length > 0 && (
              <ul className="nav-sublist">
                {section.children.map((child) => (
                  <li key={child.id}>
                    {renderNavItem(child, true)}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <div className="nav-footer">
        <div className="nav-shortcuts">
          <span className="shortcut-key">J</span>
          <span className="shortcut-key">K</span>
          <span className="shortcut-label">Navigate</span>
        </div>
      </div>
    </nav>
  );
}
