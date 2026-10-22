"use client";

import React from "react";

export interface FlowArtProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  "aria-label"?: string;
}

export interface FlowSectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
}

export function FlowSection({ children, className = "", style, "aria-label": ariaLabel, ...props }: FlowSectionProps) {
  return <section className={`flow-section w-full ${className}`} style={style} aria-label={ariaLabel} {...props}>{children}</section>;
}

export default function FlowArt({ children, className = "", "aria-label": ariaLabel, ...props }: FlowArtProps) {
  return <div className={`flow-art-container relative w-full ${className}`} aria-label={ariaLabel} role="region" {...props}><div className="flow-horizontal-track">{children}</div></div>;
}

export { FlowArt };
