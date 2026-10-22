"use client";

import { useMemo, useState, type CSSProperties, type PointerEvent } from "react";

type HoverStackStyle = CSSProperties & Record<`--${string}`, string | number>;

interface HoverStackProps {
  items: string[];
  className?: string;
}

const rotations = [-7, 5, -3, 6];
const colors = ["#ef202c", "#16151a", "#f5c4c7", "#29262b"];

/** Overlapping capability cards that fan out around the capability in focus. */
export default function HoverStack({ items, className = "" }: HoverStackProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const cards = useMemo(() => items.slice(0, 4), [items]);

  function activateWithPointer(event: PointerEvent<HTMLElement>, index: number) {
    if (event.pointerType !== "touch") setActiveIndex(index);
  }

  return (
    <div
      className={`capability-hover-stack ${className}`}
      onPointerLeave={() => setActiveIndex(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActiveIndex(null);
      }}
    >
      <div className="capability-stack-stage" style={{ "--stack-count": cards.length } as HoverStackStyle}>
        {cards.map((title, index) => {
          const isActive = activeIndex === index;
          const centerOffset = (cards.length - 1) * 91;
          const offset = activeIndex === null
            ? index * 182
            : index < activeIndex
              ? centerOffset - (activeIndex - index) * 220
              : index > activeIndex
                ? centerOffset + (index - activeIndex) * 220
                : centerOffset;
          const style: HoverStackStyle = {
            transform: `translate3d(${offset}px, ${isActive ? "-18px" : "0"}, 0) rotate(${isActive ? 0 : rotations[index % rotations.length]}deg) scale(${isActive ? 1.035 : 1})`,
            zIndex: isActive ? 20 : index + 1,
            background: isActive ? colors[0] : "#fff",
            color: isActive ? "#fff" : "#151419",
          };

          return (
            <article
              key={`${index}-${title}`}
              className={`capability-stack-card${isActive ? " is-active" : ""}`}
              style={style}
              tabIndex={0}
              onPointerEnter={(event) => activateWithPointer(event, index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex((current) => current === index ? null : index)}
              aria-label={`Capability ${index + 1}: ${title}`}
            >
              <span className="capability-stack-check" aria-hidden="true">{"\u2713"}</span>
              <div className="capability-stack-copy">
                <h3>{title}</h3>
                <p>Keep this part of the operation visible and connected to the wider business workflow.</p>
              </div>
              <div className="capability-stack-footer">
                <span>Capability</span>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
