import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'How to Start Playing on Imperium MC, A Beginner Guide',
  description:
    'Complete beginner guide to Imperium MC, the Rome-themed OP Prison Minecraft server. Learn how to join, connect on Java or Bedrock, understand the rank system, earn Denarius, and start your grind to the top.',
  alternates: { canonical: '/blog/how-to-start' },
  keywords: ['how to join Imperium MC', 'Minecraft prison server guide', 'OP prison beginner guide', 'Rome Minecraft server tutorial'],
};

export default function HowToStartGuide() {
  return (
    <SiteLayout>
      <article style={{ maxWidth: '760px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <Reveal>
          <span className="eyebrow">Guide</span>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
            How to Start Playing on Imperium MC
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
            A complete beginner guide to joining, understanding, and thriving on the Rome-themed OP Prison Minecraft server.
          </p>
        </Reveal>

        <Reveal>
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.75rem' }}>1. Connecting to the Server</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '0.75rem' }}>
              Imperium MC runs on Paper 26.2 and supports both Java Edition and Bedrock Edition players.
              Java players can connect directly. Bedrock players (mobile, console, Windows 10) join through
              Geyser, which translates the connection automatically.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '0.75rem' }}>
              <strong>Server IP:</strong> <code style={{ color: 'var(--imperium-gold)' }}>play.imperiummc.net</code>
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
              Open Minecraft, click Multiplayer, Add Server, and enter the IP above. No mods or resource packs
              required to start. The server sends its custom texture pack automatically on join.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.75rem' }}>2. Understanding the Rank System</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '0.75rem' }}>
              Imperium MC uses a Roman-themed rank ladder. At launch, there are ten ranks (I through X), starting
              from Servus (the free starting rank) and climbing through Peregrinus, Plebeian, Libertus, Eques,
              Patrician, Consul, and Imperator. Each rank costs more Denarius than the last, but unlocks better
              mines, higher payouts, and new features.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
              Rank progression is purely grind-based. You earn Denarius by mining blocks and selling them to NPCs.
              The more you mine, the faster you rank up. No real money can buy rank progression. Store purchases
              only provide cosmetics and convenience perks.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.75rem' }}>3. Earning Your First Denarius</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '0.75rem' }}>
              When you spawn, you start at Rank I (Peregrinus) with access to the first mine. Mine blocks by
              punching them with your pickaxe. When your inventory is full, type <code>/sellall</code> to sell
              everything to the NPC shop. The sell price depends on your rank, pickaxe enchants, and active boosters.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
              The economy is player-driven. Prices adjust based on supply and demand. Higher ranks unlock more
              valuable blocks, so ranking up is the fastest way to increase your income per hour.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.75rem' }}>4. Pickaxes and Enchantments</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '0.75rem' }}>
              Your pickaxe levels up as you mine. Each level grants bonus fortune (more blocks per break) and
              token multipliers. You can fuse duplicate enchantments at the Enchant Forge to push them toward
              their maximum cap. Over 126 custom enchantments exist, from Vulcan Forge (auto-smelt) to Mars Fury
              (explosive mining).
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
              Enchantments are earned, fused, and socketed entirely in-game. None are sold in the store.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.75rem' }}>5. Currencies Explained</h2>
            <ul style={{ color: 'var(--text-muted)', lineHeight: 2, paddingLeft: '1.5rem' }}>
              <li><strong style={{ color: 'var(--imperium-gold)' }}>Denarius:</strong> Primary currency. Earned from mining and selling. Used for rank upgrades and the marketplace.</li>
              <li><strong style={{ color: 'var(--imperium-gold)' }}>Aureus:</strong> Premium currency earned through achievements and milestones. Used for crate keys.</li>
              <li><strong style={{ color: 'var(--imperium-gold)' }}>Auctoritas:</strong> PvP and achievement currency. Used for cosmetics.</li>
              <li><strong style={{ color: 'var(--imperium-gold)' }}>Civitas:</strong> Social and community currency. Earned through participation.</li>
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.75rem' }}>6. Joining the Community</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '0.75rem' }}>
              Imperium MC has an active Discord community where you can ask questions, find legions (guilds),
              report bugs, and participate in events. The server runs seasonal events like Saturnalia and Lemuria
              that temporarily change the world and offer limited rewards.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
              Bug reports are welcome and may earn Aureus rewards at staff discretion. See our bug bounty details
              in the Terms of Service.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <Link href="/store" className="btn btn-gold">Browse the Store</Link>
            <Link href="/features" className="btn btn-outline">Full Feature List</Link>
            <Link href="/blog" className="btn btn-outline">More Articles</Link>
          </div>
        </Reveal>
      </article>
    </SiteLayout>
  );
}
