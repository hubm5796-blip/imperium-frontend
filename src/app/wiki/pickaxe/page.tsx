import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['pickaxe'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const HOW_TO_GET: { method: string; detail: string }[] = [
  { method: '/kit', detail: 'Opens the kits menu. The Tiro\'s Kit (starter kit) gives you a free prison pickaxe. Kits have cooldowns, so use them wisely.' },
  { method: '/pickaxe', detail: 'Opens the pickaxe menu. If you have lost your pickaxe, the menu lets you reclaim a soulbound one instantly — your enchants and level are remembered.' },
  { method: '/menu', detail: 'The main menu has a Pickaxe button that takes you to the same reclaim/upgrade screen.' },
];

const STATS: { stat: string; what: string }[] = [
  { stat: 'Level', what: 'Your pickaxe\'s overall level. Goes up as it earns XP from mining. Higher levels unlock stronger enchants.' },
  { stat: 'XP / Next Level', what: 'Progress toward the next pickaxe level. Earned automatically by breaking blocks.' },
  { stat: 'Mining Speed', what: 'How fast you break blocks. Higher = faster swings. Boosted by enchants and skills.' },
  { stat: 'Fortune', what: 'Chance to drop extra blocks per break. Scales your Sarcina fill rate.' },
  { stat: 'Durability', what: 'Prison pickaxes never truly break — durability is shown but a soulbound pickaxe auto-repairs. Don\'t panic if the bar drops.' },
  { stat: 'Enchant Slots', what: 'How many different enchants the pickaxe can hold. Base 10, +1 per prestige level.' },
  { stat: 'Multiplier', what: 'Combined sell multiplier from enchants, rank, prestige, and boosters. The number that decides your income per block.' },
];

const LEVEL_XP: { milestone: string; effect: string }[] = [
  { milestone: 'Each level', effect: 'Small bumps to mining speed, fortune, and durability.' },
  { milestone: 'Level 10', effect: 'Unlocks the first active ability: Super Breaker.' },
  { milestone: 'Level 25', effect: 'Unlocks Mass Detonate.' },
  { milestone: 'Level 50', effect: 'Unlocks Token Storm. Mid-game enchants become equippable.' },
  { milestone: 'Level 100+', effect: 'Top-tier enchants become equippable. XP curve gets very steep.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/pickaxe', desc: 'Open the pickaxe menu — view stats, reclaim, upgrade, and manage enchants.' },
  { cmd: '/enchant', desc: 'Open the enchant menu directly on the pickaxe you are holding.' },
  { cmd: '/kit', desc: 'Claim the Tiro\'s Kit for a free pickaxe if you have none.' },
  { cmd: '/ability', desc: 'View and cast active pickaxe abilities.' },
  { cmd: '/ability cast <name>', desc: 'Cast an ability by name: Super Breaker, Mass Detonate, Token Storm.' },
];

export default function PickaxePage() {
  return (
    <WikiArticle article={article}>
      <p>
        Your pickaxe is your single most important tool in Imperium. It is a special{' '}
        <strong>prison pickaxe</strong> — soulbound, upgradeable, and the engine that turns swinging
        into Denarius. This page covers everything about it: how to get one back, what every stat on
        the <code>/pickaxe</code> panel means, how leveling works, and how enchants plug in.
      </p>

      <section>
        <h2>What Makes a Prison Pickaxe Special</h2>
        <p>
          Unlike vanilla Minecraft, your Imperium pickaxe is not disposable. It is tied to your
          account:
        </p>
        <ul>
          <li><strong>Soulbound:</strong> it cannot be dropped, traded, or permanently lost. If you die, it stays with you.</li>
          <li><strong>Upgradeable:</strong> you add enchants to it that multiply your income.</li>
          <li><strong>Levelled:</strong> it earns XP and levels up as you mine.</li>
          <li><strong>Reclaimable:</strong> if you somehow lose it, <code>/pickaxe</code> gives it back with all enchants and levels intact.</li>
        </ul>
        <WikiNote icon="alert">
          <p>
            Only <strong>DIAMOND</strong> and <strong>NETHERITE</strong> pickaxes count as prison
            pickaxes and can hold Imperium enchants. A wood or iron pickaxe from <code>/kit</code>{' '}
            works for basic mining but cannot be enchanted.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>How to Get (or Reclaim) a Pickaxe</h2>
        <p>You spawn with one, but if you ever find yourself without it:</p>
        <WikiTable head={['Method', 'How it works']}>
          {HOW_TO_GET.map((m) => (
            <tr key={m.method}>
              <td><code>{m.method}</code></td>
              <td>{m.detail}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          The simplest path is just <code>/pickaxe</code>. It opens the menu and lets you reclaim
          your pickaxe instantly — no cooldown, no cost. Your enchants, level, and XP are all stored
          server-side against your account.
        </p>
      </section>

      <section>
        <h2>The /pickaxe Menu</h2>
        <p>
          Type <code>/pickaxe</code> while holding your pickaxe (or with nothing in hand) to open the
          pickaxe panel. From here you can:
        </p>
        <ul>
          <li><strong>View stats</strong> — every number on the pickaxe (see the table below).</li>
          <li><strong>Reclaim</strong> — get your pickaxe back if it is missing.</li>
          <li><strong>Open enchants</strong> — jump straight to the <code>/enchant</code> menu.</li>
          <li><strong>Manage abilities</strong> — see and cast Super Breaker, Mass Detonate, Token Storm.</li>
          <li><strong>Extract enchants</strong> — pull an enchant off the pickaxe and turn it into a tradeable book.</li>
        </ul>
      </section>

      <section>
        <h2>Every Stat Explained</h2>
        <p>
          The <code>/pickaxe</code> menu and the lore on the item itself show a stack of numbers.
          Here is what each one means:
        </p>
        <WikiTable head={['Stat', 'What it means']}>
          {STATS.map((s) => (
            <tr key={s.stat}>
              <td><strong>{s.stat}</strong></td>
              <td>{s.what}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Pickaxe Levels and XP</h2>
        <p>
          Your pickaxe earns <strong>XP</strong> every time you break a block. As XP accumulates,
          the pickaxe <strong>levels up</strong>. Levels do two things:
        </p>
        <ul>
          <li><strong>Improve base stats</strong> — mining speed, fortune, and durability all tick up each level.</li>
          <li><strong>Gate enchants and abilities</strong> — the most powerful enchants and all active abilities require a minimum pickaxe level.</li>
        </ul>
        <WikiTable head={['Milestone', 'What it unlocks']}>
          {LEVEL_XP.map((l) => (
            <tr key={l.milestone}>
              <td><strong>{l.milestone}</strong></td>
              <td>{l.effect}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          XP comes automatically — there is nothing to click. Just keep mining. The higher your level,
          the slower the next level comes, which is why enchants (not raw levels) become the main way
          to grow your income over time.
        </p>
      </section>

      <section>
        <h2>Enchants: Where the Real Power Lives</h2>
        <p>
          Stats from leveling are nice, but the real money comes from <strong>enchants</strong>. You
          add up to 10 enchants (more with prestige) to your pickaxe, and each one multiplies some
          part of your output.
        </p>
        <ul>
          <li>Open the enchant menu with <code>/enchant</code> or from the <code>/pickaxe</code> panel.</li>
          <li>Buy enchants with <strong>Auctoritas</strong> (tokens), Denarius, Civitas, or Aureus depending on the enchant.</li>
          <li>Each enchant has a max level — some cap at 10, some at 10,000.</li>
          <li>Extract enchants back into books any time to re-spec your build.</li>
        </ul>
        <p>
          For the full enchant system, all 22 categories, and recommended early buys, see the{' '}
          <a href="/wiki/enchants">Enchants article</a>.
        </p>
        <WikiNote icon="sparkles">
          <p>
            <strong>First two buys:</strong> <em>Denarius Boost</em> and <em>Auctoritas Boost</em>.
            They are cheap, unlock at Rank 1, and pay for themselves within minutes.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Active Abilities</h2>
        <p>
          Three enchants are actually <strong>active abilities</strong> you trigger on purpose.
          Trigger by <strong>sneaking and right-clicking</strong> with the pickaxe in hand, or cast
          by name with <code>/ability cast &lt;name&gt;</code>.
        </p>
        <WikiTable head={['Ability', 'What it does', 'Cooldown']}>
          <tr>
            <td><strong>Super Breaker</strong></td>
            <td>30 seconds of instant-break mining plus 2x Auctoritas tokens.</td>
            <td><code>5 min</code></td>
          </tr>
          <tr>
            <td><strong>Mass Detonate</strong></td>
            <td>Instantly destroys every block within 10 blocks of you.</td>
            <td><code>10 min</code></td>
          </tr>
          <tr>
            <td><strong>Token Storm</strong></td>
            <td>60 seconds of 2x Auctoritas token drops.</td>
            <td><code>10 min</code></td>
          </tr>
        </WikiTable>
        <p>
          Save Mass Detonate for when you are surrounded by valuable ores — it can clear a fortune in
          a single click. Unlock all three from the <code>/ability</code> menu.
        </p>
      </section>

      <section>
        <h2>Durability and Repair</h2>
        <p>
          Prison pickaxes show a durability bar like any vanilla tool, but they are{' '}
          <strong>soulbound and auto-repairing</strong>. You will never permanently lose a pickaxe to
          durability. If the bar looks low, just keep mining — it refills, or open{' '}
          <code>/pickaxe</code> to repair instantly for free.
        </p>
        <WikiNote icon="help">
          <p>
            Don&apos;t waste inventory space carrying backup pickaxes. One prison pickaxe is all you
            ever need.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Pickaxe and Prestige</h2>
        <p>
          Each <strong>prestige level</strong> adds <strong>+1 enchant slot</strong> to your pickaxe.
          At base you have 10 slots; at Prestige 5 you have 15; at the max Prestige 25 you have 35.
          This is the single biggest reason to prestige — more enchants means more multiplicative
          bonuses stacking on the same pickaxe.
        </p>
        <p>
          Prestige also grants permanent <strong>sell, token, mining, and XP multipliers</strong> that
          apply to the pickaxe&apos;s output. See the <a href="/wiki/prestige">Prestige article</a>{' '}
          for the full breakdown.
        </p>
      </section>

      <section>
        <h2>Tips for Pickaxe Progress</h2>
        <ol>
          <li><strong>Always reclaim with /pickaxe</strong> if you log in and your pickaxe is gone. Your enchants are safe.</li>
          <li><strong>Buy income enchants first.</strong> Denarius Boost, Auctoritas Boost, and the multipliers are the foundation.</li>
          <li><strong>Unlock all three abilities.</strong> Super Breaker alone roughly doubles your income when active.</li>
          <li><strong>Re-spec freely.</strong> Extract enchants into books and swap your build as you unlock better enchants.</li>
          <li><strong>Keep your mining streak up.</strong> Streaks add up to +20% on top of everything the pickaxe already does.</li>
          <li><strong>Prestige for slots.</strong> More enchant slots = more multiplicative bonuses = exponential income growth.</li>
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
