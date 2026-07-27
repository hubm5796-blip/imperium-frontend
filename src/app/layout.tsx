import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Cinzel, Inter } from 'next/font/google';
import { Providers } from './Providers';
import { SITE_URL } from '@/lib/api';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-cinzel',
  display: 'swap',
  preload: true,
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

const siteUrl = SITE_URL || 'https://imperiummc.net';
const description =
  'Imperium is a free Rome-themed OP prison Minecraft server with grind-based progression, a true player economy, skill-based PvP, and zero pay-to-win. Climb 25 ranks from Plebeian to Emperor. Coming 2026.';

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
    'no pay-to-win prison',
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
      'Climb from Plebeian to Emperor in a Rome-themed OP prison where grind matters more than money. Free-to-play, true economy, persistent cosmetics. Coming 2026.',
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
      'Rome-themed OP prison where grind beats money. Rise from Slave to Emperor. No P2W. Coming 2026.',
    creator: '@imperiummc',
    site: '@imperiummc',
    images: { url: '/banner.png', alt: 'Imperium MC' },
  },
  icons: {
    icon: [
      { url: '/Logo.png', type: 'image/png' },
      { url: '/logo.webp', type: 'image/webp' },
    ],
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
