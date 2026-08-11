# Corporate KYC Frameworks

**McArthurGlen · Designer Outlet Context**

A visual framework for understanding how counterparties, ownership, evidence, decisions and
review quality connect in a global corporate KYC role.

`CANDIDATE-BUILT · PUBLIC / JD-BASED VIEW`

> This framework is based on public information and the published role. It does not represent
> McArthurGlen's internal procedures.

## What this is

A work product, not a study aid. It sets out how a corporate KYC analyst can reason about a
designer-outlet business: who the counterparties actually are, how ownership and control are
established separately, what evidence a decision needs, when a signal is a question rather than a
conclusion, and how a common standard holds across several countries.

Sections:

1. **Overview** — the framework and its public context
2. **Business & Counterparties** — the relationship map, and why the brand is not the counterparty
3. **KYC Operating Model** — published responsibilities translated into four layers
4. **Process Maps** — four swimlane diagrams. Lanes show *who holds each step*, so the hand-offs
   between the business, the central analysis, external evidence and review are visible rather
   than implied. Corporate onboarding, ownership & control, screening investigation, lifecycle triggers
5. **Walk-throughs** — a stage spine and timeline showing judgement developing:
   known → question → evidence → judgement → decision
6. **Scenario Lab** — a decision spectrum across four outcome forms, with each case broken into
   what is known, what is missing, what actually moves the decision, and what to investigate
7. **Red Flags & Triggers** — signal, why it matters, and what makes it more or less concerning
8. **Jargon Decoder** — the vocabulary in plain terms
9. **Role Alignment** — published role areas mapped to the framework

**Presenter mode** provides a curated three-to-five minute route. Press `P` to enter, `→` / `Space`
to advance, `←` to go back, `O` for overview, `Home` to restart, `Esc` to close a drawer.

## Provenance

Company facts come from current public McArthurGlen material; regulatory statements are
framework-level and are not applied to any specific McArthurGlen entity. The in-app **Sources**
drawer lists each source and what it supports. No internal systems, thresholds, approval
authorities or workflows are described, because none are public.

## Running locally

```bash
npm install
npm run dev          # http://localhost:5173
```

Production build and preview:

```bash
npm run build
npm run preview      # http://localhost:4173
```

The site is entirely static and self-contained: no backend, no runtime API calls, no external
fonts, icons or images. It works offline once loaded.

## Stack

Vite · React · TypeScript · Tailwind CSS · hash-based routing (so direct refresh works on GitHub
Pages without server rewrites).

## Deployment

Published with GitHub Pages from `main` + `/docs`. The `docs/` directory is the built output,
produced with the repository base path:

```bash
npm run build:pages
```

Routing is hash-based, so a direct refresh of any section works on Pages without a server
rewrite. `npm run build` remains the plain local build, served from `/`.
