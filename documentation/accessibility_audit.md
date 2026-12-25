# Accessibility Audit Report (Phase 11)

## Automated & Browser Accessibility Testing

### 1. axe-core (`axe-core`) Audit
- **Initial Phase 11 Scan**: Detected `1` rule violation (`color-contrast`, `serious` impact) across `9` nodes using muted text `#6c8480` on dark `#0d191c`/`#0a1416` surfaces.
- **Remediation**: Replaced `#6c8480` with `#8a9f9c` across `src/styles/index.css`, `Footer.jsx`, `AboutSection.jsx`, `CertificationsSection.jsx`, `ContactSection.jsx`, `ExperienceSection.jsx`, and `ProjectsSection.jsx`.
- **Final Post-Fix Scan (`http://127.0.0.1:4173/`)**:
  - **Desktop (`1440×900`)**: `0` violations (`42` rule checks passed).
  - **Mobile (`375×812`)**: `0` violations (`42` rule checks passed).

### 2. Lighthouse Accessibility Score
- **Desktop**: `100 / 100`
- **Mobile**: `100 / 100`

### 3. Keyboard Navigation, Modal Focus Trap & Reduced Motion (Playwright)
- **Skip-to-Content Link**: First `Tab` press focuses `<a href="#main-content">Skip to main content</a>`.
- **Project Details Dialog (`ProjectDialog` in `ProjectsSection.jsx`)**:
  - Opens cleanly via `Enter` on `Details` button (`[role="dialog"]`, `aria-modal="true"`).
  - Added `Tab` / `Shift+Tab` focus trapping inside the dialog (`focusTrappedInsideModal: true`).
  - `Escape` key closes the modal (`modalClosedOnEsc: true`) and restores focus to the triggering `Details` button (`focusRestoredToTrigger: true`).
- **Reduced Motion (`prefers-reduced-motion: reduce`)**:
  - Verified hero heading is immediately visible (`heroVisibleReduced: true`), projects section opacity is `1`, and CSS animations/transitions are disabled via `@media (prefers-reduced-motion: reduce)` and `usePrefersReducedMotion`.
- **Form Accessibility (`ContactSection.jsx`)**:
  - Explicit `<label>` bindings, `aria-invalid`, `aria-describedby` error messages, and `role="status"` `aria-live="polite"` feedback banner.
