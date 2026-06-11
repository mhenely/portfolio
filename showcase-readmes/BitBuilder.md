# BitBuilder 🎤

> A workbench that takes a stand-up comic from a half-formed idea all the way to the stage — premises, jokes, timed sets, and a live performance mode.

**🔗 Live:** [bitbuilderapp.com](https://www.bitbuilderapp.com)
**📱 Status:** Live on web · in final testing ahead of an Apple App Store submission (iPhone & iPad), with Google Play to follow.

> ℹ️ **This is a public showcase repository.** The application source is private; this README documents what BitBuilder does, how it's built, and the engineering behind it.

---

## The problem

Writing stand-up is a famously messy process. Most comedians scatter their material across a notes app for fragments, a spreadsheet for setlists, voice memos from open mics, and memory for what actually landed. Nothing connects an early premise to the joke it became, or that joke to how it played on stage.

BitBuilder is a single, purpose-built workspace for the whole pipeline — from the first idea to the set you take to the mic.

## What it does

BitBuilder is a four-stage funnel, plus a performance mode:

1. **Ideas** — a quick-capture inbox for raw material: jokes, fragments, stray thoughts.
2. **Premise Builder** — an interactive, force-directed **bubble chart** where comics map how ideas connect. Each path from a root idea out to a leaf becomes a "premise."
3. **Joke Builder** — turns premises into written jokes, with tags, act-outs, and reusable "bits."
4. **Set Builder** — assembles jokes into timed sets for a specific show, with per-item duration and a running total.
5. **Stage View** — a full-screen performance mode: a swipeable card deck, a per-joke stopwatch, optional audio recording with automatic transcription, and a memorization mode that hides the text.

## Features

- Visual premise mapping with drag-and-drop bubbles
- Tagging, act-outs, and reusable bits
- Timed set building with cumulative duration
- Performance mode with per-joke lap timing
- Audio recording → automatic transcription (Pro)
- Performance log: track which jokes killed or bombed, by venue and date
- Insights dashboard (Pro): trends by category, venue, and bit
- Cloud sync with offline read support
- Accounts via email/password or Google & Apple sign-in
- Installable on iPhone & iPad

## Tech stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, TypeScript, D3.js, PWA (service worker + manifest) |
| **Backend** | Node.js, Express, PostgreSQL, Zod, JWT (`jose`), bcrypt |
| **Auth** | Email/password + Google & Apple OAuth |
| **Mobile** | Capacitor (iOS / iPad / Android), RevenueCat (in-app purchases) |
| **Infra & Ops** | Docker, Cloudflare Pages, AWS Lightsail, Supabase (Postgres + storage), Sentry, Resend |
| **Testing** | Vitest (unit/integration), Playwright (E2E) |

A single TypeScript codebase serves web, iOS, and iPad — Capacitor wraps the same build for native.

## Engineering highlights

- **D3 force-directed premise mapper.** The hardest and most central piece. New bubbles spawn into whatever direction has the most open space (the algorithm samples angles around the parent and avoids crowding into neighboring clusters), labels wrap and resize to fit inside variable-radius circles, and the chart re-measures itself on resize so it stays stable on iPad Safari.
- **Offline-first read layer.** GET responses are cached per-user in IndexedDB; reads fall back to that cache when the network drops, while retry logic carefully distinguishes safe-to-retry reads from mutations that must never double-write.
- **Soft-reference premise model.** Jokes link to a path in a bubble chart by soft reference, so when a comic edits and re-imports a chart, the server diffs the old and new paths, relinks what still matches, and flags anything orphaned instead of silently breaking the connection.
- **Per-set stopwatch** with independent state per set and per-joke lap splits.
- **Multi-tenant data ownership** enforced at the repository layer, with graceful degradation of optional features (OAuth, IAP) when not configured.

## Architecture

```
React SPA (Vite, D3)  ─REST─►  Express API  ─►  repository layer  ─►  PostgreSQL
        │                          │
   IndexedDB cache            JWT auth (jose)
   (offline reads)         email + OAuth (Google/Apple)
        │
   Capacitor shell  →  iOS / iPad / Android (same web build)
```

## Status & roadmap

- ✅ Live on the web
- 🚧 Final testing ahead of Apple App Store submission (iPhone & iPad)
- 🔜 Google Play submission
- 🔜 Polishing the mobile experience and the Pro analytics dashboard

## About

Designed and built solo — frontend, backend, and infrastructure — by **Matt Henely**.

📫 [matt.henely8@gmail.com](mailto:matt.henely8@gmail.com)
