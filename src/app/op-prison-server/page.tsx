import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';

export const metadata: Metadata = {
  title: 'Best OP Prison Minecraft Server | Imperium MC',
  description:
    'Looking for the best OP Prison Minecraft server? Imperium MC is a Rome-themed OP prison with custom enchantments, grind-based rank progression, a true player economy, skill-based PvP arenas, daily rewards, voting rewards, and persistent cosmetics. Free to play on Java and Bedrock. Connect at play.imperiummc.net.',
  alternates: { canonical: '/op-prison-server' },
  keywords: [
    'best op prison server', 'op prison minecraft server', 'op prison server ip',
    'best op prison server 2026', 'top op prison servers', 'op prison server java',
    'op prison server bedrock', 'overpowered prison server', 'op prison server 1.20',
    'minecraft op prison server', 'minecraft op prison', 'how to play op prison minecraft',
    'best minecraft op prison', 'free op prison server', 'op prison server with custom enchants',
    'op prison server with economy', 'op prison ranks progression',
  ],
  openGraph: {
    title: 'Best OP Prison Minecraft Server | Imperium MC',
    description: 'Rome-themed OP prison with custom enchants, economy, PvP, and cosmetics. Free on Java + Bedrock.',
    url: '/op-prison-server',
  },
};

export default function OPPPrisonLandingPage() {
  return (
    <SiteLayout>
      <article style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, marginBottom: '1rem' }}>
          Best <span className="text-gradient-gold">OP Prison</span> Minecraft Server
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
          Imperium MC is the best OP Prison Minecraft server for players who want deep grind-based
          progression, a real player-driven economy, custom enchantments, and skill-based PvP. Set in
          ancient Rome with ten ranks to climb, prestige cycles, and cosmetics that persist forever.
          Free to play on Java Edition and Bedrock Edition (via Geyser).
        </p>

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>What Makes a Great OP Prison Server?</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '1rem' }}>
            The best OP prison servers combine fast-paced mining and rank progression with meaningful
            choices. At Imperium MC, we focus on five pillars that make every login worth your time:
          </p>
          <ul style={{ color: 'var(--text-muted)', lineHeight: 2, paddingLeft: '1.5rem' }}>
            <li><strong style={{ color: 'var(--imperium-gold)' }}>Grind-Based Progression:</strong> Ten ranks (I through X) with escalating costs and rewards. No pay-to-win shortcuts, just pure mining and earning.</li>
            <li><strong style={{ color: 'var(--imperium-gold)' }}>Custom Enchantments:</strong> Over 126 unique enchants including explosive mining, fortune boosts, auto-sell, and pickaxe fusing.</li>
            <li><strong style={{ color: 'var(--imperium-gold)' }}>True Player Economy:</strong> A player-driven marketplace with dynamic pricing. Sell to NPCs, trade with players, or list on the auction house.</li>
            <li><strong style={{ color: 'var(--imperium-gold)' }}>Skill-Based PvP:</strong> Colosseum arena battles with ELO ranking, custom PVP gear with unique enchant effects, and legion-based outpost capture.</li>
            <li><strong style={{ color: 'var(--imperium-gold)' }}>Persistent Cosmetics:</strong> Cosmetic trails, hats, kill effects, and mine effects that carry across prestige cycles. Earned through gameplay, not just purchased.</li>
          </ul>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>How to Join the Best OP Prison Server</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '1rem' }}>
            Joining Imperium MC is simple and free:
          </p>
          <ol style={{ color: 'var(--text-muted)', lineHeight: 2.2, paddingLeft: '1.5rem' }}>
            <li>Open Minecraft Java Edition (1.20+) or Bedrock Edition</li>
            <li>Click Multiplayer, then Add Server</li>
            <li>Enter the server IP: <code style={{ color: 'var(--imperium-gold)', fontWeight: 700 }}>play.imperiummc.net</code></li>
            <li>Click Join Server and start mining</li>
          </ol>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
            Bedrock players (mobile, console, Windows 10) join automatically through Geyser, no mods needed.
          </p>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>OP Prison Features at Imperium MC</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h3 style={{ color: 'var(--imperium-gold)', fontWeight: 700, marginBottom: '0.5rem' }}>10 Ranks (I-X)</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>From Servus to Imperator, each rank costs more and unlocks better mines.</p>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h3 style={{ color: 'var(--imperium-gold)', fontWeight: 700, marginBottom: '0.5rem' }}>4 Currencies</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Denarius (money), Aureus (premium), Auctoritas (PvP), Civitas (social).</p>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h3 style={{ color: 'var(--imperium-gold)', fontWeight: 700, marginBottom: '0.5rem' }}>126+ Enchants</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Fuse, socket, and upgrade pickaxe enchants for explosive mining power.</p>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h3 style={{ color: 'var(--imperium-gold)', fontWeight: 700, marginBottom: '0.5rem' }}>Colosseum PvP</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Ranked arena battles with ELO, custom PVP gear, and prize pools.</p>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h3 style={{ color: 'var(--imperium-gold)', fontWeight: 700, marginBottom: '0.5rem' }}>Legions</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Join or create legions, compete for outpost boosts, and split weekly payouts.</p>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <h3 style={{ color: 'var(--imperium-gold)', fontWeight: 700, marginBottom: '0.5rem' }}>Daily Rewards</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Login every day for streak bonuses, vote rewards, and daily quests.</p>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Why Imperium MC is Different</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
            Unlike most OP prison servers that rely on pay-to-win mechanics, Imperium MC is built around
            fair play. Every gameplay perk can be earned through grinding. The store offers only cosmetic
            and convenience items (sell bonuses, auto-sell, cosmetic crates) that are balanced and capped.
            We follow Mojang&apos;s Commercial Usage Guidelines strictly, making this one of the few truly
            fair OP prison servers available.
          </p>
        </section>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
          <Link href="/features" className="btn btn-gold">Full Feature List</Link>
          <Link href="/store" className="btn btn-outline">Browse Supporter Tiers</Link>
          <Link href="/" className="btn btn-outline">Back to Home</Link>
        </div>
      </article>
    </SiteLayout>
  );
}
