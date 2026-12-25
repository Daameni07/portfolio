# Testing Report

## Build & Static Analysis Verification

- **Command**: `npm run lint` (`eslint .`)
  - **Result**: Passed with `0` errors and `0` warnings after fixing JSX `motion` and `SpotlightCard` lint rules.
- **Command**: `npm run build` (`vite build`)
  - **Result**: Passed (`✓ 2012 modules transformed`, built in `19.66s` after final visual fixes).
  - **Output Bundles**:
    - `dist/index.html` (`3.03 kB`)
    - `dist/assets/index-33YLLzsl.css` (`41.47 kB` / `7.87 kB` gzip)
    - `dist/assets/icons-BT1qbVtF.js` (`14.32 kB` / `5.39 kB` gzip)
    - `dist/assets/motion-C4rjI4sa.js` (`140.98 kB` / `46.75 kB` gzip)
    - `dist/assets/index-C_fyEYSS.js` (`288.05 kB` / `86.76 kB` gzip)
    - `dist/documents/Daameni_Govathoti_Resume.pdf` (`116,373` bytes)
    - `dist/images/{profile.jpg, spandan.png, digital.png, coffee.png}`

## Live Browser Functional QA (`http://127.0.0.1:4173/`)

Executed via browser QA inspection on the production preview build:
- **Console Errors**: `0` console errors across desktop (`1440x900`), tablet (`768x1024`), and mobile (`375x812`).
- **Failed Network Requests**: `0` failed network requests.
- **Image Assets**: All 4 images (`profile.jpg`, `spandan.png`, `digital.png`, `coffee.png`) returned HTTP `200` and rendered cleanly without clipping after switching project frames to `aspect-[16/9]` with `object-contain`.
- **Resume PDF**: `documents/Daameni_Govathoti_Resume.pdf` returned HTTP `200` (`116,373` bytes) and triggered download properly.
- **Navigation & Scroll Spy**: Clicking `About`, `Experience`, `Projects`, `Skills`, `Education`, `Certifications`, and `Contact` scrolled each section cleanly under the sticky navbar and updated `aria-current="page"`.
- **Mobile Drawer**: Tested at `375x812` and `768x1024`; opens via toggle button, navigates cleanly, and closes automatically on link selection.
- **Project Details Modal**: Opened via `Details` button on `Spandan Platform`, dismissed via `Escape` key and via close (`×`) button.
- **Contact Form & Clipboard**: Empty submission displayed field-level validation errors (`aria-invalid` + `aria-describedby` messages); valid input cleared errors; `Copy email` updated label to `Copied!`.

## Responsive Viewport Matrix

Tested horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth` and wheel scroll check):
- `320px`: PASS (`304.8px <= 320px`)
- `375px`: PASS (`360px <= 375px`)
- `390px`: PASS (`375.2px <= 390px`)
- `430px`: PASS (`415.2px <= 430px`)
- `768px`: PASS (`752.8px <= 768px`)
- `1024px`: PASS (`1008.8px <= 1024px`)
- `1280px`: PASS (`1264.8px <= 1280px`)
- `1440px`: PASS (`1424.8px <= 1440px`)
- `1920px`: PASS (`1904.8px <= 1920px`)

## External Link Verification

- `https://github.com/Daameni07` — HTTP `200`
- `https://github.com/Daameni07/Spandan` — HTTP `200`
- `https://spandan-omega.vercel.app` — HTTP `200`
- `https://github.com/Daameni07/digital-civic-engagement-platform` — HTTP `200`
- `https://digital-civic-engagement-platform.vercel.app/` — HTTP `200`
- `https://github.com/Daameni07/Coffee-Website` — HTTP `200`
- `https://daameni07.github.io/Coffee-Website/` — HTTP `200`
- `https://www.linkedin.com/in/daameni-govathoti-7094a1305` — HTTP `999` (LinkedIn automated request restriction; URL matches embedded resume annotation verbatim).

## Limitations

- `lighthouse` CLI was not installed in the local environment, so automated Lighthouse numeric scores were not measured.
