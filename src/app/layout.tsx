import './globals.css';
import './font-faces.css';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Providers } from './Providers';
import { SITE_URL } from '@/lib/api';

// Fonts are self-hosted in /public/fonts and declared in font-faces.css (loaded
// above). This replaces next/font/google, which silently failed on Cloudflare
// Workers Builds (the @font-face injection didn't make it into the bundle, so
// the browser fell back to system sans-serif). Self-hosting is build-time-
// fetch-free and works identically across all environments.
// The CSS variables (--font-cinzel, --font-inter) are set in globals.css :root
// and consumed by the design system.

const siteUrl = SITE_URL || 'https://imperiummc.net';
const description =
  'Imperium MC is the best OP prison Minecraft server. Rome-themed with grind-based progression, custom enchantments, player economy, skill-based PvP, and persistent cosmetics. Free to play on Java and Bedrock. Connect at play.imperiummc.net.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Imperium MC | Best OP Prison Minecraft Server | play.imperiummc.net',
    template: '%s | Imperium MC',
  },
  description,
  applicationName: 'Imperium MC',
  keywords: [
    // Brand terms
    'imperiummc', 'imperium mc', 'imperium minecraft', 'imperium minecraft server',
    'imperium mc server', 'imperiummc.net', 'play imperiummc', 'play imperium mc',
    // Best / Top prison
    'best op prison server', 'best op prison minecraft server', 'best og prison server',
    'best classic prison server', 'best minecraft server', 'top minecraft servers',
    'best minecraft prison server', 'best prison server minecraft', 'best prison server 2026',
    'top prison servers', 'top op prison servers', 'best mmorpg minecraft server',
    'best minecraft servers 2026', 'top 10 minecraft servers', 'best free minecraft server',
    'best minecraft server to play', 'good minecraft prison server', 'fun minecraft prison server',
    // OP / OG / Classic prison
    'op prison server', 'op prison minecraft', 'og prison server', 'classic prison server',
    'minecraft op prison', 'minecraft og prison', 'minecraft classic prison',
    'op prison server 1.20', 'op prison server java', 'op prison server bedrock',
    'overpowered prison server', 'op prison ip', 'op prison minecraft ip',
    // General prison
    'minecraft prison server', 'prison server minecraft', 'minecraft prison',
    'prison server', 'minecraft prison server ip', 'prison minecraft server',
    'minecraft prison server list', 'join minecraft prison server',
    'minecraft prison server free', 'new prison server minecraft', 'prison server 2026',
    'minecraft prison server java edition', 'minecraft prison server bedrock edition',
    // Economy / progression
    'minecraft economy server', 'minecraft economy prison', 'minecraft ranks server',
    'minecraft rank progression', 'minecraft prestige server', 'minecraft grind server',
    'minecraft progression server', 'minecraft leveling server', 'minecraft custom enchants server',
    'prison server with custom enchants', 'minecraft enchants prison', 'minecraft token economy',
    'minecraft sell all prison', 'minecraft mining server', 'minecraft mine server',
    // PvP / combat
    'minecraft pvp prison server', 'minecraft pvp server', 'minecraft arena server',
    'minecraft colosseum server', 'minecraft gladiator server', 'prison server pvp',
    'minecraft kit pvp prison', 'minecraft elo pvp', 'minecraft faction prison',
    'minecraft clan server', 'minecraft legion server', 'minecraft guild server',
    // Theme / setting
    'rome minecraft server', 'roman minecraft server', 'ancient rome minecraft',
    'rome themed minecraft server', 'history minecraft server', 'medieval minecraft prison',
    'rpg minecraft server', 'mmorpg minecraft', 'minecraft rpg server',
    'story minecraft server', 'narrative minecraft server', 'quest minecraft server',
    // Crossplay
    'minecraft server java bedrock', 'minecraft server crossplay', 'geyser minecraft server',
    'floodgate minecraft server', 'bedrock minecraft prison server', 'java minecraft prison server',
    'mcpe prison server', 'minecraft pocket edition prison', 'bedrock edition prison server',
    // Version specific
    'minecraft 1.20 prison server', 'minecraft 1.21 prison server', 'minecraft 26.2 prison server',
    'minecraft paper server', 'paper minecraft server prison', 'latest minecraft prison server',
    'minecraft prison server 2025', 'minecraft prison server 2026',
    // Cosmetics / features
    'minecraft cosmetics server', 'minecraft skins server', 'minecraft trails server',
    'minecraft crate server', 'minecraft keys server', 'minecraft donor server',
    'minecraft supporter server', 'minecraft ranks buy', 'minecraft store server',
    'minecraft paid ranks', 'minecraft donor perks server',
    // How to / questions
    'how to join minecraft prison server', 'what is op prison minecraft',
    'minecraft prison server how to play', 'minecraft prison server tutorial',
    'minecraft prison server guide', 'minecraft op prison guide',
    'best prison server for beginners', 'minecraft prison server tips',
    // Community / social
    'minecraft server community', 'minecraft multiplayer server', 'minecraft online server',
    'minecraft server with discord', 'minecraft server referral program',
    'minecraft server with voting', 'minecraft vote server', 'minecraft daily rewards server',
    // Region / language
    'minecraft prison server usa', 'minecraft prison server na', 'minecraft prison server eu',
    'minecraft prison server global', 'english minecraft prison server',
    // Competitors / alternatives
    'server like purple prison', 'server like cosmic prisons', 'server like talonmc',
    'prison server alternative', 'minecraft prison server not p2w',
    'non pay to win prison server', 'fair minecraft prison server',
  ],
  authors: [{ name: 'Imperium MC' }],
  creator: 'Imperium MC',
  publisher: 'Imperium MC',
  manifest: '/manifest.json',
  alternates: { canonical: '/' },
  category: 'games',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Imperium MC',
    title: 'Imperium MC | Best OP Prison Minecraft Server',
    description:
      'The best OP prison Minecraft server. Rome-themed grind-based progression, custom enchants, real player economy, skill PvP, and persistent cosmetics. Free on Java and Bedrock.',
    images: [
      {
        url: '/banner.png',
        width: 1200,
        height: 630,
        alt: 'Imperium MC, Best OP Prison Minecraft Server',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Imperium | Rome-Themed OP Prison Server',
    description:
      'Rome-themed OP prison with grind-based progression. Climb the ranks. Supporter perks. Coming 2026.',
    creator: '@imperiummc',
    site: '@imperiummc',
    images: { url: '/banner.png', alt: 'Imperium MC' },
  },
  icons: {
    icon: [{ url: '/Logo.png', type: 'image/png' }],
    apple: '/Logo.png',
    shortcut: '/Logo.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#d4af37',
  colorScheme: 'dark',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: 'Imperium MC',
  alternateName: ['Imperium', 'Imperium MC OP Prison', 'Imperium Roma'],
  description,
  url: siteUrl,
  image: `${siteUrl}/banner.png`,
  applicationCategory: 'GameApplication',
  operatingSystem: 'Minecraft Java Edition 1.20+',
  genre: ['OP Prison', 'MMORPG', 'Simulation', 'Strategy'],
  gameItem: ['Rome-themed prison progression', 'Player-driven economy', 'Prestige system', 'Cosmetics'],
  gamePlatform: 'PC',
  inLanguage: 'en-US',
  isAccessibleForFree: true,
  playMode: 'MultiPlayer',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/PreOrder' },
  publisher: { '@type': 'Organization', name: 'Imperium MC', url: siteUrl },
  // Explicit disambiguating description so AI/search can distinguish this from
  // any other "Imperium" server. This is an OP Prison server set in Ancient Rome.
  about: {
    '@type': 'Thing',
    name: 'Ancient Rome OP Prison Server',
    description: 'A grind-based OP Prison Minecraft server themed around the Roman Empire, mine, rank up through ten tiers (I-X), earn virtual currency (Denarius, Aureus), and prestige through history. Not a nations roleplay or geopolitics server.',
  },
};

// Organization schema, gives search engines the entity behind the game, with
// social profiles (sameAs) that power knowledge-panel enrichment.
const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Imperium MC',
  url: siteUrl,
  logo: `${siteUrl}/Logo.png`,
  description,
  sameAs: [
    'https://discord.gg/9qdP3Uqx3q',
    'https://x.com/PlayImperiumMC',
    'https://www.youtube.com/@PlayImperiumMC',
    'https://www.tiktok.com/@playimperium_mc',
    'https://www.facebook.com/profile.php?id=61591393622123',
    'https://www.twitch.tv/playimperiummc',
    'https://www.instagram.com/playimperium_mc/',
    'https://www.reddit.com/r/ImperiumMC/',
  ],
};

