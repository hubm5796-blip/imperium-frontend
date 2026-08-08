import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['crates'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const KEY_SOURCES: { method: string; how: string }[] = [
  { method: 'Voting', how: 'Every vote gives you a Vote Crate Key. Vote daily!' },
  { method: 'Vote Party', how: 'When the server hits its vote-party goal, everyone online gets keys.' },
  { method: 'Store', how: 'Buy keys at store.imperiummc.net with real money.' },
  { method: 'Crates', how: 'Sometimes opening one crate gives you keys to another.' },
  { method: 'Milestones', how: 'Monthly vote milestones reward keys.' },
  { method: 'Events', how: 'Staff sometimes hand out keys during events.' },
];

const TIERS: { tier: string; name: string; quality: string }[] = [
  { tier: 'Common', name: "Plebeian's Chest", quality: 'Small money, basic tokens' },
  { tier: 'Uncommon', name: "Legionary's Chest", quality: 'Medium money, some Civitas' },
  { tier: 'Rare', name: "Centurion's Coffer", quality: 'Big money, prestige tokens, cosmetics' },
  { tier: 'Epic', name: "Praetorian's Vault", quality: 'Huge money, Aureus, free rank-ups' },
  { tier: 'Legendary', name: "Senator's Treasury", quality: 'Massive money, rare cosmetics' },
  { tier: 'Mythic', name: "Caesar's Imperial Chest", quality: 'Best rewards in the game' },
  { tier: 'Godly', name: "Pantheon's Blessing", quality: 'Limited-time, ultra-rare' },
];

const ROMAN_CRATES: { tier: string; name: string }[] = [
  { tier: 'Recruit', name: "Recruit's Bounty" },
  { tier: 'Legionary', name: "Legionary's Spoils" },
  { tier: 'Centurion', name: "Centurion's Armory" },
  { tier: 'Praetorian', name: 'Praetorian Vault' },
  { tier: 'Consul', name: "Consul's Treasury" },
  { tier: 'Triumph', name: 'Triumphus Maximus' },
];

const SPECIAL_CRATES: { name: string; theme: string }[] = [
  { name: 'Saturnalia', theme: 'Festival gift crate — seasonal, available during the Saturnalia event.' },
  { name: 'Bacchanal', theme: 'Mystery crate — chaotic, high-variance rewards.' },
  { name: 'Gladiator', theme: 'Arena rewards — combat-themed loot and gear.' },
  { name: 'Merchant', theme: 'Caravan deals — economy-focused bundles.' },
  { name: 'Oracle', theme: 'Prophecy crate — unpredictable but often valuable.' },
  { name: 'Vestal', theme: 'Flame rewards — cosmetic and enchantment themed.' },
  { name: 'Augur', theme: 'Divination crate — rare enchant books and tokens.' },
];

const REWARDS: { type: string; examples: string }[] = [
  { type: 'Money', examples: '5,000 up to 2,000,000+ Denarius' },
  { type: 'Tokens', examples: '200 up to 20,000+ Auctoritas' },
  { type: 'Civitas', examples: '5 up to 100+ Civitas' },
  { type: 'Aureus', examples: '10+ Aureus (premium currency)' },
  { type: 'Free rank-up', examples: 'Instantly ranks you up' },
  { type: 'Free prestige', examples: 'A free prestige token' },
  { type: 'Cosmetics', examples: 'Exclusive trails, kill effects, mine effects' },
  { type: 'Titles', examples: 'Rare chat titles' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/crate', desc: 'Open the crate menu.' },
  { cmd: '/crate open <type>', desc: 'Open a specific crate.' },
  { cmd: '/crate keys', desc: 'See how many keys you have.' },
  { cmd: '/crate preview <type>', desc: "Preview a crate's rewards." },
  { cmd: '/crate odds <type>', desc: 'See the drop odds for a crate.' },
  { cmd: '/crate luck', desc: 'See your pity progress.' },
  { cmd: '/crate reroll', desc: 'Reroll your last crate open.' },
  { cmd: '/crate transfer <type> <player> <amount>', desc: 'Give keys to another player.' },
];

export default function CratesPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Crates are mystery boxes full of rewards. You open one with a <strong>key</strong>, and you
        get a random prize — money, tokens, cosmetics, or even rare items like free rank-ups and
        prestige tokens.
      </p>

      <section>
        <h2>What Are Crates?</h2>
        <p>
          A crate is a loot box. Each crate has a list of possible rewards. When you open it, the
          crate <strong>spins</strong> (a fun animation) and lands on one reward. Some rewards are
          common (small money), some are extremely rare (huge jackpots, free prestige, exclusive
          cosmetics).
        </p>
        <p>
          You need a <strong>key</strong> that matches the crate type to open it.
        </p>
      </section>

      <section>
        <h2>How to Get Keys</h2>
        <WikiTable head={['Method', 'How']}>
          {KEY_SOURCES.map((k) => (
            <tr key={k.method}>
              <td><strong>{k.method}</strong></td>
              <td>{k.how}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Type <code>/crate keys</code> any time to see how many keys you have for each crate.
        </p>
      </section>

      <section>
        <h2>How to Open a Crate</h2>
        <ol>
          <li>Type <code>/crate</code> to open the crate menu.</li>
          <li>Click <strong>Browse</strong> to see all available crates.</li>
          <li>Click a crate you have a key for.</li>
          <li>The crate opens with an animation and shows your reward.</li>
        </ol>
        <p>
          You can also open by command: <code>/crate open &lt;type&gt;</code> (for example,{' '}
          <code>/crate open vote</code>).
        </p>
        <h3>The opening animation</h3>
        <p>
          Each open plays a short <strong>spin animation</strong> — the reward tiles scroll and
          slow down before landing on your prize. Higher-tier crates have flashier animations and
          longer suspense. You can skip the animation for bulk opens (see below).
        </p>
        <WikiNote icon="sparkles">
          <p>
            The animation is purely cosmetic. The reward is rolled the instant you open, so skipping
            or watching does not change your odds.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Crate Types and Tiers</h2>
        <p>
          Crates come in <strong>seven tiers</strong>, from cheapest to most valuable. Higher tiers
          have better rewards.
        </p>
        <WikiTable head={['Tier', 'Example Crate Name', 'Reward Quality']}>
          {TIERS.map((t) => (
            <tr key={t.tier}>
              <td><strong>{t.tier}</strong></td>
              <td>{t.name}</td>
              <td>{t.quality}</td>
            </tr>
          ))}
        </WikiTable>

        <h3>What you can win</h3>
        <WikiTable head={['Reward type', 'Examples']}>
          {REWARDS.map((r) => (
            <tr key={r.type}>
              <td><strong>{r.type}</strong></td>
              <td>{r.examples}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          To see the exact rewards and odds for any crate, type{' '}
          <code>/crate preview &lt;type&gt;</code> or <code>/crate odds &lt;type&gt;</code>.
        </p>
      </section>

      <section>
        <h2>Roman-Themed Crates</h2>
        <p>
          Alongside the seven progression tiers, Imperium runs a second family of{' '}
          <strong>Roman-themed crates</strong> themed around the military and political ranks. These
          are often earned through events, dungeons, and the store:
        </p>
        <WikiTable head={['Tier', 'Crate name']}>
          {ROMAN_CRATES.map((c) => (
            <tr key={c.tier}>
              <td><strong>{c.tier}</strong></td>
              <td>{c.name}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Special and Event Crates</h2>
        <p>
          A third family of <strong>special crates</strong> appears during events, festivals, and as
          niche rewards. They use unique reward tables:
        </p>
        <WikiTable head={['Crate', 'Theme']}>
          {SPECIAL_CRATES.map((c) => (
            <tr key={c.name}>
              <td><strong>{c.name}</strong></td>
              <td>{c.theme}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Special crates are often <strong>limited-time</strong> — grab them while an event is live,
          because they may not return for a year.
        </p>
      </section>

      <section>
        <h2>The Pity System (Guaranteed Good Rewards)</h2>
        <p>
          Crates are random, but Imperium has a <strong>pity system</strong> so you never get
          unlucky forever.
        </p>
        <h3>How pity works</h3>
        <ul>
          <li>Every time you open a crate and <strong>do not</strong> get a rare reward, your pity counter goes up.</li>
          <li>After <strong>50 opens</strong> without a rare reward, the <strong>next open is guaranteed to be rare</strong>.</li>
          <li>&ldquo;Rare&rdquo; means any reward in the bottom 20% of drop weights — the good stuff.</li>
          <li>Pity is tracked <strong>per crate type</strong>, so your Vote Crate pity is separate from your Legendary Crate pity.</li>
          <li>A Crate Luck Booster accelerates pity progress, making guaranteed rares come faster.</li>
        </ul>
        <p>
          So if you open a crate 50 times and keep getting small money, the 51st open will give you
          something good. You are never fully unlucky.
        </p>
        <p>
          Type <code>/crate luck</code> or <code>/crate stats</code> to see your current pity
          progress per crate type.
        </p>
        <WikiNote icon="gift">
          <p>
            <strong>Why bulk opening matters:</strong> saving keys for a bulk open lets you push
            through to the 50-open pity threshold in one session. The guaranteed rare is a much
            better deal than dripping keys one at a time over weeks.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Bulk Opening</h2>
        <p>Do not want to watch the animation 20 times? You can open multiple crates at once.</p>
        <ul>
          <li>In the crate menu, choose how many keys to use at once.</li>
          <li>The rewards stack up and show in a summary at the end.</li>
          <li><strong>Pity still counts</strong> each individual open toward your guaranteed-rare threshold.</li>
        </ul>
        <p>Bulk opening is perfect when you have saved up a big pile of vote keys.</p>
      </section>

      <section>
        <h2>Rerolling (Try Again for a Better Prize)</h2>
        <p>
          Some high-tier crates (Epic and above) let you <strong>reroll</strong> your reward if you
          do not like it.
        </p>
        <ul>
          <li>After opening, you have <strong>15 seconds</strong> to reroll.</li>
          <li>Rerolling costs either <strong>another key</strong> or a flat <strong>Denarius fee</strong> (depends on the crate).</li>
          <li>You can reroll up to a set number of times (usually 2–3).</li>
        </ul>
        <WikiNote icon="alert">
          <p>
            This is a gamble — the new roll could be better or worse. Use it when you land on a tiny
            reward from an expensive crate. Type <code>/crate reroll</code> within the time window
            to reroll your last open.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>LootBoxes (Physical Crates)</h2>
        <p>
          Some crates come as <strong>physical items</strong> in your inventory (a chest or ender
          chest). These are called <strong>LootBoxes</strong>.
        </p>
        <ul>
          <li><strong>Right-click</strong> a LootBox in your hand to open it.</li>
          <li>LootBoxes can be traded, sold, or stored.</li>
          <li>Higher-tier LootBoxes appear as Ender Chests; lower tiers as regular chests.</li>
        </ul>
        <p>LootBoxes use the same reward tables as their virtual crate counterparts.</p>
      </section>

      <section>
        <h2>Quick Command Reference</h2>
        <WikiTable head={['Command', 'What it does']}>
          {COMMANDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>
    </WikiArticle>
  );
}
