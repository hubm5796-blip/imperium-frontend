import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['tags'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const RARITIES: { tier: string; color: string; source: string }[] = [
  { tier: 'Common', color: 'Gray', source: 'Default and early-game tags (Prisoner, Fossor, Tiro).' },
  { tier: 'Uncommon', color: 'Green', source: 'Mid-tier play tags (Aurarius, Gemmarius, Noctua).' },
  { tier: 'Rare', color: 'Blue', source: 'Harder unlocks and milestones.' },
  { tier: 'Epic', color: 'Dark Purple', source: 'High-effort achievements.' },
  { tier: 'Legendary', color: 'Gold', source: 'Top-tier, prestigious tags.' },
  { tier: 'Prestige', color: 'Light Purple', source: 'Tied to the prestige system.' },
  { tier: 'Donor', color: 'Aqua', source: 'Supporter-rank tags.' },
  { tier: 'Staff', color: 'Red', source: 'Admin and moderator tags.' },
  { tier: 'Seasonal', color: 'Yellow', source: 'Festival and holiday event tags.' },
  { tier: 'Legion', color: 'Dark Aqua', source: 'Legion-rank and guild tags.' },
  { tier: 'Achievement', color: 'Dark Green', source: 'Earned through specific accomplishments.' },
];

const SAMPLE_TAGS: { display: string; rarity: string; id: string }[] = [
  { display: '[Prisoner]', rarity: 'Common', id: 'prisoner' },
  { display: '[Fossor]', rarity: 'Common', id: 'miner' },
  { display: '[Operarius]', rarity: 'Common', id: 'grinder' },
  { display: '[Industria]', rarity: 'Common', id: 'hustle' },
  { display: '[Tiro]', rarity: 'Common', id: 'rookie' },
  { display: '[Manus Ferrea]', rarity: 'Uncommon', id: 'iron_fist' },
  { display: '[Aurarius]', rarity: 'Uncommon', id: 'gold_rush' },
  { display: '[Gemmarius]', rarity: 'Uncommon', id: 'diamond_cutter' },
  { display: '[Noctua]', rarity: 'Uncommon', id: 'night_owl' },
];

export default function TagsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Tags</strong> are Roman-themed chat prefixes you can unlock and equip to show off your
        standing in the empire. A tag is a short bracketed label (like <code>[Fossor]</code> or{' '}
        <code>[Aurarius]</code>) that appears in front of your name in chat and on the tab list. They are
        purely cosmetic — no stat bonuses — but they are the most visible way to broadcast what you have
        achieved, which donor tier you hold, or which legion you represent.
      </p>
      <p>
        The tag system is built around <strong>definitions</strong> (the catalog of every tag, with its
        display text and rarity) and <strong>ownership</strong> (which tags you personally have unlocked).
        You can own dozens of tags but only ever have <strong>one active</strong> at a time. Pick the one
        that fits the moment and equip it.
      </p>

      <section>
        <h2>The Eleven Rarity Tiers</h2>
        <p>
          Every tag belongs to exactly one rarity tier. The tier drives the color the tag appears in (the
          system applies it automatically), and it groups tags in the picker GUI so you can browse by
          prestige level.
        </p>
        <WikiTable head={['Rarity', 'Color', 'Where It Comes From']}>
          {RARITIES.map((r) => (
            <tr key={r.tier}>
              <td><strong>{r.tier}</strong></td>
              <td>{r.color}</td>
              <td>{r.source}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          The order bands in the config file (<code>tags.yml</code>) follow a convention — Common is
          1–9, Uncommon 10–19, and so on up through 100+ for Achievement tags — but the rarity field
          itself is the authoritative tier.
        </p>
      </section>

      <section>
        <h2>Sample Common &amp; Uncommon Tags</h2>
        <p>
          These are the tags most players encounter first. They are themed around Roman roles and
          virtues, and they are auto-unlocked when you have the matching permission node:
        </p>
        <WikiTable head={['Tag (as shown in chat)', 'Rarity', 'ID']}>
          {SAMPLE_TAGS.map((t) => (
            <tr key={t.id}>
              <td><strong>{t.display}</strong></td>
              <td>{t.rarity}</td>
              <td><code>{t.id}</code></td>
            </tr>
          ))}
        </WikiTable>
        <p>
          The display text uses MiniMessage formatting, so fancier tags can include gradients, bold, and
          multi-color brackets — the Legendary, Donor, and Seasonal tags tend to be the most visually
          elaborate.
        </p>
      </section>

      <section>
        <h2>How to Unlock Tags</h2>
        <p>
          There are two paths to owning a tag, and both can apply to the same player:
        </p>
        <ul>
          <li>
            <strong>Permission-based (automatic).</strong> Every tag has a permission node (default
            <code> imperiummc.tag.&lt;id&gt;</code>). When you join the server, the system scans every
            tag definition and auto-unlocks any tag whose permission you hold. This is how donor ranks,
            legion ranks, and achievement plugins grant tags without manual work.
          </li>
          <li>
            <strong>Admin-granted (manual).</strong> An admin with <code>imperiummc.admin.tags</code> can
            give or revoke any tag from any player using <code>/tags admin give &lt;player&gt;
            &lt;tagId&gt;</code>. This is how event rewards and one-off gifts are handed out.
          </li>
        </ul>
        <WikiNote icon="sparkles">
          <p>
            <strong>Permission tags refresh on every login.</strong> If you earn a rank or achievement
            that grants a new permission while you are offline, the matching tag is unlocked the moment
            you rejoin.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>The /tags Command Family</h2>
        <WikiTable head={['Command', 'What It Does']}>
          <tr><td><code>/tags</code></td><td>Open the tag picker GUI — browse every tag you own and click to equip.</td></tr>
          <tr><td><code>/tags equip &lt;id&gt;</code></td><td>Equip a tag by its ID (alias: <code>/tags set</code>). Fails if you don't own it.</td></tr>
          <tr><td><code>/tags remove</code></td><td>Clear your active tag (alias: <code>/tags clear</code>).</td></tr>
          <tr><td><code>/tags list [page]</code></td><td>Paginated chat list of every tag you have unlocked, with your active one marked.</td></tr>
          <tr><td><code>/tags admin give &lt;player&gt; &lt;id&gt;</code></td><td>Admin: grant a tag to a player.</td></tr>
          <tr><td><code>/tags admin revoke &lt;player&gt; &lt;id&gt;</code></td><td>Admin: remove a tag from a player.</td></tr>
        </WikiTable>
        <p>
          Running <code>/tags</code> with no argument (or any unknown argument) opens the GUI, so the
          command is forgiving. The GUI is the recommended way to browse — it shows tags grouped by
          rarity with their full formatting applied.
        </p>
      </section>

      <section>
        <h2>Equipping &amp; Clearing</h2>
        <p>
          You can only have <strong>one active tag</strong> at a time. Equipping a new one replaces the
          old one instantly. The change saves asynchronously, so your active tag persists across logouts
          and server restarts.
        </p>
        <p>
          If you ever want to go tag-less (some players prefer a clean chat name), <code>/tags
          remove</code> clears your active tag without affecting which tags you own. You can re-equip
          any owned tag at any time.
        </p>
        <p>
          The system also guards against accidental loss: if an admin revokes the tag you currently have
          equipped, your active tag is cleared automatically so you are not left showing a tag you no
          longer own.
        </p>
      </section>

      <section>
        <h2>Tags &amp; Collections</h2>
        <p>
          Owning tags feeds into the broader <strong>collections</strong> system. When you are granted a
          new tag (via admin command), your collection milestones are re-evaluated — so chasing rare tags
          can also unlock collection rewards. Offline grants are reconciled the next time you log in, so
          you never miss a milestone.
        </p>
      </section>

      <section>
        <h2>Tips for Tag Collectors</h2>
        <ul>
          <li>
            <strong>Browse the GUI often.</strong> New donor ranks, legion promotions, and achievements
            can unlock tags silently — check <code>/tags</code> after any milestone.
          </li>
          <li>
            <strong>Match your tag to the moment.</strong> A Seasonal tag during a festival, a Legion tag
            during a guild event, or an Achievement tag to flex a new record.
          </li>
          <li>
            <strong>Higher rarity = more flex.</strong> Legendary, Prestige, and Achievement tags are the
            rarest — equip them when you want to stand out.
          </li>
          <li>
            <strong>Participate in seasonal events.</strong> Many Seasonal-rarity tags are only earnable
            during festivals and holidays, and they disappear from the pool when the event ends.
          </li>
          <li>
            <strong>Climb your legion ranks.</strong> Legion tags are gated by guild rank, so advancing
            in your legion unlocks progressively fancier tags.
          </li>
          <li>
            <strong>Support the server.</strong> Donor-rarity tags are tied to supporter tiers and tend
            to be the most visually elaborate.
          </li>
        </ul>
        <WikiNote icon="gift">
          <p>
            Tags are the simplest, most visible cosmetic in Imperium — and because they are granted via
            permissions, you will often unlock new ones just by playing the rest of the game. Make a
            habit of checking <code>/tags</code> after every rank-up, prestige, or event.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Quick Reference</h2>
        <WikiTable head={['Fact', 'Detail']}>
          <tr><td><strong>Rarity tiers</strong></td><td>11 (Common → Achievement)</td></tr>
          <tr><td><strong>Active tags</strong></td><td>One at a time</td></tr>
          <tr><td><strong>Unlock paths</strong></td><td>Permission node (auto) or admin grant</td></tr>
          <tr><td><strong>Storage</strong></td><td>Per-player, persisted in <code>tags_data.yml</code></td></tr>
          <tr><td><strong>Definitions file</strong></td><td><code>tags.yml</code> (reloaded with <code>/ImperiumMC reload</code>)</td></tr>
          <tr><td><strong>Main command</strong></td><td><code>/tags</code> (opens the picker GUI)</td></tr>
        </WikiTable>
      </section>
    </WikiArticle>
  );
}
