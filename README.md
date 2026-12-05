# Zevenly Studio — Official Web Platform

**Live Deployment:** [https://zevenly-studio.vercel.app/](https://zevenly-studio.vercel.app/)

Zevenly Studio is a full-stack web engineering and AI workflow automation platform built with Next.js, TypeScript, Prisma, and Tailwind CSS. It serves as the primary digital storefront, service showcase, and structured client onboarding system for custom web applications, mobile apps, and AI automation pipelines.

---

## Core Capabilities & Architecture

- **Modern Next.js App Router Architecture:** Built with TypeScript and React Server Components for fast initial page loads, clean routing, and scalable component composition.
- **Database & ORM Layer:** Powered by **Prisma** (`prisma/schema.prisma`) for type-safe database modeling, client intake storage, and structured queries.
- **Structured Client Onboarding Flow:** Interactive inquiry and project scoping workflows designed for high-converting lead capture and automated follow-ups.
- **Performance & Technical SEO:** Optimized font loading (`next/font`), semantic HTML structure, responsive UI across viewports, and Core Web Vitals best practices.
- **Automated Testing & CI/CD:** Configured with **Vitest** (`vitest.config.ts`) and GitHub workflows (`.github/`) for reliable unit/integration checks before deployment on Vercel.

---

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS, PostCSS
- **Database & ORM:** Prisma
- **Testing & Quality:** Vitest, ESLint
- **Deployment:** Vercel

---

## Project Structure

```text
├── .github/            # CI/CD and repository workflows
├── prisma/             # Prisma schema and database migrations
├── public/             # Static assets, icons, and branding
├── src/                # Application routes, UI components, and server logic
├── tests/              # Automated test suites (Vitest)
├── AGENTS.md           # AI agent & development workflow guidelines
├── next.config.ts      # Next.js configuration
├── prisma.config.ts    # Prisma configuration
└── vitest.config.ts    # Vitest test runner configuration