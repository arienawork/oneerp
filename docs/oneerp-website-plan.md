# OneERP Malaysia Website — Implementation Brief

## Delivered direction

The production homepage implements **Concept A: ERP Command Centre**, with the industry selector from Concept B placed immediately after the connected-business story. The visual system is light, enterprise-focused and product-led, using a code-built ERP dashboard instead of stock imagery.

## Routes

- `/` — production-ready Concept A homepage
- `/concept-a` — Command Centre comparison route
- `/concept-b` — Industry First comparison route
- `/concept-c` — Business Transformation comparison route

All routes reuse the same responsive component architecture and have distinct hero messaging.

## Content and asset handover required

Before launch, replace all clearly marked placeholders with verified OneERP material:

- Approved OneERP logo files, brand colour values and font guidance
- Customer logos and permission to display them
- Credible customer story, customer identity, quote and measurable outcome
- Verified integrations and permitted brand assets
- Correct demo-form destination, business email, phone number, address and company/copyright details
- Product screenshots if the illustrative dashboard should be replaced with real UI

The supplied audit reported inconsistent historic footer/contact details. No contact data has been guessed or copied into this implementation.

## Engineering notes

- Built as Next.js + TypeScript with no additional UI dependencies.
- Interactive industry and module selectors use keyboard-accessible buttons and `aria-selected` state.
- Layouts adapt at desktop, tablet and mobile breakpoints, with mobile navigation and horizontally scrollable industry tabs.
- Animation is intentionally restrained and disabled for visitors who prefer reduced motion.
- Metadata, semantic regions and a single homepage H1 are in place.

## Local verification

Node.js is not installed in the implementation environment, so automated verification could not run here. On a Node-enabled machine:

```bash
npm install
npm run dev
npm run build
```

Review the four routes at 375px, 430px, 768px, 1024px, 1280px and 1440px+; test the menu, industry/module selection, keyboard focus, and the reduced-motion browser preference.
