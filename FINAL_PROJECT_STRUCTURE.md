# Final Project Structure

## Overview
The MADAR Platform has been successfully migrated from a legacy React (Vite) setup to a modern, robust **Next.js 15 (App Router)** frontend within a Turborepo/pnpm workspace.

## Directory Tree

```
├── .env.example
├── docker-compose.yml
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
│
├── apps/
│   │
│   ├── web/                              # Next.js 15 Frontend
│   │   ├── app/                          # Next.js App Router (Pages & Layouts)
│   │   │   ├── layout.tsx                # Root layout with providers (Language, Theme)
│   │   │   ├── page.tsx                  # Landing Page
│   │   │   ├── admin/                    # Admin portal routes
│   │   │   ├── auth/                     # Authentication routes (Login, Register)
│   │   │   ├── company/                  # Company portal routes
│   │   │   ├── student/                  # Student portal routes
│   │   │   └── globals.css               # Global Tailwind CSS definitions
│   │   ├── components/                   # Reusable UI components
│   │   │   ├── ui/                       # Generic UI elements (Buttons, Sidebar, Globe)
│   │   │   ├── figma/                    # Design-specific components (Images, Layouts)
│   │   │   ├── admin/                    # Admin specific components
│   │   │   ├── company/                  # Company specific components
│   │   │   └── student/                  # Student specific components
│   │   ├── layouts/                      # Shared Layout wrappers (e.g., AdminLayout)
│   │   ├── hooks/                        # Custom React Hooks (useRouterHooks mapping)
│   │   ├── i18n/                         # Internationalization (Context & Translations)
│   │   ├── theme/                        # Theme management (Dark/Light mode)
│   │   ├── types.ts                      # Shared TypeScript definitions
│   │   ├── pages_old/                    # Migrated Vite components (mapped into App Router)
│   │   ├── public/                       # Static assets (Images, Icons)
│   │   ├── next.config.mjs               # Next.js configuration
│   │   ├── tailwind.config.ts            # Tailwind CSS configuration
│   │   ├── tsconfig.json                 # TypeScript configuration
│   │   └── package.json                  # Web app dependencies
```

## Migration Highlights
- **Framework:** Migrated from Vite to Next.js (App Router).
- **Styling:** Maintained Tailwind CSS with `postcss`.
- **Routing:** Replaced `react-router-dom` with `next/navigation` and `next/link`.
- **Type Safety:** Improved TypeScript coverage and fixed intrinsic elements errors.
- **Client Components:** Safely integrated complex client-side libraries (like `three.js` and `framer-motion`) using Next.js `dynamic` imports and `"use client"` directives.
