"use client";

import { ReactNode } from "react";

interface SlideProps {
  children: ReactNode;
  variant?: "title" | "content" | "split" | "full";
  className?: string;
}

export function Slide({ children, variant = "content", className = "" }: SlideProps) {
  return (
    <div className={`slide slide-${variant} ${className}`}>
      {children}
    </div>
  );
}

interface SlideHeaderProps {
  title: string;
  subtitle?: string;
  tag?: string;
}

export function SlideHeader({ title, subtitle, tag }: SlideHeaderProps) {
  return (
    <header className="slide-header">
      {tag && <span className="slide-tag">{tag}</span>}
      <h1 className="slide-title">{title}</h1>
      {subtitle && <p className="slide-subtitle">{subtitle}</p>}
    </header>
  );
}

interface SlideBodyProps {
  children: ReactNode;
  className?: string;
}

export function SlideBody({ children, className = "" }: SlideBodyProps) {
  return <div className={`slide-body ${className}`}>{children}</div>;
}

interface BulletListProps {
  items: string[];
  variant?: "default" | "numbered" | "check";
}

export function BulletList({ items, variant = "default" }: BulletListProps) {
  return (
    <ul className={`bullet-list bullet-${variant}`}>
      {items.map((item, index) => (
        <li key={index} className="bullet-item">
          {variant === "numbered" && (
            <span className="bullet-number">{index + 1}</span>
          )}
          {variant === "check" && <span className="bullet-check">&#10003;</span>}
          <span className="bullet-text">{item}</span>
        </li>
      ))}
    </ul>
  );
}

interface HighlightBoxProps {
  children: ReactNode;
  variant?: "info" | "success" | "warning" | "accent";
}

export function HighlightBox({ children, variant = "info" }: HighlightBoxProps) {
  return <div className={`highlight-box highlight-${variant}`}>{children}</div>;
}

interface StatCardProps {
  value: string;
  label: string;
  trend?: "up" | "down" | "neutral";
}

export function StatCard({ value, label, trend }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-value">
        {value}
        {trend && (
          <span className={`stat-trend stat-trend-${trend}`}>
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}
          </span>
        )}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

interface GridProps {
  children: ReactNode;
  columns?: 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
}

export function Grid({ children, columns = 2, gap = "md" }: GridProps) {
  return (
    <div className={`content-grid grid-cols-${columns} gap-${gap}`}>
      {children}
    </div>
  );
}
