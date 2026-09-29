"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "production" | "command" | "industry" | "transformation";
type Module = readonly [string, string, string, readonly string[]];

const industries = [
  { name: "Manufacturing", label: "Manufacturing ERP", lead: "Plan production. Control materials. Keep every operation moving.", description: "OneERP helps manufacturing teams connect procurement, inventory, production, costing and financial information in one ERP environment.", features: ["Production planning", "Bill of materials", "Material requirements", "Shop floor visibility"] },
  { name: "Distribution", label: "Distribution ERP", lead: "Move stock with confidence across warehouses, channels and customers.", description: "OneERP brings warehouse operations, purchasing, sales orders and inventory information into a connected operational view.", features: ["Warehouse operations", "Purchasing", "Sales orders", "Inventory visibility"] },
  { name: "Retail", label: "Retail ERP", lead: "Give every store and sales channel one clear view of the business.", description: "OneERP helps retail teams connect point of sale, stock, customer and billing information across their operations.", features: ["Point of sale", "Multi-store stock", "Customer management", "Billing"] },
  { name: "Agriculture", label: "Agriculture ERP", lead: "Bring field operations, crop information and business planning into one place.", description: "OneERP helps agriculture businesses organise field, purchasing and operational reporting information in a connected system.", features: ["Crop-cycle tracking", "Field locations", "Purchasing", "Operational reporting"] },
  { name: "Education", label: "Education ERP", lead: "Centralize student records, programmes and day-to-day administration.", description: "OneERP helps education providers bring student, programme and administrative information into one operational platform.", features: ["Student enrolment", "Course schedules", "Document records", "Learning management"] },
  { name: "Healthcare", label: "Healthcare ERP", lead: "Connect patient operations, appointments, medical stock and billing.", description: "OneERP helps healthcare teams connect operational, appointment, stock and billing information in a shared system.", features: ["Patient records", "Appointment scheduling", "Medical inventory", "Operational billing"] },
  { name: "Nonprofit", label: "Nonprofit ERP", lead: "Give members, programmes and resources a more connected operational foundation.", description: "OneERP helps nonprofit teams organise member, programme, resource and financial reporting information in one place.", features: ["Member records", "Volunteer tracking", "Grant monitoring", "Financial reporting"] },
];

const modules = [
  ["01", "Accounting & Finance", "Bring financial control, cash flow and reporting into one connected view.", ["General ledger", "Payables & receivables", "Budgeting", "Financial reports"]],
  ["02", "Inventory & Warehouse", "Know what you have, where it is and when to replenish it.", ["Stock tracking", "Multi-location", "Replenishment", "MRP"]],
  ["03", "Sales & CRM", "Keep every lead, quotation and customer conversation connected.", ["Leads", "Opportunities", "Quotations", "Sales orders"]],
  ["04", "Purchasing", "Create a clearer buying process from request to supplier management.", ["Requisitions", "RFQs", "Purchase orders", "Suppliers"]],
  ["05", "Manufacturing", "Plan production, control materials and monitor work in progress.", ["Bills of materials", "Work orders", "Scheduling", "Quality control"]],
  ["06", "HR & Payroll", "Support employee information, time and people operations in one place.", ["Employee records", "Attendance", "Leave", "Payroll"]],
  ["07", "Projects", "Coordinate work, resources and delivery with shared project context.", ["Planning", "Tasks", "Time tracking", "Billing"]],
  ["08", "CRM & Helpdesk", "Give service teams structured ways to manage customer support.", ["Tickets", "SLAs", "Knowledge base", "Escalations"]],
  ["09", "E-commerce", "Connect online orders with product, inventory and fulfilment workflows.", ["Product catalogue", "Orders", "Fulfilment", "Payments"]],
  ["10", "Reporting & Analytics", "Turn operational data into dashboards, KPIs and clearer decisions.", ["Dashboards", "KPIs", "Reports", "Data export"]],
] as const;

const benefits = [
  ["◌", "Reduce manual work", "Replace repeated handoffs and disconnected updates with shared operational workflows."],
  ["↗", "Improve real-time visibility", "See sales, inventory, finance and operational context from a shared source of truth."],
  ["⌘", "Adapt as you grow", "Shape forms, fields and workflows around the way your organisation operates."],
  ["◎", "Connect departments", "Keep finance, sales, purchasing, operations and management working with the same context."],
  ["□", "Improve inventory control", "Make stock, replenishment and location information easier to act on."],
  ["⟲", "Make faster decisions", "Use dashboards, KPIs and reporting to turn activity into clearer next steps."],
];

