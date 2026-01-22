"use client";

import { useState, useEffect, useCallback } from "react";
import { Navigation, Slide, SlideHeader, SlideBody, BulletList, StatCard, Grid, HighlightBox, BulletWithTooltip } from "@/components";
import { presentationConfig, slideContents } from "@/data/presentation";

export default function Home() {
  const [activeSection, setActiveSection] = useState("intro");
  const [progress, setProgress] = useState(0);

  const flatSections = presentationConfig.sections.flatMap((section) =>
    section.children ? [section, ...section.children] : [section]
  );

  const currentIndex = flatSections.findIndex((s) => s.id === activeSection);

  const navigateToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const newIndex = flatSections.findIndex((s) => s.id === sectionId);
    setProgress(((newIndex + 1) / flatSections.length) * 100);
  }, [flatSections]);

  const navigatePrev = useCallback(() => {
    if (currentIndex > 0) {
      navigateToSection(flatSections[currentIndex - 1].id);
    }
  }, [currentIndex, flatSections, navigateToSection]);

  const navigateNext = useCallback(() => {
    if (currentIndex < flatSections.length - 1) {
      navigateToSection(flatSections[currentIndex + 1].id);
    }
  }, [currentIndex, flatSections, navigateToSection]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "j" || e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        navigateNext();
      } else if (e.key === "k" || e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        navigatePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigateNext, navigatePrev]);

  useEffect(() => {
    setProgress(((currentIndex + 1) / flatSections.length) * 100);
  }, [currentIndex, flatSections.length]);

  const renderSlideContent = () => {
    const content = slideContents[activeSection];

    if (activeSection === "intro") {
      return (
        <div className="title-page animate-fade-in">
          <h1 className="title-main">{presentationConfig.title}</h1>
          <p className="title-sub">{presentationConfig.subtitle}</p>
          <div className="title-meta">
            <div className="title-meta-item">
              <svg className="title-meta-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>{presentationConfig.author}</span>
            </div>
            <div className="title-meta-item">
              <svg className="title-meta-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>{presentationConfig.date}</span>
            </div>
          </div>
          <HighlightBox variant="accent">
            <p className="text-secondary" style={{ margin: 0 }}>
              使用 <span className="font-mono">J / K</span> 或方向鍵導航
            </p>
          </HighlightBox>
        </div>
      );
    }

    if (!content) {
      return (
        <Slide variant="content">
          <div className="section-divider">
            <div className="section-number">
              {String(currentIndex + 1).padStart(2, "0")}
            </div>
            <h2 className="section-title">
              {flatSections[currentIndex]?.title || "Section"}
            </h2>
          </div>
        </Slide>
      );
    }

    return (
      <Slide variant="content" className="animate-fade-in-up">
        <SlideHeader
          tag={content.tag}
          title={content.title}
          subtitle={content.subtitle}
        />
        <SlideBody>
          {content.bullets && content.bullets.length > 0 && (
            // 平台設計模塊和論文精讀模塊的頁面使用帶 tooltip 的列表
            [
              // 平台設計模塊
              "vision-painpoints",
              "observability",
              "programmable-settlement",
              "compliance-governance",
              "product-architecture",
              "reputation-system",
              "business-model",
              // 論文精讀模塊
              "paper-overview",
              "problem-definition",
              "nsm-funnel",
              "data-strategy",
              "two-stage-algorithm",
              "matching-methods",
              "multi-objective",
              "experiment-validation",
              "risk-explainability"
            ].includes(activeSection) ? (
              <BulletWithTooltip 
                items={content.bullets} 
                variant="numbered" 
                enableTooltips={true}
                slideId={activeSection}
              />
            ) : (
              <BulletList items={content.bullets} variant="numbered" />
            )
          )}

          {content.stats && content.stats.length > 0 && (
            <div className="mt-8">
              <Grid columns={content.stats.length > 3 ? 4 : content.stats.length as 2 | 3}>
                {content.stats.map((stat: { label: string; value: string; description?: string }, index: number) => (
                  <StatCard
                    key={index}
                    value={stat.value}
                    label={stat.label}
                  />
                ))}
              </Grid>
            </div>
          )}

          {content.highlights && content.highlights.length > 0 && (
            <div className="mt-8">
              <HighlightBox variant="accent">
                {content.highlights.map((highlight: string, index: number) => (
                  <p key={index} style={{ margin: index === 0 ? 0 : "0.5rem 0 0 0" }}>
                    {highlight}
                  </p>
                ))}
              </HighlightBox>
            </div>
          )}
        </SlideBody>
      </Slide>
    );
  };

  return (
    <div className="presentation-layout">
      <Navigation
        sections={presentationConfig.sections}
        activeSection={activeSection}
        onSectionChange={navigateToSection}
      />

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <main className="main-content">
        {renderSlideContent()}

        <footer style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1rem 0",
          borderTop: "1px solid var(--border-subtle)",
          marginTop: "2rem",
        }}>
          <button
            onClick={navigatePrev}
            disabled={currentIndex === 0}
            style={{
              padding: "0.5rem 1rem",
              background: currentIndex === 0 ? "transparent" : "var(--bg-card)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "8px",
              color: currentIndex === 0 ? "var(--text-muted)" : "var(--text-secondary)",
              cursor: currentIndex === 0 ? "not-allowed" : "pointer",
              transition: "all var(--transition-fast)",
            }}
          >
            ← 上一頁
          </button>

          <span className="font-mono text-muted" style={{ fontSize: "0.875rem" }}>
            {currentIndex + 1} / {flatSections.length}
          </span>

          <button
            onClick={navigateNext}
            disabled={currentIndex === flatSections.length - 1}
            style={{
              padding: "0.5rem 1rem",
              background: currentIndex === flatSections.length - 1 ? "transparent" : "var(--bg-card)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "8px",
              color: currentIndex === flatSections.length - 1 ? "var(--text-muted)" : "var(--text-secondary)",
              cursor: currentIndex === flatSections.length - 1 ? "not-allowed" : "pointer",
              transition: "all var(--transition-fast)",
            }}
          >
            下一頁 →
          </button>
        </footer>
      </main>
    </div>
  );
}
