import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['drop-parties'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const CATEGORIES: { type: string; weight: string; contents: string }[] = [
  {
    type: 'Currency',
    weight: '50%',
    contents: 'Gold ingots, gold blocks, emeralds, and diamonds (1-4 stacks). Sell for Denarius.',
  },
  {
    type: 'Building Blocks',
    weight: '40%',
    contents: 'Stone, cobblestone, oak logs, iron ore, coal ore, netherrack (4-16 at a time).',
  },
  {
    type: 'Crate Keys',
    weight: '10%',
    contents: 'A virtual key for the active crate tier, awarded to the nearest eligible player.',
  },
];

export default function DropPartiesPage() {
  return (
    <WikiArticle article={article}>
      <p>
        A <strong>drop party</strong> is a staff-triggered celebration where the sky opens at spawn and
        items rain down for a fixed duration. Currency, building blocks, and the occasional crate key
        all drop on a fast timer — every <strong>half second</strong> another pile of loot hits the
        ground. When a party goes live, the whole server sees the broadcast, and everyone who can reach
        the drop zone gets to scramble for a share.
      </p>
      <p>
        Drop parties are not scheduled on a fixed clock — an admin fires them off to celebrate
        milestones, reward a big vote push, or just liven up a quiet evening. That makes them one of the
        most <strong>exciting free-lot moments</strong> on Imperium. You never know when one is coming,
        so when that gold broadcast hits chat, drop what you are doing and head to spawn.
      </p>

      <section>
        <h2>How a Drop Party Works</h2>
        <p>From the moment an admin triggers it, the lifecycle is deterministic:</p>
        <ol>
          <li>
            A server-wide broadcast announces <strong>“✦ DROP PARTY! Items are raining at spawn!”</strong>
            with the duration in seconds.
          </li>
          <li>
            The service schedules a repeating dropper that drops exactly <strong>one item every 10
            ticks (0.5s)</strong> for the configured duration. A 30-second party fires roughly 60 drops.
          </li>
          <li>
            Each drop is a <strong>weighted-random pick</strong> across the three categories below — most
            of it is currency and blocks, with a rare chance of a crate key.
          </li>
          <li>
            When the final item lands, the task cancels itself and a wrap-up broadcast plays: <em>“The
            drop party has ended. See you next time!”</em>
          </li>
        </ol>
        <p>
          Only <strong>one party can run at a time</strong>. If a second admin tries to start one while
          another is live, the request is refused — so parties never overlap or stack.
        </p>
      </section>

      <section>
        <h2>What Drops — The Three Categories</h2>
        <p>
          Every drop is rolled against a weighted table. The defaults (which staff can override per-party
          in <code>drop_party.yml</code>) split cleanly into currency, blocks, and keys:
        </p>
        <WikiTable head={['Category', 'Drop Weight', 'What You Get']}>
          {CATEGORIES.map((c) => (
            <tr key={c.type}>
              <td><strong>{c.type}</strong></td>
              <td><code>{c.weight}</code></td>
              <td>{c.contents}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          The currency and block categories drop as <strong>physical item stacks</strong> you pick up
          off the ground and sell normally with <code>/sellall</code>. Crate keys, because they are
          minted per-player, are awarded directly — see below.
        </p>
      </section>

      <section>
        <h2>Crate Keys &amp; the Per-Player Cooldown</h2>
        <p>
          When the rare <strong>crate key</strong> roll comes up, the party doesn't drop a free-floating
          item that one parked player can hoard. Instead it finds the <strong>nearest eligible
          player</strong> within 20 blocks of the drop point and credits them a virtual key directly,
          with a chat ping and a challenge-complete sound.
        </p>
        <p>
          To keep keys from being monopolized, each player has a <strong>30-second claim cooldown</strong>
          during a single party. If you just snagged a key, you are skipped on the next rolls until your
          cooldown elapses — giving players further from the center a fair shot.
        </p>
        <WikiNote icon="gift">
          <p>
            <strong>Tip:</strong> Stand near — but not directly on top of — the drop point. The system
            prefers eligible players (those off cooldown) over the absolute closest player, so spreading
            out a little means you are the nearest eligible target more often.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Duration &amp; Drop Counts</h2>
        <p>
          A party's length is set by the admin who starts it, clamped to a safe range:
        </p>
        <WikiTable head={['Setting', 'Value']}>
          <tr><td><strong>Default duration</strong></td><td>30 seconds</td></tr>
          <tr><td><strong>Minimum</strong></td><td>5 seconds</td></tr>
          <tr><td><strong>Maximum</strong></td><td>600 seconds (10 minutes)</td></tr>
          <tr><td><strong>Drop interval</strong></td><td>10 ticks (0.5s) — about 2 drops per second</td></tr>
        </WikiTable>
        <p>
          So a standard 30-second party rains roughly <strong>60 drops</strong>; a maxed-out 10-minute
          party can fire over <strong>1,200</strong>. Longer parties are usually reserved for special
          occasions.
        </p>
      </section>

      <section>
        <h2>How to Participate</h2>
        <ol>
          <li><strong>Watch chat.</strong> The moment you see the gold “DROP PARTY!” broadcast, stop mining.</li>
          <li>
            <strong>Get to the drop point fast.</strong> Parties fire at spawn (or a configured location).
            Use <code>/spawn</code> or your legion warp if one is close.
          </li>
          <li>
            <strong>Pick up everything.</strong> Currency and block drops are physical stacks — walk over
            them to collect, then <code>/sellall</code> once the party ends.
          </li>
          <li>
            <strong>Stay near the center</strong> to be in range for crate-key rolls (20-block radius).
          </li>
          <li>
            <strong>Move on when your bags are full.</strong> There is no claim limit on currency/blocks,
            so grab as much as your Sarcina holds.
          </li>
        </ol>
      </section>

      <section>
        <h2>Tips for Maximizing Your Haul</h2>
        <ul>
          <li><strong>Empty your Sarcina first.</strong> Sell before the party so you have room for the rain.</li>
          <li>
            <strong>Camp the center, but rotate.</strong> Keys go to the nearest <em>eligible</em> player,
            so circling the drop zone keeps you in range without burning your cooldown.
          </li>
          <li>
            <strong>Bring friends from your legion.</strong> Legionmates can cover more ground and share
            block loot, and you all benefit if one of you lands a key.
          </li>
          <li>
            <strong>Sell immediately after.</strong> Block drops are vanilla materials — <code>/sellall</code>
            converts them to Denarius the instant the party ends.
          </li>
          <li>
            <strong>Don't waste time on the edges.</strong> Drops fall on the configured point, so being
            30 blocks away means you miss the bulk of the loot.
          </li>
        </ul>
      </section>

      <section>
        <h2>Quick Reference</h2>
        <WikiTable head={['Fact', 'Detail']}>
          <tr><td><strong>Trigger</strong></td><td>Admin-started (not on a timer)</td></tr>
          <tr><td><strong>Location</strong></td><td>Spawn or a configured drop point</td></tr>
          <tr><td><strong>Drop rate</strong></td><td>1 item every 0.5 seconds</td></tr>
          <tr><td><strong>Key claim cooldown</strong></td><td>30 seconds per player per party</td></tr>
          <tr><td><strong>Max concurrent</strong></td><td>One party at a time</td></tr>
        </WikiTable>
        <WikiNote icon="sparkles">
          <p>
            Drop parties are pure upside — free currency, free blocks, and a real shot at a crate key
            just for being online and at spawn. They are one of the best reasons to keep chat visible
            and to never wander too far from <code>/spawn</code>.
          </p>
        </WikiNote>
      </section>
    </WikiArticle>
  );
}
