# Architecture Overview

## Monorepo Setup (Turborepo + pnpm)
The MADAR Platform is structured as a monorepo utilizing **pnpm workspaces** and **Turborepo** for optimal build performance and modularity. This structure allows seamless scaling for future applications (e.g., mobile apps, separate admin dashboards, backend services).

## Frontend Architecture (Next.js 15 App Router)
The frontend (`apps/web`) leverages the latest features of **Next.js 15**, specifically the App Router, providing Server Components by default while allowing specific Client Components where interactivity is required.

### 1. Routing Strategy
All routes are defined under the `src/app/` directory. Each route contains a `page.tsx` file for the content and optionally a `layout.tsx` for wrapper structures.
- **`/`**: Landing Page
- **`/auth/*`**: Authentication flows (Login, Register)
- **`/admin/*`**: Administrative dashboard and management interfaces
- **`/company/*`**: Company portal
- **`/student/*`**: Student portal

### 2. State & Context Management
Context providers wrap the application at the root layout level (`src/app/layout.tsx`):
- **`LanguageContext`**: Handles internationalization (Arabic/English) and RTL/LTR layout directions.
- **`ThemeContext`**: Manages Light/Dark mode preferences safely via SSR-compliant initializations.

### 3. Styling Methodology
**Tailwind CSS** is used globally across the application for utility-first styling.
A custom `globals.css` file defines design tokens and fundamental CSS variables, which integrate deeply with Tailwind configurations to enforce visual consistency.

### 4. Component Structure
- **UI Components (`src/components/ui`)**: Highly reusable, generic elements like buttons, inputs, and interactive visual elements (e.g., 3D Globe).
- **Domain Components (`src/components/[domain]`)**: Feature-specific components grouped by their domain logic (admin, company, student).
- **Layouts (`src/layouts`)**: High-level wrapper components that dictate page structure (e.g., sidebars, top navigation).

### 5. Transition from Vite
The legacy Vite implementation relied heavily on React Router for Client-Side Routing (CSR). The architecture has shifted to Next.js Server-Side Rendering (SSR) and Server Components.
- `react-router-dom` hooks (`useNavigate`, `useLocation`) were replaced with a custom abstraction (`src/hooks/useRouterHooks.ts`) mapping to `next/navigation`.
- `<a>` tags and `<Link>` components from React Router were swapped to `next/link`.
- Heavy client-side libraries (like `three.js`) are loaded via `next/dynamic` to prevent SSR hydration mismatches.
