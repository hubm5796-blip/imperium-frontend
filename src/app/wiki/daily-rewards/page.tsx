import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['daily-rewards'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const TIERS: { claim: string; reset: string; examples: string }[] = [
  { claim: '/daily', reset: 'Every 20 hours', examples: 'Denarius, Auctoritas tokens, occasional Vote Crate Key' },
  { claim: '/weekly', reset: 'Every 7 days', examples: 'Larger Denarius, more tokens, Civitas, sometimes a crate key' },
  { claim: '/monthly', reset: 'Every 30 days', examples: 'Biggest free payout — large Denarius, Aureus, cosmetics' },
];

const DAILY_LADDER: { day: string; reward: string }[] = [
  { day: 'Day 1', reward: 'Small Denarius + tokens' },
  { day: 'Day 2', reward: 'Slightly more Denarius + tokens' },
  { day: 'Day 3', reward: 'Denarius + 1 Vote Crate Key' },
  { day: 'Day 7 (streak)', reward: 'Bonus bundle — extra Denarius, tokens, and a guaranteed key' },
  { day: 'Day 14 (streak)', reward: 'Larger bonus bundle, sometimes Civitas' },
  { day: 'Day 30 (streak)', reward: 'Big monthly-style payout, rare cosmetic chance' },
];

const LOYALTY: { hours: string; perk: string }[] = [
  { hours: '1 hour', perk: 'First loyalty tier — small Denarius bonus.' },
  { hours: '6 hours', perk: 'Crate key or token bundle.' },
  { hours: '12 hours', perk: 'Medium Denarius + tokens.' },
  { hours: '24 hours (total)', perk: 'Larger bundle, sometimes Aureus.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/daily', desc: 'Claim your daily reward.' },
  { cmd: '/weekly', desc: 'Claim your weekly reward.' },
  { cmd: '/monthly', desc: 'Claim your monthly reward.' },
  { cmd: '/rewards', desc: 'Open the unified rewards menu — see all claim timers in one place.' },
  { cmd: '/loyalty', desc: 'View and claim playtime loyalty rewards (aliases /playtimerewards, /ptr).' },
  { cmd: '/playtime', desc: 'See your total playtime (aliases /pt, /onlinetime).' },
];

export default function DailyRewardsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Imperium hands out <strong>free rewards</strong> on three timers — daily, weekly, and monthly
        — plus a separate <strong>loyalty</strong> system that pays out for playtime. None of it
        costs anything. You just have to remember to claim. This page covers every claim type and how
        to never miss one.
      </p>

      <section>
        <h2>The Three Claim Timers</h2>
        <WikiTable head={['Command', 'Resets every', 'Typical rewards']}>
          {TIERS.map((t) => (
            <tr key={t.claim}>
              <td><code>{t.claim}</code></td>
              <td>{t.reset}</td>
              <td>{t.examples}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          All three stack — you can claim <code>/daily</code>, <code>/weekly</code>, and{' '}
          <code>/monthly</code> on the same login if their timers are ready. They are independent, so
          skipping a daily does not reset your weekly.
        </p>
      </section>

      <section>
        <h2>The Daily Streak Ladder</h2>
        <p>
          Daily rewards get <strong>better the more days in a row</strong> you claim them. The ladder
          resets if you miss a day, so consistency is rewarded. Roughly:
        </p>
        <WikiTable head={['Day', 'Reward']}>
          {DAILY_LADDER.map((d) => (
            <tr key={d.day}>
              <td><strong>{d.day}</strong></td>
              <td>{d.reward}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="gift">
          <p>
            <strong>Tip:</strong> The streak resets if you skip a full cycle. Log in for even a
            minute each day to keep your streak alive — claim the reward and log back out if you have
            to.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>The /rewards Menu</h2>
        <p>
          Type <code>/rewards</code> to open a single menu that shows <strong>every claim timer at
          once</strong>. You will see:
        </p>
        <ul>
          <li>Which rewards are ready to claim right now.</li>
          <li>A countdown to the next reset for each timer.</li>
          <li>Your current daily streak and how many days until the next milestone.</li>
          <li>Any pending loyalty payouts.</li>
        </ul>
        <p>
          This is the easiest way to keep track — open it once at the start of every session.
        </p>
      </section>

      <section>
        <h2>Loyalty (Playtime) Rewards</h2>
        <p>
          On top of the timer-based claims, you earn <strong>loyalty rewards</strong> just for being
          online. As your total playtime crosses thresholds, bundles unlock.
        </p>
        <WikiTable head={['Playtime tier', 'Perk']}>
          {LOYALTY.map((l) => (
            <tr key={l.hours}>
              <td><strong>{l.hours}</strong></td>
              <td>{l.perk}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Claim these from <code>/loyalty</code> (aliases <code>/playtimerewards</code>,{' '}
          <code>/ptr</code>). Loyalty tiers are based on <strong>cumulative</strong> playtime, so
          they do not reset — they just keep unlocking as you play more.
        </p>
        <p>
          Check your total playtime with <code>/playtime</code> (aliases <code>/pt</code>,{' '}
          <code>/onlinetime</code>).
        </p>
      </section>

      <section>
        <h2>Weekly and Monthly Highlights</h2>
        <h3>Weekly</h3>
        <ul>
          <li>Substantially more Denarius than the daily.</li>
          <li>A bundle of Auctoritas tokens for enchants.</li>
          <li>Some Civitas for legion upgrades.</li>
          <li>Frequently includes a crate key (tier varies).</li>
        </ul>
        <h3>Monthly</h3>
        <ul>
          <li>The biggest free payout in the game.</li>
          <li>Large Denarius and token bundles.</li>
          <li><strong>Aureus</strong> — the premium currency — sometimes drops here for free.</li>
          <li>Chance at a rare or exclusive cosmetic.</li>
        </ul>
        <p>
          Monthly rewards reset roughly every 30 days, so set a calendar reminder. Missing a monthly
          claim is the most painful free-reward miss in the game.
        </p>
      </section>

      <section>
        <h2>How Rewards Stack With Everything Else</h2>
        <p>
          Daily/weekly/monthly rewards are <strong>flat payouts</strong> on top of everything else
          you earn. They are not multiplied by your rank or prestige, but they scale gently with your
          progression — higher-ranked players see slightly bigger base bundles.
        </p>
        <p>
          Combine them with <a href="/wiki/voting">voting</a>,{' '}
          <a href="/wiki/crates">crates</a>, and{' '}
          <a href="/wiki/boosters">boosters</a> for the strongest free-to-play income in Imperium.
        </p>
      </section>

      <section>
        <h2>Tips to Never Miss a Claim</h2>
        <ol>
          <li><strong>Open /rewards first thing every session.</strong> It shows every ready claim at once.</li>
          <li><strong>Claim daily even on busy days.</strong> A one-minute login protects your streak.</li>
          <li><strong>Set a weekly alarm.</strong> Same day each week makes it a habit.</li>
          <li><strong>Calendar the monthly reset.</strong> Monthly payouts are too big to skip.</li>
          <li><strong>Check /loyalty after long sessions.</strong> Playtime tiers unlock silently.</li>
          <li><strong>AFK in a safe spot</strong> to bank playtime toward loyalty tiers (only where AFK is allowed).</li>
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
