# CiviCard — Canada Digital Citizen Services

A modern, responsive React + TypeScript + Vite + SQLite web application built for the **Canadian Government Services** domain. Adapts seamlessly across **Android/mobile** (full-bleed native shell with animated bottom navigation and drawer), **tablets**, **laptops**, and **desktops** (persistent sidebar and multi-column grids).

## Features
- **Responsive Multi-Device Shell**: Mobile phone layout with animated bottom navigation & slide-out sidebar drawer on phones/tablets, and persistent desktop sidebar with multi-column grids on laptops & desktops.
- **Bilingual (EN / FR)**: Instant English and French toggle across all screens, cards, and government notices.
- **Persistent Light & Dark Mode**: Adaptive high-contrast theming with `localStorage` persistence and system preference detection.
- **Home Dashboard & Analytics**: GCKey-verified citizen summary, quick actions, urgent passport alerts, upcoming federal direct deposits, and interactive KPI/SVG activity charts.
- **Digital Wallet**: Interactive Canadian credentials (Digital Citizen ID, OHIP Health Card, Canadian Passport, SIN with tap-to-reveal masking) and scannable QR verification modal.
- **Government Services Directory**: Smart search, category filters, side-by-side comparison modal, saved comparisons history, favorites, and step-by-step application guidance.
- **Official Notification Center & Profile**: Secure government notifications with unread badges, editable citizen profile, and validated intake forms.
- **SQLite Backend & REST API**: Built-in Node.js HTTP + `node:sqlite` server (`server/index.mjs`) persisting user accounts, saved services, and comparison history.

## Development
```bash
npm install
npm run server   # start SQLite backend API on http://localhost:3001
npm run dev      # start Vite frontend with /api proxy
npm run build    # TypeScript check + production build
npm run lint     # run oxlint
```
