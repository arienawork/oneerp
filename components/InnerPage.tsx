"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { useContactEmail } from "@/lib/useContactEmail";
import { Header } from "@/components/SiteExperience";
import { AboutParallaxContent } from "@/components/ui/text-parallax-content-scroll";
import FlowArt, { FlowSection } from "@/components/ui/story-scroll";
import { moduleRecords, solutionRecords, type SolutionRecord } from "@/lib/siteData";

type PageKind = "solutions" | "modules" | "about" | "contact";

export function Footer() {
  return <footer className="inner-footer"><div className="footer-main"><div className="footer-intro"><a className="brand" href="/"><img className="logo-image" src="/oneerp-logo-footer.svg" alt="OneERP" /></a><p>OneERP is an ERP and business management solution that helps businesses connect their work in one platform.</p><a className="footer-phone" href="tel:+601120658521">⌕&nbsp;&nbsp;+60-1120658521</a></div><div className="footer-contact"><h3>Contact</h3><p><strong>Malaysia Office</strong></p><p>LMS Building Wisma LMS No.6, Jalan Abd. Rahman Idris, Off, Jalan Raja Muda Abdul Aziz, 50300 Kuala Lumpur, Wilayah Persekutuan, Malaysia</p><a href="mailto:info@oneerp.com">✉&nbsp;&nbsp;info@oneerp.com</a></div><div><h3>Explore OneERP</h3><a href="/module">ERP Modules</a><a href="/solutions">Industries</a><a href="/about#implementation">Implementation</a><a href="/contact">More Details</a></div></div><div className="copyright">© {new Date().getFullYear()} OneERP. All rights reserved.</div></footer>;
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

const moduleStoryData = [
  {
    number: "01",
    label: "Accounting & Finance",
    anchor: "accounting-finance",
    titleLines: ["Accounting", "& Finance"],
    bg: "#0c0f17",
    color: "#ffffff",
    hrClass: "border-white/40",
    ctaClass: "bg-white text-[#0c0f17] hover:bg-neutral-200",
    description: "Bring financial control, cash flow and reporting into one connected view.",
    features: [
      { name: "General ledger", description: "Complete multi-currency general ledger with real-time audit trails and automated reconciliations." },
      { name: "Payables & receivables", description: "Streamlined invoice processing, automated customer ageing tracking and cash flow forecasting." },
      { name: "Budgeting", description: "Flexible departmental budgets, real-time variance alerts and cost-centre tracking." },
      { name: "Financial reports", description: "Instant P&L statements, balance sheets, cash flow tracking and tax-ready statutory exports." },
    ],
    tagline: "Real-time ledger, tax and cash flow clarity connected directly with business operations.",
  },
  {
    number: "02",
    label: "Inventory & Warehouse",
    anchor: "inventory-warehouse",
    titleLines: ["Inventory", "& Warehouse"],
    bg: "#ef202c",
    color: "#ffffff",
    hrClass: "border-white/40",
    ctaClass: "bg-white text-[#ef202c] hover:bg-neutral-100",
    description: "Know what you have, where it is and when to replenish it.",
    features: [
      { name: "Stock tracking", description: "Real-time batch, serial number and expiry tracking across every storage location." },
      { name: "Multi-location", description: "Centralized multi-warehouse management with automated inter-branch stock transfers." },
      { name: "Replenishment", description: "Intelligent reorder points, safety stock calculations and automated purchase triggers." },
      { name: "MRP", description: "Material requirements planning synchronised directly with production and sales orders." },
    ],
    tagline: "Total stock visibility and warehouse velocity from receiving to customer dispatch.",
  },
  {
    number: "03",
    label: "Sales & CRM",
    anchor: "sales-crm",
    titleLines: ["Sales", "& CRM"],
    bg: "#f5f0e8",
    color: "#0a0a0a",
    hrClass: "border-black/40",
    ctaClass: "bg-black text-white hover:bg-neutral-800",
    description: "Keep every lead, quotation and customer conversation connected.",
    features: [
      { name: "Leads", description: "Omni-channel lead capture, automated routing and conversion milestone tracking." },
      { name: "Opportunities", description: "Visual pipeline management with stage win-probabilities and revenue forecasting." },
      { name: "Quotations", description: "Fast quote generation with configured price lists, margin alerts and approval rules." },
      { name: "Sales orders", description: "Seamless conversion from quote to order with inventory checks and billing sync." },
    ],
    tagline: "Turn pipeline opportunities into closed orders with shared customer history.",
  },
  {
    number: "04",
    label: "Purchasing & Supplier Management",
    anchor: "purchasing",
    titleLines: ["Purchasing", "& Suppliers"],
    bg: "#1a3de8",
    color: "#ffffff",
    hrClass: "border-white/40",
    ctaClass: "bg-white text-[#1a3de8] hover:bg-neutral-200",
    description: "Create a clearer buying process from request to supplier management.",
    features: [
      { name: "Requisitions", description: "Departmental purchase requests with multi-level approval matrices and budget checks." },
      { name: "RFQs", description: "Automated requests for quotations, vendor comparison matrices and bid evaluation." },
      { name: "Purchase orders", description: "End-to-end PO lifecycle tracking from issuance to delivery confirmation and 3-way matching." },
      { name: "Suppliers", description: "Comprehensive supplier scoring, vendor compliance records and active contract management." },
    ],
    tagline: "Transparent procurement workflows that keep purchasing costs under control.",
  },
  {
    number: "05",
    label: "Manufacturing & Production Planning",
    anchor: "manufacturing",
    titleLines: ["Manufacturing", "& Planning"],
    bg: "#18191c",
    color: "#ffffff",
    hrClass: "border-white/40",
    ctaClass: "bg-white text-[#18191c] hover:bg-neutral-200",
    description: "Plan production, control materials and monitor work in progress.",
    features: [
      { name: "Bills of materials", description: "Multi-level BOMs with scrap allowances, operations routing and revision control." },
      { name: "Work orders", description: "Real-time shop-floor work orders, machine capacity tracking and actual vs standard costing." },
      { name: "Scheduling", description: "Interactive Gantt visualisations for work center loads, lead times and bottlenecks." },
      { name: "Quality control", description: "In-line inspections, quality checkpoints, defect logging and compliance reports." },
    ],
    tagline: "Synchronize raw materials, machine capacity and shop-floor execution in real time.",
  },
  {
    number: "06",
    label: "HR & Payroll",
    anchor: "hr-payroll",
    titleLines: ["HR &", "Payroll"],
    bg: "#064e3b",
    color: "#ffffff",
    hrClass: "border-white/40",
    ctaClass: "bg-white text-[#064e3b] hover:bg-neutral-200",
    description: "Support employee information, time and people operations in one place.",
    features: [
      { name: "Employee records", description: "Centralized personnel profiles, digital documents and company organization charts." },
      { name: "Attendance", description: "Integrated biometric clock-in, mobile attendance, shift schedules and overtime rules." },
      { name: "Leave", description: "Automated leave entitlement policies, holiday calendars and manager approval flows." },
      { name: "Payroll", description: "Automated salary processing with statutory deductions, direct bank files and digital payslips." },
    ],
    tagline: "Empower people operations while ensuring statutory compliance and accurate payroll.",
  },
  {
    number: "07",
    label: "Project Management",
    anchor: "project-management",
    titleLines: ["Project", "Management"],
    bg: "#ede9df",
    color: "#111111",
    hrClass: "border-black/40",
    ctaClass: "bg-black text-white hover:bg-neutral-800",
    description: "Coordinate work, resources and delivery with shared project context.",
    features: [
      { name: "Planning", description: "Project work breakdown structures, milestones, dependencies and sprint planning." },
      { name: "Tasks", description: "Interactive Kanban boards, task assignment, progress tracking and checklists." },
      { name: "Time tracking", description: "Real-time timesheet logging, billable vs non-billable categorization and team allocation." },
      { name: "Billing", description: "Milestone-based billing schedules, progress claims and live project profitability analysis." },
    ],
    tagline: "Deliver projects on schedule and budget with clear resource allocation.",
  },
  {
    number: "08",
    label: "CRM & Helpdesk",
    anchor: "helpdesk",
    titleLines: ["CRM &", "Helpdesk"],
    bg: "#4c1d95",
    color: "#ffffff",
    hrClass: "border-white/40",
    ctaClass: "bg-white text-[#4c1d95] hover:bg-neutral-200",
    description: "Give service teams structured ways to manage customer support.",
    features: [
      { name: "Tickets", description: "Multi-channel ticket intake from email, portal and chat with automated routing." },
      { name: "SLAs", description: "Configurable response and resolution SLAs with automated escalation warnings." },
      { name: "Knowledge base", description: "Searchable self-service articles, troubleshooting guides and standard resolutions." },
      { name: "Escalations", description: "Multi-tier support escalation workflows, supervisor alerts and CSAT tracking." },
    ],
    tagline: "Resolve customer inquiries faster with connected service tickets and customer history.",
  },
  {
    number: "09",
    label: "E-commerce & Online Sales",
    anchor: "ecommerce",
    titleLines: ["E-Commerce", "& Online"],
    bg: "#c2410c",
    color: "#ffffff",
    hrClass: "border-white/40",
    ctaClass: "bg-white text-[#c2410c] hover:bg-neutral-200",
    description: "Connect online orders with product, inventory and fulfilment workflows.",
    features: [
      { name: "Product catalogue", description: "Unified product descriptions, variants, pricing tiers and real-time stock sync." },
      { name: "Orders", description: "Automated online order ingestion, payment validation and automated order routing." },
      { name: "Fulfilment", description: "Pick-pack-ship logistics dispatch integrated with major courier shipping partners." },
      { name: "Payments", description: "Integrated payment gateway support with automated billing reconciliation and refunds." },
    ],
    tagline: "Bridge online sales channels directly into inventory, dispatch and financial ledgers.",
  },
  {
    number: "10",
    label: "Reporting & Analytics",
    anchor: "reporting-analytics",
    titleLines: ["Reporting", "& Analytics"],
    bg: "#0a0e1a",
    color: "#ffffff",
    hrClass: "border-white/40",
    ctaClass: "bg-white text-[#0a0e1a] hover:bg-neutral-200",
    description: "Turn operational data into dashboards, KPIs and clearer decisions.",
    features: [
      { name: "Dashboards", description: "Role-based executive, operational and departmental interactive dashboards." },
      { name: "KPIs", description: "Real-time business metrics tracking revenue, margins, turnaround time and utilization." },
      { name: "Reports", description: "Comprehensive scheduled reporting with automated PDF/Excel distribution." },
      { name: "Data export", description: "Enterprise REST APIs, automated CSV exports and BI data warehouse links." },
    ],
    tagline: "Turn cross-departmental operations into actionable insights and strategic clarity.",
  },
];

export function ModulesPage() {
  return (
    <PageShell
      tone="modules-page"
      eyebrow="OneERP ERP modules"
      title="Everything your business needs. Connected."
      intro="Explore the functional modules that help finance, operations, sales and management work from shared business information."
    >
      <FlowArt aria-label="OneERP Modules Story Scroll">
        {moduleStoryData.map((module) => (
          <FlowSection
            key={module.anchor}
            id={module.anchor}
            aria-label={`OneERP ${module.label}`}
            style={{ backgroundColor: module.bg, color: module.color }}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.2em]">
                {module.number} — OneERP {module.label}
              </p>
              <span className="text-xs font-mono uppercase tracking-[0.15em] opacity-60">
                Module {module.number} / 10
              </span>
            </div>

            <hr className={`my-[2vw] border-none border-t ${module.hrClass}`} />

            <div>
              <h2 className="text-[clamp(2.75rem,8.5vw,9.5rem)] font-bold leading-[0.85] uppercase tracking-tight">
                {module.titleLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </div>

            <hr className={`my-[2vw] border-none border-t ${module.hrClass}`} />

            <p className="max-w-[58ch] text-[clamp(1rem,2.1vw,1.85rem)] font-normal leading-relaxed">
              {module.description}{" "}
              <span className="opacity-80">
                OneERP keeps relevant information connected with the wider business workflow, helping teams work from shared context.
              </span>
            </p>

            <hr className={`my-[2vw] border-none border-t ${module.hrClass}`} />

            <div className="flex flex-wrap gap-[3vw]">
              {module.features.map((feat) => (
                <div className="min-w-[180px] flex-1" key={feat.name}>
                  <p className="mb-2 text-sm font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <span className="opacity-60">✓</span> {feat.name}
                  </p>
                  <p className="text-[clamp(0.85rem,1.25vw,1.05rem)] leading-relaxed opacity-75">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>

            <hr className={`my-[2vw] border-none border-t ${module.hrClass}`} />

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-[1vw]">
              <p className="max-w-[50ch] text-[clamp(0.95rem,1.4vw,1.25rem)] font-normal leading-relaxed opacity-90">
                {module.tagline}
              </p>
              <a
                href={`/contact?intent=demo&module=${module.anchor}#enquiry-form`}
                className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-xs uppercase tracking-[0.14em] transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg ${module.ctaClass}`}
              >
                Discuss this module <span aria-hidden="true">→</span>
              </a>
            </div>
          </FlowSection>
        ))}
      </FlowArt>
    </PageShell>
  );
}

function LegacyAboutPage() {
  return <PageShell eyebrow="About OneERP" title="A clearer way to connect your business." intro="OneERP helps organisations bring financial, operational and customer information into one connected platform, supported by a considered implementation approach."><section className="inner-section about-grid"><div><p className="section-label">Our purpose</p><h2>Make everyday business information easier to act on.</h2><p>Disconnected tools and repeated handoffs make it harder for teams to see what is happening. OneERP brings the right context together so people can work from a shared operational view.</p><p>Every implementation starts with understanding the organisation, its processes and the outcomes it needs to improve.</p></div><div className="about-card"><strong>One connected platform</strong><span>Finance, inventory, sales, purchasing, people and reporting in one environment.</span><strong>Practical delivery</strong><span>Requirements discovery, configuration, training and ongoing support shaped around your team.</span></div></section><section id="implementation" className="inner-section implementation-page"><p className="section-label">Implementation</p><h2>From requirements to go-live.</h2><div className="process-grid">{[["01", "Assess", "Understand objectives and operational priorities."], ["02", "Gather", "Map processes, challenges and the work that matters."], ["03", "Implement", "Configure OneERP around your business workflows."], ["04", "Optimise", "Train teams, launch and continue improving together."]].map(([number, heading, text]) => <article key={number}><b>{number}</b><h3>{heading}</h3><p>{text}</p></article>)}</div></section><section className="inner-band"><div><p className="section-label">Start a conversation</p><h2>Let’s discuss how your business works.</h2></div><a className="button" href="/contact">Contact OneERP</a></section></PageShell>;
}

export function AboutPage() {
  return <main id="top" className="inner-page about-page"><Header /><AboutParallaxContent /><Footer /></main>;
}

export function ContactPage() {
  const { send: sendContact, status: contactStatus } = useContactEmail();
  const [intent, setIntent] = useState("General enquiry");
  const [solution, setSolution] = useState("Not Sure");
  useEffect(() => { const params = new URLSearchParams(window.location.search); if (params.get("intent") === "demo") setIntent("Book a Demo"); const match = solutionRecords.find((item) => item.name.toLowerCase() === params.get("solution")); if (match) setSolution(match.label); }, []);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void sendContact({
      from_name: String(data.get("name") || ""),
      from_email: String(data.get("email") || ""),
      reply_to: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      phone: String(data.get("phone") || ""),
      subject: `OneERP: ${intent}`,
      enquiry_type: intent,
      solution,
      message: String(data.get("message") || ""),
    });
  };
  return <PageShell tone="contact-page" eyebrow="Contact OneERP" title="Tell us what you want to connect." intro="Share your business requirements and the right OneERP team will follow up. Complete the form to send your enquiry directly to our team."><section id="enquiry-form" className="inner-section contact-layout"><div><p className="section-label">Malaysia office</p><h2>Let’s start with your questions.</h2><p>For product, implementation or partnership enquiries, contact us and include the areas you want to bring together.</p><p><a href="mailto:info@oneerp.com">info@oneerp.com</a><br /><a href="tel:+601120658521">+60-11 2065 8521</a></p><p>LMS Building Wisma LMS No.6, Jalan Abd. Rahman Idris, Off Jalan Raja Muda Abdul Aziz, 50300 Kuala Lumpur, Malaysia</p><iframe className="contact-map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248.9827124638086!2d101.7019725235889!3d3.167381747086348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc48216bc65173%3A0x3c500df88a372cfe!2sLMS%20Building!5e0!3m2!1sen!2smy!4v1791431853621!5m2!1sen!2smy" title="OneERP Malaysia office location" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /></div><form className="inner-form" onSubmit={submit}><label>Full name<input name="name" required autoComplete="name" /></label><label>Company / organisation<input name="company" required autoComplete="organization" /></label><div className="form-two"><label>Email<input name="email" type="email" required autoComplete="email" /></label><label>Phone <small>(optional)</small><input name="phone" type="tel" autoComplete="tel" /></label></div><label>Enquiry type<select value={intent} onChange={(event) => setIntent(event.target.value)}><option>General enquiry</option><option>Book a Demo</option></select></label><label>Solution of interest<select value={solution} onChange={(event) => setSolution(event.target.value)}><option>Not Sure</option>{solutionRecords.map((item) => <option key={item.name}>{item.label}</option>)}</select></label><label>Message / requirements<textarea name="message" rows={6} required /></label><button className="button" type="submit" disabled={contactStatus === "sending"} aria-busy={contactStatus === "sending"}>{contactStatus === "sending" ? "Sending..." : "Send enquiry"} <span aria-hidden="true">→</span></button>{contactStatus === "success" && <p className="contact-success" role="status">Thank you! Your enquiry has been sent to our team.</p>}{contactStatus === "error" && <p className="contact-error" role="alert">We could not send your enquiry. Please try again or email <a href="mailto:info@oneerp.com">info@oneerp.com</a>.</p>}</form></section></PageShell>;
}

function SolutionWorkflow({ steps }: { steps: string[] }) {
  const workflowRef = useRef<HTMLDivElement>(null);
  const visible = useInView(workflowRef, { amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!visible || reducedMotion || steps.length < 2) return;
    setActiveStep(0);
    const timer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % steps.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [visible, reducedMotion, steps.length]);

  const animate = visible && !reducedMotion;
  return <div ref={workflowRef} className="workflow-grid solution-workflow" role="list" aria-label="Workflow from start to finish">
    {steps.map((step, index) => <div
      key={step}
      role="listitem"
      className={`solution-workflow-step ${animate && index === activeStep ? "is-active" : ""} ${animate && index < activeStep ? "is-complete" : ""}`}
    ><b>{String(index + 1).padStart(2, "0")}</b><span>{step}</span><i className="solution-workflow-progress" aria-hidden="true" /></div>)}
  </div>;
}

export function SolutionPage({ solution }: { solution: SolutionRecord }) {
  return <PageShell eyebrow={solution.label} title={solution.title} intro={solution.description}><section className="inner-section solution-detail"><div className="solution-detail-intro"><p className="section-label">Built for {solution.name.toLowerCase()} teams</p><h2>{solution.lead}</h2><p>Connect the processes, information and people that keep your operation moving with a practical ERP foundation.</p><a className="button solution-contact-cta" href={`/contact?intent=demo&solution=${solution.name.toLowerCase()}#enquiry-form`}>Contact us now!</a></div><div className="detail-dashboard"><div className="detail-dashboard-top">OneERP <span>Overview</span></div><strong>Good morning, team</strong><div className="detail-kpis"><span><small>Open sales</small><b>128</b></span><span><small>Inventory status</small><b>94%</b></span><span><small>Tasks due</small><b>18</b></span></div></div></section><section className="inner-section"><p className="section-label">Capabilities</p><h2>Bring the important work together.</h2><div className="capability-grid">{solution.features.map((feature) => <article key={feature}><b>✓</b><h3>{feature}</h3><p>Keep this part of the operation visible and connected to the wider business workflow.</p></article>)}</div></section><section className="inner-section workflow-section"><p className="section-label">A connected workflow</p><h2>From the first step to a clearer outcome.</h2><SolutionWorkflow steps={solution.workflow} /></section><section className="inner-section faq-page"><p className="section-label">Questions</p>{solution.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section><section className="inner-band"><div><p className="section-label">Ready to explore?</p><h2>Talk through your {solution.name.toLowerCase()} requirements.</h2></div><a className="button solution-contact-cta" href={`/contact?intent=demo&solution=${solution.name.toLowerCase()}#enquiry-form`}>Contact us now!</a></section></PageShell>;
}
