"use client";

import { useCallback, useRef, useState } from "react";
import { solutionRecords } from "@/lib/siteData";
import Riffle from "@/components/ui/hairline-riffle";

export default function SolutionsRiffle() {
  const [openIndex, setOpenIndex] = useState(0);
  const riffleRef = useRef<HTMLDivElement>(null);

  const sendKey = useCallback((key: string) => {
    riffleRef.current?.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
  }, []);

  const selectSolution = useCallback((index: number) => {
    setOpenIndex(index);
    riffleRef.current?.focus({ preventScroll: true });
    sendKey("Escape");
    sendKey("ArrowUp");
    for (let step = 0; step < index; step += 1) sendKey("ArrowRight");
  }, [sendKey]);

  const closeSolution = useCallback(() => {
    setOpenIndex(-1);
    sendKey("Escape");
  }, [sendKey]);

  const selectFromTray = useCallback((card: string) => {
    const number = Number(card);
    if (!Number.isInteger(number) || number < 1 || number > 8) return;
    setOpenIndex(number === 8 ? -1 : number - 1);
  }, []);

  const openSolution = openIndex >= 0 ? solutionRecords[openIndex] : null;

  return (
    <section className="inner-section solutions-riffle-section" aria-labelledby="solutions-riffle-title">
      <div className="solutions-riffle-layout">
        <div className="solutions-riffle-visual">
          <p className="section-label">OneERP solution folders</p>
          <h2 id="solutions-riffle-title">Pick a card. Open a solution.</h2>
          <Riffle
            ref={riffleRef}
            aria-label="Eight interactive cards. Hover or use the arrow keys to open a solution folder."
            className="solutions-riffle-art"
            theme="light"
            intensity={0.7}
            onRead={selectFromTray}
          />
          <p className="solutions-riffle-hint">Hover over the cards or use the arrow keys to browse.</p>
          <p className="solutions-riffle-live" aria-live="polite">
            {openSolution ? openSolution.label : "Choose a solution folder"}
          </p>
        </div>

        <div className="solution-folder-list" aria-label="ERP solutions">
          {solutionRecords.map((solution, index) => {
            const isOpen = openIndex === index;
            const panelId = `solution-folder-${solution.slug}`;

            return (
              <article className={`solution-folder ${isOpen ? "is-open" : ""}`} key={solution.slug}>
                <button
                  className="solution-folder-toggle"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => isOpen ? closeSolution() : selectSolution(index)}
                >
                  <span className="solution-folder-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="solution-folder-name">{solution.label}</span>
                  <span className="solution-folder-icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                <div className="solution-folder-content" id={panelId} hidden={!isOpen}>
                  <p>{solution.description}</p>
                  <ul>
                    {solution.features.slice(0, 3).map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                  <a className="button solution-folder-link" href={solution.path}>
                    Explore {solution.name} ERP <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