const faqs = [
  ["What is OneERP?", "OneERP is an integrated enterprise resource planning system that brings key business functions and information into one connected platform."],
  ["What can OneERP help businesses manage?", "OneERP is designed to support connected accounting, finance, inventory, sales, purchasing and operational workflows."],
  ["Who is OneERP designed for?", "OneERP is designed for businesses that want to replace disconnected tools and spreadsheets with connected business information and workflows."],
  ["What ERP modules are available in OneERP?", "Available modules include accounting and finance, inventory and warehouse, sales and CRM, purchasing, manufacturing, HR and payroll, projects, helpdesk, e-commerce, reporting and analytics."],
  ["Can OneERP integrate with existing business systems?", "Integration capabilities and supported partners can be discussed with the OneERP team based on your business requirements."],
  ["How does OneERP implementation work?", "The OneERP implementation approach includes assessing requirements, gathering process details, mapping and configuring workflows, then supporting go-live and ongoing optimisation."],
  ["What industries can use OneERP?", "OneERP supports industry-specific operational needs across manufacturing, distribution, retail, agriculture, education, healthcare and nonprofit organisations."],
  ["How can I request a OneERP demo?", "Use the Book a OneERP Demo button to contact the team and discuss your business processes, ERP requirements and the areas you want to connect."],
] as const;

function Dashboard({ variant = "business" }: { variant?: string }) {
  const inventory = variant === "Manufacturing" ? "Materials on hand" : variant === "Retail" ? "Stores in sync" : "Inventory status";
  return <div className="dashboard" aria-label="Illustrative OneERP business dashboard">
    <aside><span className="dash-logo">one<span>ERP</span></span><i className="active">▦</i><i>◫</i><i>◌</i><i>◴</i><i>⚙</i></aside>
    <div className="dash-main"><div className="dash-top"><div><small>Overview</small><strong>Good morning, team</strong></div><button className="dash-user">AM</button></div>
      <div className="kpis"><div><small>Open sales</small><b>128</b><em>+12.4%</em></div><div><small>{inventory}</small><b>94%</b><em>Healthy</em></div><div><small>Tasks due</small><b>18</b><em>Today</em></div></div>
      <div className="chart-card"><div><span><small>Business performance</small><b>RM 248,500</b></span><small>Last 6 months ▾</small></div><div className="chart"><span style={{height:"34%"}}/><span style={{height:"52%"}}/><span style={{height:"44%"}}/><span style={{height:"72%"}}/><span style={{height:"62%"}}/><span style={{height:"94%"}}/></div></div>
    </div>
  </div>;
}