// WebSite schema with SearchAction, enables Google sitelinks search box and
// helps AI models understand the site structure.
const siteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Imperium MC',
  url: siteUrl,
  description,
  inLanguage: 'en-US',
  publisher: { '@type': 'Organization', name: 'Imperium MC', url: siteUrl },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }}
        />
        {/* Cloudflare Web Analytics, privacy-friendly, no cookies, no consent needed.
            Set NEXT_PUBLIC_CF_ANALYTICS_TOKEN to your CF Web Analytics beacon ID to enable. */}
        {process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN ? (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({
              token: process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN,
            })}
          />
        ) : null}
        {/* Google Translate Website Widget — loaded via next/script which works
            on Cloudflare Workers. The init callback creates the hidden widget
            element that the LanguageSwitcher uses for language switching. */}
        <Script
          id="google-translate-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              function googleTranslateElementInit() {
                if (window.google && window.google.translate && window.google.translate.TranslateElement) {
                  new google.translate.TranslateElement({
                    pageLanguage: 'en',
                    includedLanguages: 'en,cs,et,es,fr,nl,no,pt,pt-BR,ru,pl,de,it,tr,ar,ja,ko,zh-CN,zh-TW,vi,th,id,ms,fil,hi,bn,ur,fa,uk,sv,da,fi,el,ro,hu,he,lt,lv,sl,sk,bg,sr,hr,is,ga,mt,eu,ca,gl,af,sw,sq,mk,az,kk,uz,hy,ka,mo,be',
                    layout: 0,
                    autoDisplay: false,
                  }, 'google_translate_element');
                }
              }
            `,
          }}
        />
        <Script
          id="google-translate-script"
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
