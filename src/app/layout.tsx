import './globals.css';
import './font-faces.css';
import type { Metadata, Viewport } from 'next';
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
  'Imperium is a free Rome-themed OP prison Minecraft server with grind-based progression, a true player economy, skill-based PvP, and supporter perks that enhance your journey. Climb ten ranks (I–X) at launch. Coming 2026.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Imperium — Rome-Themed OP Prison Minecraft Server | Coming 2026',
    template: '%s | Imperium MC',
  },
  description,
  applicationName: 'Imperium MC',
  keywords: [
    'Rome Minecraft server',
    'OP prison server',
    'Rome-themed Minecraft',
    'RPG prison server',
    'MMORPG Minecraft',
    'Rome prison server',
    'grind-based progression',
    'custom enchantments',
    'Minecraft economy',
    'skill-based PvP',
    'Minecraft 1.20 prison',
    'free Minecraft server',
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
    title: 'Imperium — Rome-Themed OP Prison Server | Free Minecraft 1.20',
    description:
      'Climb the ranks in a Rome-themed OP prison with grind-based progression, a true economy, and supporter perks. Free-to-play, persistent cosmetics. Coming 2026.',
    images: [
      {
        url: '/banner.png',
        width: 1200,
        height: 630,
        alt: 'Imperium MC — Rome-Themed OP Prison Server',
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
  alternateName: 'Imperium',
  description,
  url: siteUrl,
  image: `${siteUrl}/banner.png`,
  applicationCategory: 'GameApplication',
  operatingSystem: 'Minecraft Java Edition 1.20+',
  genre: ['MMORPG', 'Simulation', 'Strategy'],
  gamePlatform: 'PC',
  inLanguage: 'en-US',
  isAccessibleForFree: true,
  playMode: 'MultiPlayer',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/PreOrder' },
  publisher: { '@type': 'Organization', name: 'Imperium MC', url: siteUrl },
};

// Organization schema — gives search engines the entity behind the game, with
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
  ],
};

// WebSite schema with SearchAction — enables Google sitelinks search box and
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
        {/* Cloudflare Web Analytics — privacy-friendly, no cookies, no consent needed.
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
        {/* Google Translate Website Widget — powers the LanguageSwitcher dropdown.
            The script initializes the hidden #google_translate_element. The
            LanguageSwitcher component sets the googtrans cookie and reloads to
            trigger translation. The widget only activates when a language is
            selected (the site is English by default). */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              function googleTranslateElementInit() {
                new google.translate.TranslateElement({
                  pageLanguage: 'en',
                  includedLanguages: 'en,es,pt,pt-BR,fr,de,it,ru,pl,nl,tr,ar,ja,ko,zh-CN,zh-TW,vi,th,id,ms,fil,hi,bn,ur,fa,uk,cs,sv,da,fi,no,el,ro,hu,he',
                  layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
                  autoDisplay: false,
                }, 'google_translate_element');
              }
            `,
          }}
        />
        <script
          type="text/javascript"
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          defer
        />
      </body>
    </html>
  );
}
