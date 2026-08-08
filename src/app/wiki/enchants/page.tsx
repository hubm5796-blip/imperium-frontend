import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['enchants'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const CATEGORIES: { name: string; desc: string; example: string }[] = [
  { name: 'Denarius', desc: 'Earn more money per block. The bread-and-butter income category.', example: 'Denarius Boost, Fortuna\'s Favor' },
  { name: 'Auctoritas', desc: 'Earn more tokens per block. Funds your next enchants.', example: 'Auctoritas Boost' },
  { name: 'Civitas', desc: 'Earn more Civitas (legion currency) per block for legion upgrades.', example: 'Civitas Boost' },
  { name: 'Multipliers', desc: 'Big multipliers on all your earnings. Scales every other category.', example: 'Denarius Multiplier' },
  { name: 'Luck', desc: 'Better rare ores and special drops. Find more diamonds, debris, gems.', example: 'Argentum\'s Grace' },
  { name: 'Explosions', desc: 'Break many blocks at once. Huge for clearing veins fast.', example: 'Mass Detonate-triggered blasts' },
  { name: 'Lightning', desc: 'Lightning-themed powers. Chains damage and breaks across nearby blocks.', example: 'Jupiter\'s Chain' },
  { name: 'Lasers', desc: 'Energy-beam powers (Archimedes\' Beams) that mine in straight lines.', example: 'Archimedes\' Beam' },
  { name: 'Utility', desc: 'Helpful extras: teleports, vein mining, auto-pickup, magnetism.', example: 'Vein Miner, Magnet' },
  { name: 'Combo', desc: 'Powers that build as you mine non-stop. Reward streak play.', example: 'Usurer\'s Compound, Centurion\'s Combo' },
  { name: 'AFK', desc: 'Earn while you are away from keyboard. Passive income for long sessions.', example: 'Somnus (sleep income)' },
  { name: 'Prestige', desc: 'Only unlockable after prestiging. The strongest enchants in the game.', example: 'Maioratus, Numen' },
  { name: 'Cosmic', desc: 'Very high-tier enchants themed around the heavens. Late-game power.', example: 'Sidus, Astra' },
  { name: 'Dimensional', desc: 'Reality-bending enchants that warp mining mechanics.', example: 'Rift, Void Touched' },
  { name: 'Ultimate', desc: 'Top-shelf enchants that combine multiple effects.', example: 'Imperium, Omnia' },
  { name: 'Endgame', desc: 'The final tier. Only the most dedicated miners can equip these.', example: 'Summum Bonum' },
  { name: 'Jackpots', desc: 'Tiny-chance, huge-payout enchants. Lottery-style income spikes.', example: 'Raid on the Aerarium' },
  { name: 'Social', desc: 'Earn from or for other players. Group-synergy enchants.', example: 'Publican\'s Levy' },
  { name: 'Stipends', desc: 'Periodic lump-sum bonuses based on your recent activity.', example: 'Legion\'s Stipend' },
  { name: 'Soldier', desc: 'Combat-adjacent enchants that also help mining (Gladiator line).', example: 'Gladiator\'s Strike' },
  { name: 'Forge', desc: 'Enchants that improve other enchants or your pickaxe itself.', example: 'Forge Master' },
  { name: 'Active Abilities', desc: 'Triggered powers (Super Breaker, Mass Detonate, Token Storm).', example: 'Super Breaker' },
];

const RARITIES: { name: string; desc: string }[] = [
  { name: 'Common', desc: 'Easy to get, low cost.' },
  { name: 'Uncommon', desc: 'Slightly harder, slightly stronger.' },
  { name: 'Rare', desc: 'Mid-tier, decent cost.' },
  { name: 'Epic', desc: 'Strong, costs real money or many tokens.' },
  { name: 'Legendary', desc: 'Top tier, very expensive.' },
  { name: 'Mythic', desc: 'Among the most powerful enchants in the game.' },
];

const EARLY_GAME: { name: string; cat: string; desc: string }[] = [
  { name: 'Denarius Boost', cat: 'Denarius', desc: 'Every level adds +5% money per block. At level 50 you earn 3.5x more money.' },
  { name: "Fortuna's Favor", cat: 'Denarius', desc: 'Tiny boost per level, but max level is 10,000 — so it scales forever. Best long-term money enchant.' },
  { name: 'Denarius Multiplier', cat: 'Multipliers', desc: 'Every level adds +1% money. At level 1000 you earn 11x more.' },
  { name: 'Auctoritas Boost', cat: 'Auctoritas', desc: 'Every level adds +0.05 tokens per block. Max 5000 = +250 tokens per break.' },
  { name: 'Civitas Boost', cat: 'Civitas', desc: 'Every level adds +0.01 Civitas per block. Max 10000 = +100 Civitas per break.' },
];

const MID_LATE: { name: string; desc: string }[] = [
  { name: "Gladiator's Strike", desc: 'Chance to sell a block for 3x value.' },
  { name: "Usurer's Compound", desc: 'The more you mine in a row, the more you earn — up to 5x bonus. Resets after 60s idle.' },
  { name: 'Raid on the Aerarium', desc: 'Tiny chance per block to pay 60x your last mining receipt as a jackpot.' },
  { name: "Legion's Stipend", desc: 'Every 10,000 blocks, gives you a lump-sum bonus based on your recent mining.' },
  { name: "Publican's Levy", desc: 'Earns money for every online player each time you break a block.' },
  { name: "Argentum's Grace", desc: 'Rare ores (diamond, emerald, ancient debris) pay 50% extra per level.' },
  { name: "Centurion's Combo", desc: 'Building a mining streak adds +5% tokens per consecutive break.' },
];

const ABILITIES: { name: string; effect: string; cooldown: string }[] = [
  { name: 'Super Breaker', effect: '30 seconds of instant-break mining + 2x token drops.', cooldown: '5 min' },
  { name: 'Mass Detonate', effect: 'Instantly destroys every block within 10 blocks of you.', cooldown: '10 min' },
  { name: 'Token Storm', effect: '60 seconds of 2x Auctoritas token drops.', cooldown: '10 min' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/enchant', desc: 'Open the enchant menu on your pickaxe.' },
  { cmd: '/pickaxe', desc: 'View pickaxe stats and upgrades.' },
  { cmd: '/ability', desc: 'View and cast active abilities.' },
  { cmd: '/ability cast <name>', desc: 'Cast an ability by name.' },
];

export default function EnchantsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Enchants are special powers you put on your pickaxe. They make you mine faster, earn more
        money, drop more tokens, and trigger awesome effects. Imperium ships{' '}
        <strong>252 enchantments</strong> across 22 categories — this is the single biggest way to
        grow your income.
      </p>

      <section>
        <h2>How to Open the Enchant Menu</h2>
        <p>
          Type <code>/enchant</code> (or <code>/pickaxe</code>) while holding your pickaxe. A menu
          opens showing all the enchants you can buy.
        </p>
        <p>
          You pay for enchants with one of the four currencies — usually{' '}
          <strong>Auctoritas</strong> (tokens). Some powerful enchants cost{' '}
          <strong>Denarius</strong>, <strong>Civitas</strong>, or even <strong>Aureus</strong>.
        </p>
      </section>

      <section>
        <h2>The Basics</h2>
        <h3>Buying an enchant</h3>
        <ol>
          <li>Open <code>/enchant</code>.</li>
          <li>Click an enchant to see its description and cost.</li>
          <li>Click again to buy a level. Each click adds one level.</li>
          <li>The cost goes up each level — level 1 is cheap, level 50 is very expensive.</li>
        </ol>

        <h3>Enchant slots</h3>
        <p>
          Your pickaxe can only hold a limited number of <strong>different enchants</strong> at
          once. This is your <strong>slot cap</strong>.
        </p>
        <ul>
          <li><strong>Base cap: 10 enchants.</strong></li>
          <li><strong>+1 slot per prestige level.</strong> So at Prestige 5, you have 15 slots.</li>
          <li><strong>Top donor tier (Imperator) gets +2 extra slots.</strong></li>
        </ul>
        <p>You have to choose which enchants matter most to you. Pick wisely.</p>

        <h3>Max levels</h3>
        <p>
          Every enchant has a maximum level. Some cap at 10, some go all the way to 10,000. The menu
          shows the max for each one.
        </p>

        <h3>Unlock requirements</h3>
        <p>
          Many enchants require a certain <strong>rank</strong> or <strong>prestige</strong> before
          you can buy them. The menu tells you the requirement if you cannot buy one yet.
        </p>
      </section>

      <section>
        <h2>Enchant Categories</h2>
        <p>
          Enchants are sorted into <strong>22 categories</strong> to help you find what you need.
          Each category groups enchants by what they do. Here is the full list with an example
          enchant from each:
        </p>
        <WikiTable head={['Category', 'What it is', 'Example enchants']}>
          {CATEGORIES.map((c) => (
            <tr key={c.name}>
              <td><strong>{c.name}</strong></td>
              <td>{c.desc}</td>
              <td><em>{c.example}</em></td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Rarity Tiers</h2>
        <p>Every enchant has a rarity. Higher rarity = harder to get, but more powerful.</p>
        <WikiTable head={['Rarity', 'What it means']}>
          {RARITIES.map((r) => (
            <tr key={r.name}>
              <td><strong>{r.name}</strong></td>
              <td>{r.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Popular Early-Game Enchants</h2>
        <p>
          These are the ones every new player should buy first. All unlock at Rank 1, Prestige 0.
        </p>
        <WikiTable head={['Enchant', 'Category', 'What it does (plain English)']}>
          {EARLY_GAME.map((e) => (
            <tr key={e.name}>
              <td><strong>{e.name}</strong></td>
              <td>{e.cat}</td>
              <td>{e.desc}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="star">
          <p>
            Buy <strong>Denarius Boost</strong> and <strong>Auctoritas Boost</strong> first. They
            are cheap and they pay for themselves within minutes.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Mid and Late-Game Enchants</h2>
        <WikiTable head={['Enchant', 'What it does']}>
          {MID_LATE.map((e) => (
            <tr key={e.name}>
              <td><strong>{e.name}</strong></td>
              <td>{e.desc}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          There are <strong>dozens more</strong> — open <code>/enchant</code> and browse the
          categories.
        </p>
      </section>

      <section>
        <h2>Enchant Books</h2>
        <p>
          Some enchants come as <strong>physical books</strong> you can hold, trade, and apply.
        </p>
        <h3>Applying a book</h3>
        <ol>
          <li>Hold the enchanted book in your hand.</li>
          <li>Hold the pickaxe you want to enchant in your other hand (or have it in your inventory).</li>
          <li>The book applies the enchant to the pickaxe (if the pickaxe has a free slot and meets requirements).</li>
        </ol>
        <h3>Extracting (turning an enchant back into a book)</h3>
        <p>
          If you want to remove an enchant from your pickaxe and turn it into a tradeable book, use
          the <strong>extract</strong> option in the <code>/enchant</code> menu. This lets you swap
          enchants without losing them.
        </p>
        <h3>Fusing (combining books)</h3>
        <p>
          Two enchant books of the same type and level can be <strong>fused</strong> into a single
          higher-level book. Use the fusing option in the enchant menu. This is how you build very
          high-level enchant books over time.
        </p>
      </section>

      <section>
        <h2>Active Abilities (Mining Powers)</h2>
        <p>
          Three enchants are actually <strong>active abilities</strong> you trigger on purpose.
          Trigger them by <strong>sneaking and right-clicking with your pickaxe</strong> (or use{' '}
          <code>/ability cast &lt;name&gt;</code>).
        </p>
        <WikiTable head={['Ability', 'Effect', 'Cooldown']}>
          {ABILITIES.map((a) => (
            <tr key={a.name}>
              <td><strong>{a.name}</strong></td>
              <td>{a.effect}</td>
              <td><code>{a.cooldown}</code></td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Unlock these from the abilities menu (<code>/ability</code>). They cost Auctoritas or
          Civitas to unlock permanently.
        </p>
        <WikiNote icon="sparkles">
          <p>
            <strong>Pro tip:</strong> Save Mass Detonate for when you are surrounded by valuable
            ores — it can clear a fortune in a single click.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Which Currency Each Enchant Costs</h2>
        <p>
          Most enchants cost <strong>Auctoritas</strong> (tokens), but the strongest ones cost other
          currencies. Roughly:
        </p>
        <WikiTable head={['Currency', 'What kind of enchants it buys']}>
          <tr><td><strong>Auctoritas</strong></td><td>The default. 90%+ of enchants, including all early-game buys.</td></tr>
          <tr><td><strong>Denarius</strong></td><td>Mid-tier money enchants and some utility enchants.</td></tr>
          <tr><td><strong>Civitas</strong></td><td>Legion-themed enchants and a few high-end upgrades.</td></tr>
          <tr><td><strong>Aureus</strong></td><td>The most powerful enchants in the game — prestige and endgame tiers.</td></tr>
        </WikiTable>
        <p>
          This is why a balanced economy matters: you mine for Denarius and Auctoritas, contribute to
          a legion for Civitas, and vote for Aureus. Every currency feeds your pickaxe eventually.
        </p>
      </section>

      <section>
        <h2>Re-Specing: Extract, Fuse, Swap</h2>
        <p>
          You are never locked into an enchant choice. The enchant menu lets you completely rearrange
          your build:
        </p>
        <h3>Extract</h3>
        <p>
          Pull an enchant off your pickaxe and turn it into a tradeable book. You keep the levels you
          bought. Useful when you outgrow an enchant or want to sell it on the{' '}
          <a href="/wiki/auction-house">Auction House</a>.
        </p>
        <h3>Fuse</h3>
        <p>
          Combine two identical books of the same level into a single higher-level book. This is how
          dedicated miners build absurdly high-level enchant books over time — fuse hundreds of small
          books into one monster.
        </p>
        <h3>Apply</h3>
        <p>
          Hold a book in your hand and the target pickaxe in your other hand (or inventory) to apply
          it — if the pickaxe has a free slot and meets the requirements. Books are also tradeable
          via <a href="/wiki/trading">/trade</a> and the AH.
        </p>
        <WikiNote icon="sparkles">
          <p>
            <strong>Workflow:</strong> mine with cheap enchants early, extract them into books when
            you unlock better ones, fuse the books up, and either re-equip or sell them. Nothing is
            wasted.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Tips for Choosing Enchants</h2>
        <ol>
          <li><strong>Start with passive money and token enchants.</strong> Denarius Boost, Auctoritas Boost, and the multipliers should be your first purchases.</li>
          <li><strong>Pick a focus.</strong> With only 10 slots, you cannot have everything. Some players focus on money, others on tokens, others on explosions for fast clearing.</li>
          <li><strong>Check unlock requirements.</strong> Do not waste a slot on an enchant you will outgrow — some unlock better versions at higher ranks.</li>
          <li><strong>Combo enchants love streaks.</strong> If you mine non-stop, combo and compound-interest enchants are extremely strong.</li>
          <li><strong>Re-spec when needed.</strong> You can extract enchants back into books to rearrange your build.</li>
          <li><strong>Prestige for more slots.</strong> Each prestige grants +1 enchant slot — the single biggest long-term power increase for your pickaxe.</li>
          <li><strong>Fuse, do not re-buy.</strong> Extracting and fusing books preserves your investment. Re-buying from scratch wastes tokens.</li>
        </ol>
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
