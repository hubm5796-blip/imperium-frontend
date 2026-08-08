import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['lucky-block'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const COMMON_REWARDS: { reward: string; weight: string; payout: string }[] = [
  { reward: 'Small Cash Prize', weight: '60%', payout: '$5,000 Denarius' },
  { reward: 'Token Reward', weight: '30%', payout: '100 Auctoritas' },
  { reward: 'Nothing', weight: '10%', payout: 'A lesson in humility' },
];

const RARE_REWARDS: { reward: string; weight: string; payout: string }[] = [
  { reward: 'Big Cash Prize', weight: '40%', payout: '$50,000 Denarius' },
  { reward: 'Beacon Reward', weight: '30%', payout: '5 Civitas' },
  { reward: 'Free Rank Up', weight: '30%', payout: 'Instant rank-up (console command)' },
];

const LUCKY_CMDS: { cmd: string; desc: string }[] = [
  { cmd: '/luckyblock types', desc: 'List every available lucky block type and its display name.' },
  { cmd: '/luckyblock give <player> <type> [amount]', desc: 'Admin-only: give a player one or more lucky blocks of the specified type.' },
  { cmd: '/luckyblock help', desc: 'Show the lucky block command reference.' },
];

export default function LuckyBlockPage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Lucky Blocks</strong> are mystery sponge blocks you place and break for a random
        reward. Each block draws from a weighted pool of possible payouts — cash, tokens, Civitas,
        or even a free rank-up — so every break is a gamble. They come in tiers, with rarer blocks
        holding dramatically better loot. Lucky blocks are typically earned as rewards from
        crates, events, vote milestones, or admin giveaways, and they are one of the most
        satisfying ways to turn a small prize into a big one.
      </p>

      <section>
        <h2>How Lucky Blocks Work</h2>
        <p>
          A lucky block is a special sponge item with a hidden type tag. The flow is simple:
        </p>
        <ol>
          <li>Obtain a lucky block item (from a crate, event, or <code>/luckyblock give</code> if you are staff).</li>
          <li><strong>Place</strong> it in the world like any block. It settles as a sponge with its type remembered.</li>
          <li><strong>Break</strong> it. The block vanishes, a reward is rolled from the type&apos;s pool, and your prize is paid out instantly.</li>
        </ol>
        <p>
          When you break one, you get a confirmation message (<em>&quot;Lucky Block! You won:
          &lt;reward&gt;&quot;</em>), a level-up chime, and a burst of happy-villager particles
          around you. The block itself is consumed — you cannot reuse a lucky block.
        </p>
        <WikiNote icon="gift">
          <p>
            Lucky blocks persist across server restarts. If you place one and the server restarts
            before you break it, the block is still there when you come back — its location and
            type are saved to disk on shutdown and restored on startup. You never lose a placed
            block to a reboot.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Block Types &amp; Reward Pools</h2>
        <p>
          Each lucky block type has its own weighted reward pool. The weight is the relative
          chance of each outcome — higher weight means more common. The two default types shipped
          with Imperium are <strong>Common</strong> and <strong>Rare</strong>, but staff can add
          custom types and pools via <code>luckyblocks.yml</code>.
        </p>
        <h3>Common Lucky Block</h3>
        <p>
          The baseline block. Mostly small cash and tokens, with a small chance of nothing at all.
          A reliable but modest payout.
        </p>
        <WikiTable head={['Reward', 'Chance (weight)', 'Payout']}>
          {COMMON_REWARDS.map((r) => (
            <tr key={r.reward}>
              <td><strong>{r.reward}</strong></td>
              <td>{r.weight}</td>
              <td>{r.payout}</td>
            </tr>
          ))}
        </WikiTable>
        <h3>Rare Lucky Block</h3>
        <p>
          The premium block. Big cash, Civitas, or a free rank-up — no &quot;nothing&quot;
          outcome, so every break pays. The rank-up reward is especially valuable: it runs the
          rank-up command on your behalf, advancing you a full rank for free.
        </p>
        <WikiTable head={['Reward', 'Chance (weight)', 'Payout']}>
          {RARE_REWARDS.map((r) => (
            <tr key={r.reward}>
              <td><strong>{r.reward}</strong></td>
              <td>{r.weight}</td>
              <td>{r.payout}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="star">
          <p>
            Reward pools are fully configurable by staff. New types can be added, weights
            rebalanced, and custom command rewards (like giving a specific item, pet, or cosmetic)
            dropped in. The <code>/luckyblock types</code> command shows the live list of
            available types on your server.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>How Rewards Pay Out</h2>
        <p>
          A lucky block reward can pay out in four ways, all of which fire instantly on break:
        </p>
        <ul>
          <li><strong>Money</strong> — Denarius credited directly to your balance.</li>
          <li><strong>Tokens</strong> — Auctoritas credited directly.</li>
          <li><strong>Beacons</strong> — Civitas credited directly.</li>
          <li><strong>Command</strong> — A console command run on your behalf (e.g. a free rank-up, an item grant, a cosmetic unlock).</li>
        </ul>
        <p>
          A single reward can combine multiple payouts, but the default pools are tuned so each
          roll is one clean outcome. The weighted-random selection ensures the stated percentages
          hold over many breaks, so a Common block really does pay small cash about 60% of the
          time.
        </p>
      </section>

      <section>
        <h2>Getting Lucky Blocks</h2>
        <p>
          Lucky blocks are not craftable — they are rewards. The most common sources are:
        </p>
        <ul>
          <li><strong>Crates</strong> — many crate tiers can roll lucky blocks as a prize.</li>
          <li><strong>Vote milestones &amp; Vote Parties</strong> — community voting rewards often include lucky blocks.</li>
          <li><strong>Festivals &amp; events</strong> — holiday events and admin-run activities frequently hand them out.</li>
          <li><strong>Admin giveaways</strong> — staff can grant lucky blocks directly with <code>/luckyblock give</code>.</li>
        </ul>
        <p>
          Because they are rewarded rather than bought, lucky blocks tend to be saved for a rainy
          day or stacked for a batch break. Hoarding a stack of Rare blocks for a ranked push or a
          prestige attempt is a legitimate strategy.
        </p>
      </section>

      <section>
        <h2>Commands</h2>
        <WikiTable head={['Command', 'What it does']}>
          {LUCKY_CMDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Save Rare blocks for rank-ups.</strong> A free rank from a Rare block can be worth hundreds of thousands of Denarius — break it when you are close to a rank boundary.</li>
          <li><strong>Break Common blocks in batches.</strong> With a 60% cash rate, breaking a stack smooths out the variance and guarantees a steady payout.</li>
          <li><strong>Place before you break.</strong> Lucky blocks must be placed in the world to activate — you cannot open them from your inventory.</li>
          <li><strong>Break them where you stand.</strong> The reward pays to you regardless of location, so there is no need to travel — break them right where you get them.</li>
          <li><strong>Check /luckyblock types.</strong> If staff have added custom types, this lists them along with their display names so you know what you are holding.</li>
          <li><strong>Reboots are safe.</strong> A placed block survives a server restart, so you do not need to rush — but remember where you put it.</li>
          <li><strong>Stack with a money booster.</strong> Cash payouts from lucky blocks benefit from active money boosters, so break a hoard while boosted for a bigger return.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
