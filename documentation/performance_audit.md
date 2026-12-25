# Performance Audit Report (Phase 11)

## Optimization Actions Implemented

1. **Eliminated Synchronous Animation Runtime (`95.03 kB` JS Removed)**:
   - Replaced `framer-motion` from the critical-path bundle with lightweight native equivalents:
     - `src/hooks/usePrefersReducedMotion.js` (reactive `matchMedia` hook).
     - Passive `scroll` listener updating `scaleX` directly via `ref` in `Navbar.jsx` (zero React re-renders during scroll).
     - Shared single `IntersectionObserver` + CSS compositor transitions in `Reveal.jsx`.
     - Lightweight CSS `@keyframes hero-settle` in `src/styles/index.css`.
   - Uninstalled `framer-motion` from `package.json`, reducing transformed modules from `2,013` to `1,613`.
2. **Eliminated Render-Blocking CSS (`300 ms` Savings)**:
   - Switched Google Fonts stylesheet in `index.html` to preload + non-blocking `media="print" onload="this.media='all'"` with `<noscript>` fallback.
3. **Generated WebP Image Variants + Preloaded LCP Image**:
   - Generated optimized `.webp` variants in `public/images/` while preserving original `.jpg`/`.png` sources:
     - `profile.jpg` (`109,142 B`) → `profile.webp` (`53,618 B`, `-51%`) + `<link rel="preload" as="image" href="./images/profile.webp" />`
     - `spandan.png` (`279,511 B`) → `spandan.webp` (`34,230 B`, `-88%`)
     - `digital.png` (`769,528 B`) → `digital.webp` (`34,644 B`, `-95%`)
     - `coffee.png` (`471,241 B`) → `coffee.webp` (`42,938 B`, `-91%`)
   - Wired `<picture>` tags in `HeroSection.jsx` and `ProjectsSection.jsx` with `loading="lazy"` on below-the-fold project screenshots.
4. **GPU-Friendly Ambient Lighting**:
   - Replaced large `filter: blur(120px)` / `blur-2xl` layers in `HeroSection.jsx` with lightweight CSS `radial-gradient` backgrounds, eliminating expensive CPU Gaussian blur passes on mobile.

## Measured Lighthouse Results (`http://127.0.0.1:4173/`)

| Environment | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Desktop** | **100** | **100** | **100** | **100** | `0.2 s` | `0.3 s` | `0 ms` | `0.001` |
| **Mobile** | **96** | **100** | **100** | **100** | `0.9 s` | `0.9 s` | `240 ms` | `0.01` |

## Final Production Build (`vite build`)
- `dist/index.html`: `3.48 kB` (`1.27 kB` gzip)
- `dist/assets/index-D7cgrXt5.css`: `44.95 kB` (`8.58 kB` gzip)
- `dist/assets/icons-CmEto8vp.js`: `22.43 kB` (`8.38 kB` gzip)
- `dist/assets/index-D-FcFrjN.js`: `293.79 kB` (`88.38 kB` gzip)
