import './globals.css';
import Script from 'next/script';

export const metadata = {
  title: 'Imperium - Rome-Themed OP Prison Server | Coming 2026',
  description: 'Play Imperium, a free Rome-themed OP prison server with grind-based progression, true player economy, skill-based PvP, and zero pay-to-win. Story-driven MMORPG Minecraft gameplay with 25 levels, historical eras, and persistent cosmetics. Coming late 2026.',
  keywords: 'best OP prison server, Rome-themed Minecraft server, RPG prison server, MMORPG Minecraft, story-driven prison, free prison server, grind-based progression, no P2W prison, custom enchantments, Minecraft economy, player-driven marketplace, skill-based PvP, Minecraft leaderboards, OP prison 2026',
  authors: [{ name: 'IMPERIUM MC' }],
  creator: 'IMPERIUM MC',
  manifest: '/manifest.json',
  alternates: {
    canonical: 'https://imperiummc.net',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://imperiummc.net',
    siteName: 'Imperium',
    title: 'Imperium - Rome-Themed OP Prison Server',
    description: 'A Rome-themed OP prison server where grind matters more than money. Free-to-play with true economy, skill-based PvP, persistent cosmetics, and branching story campaigns. Build your empire. Coming 2026.',
    images: [
      {
        url: 'https://imperiummc.net/banner.png',
        width: 1200,
        height: 630,
        alt: 'IMPERIUM MC',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Imperium | Rome Prison Server',
    description: 'Rome-themed OP prison with RPG story. Grind your way from Slave to Emperor. No P2W. Coming 2026.',
    creator: '@imperiummc',
    image: 'https://imperiummc.net/banner.png',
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
        <style>{`
          * {
            font-family: 'Times New Roman', Times, serif;
          }
          body {
            font-family: 'Times New Roman', Times, serif;
          }
        `}</style>
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
