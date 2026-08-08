import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['envoy'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

export default function EnvoyPage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Envoy airdrops</strong> are scheduled supply drops that fall from the sky on a repeating
        timer. Every wave, a handful of glowing crates scatter across a configured drop zone — and the
        whole server races to find them. Each crate is worth a fat chunk of <strong>Denarius</strong> and
        <strong> Auctoritas</strong>, but you can only claim <strong>one per wave</strong>, so speed and
        positioning decide who gets paid.
      </p>
      <p>
        Unlike drop parties (which an admin fires manually), envoys run on an <strong>automatic
        interval</strong>. That means the rewards are predictable, recurring, and available to anyone
        online at the right time. Treat them as a steady money-and-tokens side hustle between mining
        sessions.
      </p>

      <section>
        <h2>The Wave Cycle</h2>
        <p>Each envoy wave follows the same loop:</p>
        <ol>
          <li>
            On the configured interval (default <strong>every 1,800 seconds — 30 minutes</strong>), the
            server clears any leftover crates from the previous wave and resets the per-player claim
            tracker.
          </li>
          <li>
            A gradient <strong>“ENVOY AIRDROP!”</strong> broadcast announces how many crates are falling.
          </li>
          <li>
            The configured number of crates (default <strong>5</strong>) spawn at random X/Z coordinates
            inside the drop zone, all at the same Y height.
          </li>
          <li>
            Crates glow, show a custom name tag through walls, and emit a flame + firework particle beacon
            so you can spot them from a distance.
          </li>
          <li>
            After <strong>180 seconds (3 minutes)</strong>, any unclaimed crates despawn — the wave is
            over and the timer starts counting down to the next one.
          </li>
        </ol>
      </section>

      <section>
        <h2>Default Configuration</h2>
        <p>
          These are the bundled defaults; an admin can override any of them at runtime to retune the
          economy or move the drop zone.
        </p>
        <WikiTable head={['Setting', 'Default']}>
          <tr><td><strong>Wave interval</strong></td><td>1,800s (30 minutes)</td></tr>
          <tr><td><strong>Crates per wave</strong></td><td>5</td></tr>
          <tr><td><strong>Crate despawn</strong></td><td>180s (3 minutes)</td></tr>
          <tr><td><strong>Denarius per crate</strong></td><td>25,000</td></tr>
          <tr><td><strong>Auctoritas per crate</strong></td><td>250</td></tr>
          <tr><td><strong>Drop zone</strong></td><td>−200 to +200 on X and Z, Y=80 (in the main world)</td></tr>
        </WikiTable>
        <p>
          With the defaults, five crates drop every half hour. That is <strong>125,000 Denarius and 1,250
          Auctoritas</strong> up for grabs per wave — split among up to five players.
        </p>
      </section>

      <section>
        <h2>The One-Claim-Per-Wave Rule</h2>
        <p>
          The most important rule: <strong>each player may claim exactly one crate per wave.</strong> If
          you try to grab a second, you are blocked before any reward is granted and told:
        </p>
        <p>
          <code>You've already claimed an envoy crate this wave!</code>
        </p>
        <p>
          This is enforced server-side with a set that resets at the start of every wave, so there is no
          way around it. The rule keeps a single fast player from sweeping all five crates — it spreads
          the loot across the field and rewards the people who got there first rather than the one person
          who can fly the fastest.
        </p>
        <WikiNote icon="alert">
          <p>
            <strong>Plan your route.</strong> Because you only get one crate, do not waste time chasing
            the closest one if three other players are already beelining for it. Pick a crate nobody is
            running toward.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>How to Claim a Crate</h2>
        <ol>
          <li>When the broadcast fires, scan the sky for <strong>glowing chests with name tags</strong>.</li>
          <li>
            The flame and firework particle beacon sits roughly <strong>2 blocks above</strong> each crate,
            making them visible over terrain and buildings.
          </li>
          <li>
            Run (or fly, if you have a perk) to a crate that is <strong>not being contested</strong>.
          </li>
          <li>
            <strong>Right-click the supply crate</strong> while it is in your hand (it's a chest item) to
            collect it.
          </li>
          <li>
            You get <strong>+25,000 Denarius</strong> and <strong>+250 Auctoritas</strong> instantly, a
            level-up sound, a firework burst, and a server broadcast announcing your name.
          </li>
        </ol>
        <p>
          Right-clicking also removes the crate item from your inventory and cancels the interaction so
          nothing else triggers off it. The reward credits land in your balances immediately.
        </p>
      </section>

      <section>
        <h2>Tips for Winning the Race</h2>
        <ul>
          <li>
            <strong>Memorize the drop zone.</strong> Crates fall between X/Z −200 and +200 at Y=80. The
            center of that box is the best place to idle between waves.
          </li>
          <li>
            <strong>Pick the far crate.</strong> Most players chase the nearest one. The crate on the
            opposite corner of the zone is often uncontested.
          </li>
          <li>
            <strong>Use movement perks.</strong> Speed enchants, legion warps inside the zone, and any fly
            ability turn the race in your favor.
          </li>
          <li>
            <strong>Don't double-claim.</strong> Your one-claim-per-wave limit is strict — once you take a
            crate, switch to cheering on legionmates or scouting the next wave's likely spots.
          </li>
          <li>
            <strong>Watch the despawn clock.</strong> Crates vanish after 3 minutes. If you are 30 seconds
            out and three crates are still up, you are almost guaranteed one — the field thins fast.
          </li>
          <li>
            <strong>Coordinate in your legion.</strong> Call out unclaimed crates in legion chat so a
            guildmate can grab them before they despawn.
          </li>
        </ul>
      </section>

      <section>
        <h2>Quick Reference</h2>
        <WikiTable head={['Fact', 'Detail']}>
          <tr><td><strong>Trigger</strong></td><td>Automatic, recurring timer</td></tr>
          <tr><td><strong>Default interval</strong></td><td>30 minutes</td></tr>
          <tr><td><strong>Crates per wave</strong></td><td>5</td></tr>
          <tr><td><strong>Per-crate reward</strong></td><td>25,000 Denarius + 250 Auctoritas</td></tr>
          <tr><td><strong>Claim limit</strong></td><td>1 crate per player per wave</td></tr>
          <tr><td><strong>Crate lifetime</strong></td><td>3 minutes, then despawn</td></tr>
          <tr><td><strong>How to claim</strong></td><td>Right-click the glowing chest item</td></tr>
        </WikiTable>
        <WikiNote icon="gift">
          <p>
            Envoys are the most consistent free payout in Imperium. Even if you only grab one crate per
            wave, that is an easy <strong>1.2M+ Denarius a day</strong> just for showing up to the drop
            zone every half hour.
          </p>
        </WikiNote>
      </section>
    </WikiArticle>
  );
}
