# Flipkart SCOA — v2 Design System Refactor

Next.js 15 · Tailwind CSS v4 · Motion (motion/react) · next-themes

## Quick Start

```bash
npm install
npm run dev
# http://localhost:3000
```

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 15 (App Router) | Framework |
| Tailwind CSS | v4 | Utility classes (no config file) |
| motion | 11+ | Animations (`import { motion } from "motion/react"`) |
| next-themes | 0.4+ | Dark mode class strategy |
| next/font/google | built-in | Poppins + Open Sans (self-hosted) |

## Design System Architecture

```
globals.css
├── :root / .dark          → Runtime CSS variables (flip on theme switch)
├── @theme inline { }      → Maps CSS vars → Tailwind utility classes
├── @layer base { }        → Body font, heading defaults
└── @utility { }           → Named utility blocks
    ├── flex-center        → display:flex + center alignment
    ├── card               → surface panel with shadow and border
    ├── btn-primary        → primary CTA (--primary bg, --font-ui)
    ├── btn-secondary      → outline button
    ├── btn-ghost          → transparent nav button
    ├── input-field        → form input with focus ring
    └── glass              → backdrop blur surface
```

## Color Tokens

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--background` | #F8FAFC | #020617 | Page bg |
| `--foreground` | #0F172A | #E2E8F0 | Primary text |
| `--primary` | #2874F0 | #60A5FA | Brand / CTAs |
| `--secondary` | #06B6D4 | #22D3EE | Cyan accent |
| `--accent` | #F59E0B | #FBBF24 | Warm highlight |
| `--muted` | #64748B | #94A3B8 | Secondary text |
| `--border` | #E2E8F0 | #1E293B | Borders |
| `--card` | #FFFFFF | #0F172A | Card surfaces |

## Semantic Classes (use in components)

```tsx
// Backgrounds
bg-background  // page background
bg-card        // card/panel surface

// Text
text-foreground  // primary text
text-muted       // secondary text
text-primary     // Flipkart blue
text-secondary   // cyan accent

// Borders
border-border    // themed border

// Fonts
font-body   // Poppins
font-ui     // Open Sans (buttons, labels, nav)

// Layout
flex-center  // flex + items-center + justify-center

// Components
card          // surface panel
btn-primary   // primary CTA
btn-secondary // outline button
```

## Font Setup

Fonts load via `next/font/google` in `layout.tsx`.
CSS variables `--font-poppins` and `--font-open-sans` are injected onto `<html>`.
`@theme inline` maps them to `--font-body` and `--font-ui`.
Tailwind then exposes `font-body` and `font-ui` as utility classes.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          ← next/font setup, ThemeProvider
│   ├── page.tsx            ← Home placeholder
│   └── login/page.tsx      ← 2-column login/register page
├── components/
│   ├── ui/
│   │   ├── navbar.tsx      ← Scroll-aware glass navbar
│   │   ├── button.tsx      ← 3 variants × 3 sizes
│   │   └── input.tsx       ← Label + icon + error
│   ├── auth/
│   │   ├── login-form.tsx  ← Mobile + password + OTP
│   │   └── register-form.tsx
│   └── animations/
│       └── fade-in.tsx     ← Reusable motion wrapper
├── lib/
│   ├── animations.ts       ← All presets (motion/react)
│   └── utils.ts            ← cn() class merger
└── styles/
    └── globals.css         ← Single source of truth for design system
```
