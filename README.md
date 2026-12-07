# Akash Kumar — 3D Interactive Portfolio

Modern, responsive portfolio for **Akash Kumar (`godzaryan`)**, built with Next.js App Router, Tailwind CSS v4, Three.js WebGL shaders, Lenis inertial scrolling, GSAP ScrollTrigger, Framer Motion, and AI Concierge integration.

## Pages & Architecture

- **`/` ([src/app/page.tsx](src/app/page.tsx)):** Full-viewport Three.js Liquid Blob 3D hero with mode morphing (`Liquid AI`, `Security Spike`, `Design Silk`), interactive portrait lens, kinetic stack marquee, live GitHub metrics, sticky flagship showcase, all 6 experience milestones, capability matrix, and Design Studio teaser.
- **`/projects` ([src/app/projects/page.tsx](src/app/projects/page.tsx)):** Searchable, category-filtered directory of all 11 projects with 3D glare cards and detail modal.
- **`/designs` ([src/app/designs/page.tsx](src/app/designs/page.tsx)):** Full gallery of all 7 collections (9 brand logos + 21 product/game UI screens) with keyboard-enabled fullscreen lightbox.
- **`/experience` ([src/app/experience/page.tsx](src/app/experience/page.tsx)):** GSAP scroll-scrubbed career timeline with Recruiter Brief vs Technical Stack toggle.
- **`/resume` ([src/app/resume/page.tsx](src/app/resume/page.tsx)):** Print-ready Executive CV with one-click PDF export (`window.print()`).
- **`/api/terminal` ([src/app/api/terminal/route.ts](src/app/api/terminal/route.ts)):** AI Portfolio Concierge backend (`Groq` → `Google Gemini` fallback) accessible globally via `⌘K` or **Ask AI**.

## Setup & Scripts

```bash
npm install
npm run dev
```

Optional `.env.local` for live LLM responses in the AI Concierge (automatically falls back to local `portfolioData` answers when unset):

```env
GROQ_API_KEY=your_groq_api_key
GOOGLE_GENERATIVE_AI_API_KEY=your_google_gemini_api_key
```

- `npm run dev` — Development server
- `npm run lint` — ESLint check
- `npm run build` — Production build
