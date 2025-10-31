# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 application that embeds a Power BI dashboard with an AI-powered chat assistant for data analytics. The application displays a "Smart Decision Board - Fraud Analytics Copilot" with an embedded Power BI report and a side chat panel for AI-assisted data exploration.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **React**: Version 19.2.0
- **TypeScript**: Version 5
- **Styling**: Tailwind CSS v4 with custom CSS variables
- **UI Components**: shadcn/ui (New York style) with Radix UI primitives
- **Icons**: Lucide React
- **Fonts**: Geist Sans and Geist Mono (via next/font)

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
yarn dev

# Build for production
yarn build

# Start production server
yarn start

# Run linter
yarn lint
```

## Project Structure

```
testing-pbi/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with font configuration
│   ├── page.tsx           # Home page with Power BI iframe + ChatPanel
│   └── globals.css        # Tailwind + custom CSS variables
├── components/            # React components
│   ├── ui/               # shadcn/ui components (button, etc.)
│   └── chat-panel.tsx    # AI chat interface (client component)
├── lib/
│   └── utils.ts          # Utility functions (cn helper for Tailwind)
└── components.json        # shadcn/ui configuration
```

## Architecture Notes

### Path Aliases
The project uses `@/*` as a path alias mapping to the root directory (configured in tsconfig.json):
- `@/components` → components/
- `@/lib/utils` → lib/utils.ts
- `@/components/ui` → components/ui/

### shadcn/ui Configuration
The project uses shadcn/ui with:
- **Style**: New York variant
- **Base color**: Neutral
- **CSS Variables**: Enabled (defined in globals.css)
- **RSC**: Enabled (React Server Components)
- **Icon library**: Lucide

### Client vs Server Components
- `app/layout.tsx` and `app/page.tsx` are Server Components by default
- `components/chat-panel.tsx` is a Client Component (marked with "use client")
- UI components in `components/ui/` can be used in both contexts

### Power BI Integration
The main page (app/page.tsx) embeds a Power BI report via iframe with:
- Filter pane disabled
- Navigation content pane disabled
- Full screen width/height

### Chat Panel
The ChatPanel component (components/chat-panel.tsx):
- Fixed width on desktop (lg:w-96)
- Manages message state with TypeScript interfaces
- Currently uses simulated responses (setTimeout with random responses)
- Auto-scrolls to the latest message
- Positioned on the right side with a border-left

### Styling System
The application uses Tailwind CSS v4 with:
- OKLCH color space for all colors
- CSS custom properties for theming (light/dark mode)
- Custom design tokens defined in globals.css
- `cn()` utility function for conditional class merging (from lib/utils.ts)

### TypeScript Configuration
- Target: ES2017
- Strict mode enabled
- JSX runtime: react-jsx (new JSX transform)
- Module resolution: bundler
