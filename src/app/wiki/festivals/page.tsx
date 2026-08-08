import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['festivals'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const MULTIPLIERS: { field: string; affects: string }[] = [
  { field: 'Money Boost', affects: 'Denarius earned from mining and rewards' },
  { field: 'Token Boost', affects: 'Auctoritas earned from mining and rewards' },
  { field: 'Crystal Boost', affects: 'Civitas earned from legion activity' },
  { field: 'XP Boost', affects: 'Pickaxe experience gained per block' },
  { field: 'Proc Boost', affects: 'Flat bonus % added to enchant proc chances' },
  { field: 'Double Drops', affects: 'Block drops are doubled while active' },
];

const EVENT_TYPES: { type: string; effect: string }[] = [
  { type: 'BOSS_SPAWN', effect: 'Spawns world bosses (Caesar, Pluto, Jupiter) for the community to fight.' },
  { type: 'DOUBLE_DROPS', effect: 'Doubles block drops for the duration.' },
  { type: 'XP_WEEKEND', effect: 'Boosts pickaxe XP gain.' },
  { type: 'SALE', effect: 'Store discount plus a special crate unlock.' },
  { type: 'TOURNAMENT', effect: 'Opens a PvP, parkour, race, or Olympics tournament window.' },
  { type: 'PARTY', effect: 'Pure celebration with multipliers and rewards.' },
  { type: 'HUNT', effect: 'Special mob spawns with unique drops.' },
];

const SCHEDULES: { schedule: string; cadence: string }[] = [
  { schedule: 'ONCE', cadence: 'Fires once a year on a specific month/day (e.g. March 15 — Ides of March).' },
  { schedule: 'WEEKLY', cadence: 'Every week on a set weekday (1=Mon … 7=Sun).' },
  { schedule: 'MONTHLY', cadence: 'First occurrence of a weekday each month (e.g. first Monday).' },
  { schedule: 'BIWEEKLY', cadence: 'Every other week on a weekday, anchored to even ISO weeks.' },
  { schedule: 'RANDOM', cadence: 'Rolled each hour with a configured percent chance — sporadic surprises.' },
];

export default function FestivalsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Imperium keeps the empire alive with three overlapping layers of time-based content: passive{' '}
        <strong>festivals</strong> that toggle global multipliers on real-world dates, scheduled{' '}
        <strong>holiday events</strong> that fire discrete activities (bosses, double drops, sales,
        tournaments), and the <strong>season system</strong> that resets the long-term progression ladder
        and pays out the tax vault. Together they mean there is almost always something boosting your
        earnings — and the calendar is worth paying attention to.
      </p>
      <p>
        All three layers stack. A festival multiplier, a holiday multiplier, and your prestige multiplier
        all apply on top of each other multiplicatively, so logging in during a stacked weekend can mean
        two or three times your normal income.
      </p>

      <section>
        <h2>Festivals — Passive Date-Range Multipliers</h2>
        <p>
          Festivals are the simplest layer: they activate automatically based on the real-world calendar.
          Each festival has a start and end date (or recurs every weekend), and while it is active, it
          applies a <strong>global multiplier</strong> to every player on the server. No command needed —
          the bonuses just kick in.
        </p>
        <p>The bonus fields a festival can carry:</p>
        <WikiTable head={['Bonus Field', 'What It Affects']}>
          {MULTIPLIERS.map((m) => (
            <tr key={m.field}>
              <td><strong>{m.field}</strong></td>
              <td>{m.affects}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          When multiple festivals are active at once, their multipliers <strong>multiply together</strong>
          (so two 1.5× money festivals stack to 2.25×), while proc boosts <strong>add together</strong>.
          The service checks the calendar hourly and broadcasts start/end messages so you always know
          when something kicks off.
        </p>
        <WikiNote icon="sparkles">
          <p>
            <strong>On login,</strong> if a festival is active, you'll get a chat message listing every
            active bonus (e.g. <em>“2.0× Denarius | 1.5× Auctoritas | +20% proc”</em>) so you can plan
            your session around it.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Holiday Events — Scheduled Activities</h2>
        <p>
          Where festivals are passive multipliers, <strong>holiday events</strong> are active things that
          happen at scheduled times. Each event has a type, a schedule, a duration, and its own
          multiplier overlay layered on top of the festival multipliers. Check them any time with{' '}
          <code>/events</code>.
        </p>
        <h3>Event Types</h3>
        <WikiTable head={['Type', 'What Happens']}>
          {EVENT_TYPES.map((e) => (
            <tr key={e.type}>
              <td><code>{e.type}</code></td>
              <td>{e.effect}</td>
            </tr>
          ))}
        </WikiTable>
        <h3>Schedules</h3>
        <WikiTable head={['Schedule', 'Cadence']}>
          {SCHEDULES.map((s) => (
            <tr key={s.schedule}>
              <td><code>{s.schedule}</code></td>
              <td>{s.cadence}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          When an event fires, it broadcasts a configured message, applies its multipliers, and (for
          boss/hunt types) spawns the relevant enemies or (for party/sale types) grants crate keys and
          currency to everyone online. Events auto-expire after their configured duration in hours.
        </p>
      </section>

      <section>
        <h2>The /events Command</h2>
        <p>Use the events command to see what's live and what's coming:</p>
        <WikiTable head={['Command', 'What It Shows']}>
          <tr><td><code>/events</code></td><td>Currently active events (default — same as <code>/events now</code>).</td></tr>
          <tr><td><code>/events now</code></td><td>List of all active events with remaining hours.</td></tr>
          <tr><td><code>/events next</code></td><td>The next upcoming event and its fire date.</td></tr>
          <tr><td><code>/events all</code></td><td>The full configured calendar of every event.</td></tr>
          <tr><td><code>/events reload</code></td><td>Admin: reload the holiday_events.yml config.</td></tr>
        </WikiTable>
        <p>
          The hourly check loop means events can fire at any hour of the day, so it's worth checking{' '}
          <code>/events next</code> when you log in to plan around an upcoming boss spawn or sale.
        </p>
      </section>

      <section>
        <h2>Seasons — The Long Game</h2>
        <p>
          A <strong>season</strong> is the longest arc in Imperium — a fixed-length period (configured in
          days) that ends with a full ladder reset for the season's leaderboards. Seasons are managed
          by admins and announced with a server-wide broadcast when one begins or ends.
        </p>
        <h3>Season Badges &amp; the Sell Multiplier</h3>
        <p>
          Each season, players can earn a <strong>Season Badge</strong> that grants a{' '}
          <strong>permanent +1% sell multiplier</strong>, stacking up to a cap of <strong>+15%</strong>.
          Badges persist forever, so veteran players who've played many seasons sell their loot for
          noticeably more than a newcomer.
        </p>
        <WikiTable head={['Badges', 'Sell Multiplier']}>
          <tr><td><strong>0 badges</strong></td><td>1.00× (base)</td></tr>
          <tr><td><strong>5 badges</strong></td><td>1.05×</td></tr>
          <tr><td><strong>10 badges</strong></td><td>1.10×</td></tr>
          <tr><td><strong>15+ badges</strong></td><td>1.15× (capped)</td></tr>
        </WikiTable>
        <h3>The Tax Vault Payout</h3>
        <p>
          When a season ends, the accumulated <strong>wealth tax</strong> vault is distributed equally
          among the <strong>top 10 players</strong> by Denarius balance. The payout is a server-wide
          broadcast and a serious windfall for the richest citizens — another reason to climb the
          leaderboard over the course of a season.
        </p>
        <WikiNote icon="star">
          <p>
            <strong>Season phase matters.</strong> The economy runs on a phase modifier — early in a
            season (first ~23%) prices run at 0.8×, the middle is 1.0×, and the final stretch
            (last ~23%) ramps to 1.3×. Time your big selling sessions for the end of a season.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>How the Layers Stack</h2>
        <p>
          When you break a block, every active multiplier is applied in sequence. The effective rate for
          a Denarius drop looks like:
        </p>
        <p>
          <code>base × festivalMult × holidayMult × prestigeMult × seasonBadgeMult</code>
        </p>
        <p>
          That's why a stacked weekend — say, a festival money boost, a holiday DOUBLE_DROPS, your
          prestige multiplier, and 10 season badges — can turn an ordinary mining hour into a windfall.
          The block-break hook runs at high priority on every private-mine break, so the math happens
          automatically with no input from you.
        </p>
      </section>

      <section>
        <h2>Tips for Riding the Calendar</h2>
        <ul>
          <li><strong>Check <code>/events next</code> on login.</strong> Plan boss fights and sales around it.</li>
          <li>
            <strong>Mine hard during stacked windows.</strong> Two multipliers active at once is the
            best time to burn boosters.
          </li>
          <li>
            <strong>Save big sells for season end.</strong> The 1.3× phase modifier plus a festival
            money boost is the ideal time to liquidate.
          </li>
          <li>
            <strong>Log in for party events.</strong> PARTY and SALE types grant crate keys and currency
            to everyone online — you have to be present to collect.
          </li>
          <li>
            <strong>Earn every season badge.</strong> Each one is a permanent +1% sell multiplier that
            never goes away.
          </li>
          <li>
            <strong>Watch for RANDOM events.</strong> They can fire any hour and are often the most
            generous — keep chat visible.
          </li>
        </ul>
      </section>

      <section>
        <h2>Quick Reference</h2>
        <WikiTable head={['Layer', 'Scope', 'Driven By']}>
          <tr><td><strong>Festival</strong></td><td>Global passive multipliers</td><td>Real-world dates (festivals.yml)</td></tr>
          <tr><td><strong>Holiday Event</strong></td><td>Timed activities + multipliers</td><td>Schedule + hourly checks (holiday_events.yml)</td></tr>
          <tr><td><strong>Season</strong></td><td>Badges, tax vault, phase modifier</td><td>Admin-started, day-bounded (seasons.yml)</td></tr>
        </WikiTable>
      </section>
    </WikiArticle>
  );
}
