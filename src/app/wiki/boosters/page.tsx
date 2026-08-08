import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['boosters'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const TYPES: { booster: string; effect: string; scope: string }[] = [
  { booster: 'Money Booster', effect: 'Multiplies all Denarius earned from mining and selling.', scope: 'Personal or server' },
  { booster: 'Token Booster', effect: 'Multiplies Auctoritas token drops while mining.', scope: 'Personal or server' },
  { booster: 'XP Booster', effect: 'Speeds up pickaxe and player XP gains.', scope: 'Personal or server' },
  { booster: 'Civitas Booster', effect: 'Multiplies Civitas (legion currency) earned per block.', scope: 'Personal or server' },
  { booster: 'Crate Luck Booster', effect: 'Improves your pity progress and rare-drop odds on crates.', scope: 'Personal' },
  { booster: 'Mining Speed Booster', effect: 'Increases block-break speed for the duration.', scope: 'Personal or server' },
];

const SOURCES: { source: string; how: string }[] = [
  { source: 'Voting', how: 'Some vote milestones and vote parties grant personal boosters.' },
  { source: 'Crates', how: 'Mid-to-high tier crates can drop personal boosters as rewards.' },
  { source: 'Daily / Weekly / Monthly', how: 'The reward ladders sometimes include short boosters.' },
  { source: 'Events', how: 'Festivals, KOTH, envoys, and colosseum events reward boosters.' },
  { source: 'Legion upgrades', how: 'Permanent (non-timered) boosts live in your legion upgrade tree.' },
  { source: 'Store', how: 'Buy server-wide boosters at store.imperiummc.net to benefit everyone.' },
];

const STACKING: { from: string; stacks: string }[] = [
  { from: 'Personal booster', stacks: 'Yes — applies on top of your rank, prestige, and enchant multipliers.' },
  { from: 'Server booster (yours)', stacks: 'Yes — your own server booster also applies to you personally.' },
  { from: 'Server booster (others)', stacks: 'Yes — you benefit from server boosters other players activate.' },
  { from: 'Multiple same-type', stacks: 'Limited — only the strongest active multiplier of a given type applies, not the sum.' },
  { from: 'Legion upgrade', stacks: 'Yes — permanent legion boosts are separate from timered boosters.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/boosts', desc: 'View all your active boosters and their remaining time (alias /boosters).' },
  { cmd: '/boost activate <type>', desc: 'Activate a personal booster from your inventory.' },
  { cmd: '/boost send <type>', desc: 'Activate a server-wide booster that benefits everyone online.' },
  { cmd: '/event', desc: 'See active server events, which often include temporary boosters (alias /events).' },
];

export default function BoostersPage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Boosters</strong> are temporary multipliers that supercharge your earnings for a set
        duration. They come in two flavors: <strong>personal</strong> (only you benefit) and{' '}
        <strong>server-wide</strong> (everyone online benefits). Stack them with your rank, prestige,
        and enchant multipliers and your income can briefly multiply several times over.
      </p>

      <section>
        <h2>Personal vs Server-Wide</h2>
        <h3>Personal boosters</h3>
        <ul>
          <li>Only <strong>you</strong> get the multiplier.</li>
          <li>Activated from your inventory or the <code>/boosts</code> panel.</li>
          <li>Common reward from voting, crates, and the daily ladder.</li>
        </ul>
        <h3>Server-wide boosters</h3>
        <ul>
          <li><strong>Everyone online</strong> gets the multiplier for the duration.</li>
          <li>Typically bought from the store and activated as a gift to the server.</li>
          <li>A broadcast announces when one goes live — jump online to take advantage.</li>
        </ul>
        <WikiNote icon="gift">
          <p>
            Server boosters are a popular community flex. When you see a &quot;Money Booster
            activated by X&quot; broadcast, drop what you are doing and mine — the whole server is
            suddenly earning double.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Booster Types</h2>
        <WikiTable head={['Booster', 'What it multiplies', 'Scope']}>
          {TYPES.map((t) => (
            <tr key={t.booster}>
              <td><strong>{t.booster}</strong></td>
              <td>{t.effect}</td>
              <td>{t.scope}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>How to Get Boosters</h2>
        <WikiTable head={['Source', 'How']}>
          {SOURCES.map((s) => (
            <tr key={s.source}>
              <td><strong>{s.source}</strong></td>
              <td>{s.how}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Activating a Booster</h2>
        <ol>
          <li>Type <code>/boosts</code> to open the boosters panel.</li>
          <li>See which boosters you have ready to activate (stored as items in your inventory or vault).</li>
          <li>Click one to activate it personally, or use <code>/boost send</code> to share it server-wide.</li>
          <li>The multiplier kicks in immediately and a countdown shows in your action bar.</li>
        </ol>
        <p>
          Most boosters run for a fixed duration (commonly 15, 30, or 60 minutes) and the timer only
          counts down <strong>while you are online</strong> for personal boosters. Server boosters
          run in real time regardless of who is online.
        </p>
      </section>

      <section>
        <h2>How Stacking Works</h2>
        <p>
          Boosters stack with most other multipliers, but there is a key rule: for the{' '}
          <strong>same bonus type</strong>, the strongest active booster wins — they do not add
          together.
        </p>
        <WikiTable head={['Source', 'Stacks?']}>
          {STACKING.map((s) => (
            <tr key={s.from}>
              <td><strong>{s.from}</strong></td>
              <td>{s.stacks}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          So a 2x personal Money Booster and a 2.5x server Money Booster give you 2.5x (not 4.5x) on
          money — but both stack <em>separately</em> on top of your rank and prestige multipliers,
          which is where the big income jumps come from.
        </p>
      </section>

      <section>
        <h2>When to Pop a Booster</h2>
        <p>Timing matters. A booster wasted on travel is a booster wasted.</p>
        <ol>
          <li><strong>Mine during the window.</strong> Activate a Money/Token booster only when you are about to mine non-stop for its full duration.</li>
          <li><strong>Stack with abilities.</strong> Pop Super Breaker at the same time for compounded gains.</li>
          <li><strong>Pair with a server booster.</strong> If a server Money Booster is live, that is the perfect time to add your personal one.</li>
          <li><strong>Open crates during a Crate Luck Booster.</strong> Bulk-open saved keys to maximize pity progress.</li>
          <li><strong>Do not pop and AFK.</strong> Personal boosters only tick while you are online and active.</li>
        </ol>
      </section>

      <section>
        <h2>Boosters vs Legion Upgrades</h2>
        <p>
          Do not confuse timered boosters with the <strong>permanent boosts</strong> from your{' '}
          <a href="/wiki/legions">Legion</a> upgrade tree. Legion upgrades like Money Boost and Token
          Boost are always-on passives for every member of your legion. They stack with timered
          boosters and are the reason being in an upgraded legion is so valuable.
        </p>
        <WikiTable head={['Feature', 'Timered booster', 'Legion upgrade']}>
          <tr><td><strong>Duration</strong></td><td>Fixed window (15–60 min)</td><td>Permanent while you are in the legion</td></tr>
          <tr><td><strong>Who benefits</strong></td><td>You, or everyone online</td><td>Every member of your legion</td></tr>
          <tr><td><strong>Source</strong></td><td>Votes, crates, events, store</td><td>Civitas spent by officers</td></tr>
          <tr><td><strong>Stacks with each other</strong></td><td>Yes</td><td>Yes</td></tr>
        </WikiTable>
      </section>

      <section>
        <h2>Tracking Active Boosters</h2>
        <p>
          Type <code>/boosts</code> any time to see:
        </p>
        <ul>
          <li>Every personal booster currently active on you, with time remaining.</li>
          <li>Every server booster currently live.</li>
          <li>Your stored (unactivated) boosters ready to pop.</li>
        </ul>
        <p>
          The action bar at the bottom of your screen also shows icons for any active multipliers, so
          you can always tell when something is boosting you.
        </p>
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
