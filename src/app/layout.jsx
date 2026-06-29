import './globals.css';
import Script from 'next/script';

export const metadata = {
  title: 'Imperium - Rome-Themed OP Prison Server | Coming 2026',
  description: 'Play Imperium, a free Rome-themed OP prison server with grind-based progression, true player economy, skill-based PvP, and zero pay-to-win. Story-driven MMORPG Minecraft gameplay with 25 levels, historical eras, and persistent cosmetics. Coming late 2026.',
  keywords: 'best OP prison server, Rome-themed Minecraft server, RPG prison server, MMORPG Minecraft, story-driven prison, free prison server, grind-based progression, no P2W prison, custom enchantments, Minecraft economy, player-driven marketplace, skill-based PvP, Minecraft leaderboards, OP prison 2026, Minecraft 1.20, multiplayer Minecraft, Minecraft RPG, prison break game',
  authors: [{ name: 'IMPERIUM MC' }],
  creator: 'IMPERIUM MC',
  manifest: '/manifest.json',
  icons: {
    icon: '/Logo.png',
    apple: '/Logo.png',
    shortcut: '/Logo.png',
  },
  alternates: {
    canonical: 'https://imperiummc.net',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://imperiummc.net',
    siteName: 'Imperium MC',
    title: 'Imperium - Rome-Themed OP Prison Server | Free Minecraft 1.20',
    description: 'A Rome-themed OP prison server where grind matters more than money. Free-to-play with true economy, skill-based PvP, persistent cosmetics, and branching story campaigns. Build your empire. Coming 2026.',
    images: [
      {
        url: 'https://imperiummc.net/banner.png',
        width: 1200,
        height: 630,
        alt: 'IMPERIUM MC - Rome-Themed Prison Server',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Imperium | Rome-Themed OP Prison Server',
    description: 'Rome-themed OP prison with RPG story. Grind your way from Slave to Emperor. No P2W. Coming 2026. Free Minecraft server.',
    creator: '@imperiummc',
    site: '@imperiummc',
    image: {
      url: 'https://imperiummc.net/banner.png',
      alt: 'IMPERIUM MC',
    },
  },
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
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#d4a54f',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />

        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.socket.io; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' https: data:; connect-src 'self' https:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta name="description" content="Free Rome-themed OP prison server with grind-based progression, true economy, and zero pay-to-win. Story-driven Minecraft RPG. Coming 2026." />
        <meta name="theme-color" content="#d4a54f" />
        <link rel="dns-prefetch" href="https://cdn.socket.io" />

        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'VideoGame',
              name: 'Imperium MC',
              alternateName: 'Imperium',
              description: 'Rome-themed OP prison server with grind-based progression, true player economy, story-driven gameplay, and persistent cosmetics. Play for free with zero pay-to-win mechanics.',
              url: 'https://imperiummc.net',
              image: 'https://imperiummc.net/banner.png',
              applicationCategory: 'GameApplication',
              genre: ['MMORPG', 'Simulation', 'Strategy'],
              isAccessibleForFree: true,
              inLanguage: 'en-US',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
              playMode: 'MultiPlayer',
              platformRequirement: 'Minecraft Java Edition 1.20+',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.8',
                ratingCount: '50',
              },
            }),
          }}
        />
        <Script
          async
          src="https://cdn.socket.io/socket.io-3.0.0.js"
          strategy="afterInteractive"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="/Logo.png" as="image" />
        <style>{`
          * {
            font-family: 'Times New Roman', Times, serif;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }
          html, body {
            margin: 0;
            padding: 0;
          }
          body {
            font-family: 'Times New Roman', Times, serif;
            background-color: #0f0e0c;
            color: #f5f1e8;
          }
          @media (prefers-reduced-motion: reduce) {
            * {
              animation: none !important;
              transition: none !important;
            }
          }
        `}</style>
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
