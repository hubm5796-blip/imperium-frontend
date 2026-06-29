# Imperium MC - PRODUCT.md

## Overview

**Imperium** is a Rome-themed OP prison Minecraft server with grind-based progression, player-driven economy, and story-driven gameplay. The website (imperiummc.net) serves as the marketing hub and community engagement platform for 50 founding members, with launch planned for late 2026.

**Register:** brand (marketing/landing page focused; design IS the product)

**Status:** Pre-launch; marketing pages must be pristine. Player dashboards refined post-launch.

---

## Product Goals

1. **Community Magnetism**: Attract grinders, RPG players, and cosmetic collectors to join the Discord
2. **Trust & Transparency**: Communicate zero pay-to-win commitment, player-driven economy, permanent cosmetics
3. **Differentiation**: Position vs TalonMC (story layer), Purple Prison (prestige system), ManaCube (true economy)
4. **Discovery**: Optimize for AI search (ChatGPT, Perplexity, Gemini) and traditional SEO
5. **Retention**: Show game depth without overwhelming; invite exploration of economy, story, progression

---

## Core Features

- **25 Ranks (I→XXV)** scaling to 100 (C) across 8 historical eras via prestige
- **Player-Driven Economy**: Marketplace prices set by players, no admin manipulation
- **Zero Pay-to-Win**: Cosmetics earned through gameplay only
- **Story Layer**: 4 factions, 10+ branches, 3-4 endings; optional, rewards +20% earnings
- **Cosmetics Forever**: Earned cosmetics persist across prestige resets, accumulate across eras
- **Skill-Based PvP**: Colosseum tournaments, leaderboards, no pay-to-win advantages

---

## Target Audience

- **Grinders**: Economy-focused, competitive leaderboard players
- **RPG/Story Players**: Narrative-driven, faction-choice focused
- **Cosmetic Collectors**: Want visual progression and permanent rewards
- **Founding Members**: 50 Discord members actively shaping the launch

---

## Key Differentiators

| vs TalonMC | vs Purple Prison | vs ManaCube |
|------------|------------------|------------|
| Story layer (TalonMC is pure grind) | Prestige system (Purple loses cosmetics) | True player economy (ManaCube has fixed prices) |
| Cosmetics carry forward | 8 eras, not 1 static progression | Zero P2W cosmetic perks |

---

## Marketing Messages

1. **Hero CTA**: "Join 50 Founding Members" → Discord
2. **Secondary CTAs**: Roadmap, FAQ, Features
3. **Trust Signals**: "0% Pay-to-Win", "I→XXV Ranks", "50 Founding Members"
4. **Transparency**: Privacy policy, terms specific to Imperium (not generic)
5. **Proof**: Discord widget showing real activity, economy examples, rank progression table

---

## Pages (35 total)

**Marketing Tier (Public-facing, pristine):**
- Homepage (hero, Discord widget, rank table, story tease, CTAs)
- Features (25 ranks, mines, cosmetics, PvP, enchantments)
- Economy (player-driven, grind formulas, wealth scaling)
- Roadmap (4 phases: launch, story, prestige, eras)
- Why Imperium (vs competitors, core pillars, philosophy)
- FAQ (20 Q&As, Discord link)
- Community (social links, engagement)
- Progression (rank system, time estimates)
- Prestige Guide (P0-P7 eras, 2000 years history)
- Legal/Terms (Imperium-specific: cosmetics, economy, prestige, story)
- Legal/Privacy (Discord OAuth, NO email, NO cookies)
- News/Blog (for launch announcements)

**User Account Tier (Post-launch refinement):**
- Dashboard, Player Cosmetics, Player Story
- Account settings, Link Discord, Link Minecraft
- Login (Discord OAuth)

**Admin Tier (Placeholder, post-launch):**
- Admin Console, Staff Dashboard, Support Tickets

**Stub Tier (Coming Soon):**
- Leaderboards, Marketplace (friendly placeholder messages)

---

## Design System

### Color Palette (OKLCH equivalent to current)

- **Gold**: #d4a54f (accent, CTAs, headings) — OKLCH(64.7%, 0.191, 82)
- **Dark**: #0f0e0c (body background) — OKLCH(5.5%, 0.01, 40)
- **Charcoal**: #1a1917 (cards, surfaces) — OKLCH(10%, 0.01, 40)
- **Cream**: #f5f1e8 (body text, contrast) — OKLCH(96.5%, 0.01, 70)

**Contrast Verified**: Cream on Dark 16.2:1 ✓, Gold on Dark 9.1:1 ✓

### Typography

- **Headings**: Georgia, serif; 900 weight for h1, 700 for h2/h3
- **Body**: System sans-serif (Arial fallback); 400 weight; 16px base, 1.6 line-height
- **Line length**: 65-75ch on marketing content

### Components

- **NavBar**: Sticky, imported NavBar component (consistent across all pages)
- **Footer**: Imported Footer component (copyright + social links)
- **Buttons**: Gold background, charcoal text; hover lift (+4px), smooth transitions
- **Cards**: Charcoal background, gold border, 12px border-radius
- **Sections**: Max-width 1400px, 1.5rem horizontal padding, 4rem vertical spacing

### Responsive Grid

- Mobile-first: 375px (iPhone SE)
- Tablet breakpoint: 768px
- Desktop: 1440px
- Grid: `repeat(auto-fit, minmax(280px, 1fr))` for flexibility

---

## SEO / GEO Strategy

- **Schema.json**: Full VideoGame schema (genre, offers, playMode, aggregateRating)
- **llms.txt**: 2000+ word guide for AI models (ChatGPT, Perplexity, Gemini)
- **robots.txt**: Explicit LLM crawler rules (GPTBot, Claude-Web, Gemini allowed)
- **sitemap.xml**: All 35 pages indexed
- **Content**: One clear intent per page, scannable structure (bullets, short paras), no fluff
- **EEAT Signals**: Expertise (rules/mechanics), Experience (player testimonials), Authority (transparent terms), Trust (privacy-first)

---

## Performance Targets

- **Lighthouse**: 90+ Performance, 95+ Accessibility, 95+ Best Practices
- **Core Web Vitals**: LCP <2.5s, FID <100ms, CLS <0.1
- **No render-blocking resources**: Async scripts, optimized fonts
- **Mobile-first**: Responsive across 375px–1440px+

---

## Deployment

- **Frontend**: Cloudflare Pages (imperiummc.net)
- **Backend**: Cloudflare Workers (api.imperiummc.net)
- **Auth**: Discord OAuth2 + Ed25519 signature verification
- **Database**: In-memory session/player data (production: D1 database)

---

## Success Metrics

- Discord join rate from homepage CTAs
- Page load time <2.5s on 4G
- Mobile engagement rate
- AI search visibility (ChatGPT, Perplexity mentions)
- Zero P2W trust signals resonating with audience
