# Haneem C — Full Stack Developer Portfolio

Personal technical portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Validation & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Updating Content

All personal, employment, skill, and project data is separated from UI components in `content/`:

- `content/profile.ts` — Name, title, email, GitHub URL, LinkedIn URL (`linkedinUrl`), and `resumePath`.
- `content/experience.ts` — Bistux Solutions role, confirmed employment dates (`period`), and responsibilities.
- `content/skills.ts` — Categorized technical skills.
- `content/projects/` — Individual case study files (`hoys.ts`, `chatflow.ts`, `padhana.ts`).

### Replacing the Resume PDF

Replace `public/resume/Haneem_C_Resume.pdf` with your final PDF file (keeping the same filename, or updating `resumePath` and `resumeFileName` in `content/profile.ts`).

### Adding LinkedIn

Set `linkedinUrl` in `content/profile.ts`. While empty, the UI omits the LinkedIn link automatically.

### Adding Project Screenshots

Place verified screenshots in `public/projects/` and render them with `next/image` inside `components/sections/SelectedWork.tsx` or `components/projects/CaseStudyLayout.tsx`.

## Deploying to Vercel

1. Push the repository to GitHub.
2. Import the project in Vercel (`Framework Preset: Next.js`).
3. Set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables to your production domain (used for `sitemap.xml`, `robots.txt`, and Open Graph metadata).
4. Deploy.
