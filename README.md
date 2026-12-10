# Amazing India Travels — Shimla

Official travel agency web application for **Amazing India Travels** (Lower Summer Hill, Shimla, Himachal Pradesh 171005).

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm run preview
```

## Customization Guide

- **Contact, Address, Social Links & Packages:** Edit `src/data/agencyData.ts`.
- **Official Brand Logo:** Rendered via `src/components/OfficialLogo.tsx` from `public/assets/aistudio/Screenshot_2026-10-25_180341_88b621fd.png`.
- **Photography Assets:** All 9 Himalayan backdrop and destination images are stored locally under `src/assets/images/` and automatically copied into `dist/` during `npm run build`.
