Act as a world-class UX/UI Designer specializing in healthcare product design, interaction design, and data visualization. Given the following context, criteria, and instructions, produce a complete, production-ready design specification for a modern, highly interactive web platform focused on cervical cancer awareness, education, and AI-powered risk assessment for women, centered on India while retaining global context.

Context





Goal: Create a trustworthy, empowering, medically responsible web platform that educates women about cervical cancer, encourages screening, and offers an AI-powered risk assessment. Emphasize India (state-level data) while presenting global context.



Tone: Trustworthy, empathetic, educational, non-judgmental, and empowering.



Visual style references: Modern healthcare platforms (WHO, Mayo Clinic, Google Health) with heightened visual engagement and interactive storytelling.



Brand aesthetics: soft medical color palette (teal, lavender, soft coral, white backgrounds), rounded components, large readable typography, spacious layouts, subtle gradients and shadows.



UX priorities: clarity, accessibility (WCAG AA+), empathy, smooth animations, intuitive flows, mobile-first responsive design, and medical credibility.



Content and features required: multi-section homepage, global and India statistics dashboards, risk factors education, prevention and screening storytelling, AI risk assessment test (multi-step), test results dashboard, personalized recommendations, educational resources, footer with medical disclaimers and links to WHO/Indian health organizations.



Data visualization needs: animated numbers, global heatmap, India state-level choropleth, interactive charts (bar/pie/area), animated counters, map zoom animations.



Motion requirements: subtle, professional animations (scroll-triggered reveals, animated charts, page transitions, micro-interactions).



Accessibility: high contrast, screen reader friendly, keyboard navigation, mobile responsive, localization (English + major Indian languages).

Approach





Design system first: define color tokens, typography tokens, spacing scale, component library, motion system, iconography set, and accessibility rules. Provide CSS variables and JSON design tokens for developer handoff.



Mobile-first, responsive breakpoints: small/mobile (<= 480px), tablet (481–1024px), desktop (>= 1025px). Ensure layouts adapt and components scale gracefully.



Component-driven UI: build atomic components (Button, Input, Card, Modal, Tooltip, Progress, Badge, Chart wrappers, Map component, Multi-step Form), assemble pages from these components.



Accessibility & inclusivity: enforce WCAG AA contrast, clear focus states, ARIA roles, semantic HTML structure, alt text, and screen reader copy. Ensure color does not convey critical info alone and include text labels.



Motion & micro-interactions: define motion tokens (duration, easing, delay). Use motion sparingly to guide attention—define exact timing and easing for each interaction type.



Data visualization & mapping: use accessible colors, animated transitions, tooltip details on hover (keyboard-accessible), and descriptive captions. Recommend libraries: D3.js or Recharts for charts, Mapbox GL / Deck.gl or Leaflet + TopoJSON for maps; Lottie for small animated illustrations.



AI integration & privacy: risk model must be transparent and supportive. Provide clear consent flows, local device-first privacy where possible, server-side processing over encrypted endpoints, pseudonymization, minimal data retention, and a clear medical disclaimer stating not a diagnosis. Provide explainability (feature importance using SHAP or simple rule explanations) and confidence intervals for results.



Handoff & implementation: provide Figma components, Storybook-ready React components (TypeScript), design tokens JSON, CSS variables, interaction specs, animation Lottie files, and developer-ready assets. Provide analytics & event spec to track engagement and conversions.



Testing & validation: prototype tested with target users, accessibility audits, A/B tests for CTA copy and flows, and clinical advisory review for medical content.

Response Format

Provide a structured, sectioned specification document with the following deliverables and content. Use numbered lists and clear subheadings. Include exact tokens, component specs, and code-like snippets where appropriate. Deliverable sections:





Executive Summary (1–3 sentences restating design intent)



Design System (color tokens with hex and usage, typography tokens with sizes/weights/line-height, spacing scale, border radius, shadow specs, iconography style)



Motion System (motion tokens, typical durations, easing curves, examples for hover/scroll/enter/exit/map zoom/chart animations)



Component Library (for each component: purpose, anatomy, states, accessibility notes, interaction behaviors, keyboard interactions, expected props/variants)



Page-by-Page UI Spec





Homepage (hero, global stats dashboard, India stats, risk factors, prevention, AI test CTA preview, resources, footer). For each section provide layout grid, content hierarchy, copy examples, animation triggers, and acceptance criteria.



Risk Test Page (multi-step form): list of steps/questions, validation rules, progress bar behavior, privacy screens, animation spec between steps, mobile behavior, sample microcopy for reassurance.



Results Page: risk score visualization (gauge spec), color mapping (Low/Moderate/High), list of detected risk factors, suggested next steps, expandable explanation cards, share/print options, export to PDF, medical disclaimer, CTA to consult a clinician.



Personalized Recommendations Page/Section: card-based layout, expandables with medical explanations and links to local resources/clinics.



