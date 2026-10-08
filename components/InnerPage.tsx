"use client";

import { FormEvent, useEffect, useState } from "react";
import { Header } from "@/components/SiteExperience";
import { AboutParallaxContent } from "@/components/ui/text-parallax-content-scroll";
import { moduleRecords, solutionRecords, type SolutionRecord } from "@/lib/siteData";

type PageKind = "solutions" | "modules" | "about" | "contact";

export function Footer() {
  return <footer className="inner-footer"><a className="back-to-top" href="#top" aria-label="Back to top">↑</a><div className="footer-main"><div className="footer-intro"><a className="brand" href="/"><img className="logo-image" src="/oneerp-logo-footer.svg" alt="OneERP" /></a><p>OneERP is an ERP and business management solution that helps businesses connect their work in one platform.</p><a className="footer-phone" href="tel:+601120658521">⌕&nbsp;&nbsp;+60-1120658521</a></div><div className="footer-contact"><h3>Contact</h3><p><strong>Malaysia Office</strong></p><p>LMS Building Wisma LMS No.6, Jalan Abd. Rahman Idris, Off, Jalan Raja Muda Abdul Aziz, 50300 Kuala Lumpur, Wilayah Persekutuan, Malaysia</p><a href="mailto:info@oneerp.com">✉&nbsp;&nbsp;info@oneerp.com</a></div><div><h3>Explore OneERP</h3><a href="/module">ERP Modules</a><a href="/solutions">Industries</a><a href="/about#implementation">Implementation</a><a href="/contact">More Details</a></div></div><div className="copyright">© {new Date().getFullYear()} OneERP. All rights reserved.</div></footer>;
}

function DistributionWorkflowGraphic() {
  return <div className="distribution-workflow" role="img" aria-label="Distribution ERP connects warehouse operations, purchasing, sales orders and inventory.">
    <svg className="distribution-workflow-lines" viewBox="0 0 600 430" aria-hidden="true"><path d="M300 204C300 166 300 142 300 105M270 222C220 222 183 222 125 222M330 222C380 222 419 222 475 222M300 244C300 282 300 307 300 349"/><path className="workflow-dot dot-top" d="M300 204C300 166 300 142 300 105"/><path className="workflow-dot dot-left" d="M270 222C220 222 183 222 125 222"/><path className="workflow-dot dot-right" d="M330 222C380 222 419 222 475 222"/><path className="workflow-dot dot-bottom" d="M300 244C300 282 300 307 300 349"/></svg>
    <article className="workflow-module workflow-warehouse"><span className="workflow-icon">⌂</span><div><b>Warehouse operations</b><small>Receive, store, pick and pack.</small></div></article>
    <article className="workflow-module workflow-purchasing"><span className="workflow-icon">+</span><div><b>Purchasing</b><small>Suppliers and purchase orders.</small></div></article>
    <article className="workflow-module workflow-inventory"><span className="workflow-icon">□</span><div><b>Inventory</b><small>Stock across every location.</small></div></article>
    <article className="workflow-module workflow-sales"><span className="workflow-icon">≡</span><div><b>Sales orders</b><small>From quotation to delivery.</small></div></article>
    <div className="workflow-hub"><small>Connected by</small><strong>Distribution<br/>ERP</strong></div>
  </div>;
}

function DistributionSupplyChainGraphic() {
  return <figure className="distribution-supply-chain-graphic"><img src="/distribution-supply-chain-network.png" alt="Isometric supply chain network linking warehouse operations, purchasing, sales orders and inventory through Distribution ERP." /></figure>;
}

function PageShell({ eyebrow, title, intro, tone = "", heroVisual, heroCta, children }: { eyebrow: string; title: string; intro: string; tone?: string; heroVisual?: React.ReactNode; heroCta?: React.ReactNode; children: React.ReactNode }) {
  const resolvedHeroVisual = heroVisual;
  const resolvedHeroCta = heroCta ?? (eyebrow === "Distribution ERP" ? <a className="button distribution-hero-cta solution-contact-cta" href="/contact?intent=demo&solution=distribution#enquiry-form">Contact us now!</a> : null);
  const showBreadcrumb = tone !== "modules-page" && !eyebrow.endsWith("ERP");

  return <main id="top" className={`inner-page ${tone} ${eyebrow.endsWith("ERP") ? "solution-page" : ""} ${eyebrow === "Distribution ERP" ? "distribution-page" : ""} ${eyebrow === "Manufacturing ERP" ? "manufacturing-page" : ""} ${eyebrow === "Retail ERP" ? "retail-page" : ""} ${eyebrow === "Agriculture ERP" ? "agriculture-page" : ""} ${eyebrow === "Education ERP" ? "education-page" : ""} ${eyebrow === "Healthcare ERP" ? "healthcare-page" : ""} ${eyebrow === "Nonprofit ERP" ? "nonprofit-page" : ""}`}><Header /><section className={`inner-hero ${resolvedHeroVisual ? "inner-hero-with-graphic" : ""}`}><div className={`inner-container ${resolvedHeroVisual ? "inner-hero-grid" : ""}`}><div>{showBreadcrumb && <a className="breadcrumbs" href="/">Home</a>}<p className="eyebrow">{eyebrow}</p><h1>{tone === "modules-page" ? <>Everything your business<br />needs. <em>Connected.</em></> : title}</h1><p className="inner-lead">{intro}</p>{resolvedHeroCta}</div>{resolvedHeroVisual}</div></section>{children}<Footer /></main>;
}

