# Pick-Yum 🍜

> A restaurant decision app that turns "I don't know, where do you want to go?" into a coin flip, a roulette spin, or a live group vote.

**🔗 Live:** [pick-yum.com](https://www.pick-yum.com)
**📱 Status:** Live on web · fixing known bugs ahead of a wider release.

> ℹ️ **This is a public showcase repository.** The application source is private; this README documents what Pick-Yum does, how it's built, and the engineering behind it.

---

## The problem

"Where should we eat?" is a deceptively hard question — especially in a group, where everyone defers and no one decides. Pick-Yum breaks the deadlock: it lets you save the places you'd actually go, then hands the decision to something neutral — a coin flip, a roulette wheel, or a live vote among friends.

## What it does

- **Search & save** — find nearby restaurants (via the Google Places API), filter by price, cuisine, dietary needs, and more, and save them into custom lists.
- **Decide solo** — add your picks and let a **coin flip** or a spinning **roulette wheel** choose.
- **Decide as a group** — create a session, share a link, and everyone (including guests with no account) votes in **real time**. Supports approval and ranked-choice voting, with automatic tiebreakers.
- **Plan trips** — multi-day itineraries with per-meal voting and member invites.
- **Track & reflect** — a personal insights dashboard surfaces your favorite cuisines, neglected favorites, and decision trends; every pick is logged to your history.
- **Review** — leave star-rated personal reviews and see community ratings.

## Features

- Google Places search with rich filters (price, cuisine, dietary, hours)
- Coin-flip and roulette-wheel decision mechanics
- Real-time group voting (approval + ranked-choice / instant-runoff)
- Guest voting via shareable link — no account required
- Multi-day trip planning with per-meal events
- Personal insights & decision history
- Multi-list favorites
- Accounts via email or Google / Facebook sign-in; guest mode with local persistence
- Web push & live updates

## Tech stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, TypeScript, Vite, Redux Toolkit, Tailwind CSS, React Router |
| **Backend** | Node.js, Express, Prisma, PostgreSQL |
| **Real-time** | Redis (pub/sub) + Server-Sent Events |
| **Auth** | JWT via httpOnly cookies; Google & Facebook OAuth |
| **External APIs** | Google Places (search/details), Google Maps |
| **Infra & Ops** | AWS (Amplify + ECS), Docker, Supabase (Postgres + storage), Sentry, Resend, Pino logging |
| **Testing** | Vitest, Jest, Playwright |

## Engineering highlights

- **Real-time group voting.** The most technically interesting piece. A host opens a session and shares a link; anyone — including guests with no account — can join and vote live. Vote changes fan out across server instances over **Redis pub/sub** and stream to each client over **Server-Sent Events**, so the tally updates for everyone at once. Voting supports both approval and ranked-choice (instant-runoff), with automatic tiebreakers that fall back to — fittingly — a coin flip or a roulette spin.
- **Cost-aware external API usage.** Pick-Yum depends on the Google Places API, so the backend is built with request caching, deduplication, per-user usage tracking, and rate limiting to keep spend measured and bounded rather than guessed.
- **Optimistic state management.** Redux Toolkit with listener middleware drives optimistic updates (add-to-favorites, add-to-choices) that reconcile against server responses and roll back on failure.
- **Resilient auth & sessions.** JWTs in httpOnly cookies, email-verification and reset tokens stored as hashes, guest mode that persists locally and converts cleanly on sign-up.

## Architecture

```
React + Redux SPA  ─REST─►  Express API  ─►  Prisma  ─►  PostgreSQL
       ▲                        │
       │                   Redis pub/sub
   Server-Sent Events ◄─────────┘   (live vote fan-out across instances)
                                Google Places API (cached, rate-limited, metered)
```

## Status & roadmap

- ✅ Live on the web
- 🚧 Fixing the last known web & mobile bugs to make it fully portfolio-ready
- 🔭 The larger goal is driving the per-user economics of a Places-dependent product low enough to support a wider public release; a possible iOS App Store submission would follow.

## About

Designed and built solo — full-stack and infrastructure — by **Matt Henely**.

📫 [matt.henely8@gmail.com](mailto:matt.henely8@gmail.com)