Educational Resource Listing & Article Template: card formats, article typography, related resources widget, translation and readability guidelines.



Footer: links, disclaimer text, partner logos (WHO, Indian Health Ministry), contact & emergency resources.



Data Visualization & Mapping Spec





Chart types per data point (global heatmap: globe or choropleth; global summary cards; animated bar chart for country comparisons; pie chart for distribution). Include animation timing and sequencing, tooltip content, keyboard navigation, and screen reader descriptions.



India map: recommended topojson data source, choropleth color scale for prevalence, hover state behavior (tooltip + side panel with state stats), click behavior to expand state-level trend charts, animation spec (zoom 300–500ms ease-out), and fallback non-interactive image for accessibility.



Sample data structure examples (JSON schema) for charts and maps.



AI Risk Assessment Integration Spec





Input fields and expected types, server API contract (endpoint, method, request/response schema), privacy & consent modal, recommended validation, local caching rules, model explainability output (feature importance list), confidence score and how to display.



Safety & disclaimers: non-diagnostic language, referral recommendations, link to clinical resources, and retention policy.



Copy & Microcopy





Hero headline/subheadline, CTA labels, microcopy for sensitive questions (reassurance lines), error messages, consent text, CTA variants for A/B testing, and translation guidance (tone and concision in Hindi/Bengali/Tamil/Telugu locales).



Accessibility Checklist





WCAG success criteria to validate, color contrast targets (provide minimum contrast ratios for normal and large text), keyboard nav behavior, ARIA roles for major components, screen reader copy examples, font size and spacing guidance for readability, and testing checklist (VoiceOver, NVDA, keyboard-only navigation).



Motion & Interaction Examples





Concrete specs: scroll reveal (fade-up, 600ms, 60px offset, cubic-bezier(0.2,0.8,0.2,1)), hover card scale (scale to 1.03, 160ms, ease-out), button hover (translateY(-2px) + shadow increase, 180ms), page transitions (fade + slide, 320–420ms), chart animation easing (easeOutCubic, 800ms). Provide states for reduced-motion preference.



Implementation Recommendations





Tech stack suggestions (Next.js + React + TypeScript, Storybook, Chakra UI or Tailwind CSS with design tokens, Mapbox GL or Leaflet, D3/Recharts for charts, Lottie for animations), testing frameworks, CI/CD and deployment considerations, performance tips (code-splitting, lazy-loading maps and charts), SEO and structured data for health content.



Localization & Cultural Adaptation





Language priority list, font fallbacks, date/number formats, culturally appropriate imagery guidance, local health partner links and phone numbers, and strategies for regional outreach and translation review by medical translators.



Analytics & Success Metrics





Events to track (CTA clicks, test start/completion, results viewed, recommendations clicked, resource downloads), conversion funnel metrics, KPIs (test completion rate, screening referral clicks, time-on-page for educational content), A/B test ideas and targets.



QA & Clinical Validation Plan





Usability testing plan with participants in India, accessibility audits, clinical advisory review checklist, regulatory/legal review suggestions.



Handoff Package





Exact list of assets to deliver: Figma file with components and variants, design tokens JSON, Storybook components, React component skeletons, motion Lottie files, SVG icons, exportable images, API spec docs, analytics event spec, localization CSV/JSON templates, accessibility audit report, and annotated prototypes with developer notes.

Instructions





Provide detailed, developer-ready token values where requested (colors with hex codes, type sizes, spacing increments, border radius, shadow values).



For each major component and page, include: purpose, anatomy, responsive layout rules, exact copy examples, animation triggers and specs, accessibility notes, and acceptance criteria (how to verify correct implementation).



Include at least three CTA text variations for testing (primary and secondary).



Produce sample JSON schemas for chart data and AI test request/response payloads.



Provide at least two alternative approaches for the India map visualization (Mapbox GL choropleth with on-hover side panel OR static SVG with accessible table fallback), describing pros/cons of each.



Provide microcopy for sensitive questions and consent that is empathetic and non-judgmental; include translations for those microcopy lines into Hindi (Devanagari) and one South Indian language (Tamil).



Include explicit instructions for handling reduced-motion accessibility preference: provide non-animated alternatives and ensure all information is conveyed without motion.



Provide a short prioritized implementation roadmap (MVP -> Phase 2 -> Phase 3) with rough effort/complexity notes and testing milestones.



List clinical and legal disclaimers to include, sample wording for the medical disclaimer, and recommended partner organizations to display as trust indicators (WHO, Indian Ministry of Health, leading cancer hospitals).



Ensure all visual design decisions tie back to the UX goals: educate, reduce fear, promote screening, and encourage test completion in an empathetic manner.



Ensure the response is fully self-contained and organized so that a product team (designer, frontend engineer, data scientist, clinician) can act on it without further clarification.