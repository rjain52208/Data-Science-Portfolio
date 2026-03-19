## Riddhi Jain — Data Science Portfolio

A polished, single-page portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, **Framer Motion**, and **Lucide**.

All content is driven from one source of truth: `src/data/portfolio.ts`.

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion + Lucide

## Getting Started

Install dependencies and run locally:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Build for production:

```bash
npm run build
npm run start
```

## Live demo

- (Add your Vercel URL here after deployment)

## Update content (single file)

Edit:

- `src/data/portfolio.ts`

This controls:

- personal info + social links
- about highlights
- skills groups
- experience
- projects (case studies + metrics)
- education
- certifications
- contact CTA
- SEO title/description

## Resume download

The “Download Resume” CTA points to:

- `public/resume.pdf`

To replace it, overwrite that file with your latest PDF (keep the name `resume.pdf`).

## Project visuals (screenshots/assets)

By default, project visuals use **clean placeholders** in:

- `public/images/projects/`

If you want real screenshots from your repos, add images into:

- `public/images/projects/`

Then update the `visuals.images` paths for each project in `src/data/portfolio.ts`.

Important: this site **does not generate or invent UI screenshots**.

## GitHub links

Project GitHub URLs live in:

- `src/data/portfolio.ts` → `projects[].githubUrl`

## Deploy on Vercel

- Push this folder (`data-science-portfolio/`) to a GitHub repo
- Import into Vercel
- Framework preset: **Next.js**
- Build command: `npm run build`
- Output: default

That’s it—no server required (static-friendly App Router page).

## Author / contact

- **Name**: Riddhi Jain
- **Email**: rjain5@binghamton.edu
- **GitHub**: `https://github.com/rjain52208`
- **LinkedIn**: `https://linkedin.com/in/riddhijain2208`
