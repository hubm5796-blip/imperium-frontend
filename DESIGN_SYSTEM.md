# Imperium MC Design System - Consistency Guidelines

## Color Palette (STRICT)
```
- Gold:     #d4a54f (accents, headings, CTAs, highlights)
- Dark:     #0f0e0c (main background)
- Cream:    #f5f1e8 (body text, primary content)
- Charcoal: #1a1917 (cards, containers, secondary background)
- Gold 33%: ${colors.gold}33 (borders, subtle dividers)
- Gold 20%: ${colors.gold}20 (backgrounds, very subtle)
```

## Typography (STRICT)
- Font Family: Times New Roman (all text)
- Headings: fontWeight 900, color: gold, letterSpacing: 0.5px
- Body: color: cream, opacity: 0.85, lineHeight: 1.8
- Secondary: opacity: 0.7, fontSize: smaller

## Page Structure (ALL PAGES)
```jsx
<div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
  <NavBar />
  <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', width: '100%', padding: '3rem 1.5rem' }}>
    {children}
  </main>
  <Footer />
</div>
```

## NavBar (SHARED COMPONENT)
- Sticky top with z-index: 50
- Background: dark with gold border-bottom
- Links: cream text, gold for current/important
- Logo: 40px height
- Brand name: "Imperium" (not "Imperium MC")

## Footer (SHARED COMPONENT)
- 5 sections: Navigation, Community, Account, Social, Legal
- Links to all main pages accessible
- Copyright: © 2026 Imperium MC
- Tagline: "Grind-Based • Rome-Themed • Zero Pay-to-Win"

## Page Headings
- H1: clamp(2rem, 6vw, 3rem), fontWeight: 900, color: gold
- Subtitle: opacity: 0.85, maxWidth: 800px
- Bottom margin: 3rem

## Cards/Sections (CONSISTENT)
- Background: charcoal OR ${colors.gold}08
- Border: 1px solid ${colors.gold}33
- Border-radius: 12px (cards) or 16px (larger sections)
- Padding: 2rem (cards) or 2.5rem (sections)
- Hover: translateY(-6px), boxShadow
- Transition: 300ms all

## Buttons (CONSISTENT)
- Primary: backgroundColor: gold, color: charcoal
- Secondary: transparent with border: 2.5px solid gold
- Hover: translateY(-2px to -4px), boxShadow
- Padding: 1rem 2.5rem (buttons)
- Transition: 300ms all
- No custom cursors

## Form Inputs (CONSISTENT)
- Background: charcoal
- Border: 1px solid ${colors.gold}33
- Color: cream
- Padding: 0.75rem 1rem
- Border-radius: 8px
- Transitions on focus

## Spacing (CONSISTENT)
- Section gaps: 3rem to 4rem
- Component gaps: 1.5rem to 2rem
- Padding: 1.5rem (sides on mobile), 3rem (sections)
- Max-width: 1400px (container)

## NO AI-Generated Elements
- ✗ No emojis
- ✗ No rounded excessive corners
- ✗ No oversaturated colors
- ✗ No neon glows
- ✗ No generic patterns
- ✓ Professional, intentional, human-made design

## Pages Using This System
✓ Homepage (/)
✓ Features (/features)
✓ Progression (/progression)
✓ Economy (/economy)
✓ Login (/login)
✓ Register (/register)
✓ Dashboard (/dashboard)
→ All other pages should follow this template
