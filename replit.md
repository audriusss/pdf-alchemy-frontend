# Fast Online Document Manager (FODM)

## Overview
AI-powered PDF Toolkit SaaS application. Allows users to merge, split, sign, and AI-edit PDF documents. Frontend-only with mock API handlers prepared for future backend integration.

## Current State
- **Frontend**: Complete with landing page and full dashboard
- **Backend**: Express server running, no real API endpoints yet (mock handlers in client)
- **Database**: Not yet needed
- **Auth**: Layout structure ready, no real auth implemented

## Architecture
- **Framework**: React 19 + Vite + Express
- **Routing**: wouter (client-side)
- **Styling**: Tailwind CSS v4 with custom design tokens (blue-indigo accent)
- **State**: React hooks + TanStack Query (prepared for API integration)
- **Theme**: Custom dark/light mode toggle with localStorage persistence

## Project Structure
```
client/src/
  App.tsx              - Router with all routes
  main.tsx             - Entry point, theme initialization
  index.css            - Design system (light + dark mode tokens)
  assets/              - Generated images
  components/
    ThemeToggle.tsx     - Dark/light mode toggle button
    layout/
      Navbar.tsx        - Landing page navigation
      Sidebar.tsx       - Dashboard sidebar navigation
    dashboard/
      DashboardLayout.tsx - Shared dashboard layout wrapper
      UploadZone.tsx    - Drag & drop file upload with progress
      ActionResult.tsx  - Processing/success/error result display
    ui/                 - shadcn/ui components
  hooks/
    use-theme.ts        - Theme toggle hook with localStorage
  lib/
    mock-api.ts         - Mock API handlers for all PDF actions
    queryClient.ts      - TanStack Query client
    utils.ts            - Utility functions
  pages/
    home.tsx            - Landing page (hero, features, pricing, footer)
    dashboard.tsx       - Dashboard overview
    dashboard/
      merge.tsx         - Merge PDFs page
      split.tsx         - Split PDF page
      sign.tsx          - Sign documents page (with canvas signature)
      ai-edit.tsx       - AI text replace page
      history.tsx       - Document history page
```

## User Preferences
- Dark mode by default
- Blue-indigo accent color palette
- Inter font
- Product name: "Fast Online Document Manager"
- Pricing: Free ($0), One-Time 12h Access (9€), Pro Subscription (19€/month)

## Recent Changes
- 2026-02-14: Initial build with landing page and dashboard prototype
- 2026-02-14: Renamed app to "Fast Online Document Manager"
- 2026-02-14: Added One-Time 12h pricing option, updated Pro to 19€
- 2026-02-14: Full enhancement - dark/light mode toggle, mock API, drag & drop with progress, all dashboard sub-pages
