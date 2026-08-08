import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['gems'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const CATEGORIES: { cat: string; desc: string }[] = [
  { cat: 'Economy', desc: 'Boosts money, tokens, and currency gains — the Croesus path.' },
  { cat: 'Mining', desc: 'Enhances mining speed, radius, and block rewards.' },
  { cat: 'Enchant', desc: 'Amplifies enchantment proc rates and effects.' },
  { cat: 'Progression', desc: 'Accelerates rank and prestige progression, cuts costs.' },
  { cat: 'Beacon (Civitas)', desc: 'Increases Civitas beacon generation rates.' },
  { cat: 'Utility', desc: 'Provides utility boosts — storage, teleportation, sell bonuses.' },
  { cat: 'Event', desc: 'Amplifies event participation and reward multipliers.' },
];

const RARITIES: { rarity: string; stars: string; mult: string }[] = [
  { rarity: 'Common', stars: '★', mult: '1.0×' },
  { rarity: 'Uncommon', stars: '★★', mult: '1.25×' },
  { rarity: 'Rare', stars: '★★★', mult: '1.5×' },
  { rarity: 'Epic', stars: '★★★★', mult: '2.0×' },
  { rarity: 'Legendary', stars: '★★★★★', mult: '3.0×' },
  { rarity: 'Mythic', stars: '★★★★★', mult: '5.0× (gold-trimmed icon)' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/gemma', desc: 'Open the gemma GUI — the main hub for equipping, activating, and inspecting your crystals.' },
  { cmd: '/gemma list [category] [page]', desc: 'List every gemma you own, optionally filtered by category. Paginated.' },
  { cmd: '/gemma equip <id>', desc: 'Equip an equippable gemma so its bonus applies permanently while equipped.' },
  { cmd: '/gemma unequip <id>', desc: 'Remove an equipped gemma.' },
  { cmd: '/gemma activate <id>', desc: 'Consume a consumable gemma for a one-time or timed effect (e.g. instant-break for 30s).' },
  { cmd: '/gemma info [id]', desc: 'With no id: shows all your active bonuses. With an id: shows that gemma&apos;s full details.' },
  { cmd: '/gemma give <player> <id> [amount]', desc: 'Admin: give gemmae to a player (permission imperiummc.crystals.give).' },
  { cmd: '/gemma take <player> <id> [amount]', desc: 'Admin: remove gemmae from a player.' },
];

const SPOTLIGHT: { name: string; rarity: string; effect: string }[] = [
  { name: 'Gemma of Opulentia', rarity: 'Common', effect: '+5% Denarius per block mined (Economy, equippable).' },
  { name: 'Midas&apos; Vein', rarity: 'Rare', effect: '+25% Denarius per block mined (Economy, equippable).' },
  { name: 'Croesus&apos; Legacy', rarity: 'Mythic', effect: '+100% all currency gains, permanently (Economy, equippable).' },
  { name: 'Mercury&apos;s Swiftstone', rarity: 'Uncommon', effect: '+20% mining speed (Mining, equippable).' },
  { name: 'Pluto&apos;s Passage', rarity: 'Epic', effect: 'Pass through stone; only mine ore (Mining, equippable).' },
  { name: 'Chronos&apos; Sliver', rarity: 'Legendary', effect: 'Activates instant-break for 30 seconds (Mining, consumable).' },
  { name: 'Terra&apos;s Endless Vein', rarity: 'Mythic', effect: '+100% mining speed permanently (Mining, equippable).' },
  { name: 'Concordia&apos;s Shard', rarity: 'Rare', effect: '+20% all enchant proc rates (Enchant, equippable).' },
  { name: 'Jupiter&apos;s Convergence', rarity: 'Legendary', effect: 'All enchants simultaneously proc once (Enchant, consumable).' },
  { name: 'Pantheon&apos;s Blessing', rarity: 'Mythic', effect: '+50% permanent all enchant procs (Enchant, equippable).' },
  { name: 'Centurion&apos;s Advancement', rarity: 'Rare', effect: '-20% rank and prestige costs (Progression, equippable).' },
  { name: 'Fortuna&apos;s Shortcut', rarity: 'Legendary', effect: 'Skip one rank tier instantly (Progression, consumable).' },
  { name: 'Apotheosis Stone', rarity: 'Mythic', effect: 'Skip one full prestige level (Progression, consumable).' },
  { name: 'Civitas Ascendant', rarity: 'Mythic', effect: '+100% permanent beacon generation (Beacon, equippable).' },
  { name: 'Horrea Infinita', rarity: 'Mythic', effect: 'Unlimited backpack capacity, permanently (Utility, equippable).' },
  { name: 'Discordia&apos;s Gem', rarity: 'Mythic', effect: 'Random massive event or economy buff (Event, consumable).' },
];

export default function GemsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Gemmae</strong> (singular <em>gemma</em>) are crystals that grant powerful bonuses
        while equipped or activated. Across <strong>seven categories</strong> and{' '}
        <strong>six rarities</strong>, gemmae can boost your mining income, supercharge your
        enchants, accelerate your rank and prestige, expand your backpack, and much more. Some are
        permanent equips; others are one-shot consumables that fire a game-changing effect.
      </p>

      <section>
        <h2>Categories</h2>
        <p>
          Every gemma belongs to exactly one category. The category tells you what aspect of your
          citizen it boosts — pick the category that matches your current goal.
        </p>
        <WikiTable head={['Category', 'What it boosts']}>
          {CATEGORIES.map((c) => (
            <tr key={c.cat}>
              <td><strong>{c.cat}</strong></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Rarities</h2>
        <p>
          Each gemma has a rarity from Common to Mythic. The rarity sets the gemma&apos;s{' '}
          <strong>power multiplier</strong> — higher rarities are vastly stronger per slot. Mythic
          gemmae are the rarest items in the game and define an endgame build.
        </p>
        <WikiTable head={['Rarity', 'Stars', 'Power Mult']}>
          {RARITIES.map((r) => (
            <tr key={r.rarity}>
              <td><strong>{r.rarity}</strong></td>
              <td>{r.stars}</td>
              <td><code>{r.mult}</code></td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Equippable vs Consumable</h2>
        <p>
          Every gemma is one of two types. Understanding the difference is the whole game:
        </p>
        <ul>
          <li>
            <strong>Equippable</strong> — sits in a gemma slot and applies its bonus permanently
            while equipped. Equip it once and forget it. Examples: Gemma of Opulentia (+5% money),
            Pantheon&apos;s Blessing (+50% enchant procs).
          </li>
          <li>
            <strong>Consumable</strong> — activated for a one-time or timed burst effect, then
            destroyed. Save these for the moments that matter. Examples: Chronos&apos; Sliver
            (30s instant-break), Fortuna&apos;s Shortcut (skip a rank tier), Apotheosis Stone
            (skip a full prestige).
          </li>
        </ul>
        <WikiNote icon="alert">
          <p>
            You cannot equip a consumable gemma and you cannot activate an equippable one — the
            command will tell you which to use. Check <code>/gemma info &lt;id&gt;</code> if you
            are unsure.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Commands</h2>
        <WikiTable head={['Command', 'What it does']}>
          {COMMANDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Checking Your Bonuses</h2>
        <p>
          Run <code>/gemma info</code> with no arguments to see every active bonus your equipped
          gemmae grant, summed across all categories:
        </p>
        <ul>
          <li>Denarius Boost — bonus % to money income</li>
          <li>Token Boost — bonus % to Auctoritas income</li>
          <li>Beacon Gen — bonus % to Civitas generation</li>
          <li>Enchant Proc — bonus % to pickaxe proc rates</li>
          <li>Rank Discount — % reduction in rank-up cost</li>
          <li>Mine Speed — bonus % to mining speed</li>
          <li>Sell Bonus — bonus % to shop sell prices</li>
        </ul>
        <p>
          To inspect a single gemma in detail, use <code>/gemma info &lt;id&gt;</code> — it shows
          the category, rarity (with star rating), exact effect, type (equippable or consumable),
          and how many you own.
        </p>
      </section>

      <section>
        <h2>Gemma Spotlight</h2>
        <p>
          With 42+ named gemmae themed for the Roman world, here are some of the most sought-after
          crystals in each category:
        </p>
        <WikiTable head={['Gemma', 'Rarity', 'Effect']}>
          {SPOTLIGHT.map((g) => (
            <tr key={g.name}>
              <td><strong>{g.name}</strong></td>
              <td>{g.rarity}</td>
              <td>{g.effect}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>How to Get Gemmae</h2>
        <ul>
          <li><strong>Crates</strong> — many crate tiers reward gemmae, with the best tiers holding Mythic crystals.</li>
          <li><strong>Voting milestones</strong> — top voter Aureus prizes can be spent on gemmae in the store.</li>
          <li><strong>Store</strong> — buy specific gemmae at store.imperiummc.net.</li>
          <li><strong>Events</strong> — seasonal events often drop exclusive or seasonal gemmae.</li>
          <li><strong>Auction House</strong> — buy gemmae other players are selling.</li>
          <li><strong>Achievements &amp; prestige rewards</strong> — some milestones grant gemmae directly.</li>
        </ul>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Equip the gemma that matches your loop.</strong> Mining for money? Croesus&apos; Legacy. Pushing enchants? Pantheon&apos;s Blessing. The right gemma doubles your output.</li>
          <li><strong>Save consumables for spikes.</strong> Chronos&apos; Sliver during a mining booster, Apotheosis Stone when you are about to prestige, Jupiter&apos;s Convergence when your Sarcina is full of high-value ore.</li>
          <li><strong>Gemmae stack with pets and skills.</strong> A Gemma of Fortuna + a Golden Goose pet + Mercatura sell perks is how the top miners multiply their income.</li>
          <li><strong>Progression gemmae pay for themselves.</strong> Centurion&apos;s Advancement (-20% rank/prestige cost) can save you more Denarius than almost any other bonus over a prestige run.</li>
          <li><strong>Check /gemma info after every equip.</strong> The summed-bonus view is the fastest way to see what your build is doing.</li>
          <li><strong>Utility gemmae are quality-of-life power.</strong> Horrea Infinita (unlimited backpack) means never running back to sell mid-mine again.</li>
        </ol>
        <WikiNote icon="sparkles">
          <p>
            Gemmae are the most flexible bonus layer in Imperium — they touch every system from
            mining to enchants to prestige. A well-built gemma loadout is often the difference
            between a steady climb and an explosive one.
          </p>
        </WikiNote>
      </section>
    </WikiArticle>
  );
}
