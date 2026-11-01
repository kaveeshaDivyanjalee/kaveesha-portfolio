# Kaveesha Divyanjalee — Portfolio

Personal portfolio for AI Engineer, ML Engineer and Data Science roles.

Built with **React 19, TypeScript, Vite, Tailwind CSS v4 and Motion**.

## Highlights

- **Agent trace hero** — an animated example of an AI agent answering a recruiter's question from this portfolio.
- **"How it works" diagrams** — every project shows its real pipeline or result as an SVG diagram.
- **Project filter** — All, LLMs & Agents, Machine Learning, Statistics.
- **Light and dark mode**, responsive down to phone width, keyboard friendly, respects reduced motion.

## Run it in VS Code

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Open the link shown in the terminal (usually http://localhost:5173).

## Edit your content

All text, projects, links and skills are in **`src/data.ts`**. Change that file and the page updates.

| What to change | Where |
|---|---|
| Name, email, links, tagline | `profile` in `src/data.ts` |
| About paragraphs | `about` |
| Internship details | `experience` |
| Projects, metrics, demo links | `projects` |
| Skills | `skills` |
| Learning now | `exploring` |
| Colours and fonts | `src/index.css` (the `:root` tokens) |
| Project diagrams | `src/components/ProjectDiagram.tsx` |
| Hero agent animation | `src/components/AgentTrace.tsx` |

## Build

```bash
npm run build          # production site in dist/
npm run build:single   # one self-contained index.html in dist-single/
```

## Deploy for free

**Vercel (easiest)**
1. Push this folder to a new GitHub repo.
2. Go to vercel.com → Add New Project → import the repo.
3. Keep the defaults (Framework: Vite) → Deploy.

**Netlify**
1. Push to GitHub, then on netlify.com → Add new site → Import from Git.
2. Build command `npm run build`, publish directory `dist`.

After deploying, add the site link to your GitHub profile README and LinkedIn.