export function SolutionsOverview() {
  return <PageShell eyebrow="OneERP solutions" title="ERP solutions built around your industry." intro="Explore connected business workflows shaped around the operational needs of manufacturing, distribution, retail, agriculture, education, healthcare and nonprofit teams."><section className="inner-section"><div className="solution-card-grid">{solutionRecords.map((solution) => <article className="solution-card" key={solution.slug}><p className="section-label">{solution.label}</p><h2>{solution.title}</h2><p>{solution.description}</p><ul>{solution.features.slice(0, 3).map((feature) => <li key={feature}>✓ {feature}</li>)}</ul><a className="text-link" href={solution.path}>More Details about {solution.label} →</a></article>)}</div></section><section className="inner-band"><div><p className="section-label">Need help choosing?</p><h2>Not sure which solution fits?</h2><p>Tell us how your teams work and we can discuss the right starting point.</p></div><a className="button" href="/contact">Talk to our team</a></section></PageShell>;
}

export function ModulesPage() {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const selectedFromHash = moduleRecords.findIndex((module) => module[2] === window.location.hash.slice(1));
    if (selectedFromHash >= 0) setSelected(selectedFromHash);
  }, []);

  return <PageShell tone="modules-page" eyebrow="OneERP ERP modules" title="Everything your business needs. Connected." intro="Explore the functional modules that help finance, operations, sales and management work from shared business information."><section className="inner-section module-showcase"><div className="module-accordion">{moduleRecords.map(([number, label, anchor, description, features], index) => {
    const isOpen = selected === index;
    const panelId = `${anchor}-details`;

    return <article className={`module-accordion-item ${isOpen ? "is-open" : ""}`} id={anchor} key={anchor}>
      <button type="button" className="module-accordion-trigger" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setSelected(isOpen ? null : index)}>
        <span className="module-accordion-number">{number}</span>
        <strong>{label}</strong>
        <span className="module-accordion-icon" aria-hidden="true">+</span>
      </button>
      <div className="module-accordion-panel" id={panelId} hidden={!isOpen}>
        <div className="module-accordion-panel-inner">
          <p className="section-label">OneERP {label}</p>
          <h2>{label} that works with the rest of your business.</h2>
          <p>{description} OneERP keeps relevant information connected with the wider business workflow, helping teams work from shared context.</p>
          <div className="module-tags">{features.map((feature) => <span key={feature}>{feature}</span>)}</div>
          <a className="button" href="/contact?intent=demo#enquiry-form">Discuss this module <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </article>;
  })}</div></section></PageShell>;
}

function LegacyAboutPage() {
  return <PageShell eyebrow="About OneERP" title="A clearer way to connect your business." intro="OneERP helps organisations bring financial, operational and customer information into one connected platform, supported by a considered implementation approach."><section className="inner-section about-grid"><div><p className="section-label">Our purpose</p><h2>Make everyday business information easier to act on.</h2><p>Disconnected tools and repeated handoffs make it harder for teams to see what is happening. OneERP brings the right context together so people can work from a shared operational view.</p><p>Every implementation starts with understanding the organisation, its processes and the outcomes it needs to improve.</p></div><div className="about-card"><strong>One connected platform</strong><span>Finance, inventory, sales, purchasing, people and reporting in one environment.</span><strong>Practical delivery</strong><span>Requirements discovery, configuration, training and ongoing support shaped around your team.</span></div></section><section id="implementation" className="inner-section implementation-page"><p className="section-label">Implementation</p><h2>From requirements to go-live.</h2><div className="process-grid">{[["01", "Assess", "Understand objectives and operational priorities."], ["02", "Gather", "Map processes, challenges and the work that matters."], ["03", "Implement", "Configure OneERP around your business workflows."], ["04", "Optimise", "Train teams, launch and continue improving together."]].map(([number, heading, text]) => <article key={number}><b>{number}</b><h3>{heading}</h3><p>{text}</p></article>)}</div></section><section className="inner-band"><div><p className="section-label">Start a conversation</p><h2>Let’s discuss how your business works.</h2></div><a className="button" href="/contact">Contact OneERP</a></section></PageShell>;
}