const orbitModules = [
  { key: "a1", number: "01", label: "Accounting", title: "Financial Control", description: "Financial records & reporting", icon: <path d="M4 9h16M6 9V7l6-4 6 4v2M7 9v8m5-8v8m5-8v8M4 20h16" /> },
  { key: "a2", number: "02", label: "Spreadsheets", title: "Business Data", description: "Centralised business information", icon: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 4v16M15 9v11" /></> },
  { key: "a3", number: "03", label: "Inventory", title: "Stock Control", description: "Inventory tracking & availability", icon: <path d="M4 7l8-4 8 4-8 4zM4 7v10l8 4 8-4V7M12 11v10" /> },
  { key: "a4", number: "04", label: "Sales", title: "Sales Management", description: "Orders, opportunities & performance", icon: <path d="M4 19V10m6 9V6m6 13v-7m6 7H2M4 8l6-5 6 5 5-5" /> },
  { key: "a5", number: "05", label: "Human Resources", title: "Workforce", description: "Employee & people management", icon: <><circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2"/><path d="M3 20c.5-4 2.7-6 6-6s5.5 2 6 6M15 15c3.2 0 5 1.7 5.5 5" /></> },
  { key: "a6", number: "06", label: "Operations", title: "Daily Processes", description: "Streamlined business operations", icon: <><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14.2 3h-4.4l-.4 2.7a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.4-1a7 7 0 0 0 2 1.2l.4 2.7h4.4l.4-2.7a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z" /></> },
] as const;

function ConnectedOrbit() {
  return <div className="connected-orbit" aria-label="OneERP unified business system">
    <div className="connected-orbit-ring" aria-hidden="true" />
    <div className="connected-orbit-inner-ring" aria-hidden="true" />
    <div className="connected-orbit-core"><div><img className="connected-orbit-logo" src="/oneerp-logo.svg" alt="OneERP"/><strong>Unified Business System</strong><p>Connect your business.<br/>Simplify your operations.</p></div></div>
    {orbitModules.map((module) => <div className={`connected-orbit-dot connected-orbit-${module.key}`} aria-hidden="true" key={`dot-${module.key}`} />)}
    {orbitModules.map((module) => <div className={`connected-orbit-node connected-orbit-${module.key}`} aria-hidden="true" key={`node-${module.key}`}><svg viewBox="0 0 24 24">{module.icon}</svg></div>)}
    {orbitModules.map((module) => <div className={`connected-orbit-label connected-orbit-${module.key}`} key={`label-${module.key}`}><small>{module.number} / {module.label}</small><b>{module.title}</b><span>{module.description}</span></div>)}
    <div className="connected-orbit-mobile-list">{orbitModules.map((module) => <div className="connected-orbit-mobile-card" key={`mobile-${module.key}`}><div className="connected-orbit-mobile-icon"><svg viewBox="0 0 24 24">{module.icon}</svg></div><div><small>{module.number} / {module.label}</small><b>{module.title}</b><span>{module.description}</span></div></div>)}</div>
  </div>;
}


function Logo({ footer = false }: { footer?: boolean }) {
  return <img className="logo-image" src={footer ? "/oneerp-logo-footer.svg" : "/oneerp-logo.svg"} alt="OneERP — Manage Your Business With Us" />;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header><a className="brand" href="#top" aria-label="OneERP home"><Logo /></a><button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-nav">{open ? "×" : "☰"}<span className="sr-only">Menu</span></button><nav id="primary-nav" className={open ? "open" : ""}><a href="#solutions">Solutions</a><a href="#industries">Industries</a><a href="#modules">Modules</a><a href="#why">Why OneERP</a><a href="#contact">Contact</a><a className="button nav-cta" href="#demo">Book a OneERP Demo</a></nav></header>
}

export function SiteExperience({ mode }: { mode: Mode }) {
  const rootRef = useRef<HTMLElement>(null);
  const [industry, setIndustry] = useState(industries[0]);
  const [module, setModule] = useState<Module>(modules[0]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.querySelector("footer#contact")?.removeAttribute("id");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.classList.add("motion-ready");
    const text = root.querySelectorAll<HTMLElement>(
      "h1, h2, .intro, .section-label, .section-heading > p, .industry-panel h3, .module-feature h3, .benefit-grid h3, .implementation h3, .cta h2, .cta > div > p"
    );
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.16, rootMargin: "0px 0px -40px" }
    );
    text.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [module]);
  const isIndustry = mode === "industry";
  const isTransformation = mode === "transformation";
  const heroTitle = <>One ERP platform.<br/><em>Every part</em> of your business.</>;
  return <main id="top" ref={rootRef}><Header />
    {mode !== "production" && <div className="preview-banner">Preview concept: <b>{mode === "command" ? "A — ERP Command Centre" : mode === "industry" ? "B — Industry First" : "C — Business Transformation"}</b><a href="/">View production homepage →</a></div>}
    <section className={`hero ${isTransformation ? "hero-transform" : ""}`}><div className="hero-copy"><p className="eyebrow">Integrated ERP software for Malaysian businesses</p><h1>{heroTitle}</h1><p className="intro">Connect accounting, finance, inventory, sales, purchasing and operations in one integrated ERP system. OneERP helps teams work with connected business data instead of disconnected tools and spreadsheets.</p><div className="actions"><a className="button" href="#demo">Book a OneERP Demo <span>→</span></a><a className="text-link" href="#modules">Explore ERP Modules <span>↓</span></a></div></div>
      {isTransformation ? <div className="transformation"><div className="before"><small>Before OneERP</small><span>Spreadsheets</span><span>Manual handoffs</span><span>Disconnected tools</span></div><div className="transform-arrow">→<b>one<span>ERP</span></b>→</div><div className="after"><small>With OneERP</small><span>Shared data</span><span>Connected workflows</span><span>Clear visibility</span></div></div> : <div className="hero-visual">{isIndustry && <div className="industry-pill">{industry.name} operations</div>}<Dashboard variant={isIndustry ? industry.name : "business"}/><div className="orbit orbit-one">Finance</div><div className="orbit orbit-two">Inventory</div><div className="orbit orbit-three">Analytics</div></div>}</section>
    <section className="trust"><p>One connected platform for the work that keeps business moving</p><div><span>FINANCE</span><span>INVENTORY</span><span>SALES</span><span>OPERATIONS</span><span>REPORTING</span></div><small>Customer logos and testimonials will be added only when approved by OneERP.</small></section>
    <section id="solutions" className="problem section"><div className="section-label">What is OneERP?</div><div className="problem-grid"><div><h2>Your business should not run on <em>disconnected systems.</em></h2><p>OneERP is an integrated enterprise resource planning system that brings key business functions into one connected platform. It helps businesses manage financial, operational and business information without relying on multiple disconnected systems.</p><p>When important work lives across separate applications, teams spend more time chasing information than moving the business forward.</p><a className="text-link" href="#modules">Explore ERP Modules <span>→</span></a></div><ConnectedOrbit /></div></section>
    <section id="industries" className="section explorer"><div className="section-heading"><div><div className="section-label">ERP solutions by industry</div><h2>Built around the way <em>your industry</em> works.</h2></div><p>One platform, adapted to the operational needs that matter to your team.</p></div><div className="industry-layout"><div className="industry-tabs" role="tablist" aria-label="ERP solutions by industry">{industries.map((item) => <button id={`tab-${item.name}`} role="tab" aria-controls={`panel-${item.name}`} aria-selected={industry.name === item.name} className={industry.name === item.name ? "selected" : ""} onClick={() => setIndustry(item)} key={item.name}>{item.label}<span>→</span></button>)}</div><div className="industry-panel" id={`panel-${industry.name}`} role="tabpanel" aria-labelledby={`tab-${industry.name}`}><div><p className="eyebrow">{industry.label}</p><h3>{industry.lead}</h3><p>{industry.description}</p><ul>{industry.features.map((feature) => <li key={feature}>✓ {feature}</li>)}</ul><a className="button ghost" href="#demo">Book a OneERP Demo <span>→</span></a></div><Dashboard variant={industry.name}/></div></div><div className="industry-crawlable sr-only">{industries.map((item) => <article key={item.name}><h3>{item.label}</h3><p>{item.description}</p><ul>{item.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></article>)}</div></section>
    <section id="modules" className="modules section">
      <div className="section-heading"><div><div className="section-label">OneERP ERP modules</div><h2>Everything your business needs. <em>Connected.</em></h2></div><p>Select a module to explore how each part of the platform supports your wider operation.</p></div>
      <div className="module-layout">
        <div className="module-grid">{modules.map((item) => <button onClick={() => setModule(item)} className={module[1] === item[1] ? "selected" : ""} key={item[1]}><small>{item[0]}</small><b>{item[1]}</b><span>↗</span></button>)}</div>
        <div className="module-feature" key={module[0]}>
          <div className="module-number">{module[0]}</div><p className="eyebrow">OneERP {module[1]}</p><h3>{module[1]} that works with the rest of your business.</h3><p>{module[2]} OneERP keeps relevant information connected with the wider business workflow, helping teams work from shared context.</p><div className="module-tags">{module[3].map((capability) => <span key={capability}>{capability}</span>)}</div><a className="text-link" href="#demo">Book a OneERP Demo <span>→</span></a>
        </div>
      </div>
    </section>
    <section id="why" className="section benefits"><div className="center-heading"><div className="section-label">04 — Why OneERP</div><h2>Built to grow with <em>your business.</em></h2></div><div className="benefit-grid">{benefits.map(([icon, title, text]) => <article key={title}><i>{icon}</i><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="operational-view section"><div><div className="section-label">05 — Flexible operations</div><h2>OneERP adapts to the way <em>you work.</em></h2><p>Configure the information and workflows your teams need, then turn everyday activity into a clearer operational view.</p><ul><li>Custom fields and configurable forms</li><li>Role-based workflows and print formats</li><li>Dashboards, KPIs, reports and data export</li></ul><a className="text-link" href="#demo">Book a OneERP Demo <span>→</span></a></div><div className="insight-card" aria-label="Illustrative operational reporting panel"><div><small>Operational visibility</small><b>Today at a glance</b></div><div className="insight-kpis"><span><small>Orders</small><b>128</b><em>On track</em></span><span><small>Stock cover</small><b>94%</b><em>Healthy</em></span><span><small>Tasks</small><b>18</b><em>Due today</em></span></div><div className="insight-bars" aria-hidden="true"><span/><span/><span/><span/><span/></div><p><i/> Shared data helps teams move from activity to action.</p></div></section>
    <section id="implementation" className="implementation section"><div><div className="section-label">06 — Implementation</div><h2>From requirements <em>to go-live.</em></h2><p>A considered approach that brings the right people, processes and technology together.</p></div><ol><li><b>01</b><h3>Assess</h3><p>Understand business objectives and operational priorities.</p></li><li><b>02</b><h3>Gather requirements</h3><p>Identify processes, challenges and the work that matters.</p></li><li><b>03</b><h3>Map &amp; implement</h3><p>Configure OneERP around your business workflows.</p></li><li><b>04</b><h3>Go live &amp; optimise</h3><p>Train teams, launch and continue improving together.</p></li></ol></section>
    <section className="case-study section"><div className="case-placeholder"><p className="eyebrow">Customer story — pending approval</p><h2>Proof that deserves <em>real detail.</em></h2><p>Customer results, testimonials and metrics will be published only with verified context, a substantiated source and customer approval.</p><a className="text-link" href="#demo">Book a OneERP Demo <span>→</span></a></div><div className="metric-placeholder"><span>VERIFIED<br/>RESULTS</span><span>CUSTOMER<br/>CONTEXT</span><span>SOURCE<br/>PENDING APPROVAL</span></div></section>
    <section className="faq section" aria-labelledby="faq-heading"><div className="section-heading"><div><div className="section-label">OneERP FAQ</div><h2 id="faq-heading">Frequently asked questions <em>about OneERP.</em></h2></div><p>Clear answers to common questions about the OneERP platform, modules and implementation approach.</p></div><div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} open={openFaq === index} onToggle={(event) => setOpenFaq(event.currentTarget.open ? index : null)}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    <section id="demo" className="cta"><div><p>Talk to our team about your current business processes, ERP requirements and the areas you want to connect.</p><a className="button light" href="mailto:info@oneerp.com">Book a OneERP Demo <span>→</span></a><small>We will help you start the conversation with the right OneERP team.</small></div><span className="cta-ring-hover" aria-hidden="true" /></section>
    <footer id="contact"><a className="back-to-top" href="#top" aria-label="Back to top">↑</a><div className="footer-main"><div className="footer-intro"><a className="brand" href="#top"><Logo footer /></a><p>OneERP is an ERP and business management solution that helps businesses connect their work in one platform.</p><a className="footer-phone" href="tel:+601120658521">⌕&nbsp;&nbsp;+60-1120658521</a></div><div className="footer-contact"><h3>Contact</h3><p><strong>Malaysia Office</strong></p><p>LMS Building Wisma LMS No.6, Jalan Abd. Rahman Idris, Off, Jalan Raja Muda Abdul Aziz, 50300 Kuala Lumpur, Wilayah Persekutuan, Malaysia</p><a href="mailto:info@oneerp.com">✉&nbsp;&nbsp;info@oneerp.com</a></div><div><h3>Explore OneERP</h3><a href="#modules">ERP Modules</a><a href="#industries">Industries</a><a href="#implementation">Implementation</a><a href="#demo">Book a Demo</a></div></div><div className="copyright">© {new Date().getFullYear()} OneERP. All rights reserved.</div></footer>
    <section id="contact" className="contact-section section" aria-labelledby="contact-heading"><div className="contact-intro"><div className="section-label">Contact with us</div><h2 id="contact-heading">Have any queries?<em>Ask here!</em></h2><p>Our helpline is always open to receive any inquiry or feedback. Send us a message and the right OneERP team will get back to you as soon as we can.</p><a href="mailto:info@oneerp.com">info@oneerp.com</a></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); setContactSent(true); event.currentTarget.reset(); }}><label className="enquiry-field"><span className="field-label">What can we help you with? <b>*</b></span><select name="enquiryType" defaultValue="" required><option value="" disabled>Select enquiry type</option><option>Request a product demo</option><option>Pricing &amp; quotation</option><option>Product / ERP enquiry</option><option>Technical support</option><option>Partnership / business enquiry</option><option>General enquiry</option></select><small>Choose a category so we can direct your message faster.</small></label><div className="contact-form-row"><label><span className="field-label">Your name <b>*</b></span><input name="name" placeholder="e.g. Nur Hanis" autoComplete="name" required /></label><label><span className="field-label">Work email <b>*</b></span><input name="email" type="email" placeholder="name@company.com" autoComplete="email" required /></label></div><label><span className="field-label">Subject</span><input name="subject" required /></label><label><span className="field-label">Your message <i>(optional)</i></span><textarea name="message" rows={5} /></label><button className="button" type="submit">Submit <span>→</span></button>{contactSent && <p className="contact-success" role="status">Thank you — we’ll be in touch soon.</p>}</form></section>
  </main>;
}
