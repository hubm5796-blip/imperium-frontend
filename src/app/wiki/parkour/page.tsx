import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['parkour'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const REWARDS: { type: string; detail: string }[] = [
  { type: 'Denarius', detail: 'Direct money deposit on completion (per-course configurable).' },
  { type: 'Auctoritas', detail: 'Token deposit for enchant purchases.' },
  { type: 'Civitas', detail: 'Legion-beacon currency for legion upgrades.' },
  { type: 'Reward Commands', detail: 'Console commands (crate keys, items, cosmetics) run on completion.' },
];

export default function ParkourPage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Parkour</strong> is Imperium's obstacle-course system: admin-built courses with a start
        pad, an ordered set of checkpoints, a finish line, and a kill floor below. Join a course, run the
        jumps, hit every checkpoint in order, and reach the finish to earn Denarius, Auctoritas, Civitas,
        and sometimes crate keys. Your best time is tracked permanently on a per-course leaderboard, and
        each completion is rate-limited by a cooldown so the rewards can't be farmed.
      </p>
      <p>
        Parkour is the only progression system in Imperium that rewards raw <strong>movement skill</strong>
        instead of grind. A fast runner can clear a course in seconds and bank a fat payout; a careful
        runner takes longer but still walks away with the full reward. Either way, the leaderboard is the
        real prize — the fastest times on each course are recorded forever.
      </p>

      <section>
        <h2>How a Course Works</h2>
        <p>Every course has the same anatomy, set up by an admin in <code>parkour.yml</code>:</p>
        <ol>
          <li>
            <strong>Start pad.</strong> Where you teleport in when you join. You must begin a run from
            here — teleporting to the finish does not count.
          </li>
          <li>
            <strong>Checkpoints.</strong> An ordered list of pad locations. You must reach each one in
            sequence (within 2 blocks) for it to register, with a chime sound and a progress message.
          </li>
          <li>
            <strong>Finish line.</strong> The final pad. Touching it (within 3 blocks) only completes the
            run if you started from the start <em>and</em> hit every checkpoint.
          </li>
          <li>
            <strong>Kill floor.</strong> A configurable Y height. Fall below it and you are teleported
            back to your last checkpoint with your fall distance cleared.
          </li>
        </ol>
        <p>
          Flight is disabled the moment you join a course, so you cannot cheese the jumps. The only way
          through is to actually run it.
        </p>
      </section>

      <section>
        <h2>Checkpoints &amp; the Kill Floor</h2>
        <p>
          Checkpoints are the safety net of a course. As you reach each one, the system records its exact
          location as your new respawn point. If you fall below the kill floor — or if you type{' '}
          <code>/parkour checkpoint</code> manually — you are teleported back to the last checkpoint you
          touched, with your velocity zeroed and fall damage cleared.
        </p>
        <WikiTable head={['Mechanic', 'Detail']}>
          <tr><td><strong>Checkpoint trigger radius</strong></td><td>2 blocks</td></tr>
          <tr><td><strong>Finish trigger radius</strong></td><td>3 blocks</td></tr>
          <tr><td><strong>Fall check cadence</strong></td><td>Every 0.5 seconds (10 ticks)</td></tr>
          <tr><td><strong>Fall debounce</strong></td><td>1 second between auto-rescues</td></tr>
          <tr><td><strong>Manual checkpoint</strong></td><td><code>/parkour checkpoint</code> teleports you back instantly</td></tr>
        </WikiTable>
        <p>
          The fall rescue is debounced so you are not yanked repeatedly if you tumble through the kill
          floor at speed — one teleport per second max. Each rescue plays a sad item-break sound so you
          know it happened.
        </p>
        <WikiNote icon="alert">
          <p>
            <strong>Anti-cheese:</strong> You must begin at the start pad <em>and</em> hit every
            checkpoint in order. Teleporting to the finish (or skipping a checkpoint) is detected at the
            finish line and the run is rejected.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Completing a Course &amp; Rewards</h2>
        <p>
          When you touch the finish line with a legitimate run, the course completes. Your time is
          recorded to the hundredth of a second, a celebration sound plays, and rewards land in your
          balances. A server-wide broadcast announces your name, the course, and your time.
        </p>
        <p>The reward types a course can pay out:</p>
        <WikiTable head={['Reward Type', 'Detail']}>
          {REWARDS.map((r) => (
            <tr key={r.type}>
              <td><strong>{r.type}</strong></td>
              <td>{r.detail}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Reward amounts are set per course, so an easy beginner course might pay a few thousand Denarius
          while a brutal endgame course pays six figures plus a crate key. The reward commands are
          admin-defined, so they can hand out anything the console can grant.
        </p>
      </section>

      <section>
        <h2>Cooldowns — No Farming</h2>
        <p>
          Each course has a configurable cooldown (default <strong>60 minutes</strong>) that starts the
          moment you complete it. While the cooldown is active, attempting to rejoin the same course is
          refused with a message showing how many minutes remain.
        </p>
        <WikiTable head={['Setting', 'Default']}>
          <tr><td><strong>Default cooldown</strong></td><td>60 minutes per course</td></tr>
          <tr><td><strong>Scope</strong></td><td>Per player, per course (other courses are unaffected)</td></tr>
          <tr><td><strong>Cooldown cleared on quit?</strong></td><td>Yes — your session and cooldown entries are cleaned up</td></tr>
        </WikiTable>
        <p>
          Cooldowns are per-course, so a parkour regular can rotate through several different courses in
          a session and stay on the reward treadmill without waiting out a single timer.
        </p>
      </section>

      <section>
        <h2>Leaderboards &amp; Best Times</h2>
        <p>
          Every completion writes a record to the database: your <strong>best time ever</strong> on that
          course (only improved, never worsened) and your <strong>total completions</strong>. Use{' '}
          <code>/parkour leaderboard &lt;name&gt;</code> to see the top 10 times on any course, ranked
          fastest first.
        </p>
        <p>
          The leaderboard is the prestige layer of parkour. The rewards are nice, but holding a top time
          on a hard course is the real flex — your name sits at the top of the list for every other
          runner to see.
        </p>
      </section>

      <section>
        <h2>The /parkour Command Family</h2>
        <WikiTable head={['Command', 'What It Does']}>
          <tr><td><code>/parkour courses</code></td><td>List all enabled courses you can join.</td></tr>
          <tr><td><code>/parkour join &lt;name&gt;</code></td><td>Teleport to the start pad and begin a timed run.</td></tr>
          <tr><td><code>/parkour checkpoint</code></td><td>Teleport back to your last checkpoint (costs you nothing but time).</td></tr>
          <tr><td><code>/parkour leave</code></td><td>Abandon the current course and end your session.</td></tr>
          <tr><td><code>/parkour leaderboard &lt;name&gt;</code></td><td>View the top 10 best times and completion counts for a course.</td></tr>
        </WikiTable>
        <p>
          Joining a course automatically leaves any course you were already in, so you never need to
          manually leave before switching. Quitting the server also cleans up your session and any
          in-memory cooldown state.
        </p>
      </section>

      <section>
        <h2>Tips for Fast Runs</h2>
        <ul>
          <li>
            <strong>Memorize the checkpoint order.</strong> Knowing which pad comes next lets you commit
            to jumps instead of hesitating.
          </li>
          <li>
            <strong>Use momentum.</strong> Sprint-jumping and keeping your speed between pads shaves
            seconds off your time.
          </li>
          <li>
            <strong>Don't fear the kill floor.</strong> Falling resets you to your last checkpoint
            instantly — better to attempt a risky jump than to crawl.
          </li>
          <li>
            <strong>Hit checkpoints dead-center.</strong> The 2-block trigger radius is forgiving, but
            grazing the edge wastes time on your next jump.
          </li>
          <li>
            <strong>Run multiple courses.</strong> Per-course cooldowns mean rotating through three or
            four courses keeps you on the reward treadmill.
          </li>
          <li>
            <strong>Watch the leaderboard.</strong> Knowing the current top time tells you what pace to
            beat.
          </li>
          <li>
            <strong>Don't teleport away mid-run.</strong> Any teleport that is not to a checkpoint or the
            start pad ends your session immediately.
          </li>
        </ul>
        <WikiNote icon="gift">
          <p>
            Parkour is one of the few systems that pays out <strong>Civitas</strong> directly to
            individual players. If your legion needs beacons for upgrades, a dedicated parkour runner can
            be a real supply line.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Quick Reference</h2>
        <WikiTable head={['Fact', 'Detail']}>
          <tr><td><strong>Course elements</strong></td><td>Start, ordered checkpoints, finish, kill floor</td></tr>
          <tr><td><strong>Checkpoint radius</strong></td><td>2 blocks</td></tr>
          <tr><td><strong>Finish radius</strong></td><td>3 blocks</td></tr>
          <tr><td><strong>Default cooldown</strong></td><td>60 minutes per course</td></tr>
          <tr><td><strong>Reward types</strong></td><td>Denarius, Auctoritas, Civitas, console commands</td></tr>
          <tr><td><strong>Flight</strong></td><td>Disabled while in a course</td></tr>
          <tr><td><strong>Tracked</strong></td><td>Best time + total completions, per course</td></tr>
        </WikiTable>
      </section>
    </WikiArticle>
  );
}
