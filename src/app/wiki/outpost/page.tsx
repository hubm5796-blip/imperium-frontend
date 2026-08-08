import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['outpost'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const OUTPOSTS: { name: string; boost: string; color: string }[] = [
  { name: 'Denarius Outpost', boost: '+5% money (sell multiplier) for all legion members', color: 'Gold' },
  { name: 'Auctoritas Outpost', boost: '+5% tokens for all legion members', color: 'Purple' },
];

export default function OutpostPage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Outposts</strong> are two capturable zones on the map that grant a permanent
        economy boost to the legion that holds them. One boosts Denarius, the other boosts
        Auctoritas — and every member of the controlling legion enjoys the bonus while it is held,
        anywhere on the server. Capturing an outpost is a pure numbers game: enough of your
        legion&apos;s members have to stand inside the capture zone, uncontested, for five minutes
        straight. It is the single most lucrative territory objective for an active legion.
      </p>

      <section>
        <h2>The Two Outposts</h2>
        <p>
          There are exactly two outposts in the world, each tied to a different currency. Their
          locations are set by staff (and shown via <code>/outpost info</code>), and they persist
          permanently — the holding legion is saved to disk, so a server restart never resets
          ownership.
        </p>
        <WikiTable head={['Outpost', 'Boost while held', 'BossBar color']}>
          {OUTPOSTS.map((o) => (
            <tr key={o.name}>
              <td><strong>{o.name}</strong></td>
              <td>{o.boost}</td>
              <td>{o.color}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="shield">
          <p>
            The boost is <strong>legion-wide and passive</strong>. If your legion holds the
            Denarius Outpost, every single member gets +5% on every sell — even members who never
            set foot near the outpost. You do not need to be online, in the zone, or even in the
            same world as the outpost to benefit.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>How Capture Works</h2>
        <p>
          Outposts are captured by presence, not by combat. The system ticks once per second and
          counts how many players from each legion are standing inside the capture radius (5 blocks
          from the outpost center). The rules are simple but strict:
        </p>
        <ol>
          <li><strong>One legion in the zone</strong> — capture progress ticks up by 1 per second. A BossBar at the top of every zone-occupant&apos;s screen shows the live progress out of 300 seconds.</li>
          <li><strong>The holding legion is in the zone</strong> — progress snaps to full (300/300). The holder defends simply by being present.</li>
          <li><strong>Two or more legions in the zone</strong> — the zone is <em>contested</em>. Capture progress ticks <strong>down</strong> by 1 per second. Nobody can capture while enemies are present.</li>
          <li><strong>Players with no legion in the zone</strong> — progress ticks down by 1 per second. Loners interfere with capture just by standing there.</li>
          <li><strong>The zone is empty</strong> — progress ticks down by 2 per second. An abandoned capture attempt decays fast.</li>
        </ol>
        <p>
          When the progress bar fills to 300/300 seconds, the outpost flips. The whole server is
          broadcast: <em>&quot;Outpost &lt;name&gt; captured by &lt;legion&gt;!&quot;</em> followed
          by the boost line, and (if there was a previous holder) <em>&quot;Legion &lt;old&gt; has
          lost &lt;name&gt;!&quot;</em>. Every player online hears the challenge-complete fanfare.
        </p>
      </section>

      <section>
        <h2>Capture Strategy</h2>
        <p>
          Because progress only ticks <em>up</em> when exactly one legion is present, capturing is
          as much about clearing enemies as it is about filling the zone. A single defending
          enemy legion member — or even a legion-less bystander — is enough to stall or reverse
          your progress. This makes outposts a tug-of-war that rewards coordinated legion
          activity over raw numbers.
        </p>
        <WikiNote icon="swords">
          <p>
            The capture zones are not PvP-safe by default — check the server rules for whether
            combat is allowed at outposts. Even without PvP, a defending legion can stall a capture
            indefinitely just by keeping one member in the zone.
          </p>
        </WikiNote>
        <p>
          The 300-second (5-minute) capture window is long enough that a defender has time to
          respond to a capture attempt. A legion that wants to take an outpost should expect to
          commit multiple members for the full duration, plus have others ready to chase off
          any interfering players.
        </p>
      </section>

      <section>
        <h2>Holding &amp; Defending</h2>
        <p>
          Once captured, the outpost belongs to your legion until someone else captures it. There
          is no timed lease and no decay — hold it forever if you can defend it. The single most
          effective defense is presence: as long as one of your legion members stands in the zone,
          progress snaps to full and no one else can start a capture.
        </p>
        <p>
          This makes outposts a long-term strategic asset. A legion that can keep even one member
          AFK in each outpost can lock down both boosts indefinitely, funneling a permanent +5%
          money and +5% tokens to every member. Rival legions then have to organize a coordinated
          push to clear the defenders and start their own capture.
        </p>
      </section>

      <section>
        <h2>Checking Outpost Status</h2>
        <p>
          Run <code>/outpost info</code> (as a player) to see the current state of both outposts:
          which legion holds each one, the boost it provides, and the outpost&apos;s world
          coordinates. The BossBar at the top of your screen only appears when you are physically
          inside a capture zone, so <code>/outpost info</code> is how you check status from
          anywhere.
        </p>
        <WikiTable head={['Command', 'What it does']}>
          <tr>
            <td><code>/outpost info</code></td>
            <td>Show both outposts: holder, boost, and location coordinates. Usable by any player.</td>
          </tr>
          <tr>
            <td><code>/outpost set &lt;money|tokens&gt;</code></td>
            <td>Admin-only: place an outpost center at your current location.</td>
          </tr>
        </WikiTable>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Stack the boosts.</strong> Holding both outposts gives your legion +5% money <em>and</em> +5% tokens simultaneously — a permanent edge on every member&apos;s income.</li>
          <li><strong>Defend by presence.</strong> One member standing in the zone locks the outpost at full progress. An AFK defender is the cheapest possible defense.</li>
          <li><strong>Coordinate captures.</strong> Five minutes is a long time — bring enough members to clear the zone and hold it for the full duration.</li>
          <li><strong>Watch for contesters.</strong> A single enemy (or even a legion-less player) in the zone stalls your capture. Clear them before you commit to a push.</li>
          <li><strong>Combine with the PVP Mine.</strong> If your legion dominates PvP, you can usually clear an outpost zone long enough to capture or defend it.</li>
          <li><strong>Check /outpost info before a raid.</strong> Knowing the holder and the coordinates lets your legion plan the push instead of wandering the map.</li>
          <li><strong>The boost is worth fighting for.</strong> For a high-earning legion, +5% on all money and tokens adds up to far more than the cost of the members needed to hold the outposts.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
