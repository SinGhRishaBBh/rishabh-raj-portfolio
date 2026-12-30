<div align="center">

# Rishabh Raj — AI Researcher Portfolio

**Building intelligent systems at the intersection of machine learning, scientific computing, and real-world engineering.**

[![Next.js](https://img.shields.io/badge/Next.js-16.3.1-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.8-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-C5A059?style=flat-square)](LICENSE)

[**Live Demo**](https://rishabh-raj-portfolio-rose.vercel.app/) · [**GitHub**](https://github.com/SinGhRishaBBh) · [**LinkedIn**](https://www.linkedin.com/in/rishabh-raj-767b13212/) · [**Email**](mailto:rishabh079singh@gmail.com)

</div>

---

![Rishabh Raj portfolio home page showing The Fields hero section](docs/screenshots/home.jpg)

## Overview

This portfolio pairs a cinematic, Japanese-inspired visual experience with direct access to research, engineering projects, and recruiter-ready details. Navigation is structured around **The Journey** — ten dedicated App Router destinations, each with its own atmosphere, alongside a one-click **Professional View** toggle for scanning experience, projects, skills, and the downloadable PDF resume on a single page.

## Screenshot Gallery

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/about.jpg" alt="The Shrine about, education, and research interests page" />
      <br /><sub><strong>The Shrine (<code>/about</code>)</strong> — Profile, education, and research focus</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/skills.jpg" alt="The Dojo interactive skills and disciplines page" />
      <br /><sub><strong>The Dojo (<code>/skills</code>)</strong> — Interactive disciplines and engineering stack</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/experience.jpg" alt="The Stronghold experience timeline page" />
      <br /><sub><strong>The Stronghold (<code>/experience</code>)</strong> — Experience timeline and role details</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/projects.jpg" alt="The Laboratory selected projects grid page" />
      <br /><sub><strong>The Laboratory (<code>/projects</code>)</strong> — Selected projects with detail pages</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/genomics.jpg" alt="The Genomics Chamber Evo2 and AlphaGenome benchmarking page" />
      <br /><sub><strong>The Genomics Chamber (<code>/evogenome</code>)</strong> — Evo2 × AlphaGenome pipeline</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/professional-view.jpg" alt="Professional View recruiter overview overlay" />
      <br /><sub><strong>Professional View</strong> — Clean single-page recruiter overview</sub>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="docs/screenshots/mobile-home.jpg" alt="Mobile view of The Fields home page at 390x844" width="320" />
      <br /><sub><strong>Mobile (390×844)</strong> — Responsive layout on The Fields</sub>
    </td>
  </tr>
</table>

## Destinations & Routes

| # | Destination | Route | Purpose |
|---|---|---|---|
| 01 | The Fields | `/` | Home introduction and Journey navigation |
| 02 | The Shrine | `/about` | Biography, education, and research interests |
| 03 | The Dojo | `/skills` | Interactive technical disciplines and software stack |
| 04 | The Stronghold | `/experience` | Research and engineering experience timeline |
| 05 | The Laboratory | `/projects` | Selected projects grid and `/projects/[id]` detail pages |
| 06 | The Genomics Chamber | `/evogenome` | Evo2 × AlphaGenome benchmarking workflow |
| 07 | The Archive | `/research` | Categorized research entries across six domains |
| 08 | The Construction Grounds | `/infrascan` | InfraScan AI structural concrete defect inspection |
| 09 | The Messenger | `/contact` | Direct email, phone, GitHub, and LinkedIn links |
| 10 | The Scroll | `/resume` | Formatted CV and `/resume.pdf` download |

## Featured Projects

- **Evo2 + AlphaGenome Benchmarking (`/evogenome`, `/projects/evo2`)** — Zero-shot variant-effect prediction and comparative regulatory impact evaluation against ClinVar variants on NVIDIA DGX HPC clusters using PyTorch, CUDA, SLURM, and PBS.
- **MediAI (`/projects/mediai`)** — Multilingual clinical lab explainer and triage app supporting English, Hindi, and Hinglish. Built with MedGemma, LiteRT-LM, Python, Gradio, Hugging Face Spaces, React Native, Expo, TypeScript, REST API, and Server-Sent Events *(informational only, not clinically validated)*.
- **Graph Memory (`/projects/graph-memory`)** — Cross-platform AI memory system using a knowledge graph, built with Python, KuzuDB, and LiquidAI LFM2-1.2B *(in development)*.
- **AirWare (`/projects/airware`)** — Urban air quality prediction and monitoring platform using Python, FastAPI, Scikit-learn, Pandas, PostgreSQL, and React.
- **InfraScan AI (`/infrascan`, `/projects/infrascan`)** — Computer vision structural damage detection and segmentation pipeline on the CODEBRIM dataset using PyTorch and OpenCV.

## Tech Stack

- **Framework:** Next.js `16.3.1` (App Router, Turbopack), React `19.2.8`, TypeScript `^5`
- **Styling & Icons:** Tailwind CSS `^4`, `clsx`, `tailwind-merge`, `lucide-react` `^1.31.0`
- **Typography:** `Cinzel` and `Inter` via `next/font/google`

## Local Setup

```bash
git clone https://github.com/SinGhRishaBBh/rishabh-raj-portfolio.git
cd rishabh-raj-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
npm run lint    # Run ESLint
npm run build   # Create production build
npm run start   # Serve production build locally
```

## Folder Structure

```text
rishabh-raj-portfolio/
├── docs/screenshots/          # README screenshots
├── public/                    # Background assets and resume.pdf
└── src/
    ├── app/                   # App Router pages & /projects/[id] dynamic route
    ├── components/ui/         # Navigation, GlobalControls, ProfessionalView, CinematicBackground
    ├── content/               # Navigation and project data (navigation.ts, projects.ts)
    └── context/               # UIContext for Cinematic / Professional mode toggle
```

## Deployment

Deployed on **Vercel** from the `main` branch of this GitHub repository: [rishabh-raj-portfolio-rose.vercel.app](https://rishabh-raj-portfolio-rose.vercel.app/).

## Contact & Licence

- **Live Portfolio:** [https://rishabh-raj-portfolio-rose.vercel.app/](https://rishabh-raj-portfolio-rose.vercel.app/)
- **GitHub:** [https://github.com/SinGhRishaBBh](https://github.com/SinGhRishaBBh)
- **LinkedIn:** [https://www.linkedin.com/in/rishabh-raj-767b13212/](https://www.linkedin.com/in/rishabh-raj-767b13212/)
- **Email:** [rishabh079singh@gmail.com](mailto:rishabh079singh@gmail.com)

Licensed under the [MIT License](LICENSE).
