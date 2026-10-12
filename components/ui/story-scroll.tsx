"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const root = rootRef.current;
      const track = root?.querySelector<HTMLElement>(".flow-horizontal-track");
      if (!root || !track) return;

      const distance = () => Math.max(track.scrollWidth - window.innerWidth, 0);
      const panels = track.querySelectorAll(".flow-section").length;

      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top+=80",
          end: () => `+=${distance()}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: panels > 1 ? {
            snapTo: 1 / (panels - 1),
            duration: { min: 0.16, max: 0.38 },
            ease: "power2.out",
          } : undefined,
        },
      });
    });

    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
    window.addEventListener("resize", refresh);
    window.visualViewport?.addEventListener("resize", refresh);

    return () => {
      window.removeEventListener("resize", refresh);
      window.visualViewport?.removeEventListener("resize", refresh);
      media.revert();
    };
  }, { scope: rootRef });

  return <div ref={rootRef} className={`flow-art-container relative w-full ${className}`} aria-label={ariaLabel} role="region" {...props}><div className="flow-horizontal-track">{children}</div></div>;
}

export { FlowArt };
