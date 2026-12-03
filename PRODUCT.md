# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: potential clients judging the work of eloi.in. They arrive from a link, a portfolio mention or a social post, usually on a laptop, sometimes on a phone, and decide within seconds whether the work is good enough to explore further and, eventually, to hire for.

## Product Purpose
AI Designs (aidesigns20xx) is a curated gallery of interactive web designs (pages, SPAs and code samples) made with AI under eloi.in's direction. Success is a visitor who is impressed by the first screen and then opens and explores many designs.

## Positioning
Every entry is a live, working design running in the browser (scroll stories, WebGL, 3D, physics-like interactions), not a screenshot or a Dribbble shot. The gallery is proof of what eloi.in can direct and ship.

## Operating Context
- Static site: plain HTML/CSS/vanilla JS, no build step, deployed to Firebase Hosting from `main` by a GitHub Action.
- `firebase.json` caches `/assets/**` as immutable for a year, so changed asset files need a new URL (e.g. a version query).
- New designs are added by dropping a folder with an `index.html` into `designs/` and adding an entry (folder, title, description, type, prompt) to `designs/manifest.js`.

## Capabilities and Constraints
- Must keep: live iframe previews of each design (not static screenshots), and the full-screen viewer (desktop/tablet/mobile widths, previous/next, open in a new tab, `#folder` deep links).
- Optional (owner did not mark as required): the "Recreate with LLM" prompt modal, the type filter and the search.
- Designs are heavy (WebGL, video, large images); many live iframes at once cost CPU and memory.

## Brand Commitments
- Name: "AI Designs". Credit: "Created by eloi.in", linking to https://eloi.in/.

## Evidence on Hand
- 28 designs in `designs/`, each with title, one-line description, type and a recreate prompt in `designs/manifest.js`.
- No testimonials, client names, metrics or press exist; do not invent any.

## Product Principles
1. The work leads; the gallery frame recedes behind it.
2. Show it running: motion and interactivity are the proof.
3. Every visit should lead to opening more than one design.
4. Adding a design stays a one-folder, one-manifest-entry job.
