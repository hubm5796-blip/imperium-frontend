import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['island-cells'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const SIZES: { tier: string; size: string; rent: string; notes: string }[] = [
  { tier: 'Tiro Cell', size: 'Small plot', rent: 'Cheapest', notes: 'Starter cell. Enough room for a few chests and a furnace.' },
  { tier: 'Civis Cell', size: 'Medium plot', rent: 'Mid', notes: 'The default for most players. Room for storage, a small build, and farms.' },
  { tier: 'Patrician Cell', size: 'Large plot', rent: 'Higher', notes: 'Big plots for serious builders and hoarders.' },
  { tier: 'Praetor Cell', size: 'Largest plot', rent: 'Premium', notes: 'Top-tier cell. Maximum space and the most storage blocks allowed.' },
];

const FEATURES: { feature: string; detail: string }[] = [
  { feature: 'Private plot', detail: 'A walled or regioned area only you (and players you invite) can build in.' },
  { feature: 'Storage chests', detail: 'Place chests for permanent storage beyond your inventory and vault.' },
  { feature: 'Cell warp', detail: 'A personal /home you can teleport to from anywhere.' },
  { feature: 'Invite friends', detail: 'Let specific players enter and build in your cell.' },
  { feature: 'Build freedom', detail: 'Decorate, farm, and craft inside your plot within the server rules.' },
  { feature: 'AFK safety', detail: 'Cells are private, so they are safer places to step away from keyboard than public mines.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/cell', desc: 'Open the player cell menu — rent, manage, and teleport.' },
  { cmd: '/cell home', desc: 'Teleport to your rented cell.' },
  { cmd: '/cell rent <tier>', desc: 'Rent a cell of the chosen tier.' },
  { cmd: '/cell info', desc: 'See your cell tier, rent due date, and rent cost.' },
  { cmd: '/cell invite <player>', desc: 'Invite a player to enter and build in your cell.' },
  { cmd: '/cell uninvite <player>', desc: 'Revoke a player\'s cell access.' },
  { cmd: '/cell visit <player>', desc: 'Visit another player\'s cell if they have made it public or invited you.' },
  { cmd: '/cell public', desc: 'Toggle whether other players can visit your cell.' },
  { cmd: '/cell evict', desc: 'Surrender your cell early (items in chests remain claimable for a grace period).' },
  { cmd: '/vault', desc: 'Open your personal item vault — separate from cells (alias /pv).' },
];

export default function IslandCellsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        A <strong>player cell</strong> is your own private plot of Roman real estate. Rent one to
        build, store gear permanently, run farms, and have a home base you can teleport back to.
        Cells are where players set up shop outside the busy public mines and the spawn hub.
      </p>

      <section>
        <h2>What a Cell Is</h2>
        <p>
          A cell is a regioned plot of land that belongs to you for as long as you pay rent. Inside,
          you can:
        </p>
        <ul>
          <li>Place and access <strong>storage chests</strong> for permanent item storage.</li>
          <li>Build whatever you like (within the server rules) — a villa, a workshop, a farm.</li>
          <li>Set a <strong>cell warp</strong> so you can teleport home instantly.</li>
          <li>Invite friends so they can share the space.</li>
          <li>Step away from the keyboard safely, away from public PVP areas.</li>
        </ul>
        <p>
          Cells are <strong>separate from your vault</strong>. The <code>/vault</code> is a portable
          shared inventory that travels with you; a cell is a physical place you build in. Many
          players use both.
        </p>
      </section>

      <section>
        <h2>How to Rent a Cell</h2>
        <ol>
          <li>Type <code>/cell</code> to open the cell menu.</li>
          <li>Browse available tiers and pick one that fits your budget.</li>
          <li>Pay the initial rent in Denarius.</li>
          <li>You are teleported to your new plot, ready to build.</li>
        </ol>
        <p>
          Rent is paid in <strong>Denarius</strong> on a recurring cycle. Type <code>/cell info</code>{' '}
          any time to see when your next payment is due and how much it costs.
        </p>
        <WikiTable head={['Tier', 'Size', 'Rent', 'Notes']}>
          {SIZES.map((s) => (
            <tr key={s.tier}>
              <td><strong>{s.tier}</strong></td>
              <td>{s.size}</td>
              <td>{s.rent}</td>
              <td>{s.notes}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Cell Features</h2>
        <WikiTable head={['Feature', 'Detail']}>
          {FEATURES.map((f) => (
            <tr key={f.feature}>
              <td><strong>{f.feature}</strong></td>
              <td>{f.detail}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Storage: Cells vs Vault vs Sarcina</h2>
        <p>Imperium gives you three storage systems. They serve different purposes:</p>
        <WikiTable head={['Storage', 'What it holds', 'How to access']}>
          <tr>
            <td><strong>Sarcina</strong> (mining backpack)</td>
            <td>Mined blocks only. Unlimited size. Auto-sold by /sellall.</td>
            <td><code>/backpack</code></td>
          </tr>
          <tr>
            <td><strong>Vault</strong> (player vaults)</td>
            <td>Items you want to carry across sessions. Travels with you.</td>
            <td><code>/vault</code> (alias /pv)</td>
          </tr>
          <tr>
            <td><strong>Cell chests</strong></td>
            <td>Permanent physical storage in your plot. Stays put.</td>
            <td>Walk to your cell — <code>/cell home</code></td>
          </tr>
        </WikiTable>
        <p>
          Use the <strong>vault</strong> for gear you take mining; use <strong>cell chests</strong> for
          long-term hoards, collections, and backup gear.
        </p>
      </section>

      <section>
        <h2>Teleporting Home</h2>
        <p>
          Your cell comes with a built-in warp. Type <code>/cell home</code> from anywhere to teleport
          back to your plot. There is a short warm-up (a few seconds) and the usual combat-tag rules
          apply — you cannot teleport while combat-tagged.
        </p>
        <p>
          You can also set a regular <code>/sethome</code> inside your cell for an additional
          home-slot teleport, or share the cell warp with friends using <code>/cell invite</code>.
        </p>
      </section>

      <section>
        <h2>Inviting Visitors</h2>
        <ul>
          <li><code>/cell invite &lt;player&gt;</code> — gives a player access to enter and build.</li>
          <li><code>/cell uninvite &lt;player&gt;</code> — revokes that access.</li>
          <li><code>/cell public</code> — toggles whether anyone can visit (read-only by default).</li>
          <li><code>/cell visit &lt;player&gt;</code> — visit a friend&apos;s cell if they have made it public or invited you.</li>
        </ul>
        <WikiNote icon="alert">
          <p>
            Be careful who you grant <strong>build</strong> access. Trusted friends only — a builder
            with access can take items from your chests. Use the public (view-only) toggle for
            visitors you do not fully trust.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Rent and Eviction</h2>
        <p>
          Rent auto-renews if you have enough Denarius when the cycle ends. If you do not:
        </p>
        <ul>
          <li>Your cell enters a <strong>grace period</strong> during which you can still enter and reclaim your items.</li>
          <li>After the grace period, the plot is freed and another player can rent it.</li>
          <li>Items left in chests after eviction are held for you to claim for a limited time — do not abandon a cell without emptying it.</li>
        </ul>
        <p>
          To surrender voluntarily, use <code>/cell evict</code>. Your items in chests remain
          claimable during the grace period so you can retrieve them.
        </p>
        <WikiNote icon="help">
          <p>
            Type <code>/cell info</code> regularly to see your rent due date. Rent is the one bill in
            Imperium you do not want to miss — losing a decorated plot is painful.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Tips for Cell Owners</h2>
        <ol>
          <li><strong>Keep rent money in your balance.</strong> Auto-renew only works if you have enough Denarius on the cycle.</li>
          <li><strong>Use chests, not the floor.</strong> Items dropped on the ground can despawn; chested items are safe.</li>
          <li><strong>Build smart farms.</strong> Cells are the only place to run crop and mob farms away from public grief.</li>
          <li><strong>Back up rare gear.</strong> Keep a second set of armor in a cell chest so a PVP death never leaves you empty-handed.</li>
          <li><strong>Decorate.</strong> Cells are your space to show off. Many players build elaborate Roman villas.</li>
          <li><strong>Coordinate with your legion.</strong> Some legions share a member&apos;s cell as a meeting hall.</li>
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