export function AboutPage() {
  return <main id="top" className="inner-page about-page"><Header /><AboutParallaxContent /><Footer /></main>;
}

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [intent, setIntent] = useState("General enquiry");
  const [solution, setSolution] = useState("Not Sure");
  useEffect(() => { const params = new URLSearchParams(window.location.search); if (params.get("intent") === "demo") setIntent("Book a Demo"); const match = solutionRecords.find((item) => item.name.toLowerCase() === params.get("solution")); if (match) setSolution(match.label); }, []);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); const data = new FormData(event.currentTarget); const body = [`Enquiry type: ${intent}`, `Solution: ${solution}`, `Name: ${data.get("name")}`, `Company: ${data.get("company")}`, `Email: ${data.get("email")}`, `Phone: ${data.get("phone")}`, "", String(data.get("message") || "")].join("\n"); window.location.href = `mailto:info@oneerp.com?subject=${encodeURIComponent(`OneERP: ${intent}`)}&body=${encodeURIComponent(body)}`; setSent(true); };
  return <PageShell tone="contact-page" eyebrow="Contact OneERP" title="Tell us what you want to connect." intro="Share your business requirements and the right OneERP team will follow up. Complete the form and your email app will open with the enquiry prepared."><section id="enquiry-form" className="inner-section contact-layout"><div><p className="section-label">Malaysia office</p><h2>Let’s start with your questions.</h2><p>For product, implementation or partnership enquiries, contact us and include the areas you want to bring together.</p><p><a href="mailto:info@oneerp.com">info@oneerp.com</a><br /><a href="tel:+601120658521">+60-11 2065 8521</a></p><p>LMS Building Wisma LMS No.6, Jalan Abd. Rahman Idris, Off Jalan Raja Muda Abdul Aziz, 50300 Kuala Lumpur, Malaysia</p><iframe className="contact-map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248.9827124638086!2d101.7019725235889!3d3.167381747086348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc48216bc65173%3A0x3c500df88a372cfe!2sLMS%20Building!5e0!3m2!1sen!2smy!4v1791431853621!5m2!1sen!2smy" title="OneERP Malaysia office location" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /></div><form className="inner-form" onSubmit={submit}><label>Full name<input name="name" required autoComplete="name" /></label><label>Company / organisation<input name="company" required autoComplete="organization" /></label><div className="form-two"><label>Email<input name="email" type="email" required autoComplete="email" /></label><label>Phone <small>(optional)</small><input name="phone" type="tel" autoComplete="tel" /></label></div><label>Enquiry type<select value={intent} onChange={(event) => setIntent(event.target.value)}><option>General enquiry</option><option>Book a Demo</option></select></label><label>Solution of interest<select value={solution} onChange={(event) => setSolution(event.target.value)}><option>Not Sure</option>{solutionRecords.map((item) => <option key={item.name}>{item.label}</option>)}</select></label><label>Message / requirements<textarea name="message" rows={6} required /></label><button className="button" type="submit">Open email to send →</button>{sent && <p className="contact-success" role="status">Your email app should now be open with this enquiry.</p>}</form></section></PageShell>;
}

export function SolutionPage({ solution }: { solution: SolutionRecord }) {
  return <PageShell eyebrow={solution.label} title={solution.title} intro={solution.description}><section className="inner-section solution-detail"><div className="solution-detail-intro"><p className="section-label">Built for {solution.name.toLowerCase()} teams</p><h2>{solution.lead}</h2><p>Connect the processes, information and people that keep your operation moving with a practical ERP foundation.</p><a className="button solution-contact-cta" href={`/contact?intent=demo&solution=${solution.name.toLowerCase()}#enquiry-form`}>Contact us now!</a></div><div className="detail-dashboard"><div className="detail-dashboard-top">OneERP <span>Overview</span></div><strong>Good morning, team</strong><div className="detail-kpis"><span><small>Open sales</small><b>128</b></span><span><small>Inventory status</small><b>94%</b></span><span><small>Tasks due</small><b>18</b></span></div></div></section><section className="inner-section"><p className="section-label">Capabilities</p><h2>Bring the important work together.</h2><div className="capability-grid">{solution.features.map((feature) => <article key={feature}><b>✓</b><h3>{feature}</h3><p>Keep this part of the operation visible and connected to the wider business workflow.</p></article>)}</div></section><section className="inner-section workflow-section"><p className="section-label">A connected workflow</p><h2>From the first step to a clearer outcome.</h2><div className="workflow-grid">{solution.workflow.map((step, index) => <div key={step}><b>{String(index + 1).padStart(2, "0")}</b><span>{step}</span></div>)}</div></section><section className="inner-section related-section"><p className="section-label">Relevant modules</p><h2>Explore the capabilities behind this solution.</h2><div className="related-links">{solution.modules.map((anchor) => { const module = moduleRecords.find((item) => item[2] === anchor); return module ? <a href={`/modules#${anchor}`} key={anchor}>{module[1]} →</a> : null; })}</div></section><section className="inner-section faq-page"><p className="section-label">Questions</p>{solution.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section><section className="inner-band"><div><p className="section-label">Ready to explore?</p><h2>Talk through your {solution.name.toLowerCase()} requirements.</h2></div><a className="button solution-contact-cta" href={`/contact?intent=demo&solution=${solution.name.toLowerCase()}#enquiry-form`}>Contact us now!</a></section></PageShell>;
}
