# Daameni Govathoti — Developer Portfolio

Personal portfolio website for **Daameni Govathoti**, Full Stack Developer and final-year B.Tech CSE (AI & ML) student at R.V.R & J.C College of Engineering, Guntur.

## Features

- **Dark Editorial Architecture**: Preserves the `#0a1416` dark-mode palette with `#ff8a42` orange and `#35c9b3` teal accents, Space Grotesk display typography, and Inter body copy.
- **Resume-Aligned Content Layer**: Centralized verified data in `src/data/portfolioData.js` matching `Daameni_Resume (11).pdf`.
- **Interactive Showcases**:
  - Sticky translucent navigation with active scroll-spy indicator, reading progress bar, custom `DG` monogram, and accessible mobile drawer.
  - Hero portrait presentation with subtle gradient ring, verified achievements strip, and direct Resume View/Download actions.
  - Interactive Project Detail Modal with Escape-key dismissal and focus restoration.
  - Categorized Technical Skills grid with recognizable technology icons (no arbitrary percentages).
  - Accessible `mailto:` contact form with inline validation, status feedback, and one-click copy email.
- **Accessibility & Performance**: WCAG 2.2 AA-oriented focus indicators, skip-to-content navigation, `prefers-reduced-motion` support, lazy-loaded project screenshots, and manual Vite chunk splitting.

## Technology Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Animations**: CSS compositor transitions, Shared IntersectionObserver, and Pointer Spotlight effects
- **Icons**: Lucide React (`lucide-react`) & React Icons (`react-icons`)
- **Linting**: ESLint

## Project Structure

```text
portfolio-main/
├── public/
│   ├── documents/Daameni_Govathoti_Resume.pdf
│   ├── images/
│   │   ├── coffee.png / coffee.webp
│   │   ├── digital.png / digital.webp
│   │   ├── profile.jpg / profile.webp
│   │   └── spandan.png / spandan.webp
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── animations/Reveal.jsx
│   │   ├── layout/Navbar.jsx
│   │   ├── layout/Footer.jsx
│   │   ├── sections/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── ExperienceSection.jsx
│   │   │   ├── ProjectsSection.jsx
│   │   │   ├── SkillsSection.jsx
│   │   │   ├── EducationSection.jsx
│   │   │   ├── CertificationsSection.jsx
│   │   │   └── ContactSection.jsx
│   │   └── ui/
│   │       ├── MagneticButton.jsx
│   │       ├── MonogramLogo.jsx
│   │       ├── SectionHeader.jsx
│   │       └── SpotlightCard.jsx
│   ├── data/portfolioData.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── usePrefersReducedMotion.js
│   ├── styles/index.css
│   ├── App.jsx
│   └── main.jsx
├── documentation/
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Local Development

```bash
npm ci
npm run dev
```

Build for production and preview locally:

```bash
npm run build
npm run preview
```

Run ESLint:

```bash
npm run lint
```

## Deployment

The production build in `dist/` uses relative asset paths (`base: './'`) and requires no backend, making it ready for static hosting on:

- **GitHub Pages**: Deploy the contents of `dist/` (or configure GitHub Actions to run `npm ci && npm run build` and publish `dist/`).
- **Vercel / Netlify**: Connect the repository with framework **Vite**, install command `npm ci`, build command `npm run build`, and output directory `dist`.

## Updating Content & Resume

1. **Resume PDF**: Replace `public/documents/Daameni_Govathoti_Resume.pdf` with the updated PDF keeping the same filename (or update `PROFILE.resumePath` / `PROFILE.resumeFileName` in `src/data/portfolioData.js`).
2. **Portfolio Content**: Edit `src/data/portfolioData.js` to update experience, projects, skills, education, or certifications.
