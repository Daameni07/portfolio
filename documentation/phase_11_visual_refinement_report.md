# Phase 11 — Visual Refinement Report

## Checkpoint
- Local Git checkpoint created prior to Phase 11 changes: `94c676b` (*"Checkpoint before Phase 11 visual refinement and audit"*).

## Visual Weaknesses Identified in Pre-Phase-11 Build
1. **Repetitive Rectangular Card Grids**: Achievements, About, Experience, Projects, Skills, Education, Certifications, and Contact all relied on identical rounded-2xl `SpotlightCard` rectangles.
2. **Hero Portrait Pill Overlap**: Floating pills (`MERN Stack & REST APIs`, `Whisper & Open-Source LLMs`) overlapped the edges and shoulder area of `images/profile.jpg`.
3. **Letterboxing on Project Screenshots**: `aspect-[16/9]` left thin dark strips above/below the `~2.07:1` project screenshots (`spandan.png`, `digital.png`, `coffee.png`).
4. **Certifications Orphan Grid Slot**: A 3-column grid for 5 certifications left an unbalanced empty gap on row 2.

## Implemented Visual Refinements
1. **Hero Section (`src/components/sections/HeroSection.jsx`)**:
   - Added a subtle pointer-tracking radial spotlight aura across the desktop architectural grid.
   - Added a soft inner vignette (`inset 0 0 28px`) around `profile.jpg` and moved specialization chips cleanly below the caption bar so zero badges obscure the portrait.
   - Replaced the 4 separate achievement cards with a **Unified Architectural Metrics Rail** separated by subtle vertical hairlines.
   - Wrapped the primary `View Projects` CTA in a lightweight pointer-reactive `MagneticButton` (`src/components/ui/MagneticButton.jsx`).
2. **About Section (`src/components/sections/AboutSection.jsx`)**:
   - Replaced the 4 identical cards with a numbered **`01–04` 2×2 Architectural Capability Matrix** separated by 1px hairline grid dividers.
3. **Projects Section (`src/components/sections/ProjectsSection.jsx`)**:
   - Elevated **Spandan Platform** and **Digital Civic Engagement and Petition Platform** into **alternating full-width Case Study showcases** (image left / text right, then text left / image right).
   - Fitted `BrowserFrame` to natural screenshot proportions (`w-full h-auto`) so `spandan.png`, `digital.png`, and `coffee.png` render 100% edge-to-edge without letterboxing or cropping, and added a hover `Quick View` trigger.
4. **Education & Certifications (`EducationSection.jsx`, `CertificationsSection.jsx`)**:
   - Rebuilt Education as a clean horizontal **Academic Ledger** highlighting durations and scores (`9.4 / 10`, `97%`, `99.5%`) alongside institution details.
   - Rebuilt Certifications as a **sticky left overview + `01–05` Credential Ledger** with issuer tinting and category badges.
