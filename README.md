# Raju M — Portfolio

Personal portfolio of Raju M, Software Quality Analyst & Web Automation Engineer.
A single-page site with featured projects, a page for each project, experience,
skills, a downloadable résumé and contact details.

Built with **React 19** and **Vite**, plain CSS, and `react-icons` for icons.
There is no backend: all content lives in small JavaScript data files.

## Quick start

Requires [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install      # first time only
npm run dev      # start the development server at http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with live reload |
| `npm run lint` | Check the code for mistakes (ESLint) |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the built `dist/` folder locally |

## Updating content

**See [MAINTENANCE.md](MAINTENANCE.md)**: step-by-step instructions, with before and
after examples, for every common change (profile image, projects, experience, résumé,
links, colours, fonts and more).

In short, almost everything is edited in `src/data/`:

| File | Content |
|---|---|
| `src/data/profile.js` | Name, titles, hero intro, About summary, email and phone |
| `src/data/projects.js` | Projects: cards, project pages, links, screenshots |
| `src/data/experience.js` | Work history |
| `src/data/education.js` | Education and languages |
| `src/data/skills.js` | Skill cards, scrolling skills strip, résumé skills |
| `src/data/tools.js` | Technology icons and the "Design tools" row |
| `src/data/socialLinks.js` | LinkedIn, Behance, GitHub, Instagram |
| `src/data/resume.js` | Résumé PDF location and download name |
| `src/data/moreWork.js` | "More work" gallery |
| `src/data/process.js` | Design principles and process steps |
| `src/data/navigation.js` | Navbar links |

Images and the résumé PDF are in `public/`.

## Project structure

```
index.html                 Page shell: title, meta tags, fonts, favicon
public/
  images/                  Profile, project, "more work" and share images
  resume/                  Résumé PDF
src/
  main.jsx                 Entry point
  App.jsx                  Layout, routing and page titles
  pages/
    HomePage.jsx           All home-page sections in order
    ProjectDetailsPage/    Project page (#/work/<slug>)
  components/
    common/                Reusable pieces: Button, ProjectCard, TechIcon, …
    layout/                Navbar and Footer (contact)
    sections/              One folder per home-page section
  data/                    All site content (see above)
  hooks/                   useRoute (hash router), useReveal, useActiveSection
  styles/                  Design tokens, base, layout, buttons, themes
  utils/                   Small helpers (asset paths, formatting)
```

Each component keeps its CSS in a file next to it. Site-wide colours, fonts and
spacing are CSS variables in `src/styles/tokens.css`.

## Routing

The site uses hash URLs, so it works on any static host without server setup:

- `/#about`, `/#projects`, … scroll to a section of the home page
- `/#/work/<slug>` opens a project page, e.g. `/#/work/zaron`

## Deployment

Run `npm run build` and upload the contents of `dist/` to any static host
(Vercel, Netlify, GitHub Pages, …). See
[MAINTENANCE.md § 23](MAINTENANCE.md#23-build-the-production-application) for
sub-folder hosting and the share-image address.
