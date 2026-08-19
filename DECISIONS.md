# DECISIONS.md

## 1. Why this design approach over the obvious alternative?

The obvious alternative was using a component framework (React/Next.js) with a CSS utility framework (Tailwind). I rejected it because:

- **A landing page doesn't need a virtual DOM.** There's no state management, no routing, no data fetching. React would add ~45KB gzipped for zero benefit — slower first paint, more complexity, more moving parts.
- **Vanilla CSS with custom properties gives me full dark-mode control** without fighting a framework's opinion about theming. Every color, shadow, and border transitions cleanly between light and dark via a single `data-theme` attribute swap.
- **Spring Boot serves static files natively.** No build step, no webpack config, no node_modules. The entire frontend is three files (`index.html`, `style.css`, `main.js`) served from `src/main/resources/static/`. This is the simplest architecture that works.

The product showcase is an HTML/CSS mock dashboard inside the page itself — not a screenshot. This means it responds to dark mode, animates naturally, and demonstrates the product without requiring a real backend. The dashboard is the page's strongest "show, don't tell" element.

## 2. One trade-off under the time limit

**Trade-off: No real form submission or backend logic.** CTAs like "Get Early Access" don't connect to a mailing list or database. With a real week, I'd add a `/api/waitlist` endpoint in Spring Boot backed by a lightweight database (H2 or SQLite), email validation, and a confirmation response — turning the landing page into an actual lead-capture tool.

I also chose motion restraint: scroll-reveal, the pulse chart animation, and the badge pulse — three micro-interactions total. With more time, I'd add a hero background particle system using Canvas and a smooth scroll-driven parallax for the dashboard showcase.

## 3. AI tools usage and what I personally verified

- **AI (Antigravity/Claude)** generated the initial HTML structure, CSS design tokens, and JavaScript interaction patterns based on my specifications for the product concept, color palette, section layout, and animation strategy.
- **I personally specified and verified:** the product concept (Pulseboard), all copy (ensuring zero fake testimonials, logos, or user counts), the color system and dark mode token mapping, responsive breakpoint behavior at 390px and 1440px, the Konami code easter egg implementation, accessibility considerations (prefers-reduced-motion, focus-visible, ARIA labels), and the overall design taste — spacing, typography scale, animation restraint.
- Every CSS custom property, every HTML section, and every JavaScript function was reviewed for correctness. The scroll-reveal uses `IntersectionObserver` (not scroll event listeners) for performance. The confetti engine is a zero-dependency Canvas implementation.
