# Personal IT Portfolio

My personal portfolio website. It showcases my projects, technical skills, experience and contact details.

**Live site:** https://YOUR-USERNAME.github.io/portfolio/ <!-- EDIT after deploying -->

## Sections

| Section | What's in it |
|---|---|
| Hero | Name, target role, short bio, GitHub / LinkedIn / Resume links |
| Projects | 3+ projects with problem, tech stack, my role, architecture and links |
| Technical Skills | Grouped into Languages, Frameworks, Databases, Tools & DevOps |
| Experience & Credentials | Education, coursework, internships/hackathons, certifications |
| Contact | Email link and a working contact form |

## Built with

- **HTML5**: semantic elements (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3**: custom properties for light/dark themes, Flexbox and Grid, mobile-first breakpoints
- **Vanilla JavaScript**: mobile menu, theme toggle, active-section highlighting, contact form
- **Formspree**: handles contact form submissions, so no backend or API key is stored in this repo

No frameworks or build step. It runs by opening `index.html`.

## Accessibility & responsiveness

- "Skip to main content" link and visible focus outlines for keyboard users
- Hamburger menu on screens under 720px, with `aria-expanded` and Escape-to-close
- Text and background colors meet WCAG AA contrast in both themes
- Respects the user's `prefers-color-scheme` and `prefers-reduced-motion` settings
- Tested at phone (375px), tablet (768px) and desktop (1440px) widths

## Project structure

```
portfolio/
├── index.html        # All page content and sections
├── css/
│   └── style.css     # Theme variables, layout, components, breakpoints
├── js/
│   └── main.js       # Menu, theme, nav highlighting, contact form
├── assets/
│   ├── favicon.svg
│   └── resume.pdf    # My resume (linked from the hero)
└── README.md
```

## Run locally

```bash
git clone https://github.com/YOUR-USERNAME/portfolio.git
cd portfolio
```

Then open `index.html` in a browser, or use the VS Code **Live Server** extension.

## Deploy (GitHub Pages)

1. Push this folder to a public GitHub repository.
2. In the repo, go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After about a minute the site is live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Featured project

**[WardrobeX](https://github.com/EJMN4821/WardrobeX)**: a POS and inventory management system for a retail clothing store, built with React, FastAPI and MySQL.

## Security

This repository contains no API keys, passwords or `.env` files. The contact form posts to a public Formspree endpoint, which is designed to be exposed.
