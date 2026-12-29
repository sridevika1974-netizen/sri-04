# CiviCard — Canada Digital Citizen Services

A modern, mobile-first React + TypeScript + Vite web application built for the **Canadian Government Services** domain, presented inside a responsive mobile phone shell.

## Features
- **Mobile Phone Structure**: Centered smartphone frame on desktop with Dynamic Island, status bar, and native bottom tab navigation; full-bleed mobile viewport on phones.
- **Bilingual (EN / FR)**: Instant English and French toggle across all screens, cards, and government notices.
- **Light & Dark Mode**: Adaptive high-contrast theming.
- **Home Dashboard**: GCKey-verified citizen summary, quick actions, urgent passport alerts, and upcoming federal direct deposits (GST/HST Credit, Canada Carbon Rebate).
- **Digital Wallet**: Interactive Canadian credentials (Digital Citizen ID, OHIP Health Card, Canadian Passport, SIN with tap-to-reveal masking) and scannable QR verification modal.
- **Government Services Directory**: Searchable and category-filtered directory (CRA, Passport Canada, Service Canada EI, Health Canada, Benefits Finder) with step-by-step digital process sheets.
- **Official Inbox**: Secure government notifications with unread badges and GCKey session overview.

## Project Structure
```text
src/
├── components/
│   ├── common/MapleLeafIcon.tsx
│   └── layout/
│       ├── BottomNav.tsx
│       ├── MobilePhoneShell.tsx
│       └── TopHeader.tsx
├── data/mockGovData.ts
├── features/
│   ├── home/HomeView.tsx
│   ├── inbox/InboxView.tsx
│   ├── services/ServicesView.tsx
│   └── wallet/WalletView.tsx
├── types/civicard.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Development
```bash
npm install
npm run dev
npm run build
```
