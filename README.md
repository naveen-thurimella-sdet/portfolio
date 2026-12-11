# Naveen Thurimella — Portfolio

Personal portfolio for recruiters: React 19 + TypeScript + Vite, Tailwind CSS v4, Motion animations, Lucide icons.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Edit content

All text lives in [`src/data/profile.ts`](src/data/profile.ts): profile, stats, skills, experience, projects, education.
Change it there; components read from it. The "Ask about Naveen" assistant ([`src/lib/assistant.ts`](src/lib/assistant.ts))
answers only from this data, offline, with no API key.

- Photo: `public/naveen.jpg`
- Resume: `public/Naveen_Thurimella_Resume.pdf`
- LinkedIn: set `profile.linkedin` to show LinkedIn buttons

## Features

- Light / dark theme (follows system, remembers choice)
- `⌘K` / `Ctrl+K` command menu: jump to sections, download resume, copy email
- "Ask about Naveen" chat panel for recruiter questions
- Scroll progress bar, active-section nav, reveal animations (respects reduced motion)
- Responsive down to small phones
