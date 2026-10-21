"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

type StoryPanelProps = { image: string; eyebrow: string; title: string; children: ReactNode; imagePosition?: string; muted?: boolean; primary?: boolean; scrollFeature?: boolean };

function StoryPanel({ image, eyebrow, title, children, imagePosition = "center", muted = false, primary = false, scrollFeature = primary }: StoryPanelProps) {
  const targetRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start end", "end start"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 0.92]);
  const copyY = useTransform(scrollYProgress, [0, 0.5, 1], [56, 0, -56]);
  const copyOpacity = useTransform(scrollYProgress, [0.08, 0.25, 0.78, 0.96], [0, 1, 1, 0]);
  const Heading = primary ? "h1" : "h2";
  const panelClassName = `about-story-panel ${scrollFeature ? "about-story-panel-scroll" : "about-story-panel-static"} ${muted ? "about-story-panel-muted" : ""}`;
  const imageStyle = { backgroundImage: `url(${image})`, backgroundPosition: imagePosition };
  const copy = <><p className="about-story-eyebrow">{eyebrow}</p><Heading>{title}</Heading>{children}</>;
  return <section ref={targetRef} className={panelClassName}><div className="about-story-sticky">{scrollFeature ? <motion.div className="about-story-image" style={{ ...imageStyle, scale: imageScale }} aria-hidden="true" /> : <div className="about-story-image" style={imageStyle} aria-hidden="true" />}<div className="about-story-shade" aria-hidden="true" />{scrollFeature ? <motion.div className="about-story-copy" style={{ y: copyY, opacity: copyOpacity }}>{copy}</motion.div> : <div className="about-story-copy">{copy}</div>}</div></section>;
}

const steps = [["01", "Assess", "Understand objectives and operational priorities."], ["02", "Gather", "Map processes, challenges and the work that matters."], ["03", "Implement", "Configure OneERP around your business workflows."], ["04", "Optimise", "Train teams, launch and continue improving together."]];

export function AboutParallaxContent() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const timelineVisible = useInView(timelineRef, { once: true, amount: 0.5 });
  return <div className="about-parallax-content"><StoryPanel primary image="/about-office-hero.png" eyebrow="About OneERP" title="A clearer way to connect your business."><p>OneERP helps organisations bring financial, operational and customer information into one connected platform, supported by a considered implementation approach.</p><a className="button about-story-action" href="#our-purpose">Discover our approach <span aria-hidden="true">→</span></a></StoryPanel><StoryPanel image="/about-team-hero.jpeg" eyebrow="Our purpose" title="Better decisions start with shared context."><p id="our-purpose">Disconnected tools and repeated handoffs make it harder for teams to see what is happening. We bring the right information together so people can work from a shared operational view.</p><div className="about-story-points"><span>One connected platform</span><span>Practical delivery</span></div></StoryPanel><StoryPanel image="/about-implementation-timeline.jpeg" eyebrow="Implementation" title="From requirements to go-live." muted><p>Every implementation starts with understanding the organisation, its processes and the outcomes it needs to improve.</p><ol ref={timelineRef} className={`about-timeline ${timelineVisible ? "is-animating" : ""}`}>{steps.map(([number, heading, description]) => <li key={number}><b>{number}</b><div><strong>{heading}</strong><span>{description}</span></div></li>)}</ol><a className="button about-story-action" href="/contact">Contact OneERP <span aria-hidden="true">→</span></a></StoryPanel></div>;
}
