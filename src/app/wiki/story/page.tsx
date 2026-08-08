import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['story'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const ARCS: { arc: string; chapters: string; theme: string }[] = [
  { arc: 'Act I — Arrival & The Choice', chapters: 'I — III', theme: 'Land at the docks, prove you can work, and choose your faction (Imperial, Republican, Underclass, or Merchant).' },
  { arc: 'Act II — The Roman Rise', chapters: 'IV — VIII', theme: 'Prove your worth to your faction, attract the Senate\'s gaze, fund the legion, and earn your first rebirth.' },
  { arc: 'Act III — The Imperial Saga', chapters: 'IX — XX', theme: 'Cross the Tiber, join the legion, climb from consul to emperor, and claim the imperial crown at Rank 50.' },
  { arc: 'Act IV — The Mythic Descent', chapters: 'XXI — XXX', theme: 'Pax Romana, the gods\' trials, the descent into Hades, and the battle with the Titan King Cronus.' },
  { arc: 'Act V — The Divine Ascension', chapters: 'XXXI — XL', theme: 'Climb Olympus, face all twelve gods, walk Hercules\' path, and undergo the Apotheosis to godhood.' },
  { arc: 'Act VI — The Eternal Legend', chapters: 'XLI — L', theme: 'Conquer time, unbind fate, rebuild the cosmos, and reach Summus Deus — the supreme god, the final ascension.' },
];

const OBJECTIVE_TYPES: { type: string; desc: string }[] = [
  { type: 'BLOCK_BREAK', desc: 'Break a cumulative number of blocks during this chapter (e.g. "Break 5,000 blocks for your faction").' },
  { type: 'RANK', desc: 'Reach a minimum rank index (e.g. "Reach rank VIII"). Ranks are 1-indexed.' },
  { type: 'ITEM_COLLECT', desc: 'Hold a specific number of a material at once (e.g. "Hold 32 cobblestone"). The items must be in your inventory simultaneously.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/story', desc: 'View your current chapter, its description, and your live objective progress (✔ / ✘ for each).' },
  { cmd: '/story admin set <player> <chapterId>', desc: 'Staff: set a player\'s current chapter.' },
  { cmd: '/story admin reset <player>', desc: 'Staff: reset a player to Chapter I.' },
  { cmd: '/story admin intro [player]', desc: 'Staff: replay the current chapter\'s start dialogue (title/subtitle/actionbar).' },
  { cmd: '/story admin list', desc: 'Staff: list every chapter id in story.yml.' },
  { cmd: '/story admin reload', desc: 'Staff: hot-reload story.yml without a restart.' },
];

const DIALOGUE_SLOTS: { slot: string; where: string }[] = [
  { slot: 'TITLE', where: 'Large centered title text on screen — used for chapter names ("Chapter I", "SUMMUS DEUS").' },
  { slot: 'SUBTITLE', where: 'Smaller text under the title — used for chapter subtitles ("Arrival", "The Eternal City").' },
  { slot: 'ACTIONBAR', where: 'Persistent text above the hotbar — used for narrative flavor lines ("The docks smell of salt and rot.").' },
];

export default function StoryPage() {
  return (
    <WikiArticle article={article}>
      <p>
        The <strong>Story</strong> is your personal saga through Rome — a 50-chapter arc that
        carries you from a nameless prisoner stepping off the boat to the eternal god{' '}
        <strong>Summus Deus</strong>. Every chapter has objectives (break blocks, reach a rank,
        collect items) and pays out a currency reward when you complete it. The story runs in the
        background while you play — no menus to grind, just natural progression through the world.
      </p>

      <section>
        <h2>How the Story Works</h2>
        <p>
          Each chapter is a set of objectives plus a reward. The moment you finish every objective
          in a chapter, the reward is deposited automatically and the next chapter begins — its
          opening dialogue plays via on-screen title, subtitle, and action bar text. There is no
          quest giver to find and no turn-in; the story advances the instant you qualify.
        </p>
        <p>
          Type <code>/story</code> at any time to see your current chapter, its description, and
          every objective with a ✔ (done) or ✘ (in progress). For ranked objectives, the target is
          shown; for others, your live count appears next to the requirement.
        </p>
      </section>

      <section>
        <h2>The Six Arcs</h2>
        <p>
          The 50 chapters are grouped into six thematic arcs that mirror your rise from prisoner
          to god. Each arc escalates the scale — from breaking 100 blocks at the docks to breaking
          2,000,000 blocks on the path to Summus Deus.
        </p>
        <WikiTable head={['Arc', 'Chapters', 'Theme']}>
          {ARCS.map((a) => (
            <tr key={a.arc}>
              <td><strong>{a.arc}</strong></td>
              <td><code>{a.chapters}</code></td>
              <td>{a.theme}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Objective Types</h2>
        <p>
          Every objective in every chapter is one of three types. They are tracked automatically
          as you play — there is no manual progress to report.
        </p>
        <WikiTable head={['Objective Type', 'What it requires']}>
          {OBJECTIVE_TYPES.map((o) => (
            <tr key={o.type}>
              <td><strong><code>{o.type}</code></strong></td>
              <td>{o.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Rewards</h2>
        <p>
          Every chapter pays out a currency reward on completion. Early chapters grant Denarius to
          bootstrap your economy; mid-game chapters grant Auctoritas; late-game and prestige
          chapters grant Civitas. Rewards scale dramatically — Chapter I pays 500 Denarius,
          Chapter L pays <strong>100,000,000 Civitas</strong>. AUREUS is never a story reward
          (it is store/premium only).
        </p>
        <p>Selected milestones:</p>
        <ul>
          <li><strong>Chapter I — Arrival:</strong> 500 Denarius</li>
          <li><strong>Chapter VI — War Bonds:</strong> 25 Civitas</li>
          <li><strong>Chapter XX — The Imperial Crown:</strong> 1,000 Civitas (you wear the purple)</li>
          <li><strong>Chapter XXX — Cronus Unbound:</strong> 25,000 Civitas (Titan-slayer)</li>
          <li><strong>Chapter XL — Conqueror of Time:</strong> 10,000,000 Auctoritas</li>
          <li><strong>Chapter L — Summus Deus:</strong> 100,000,000 Civitas (the Eternal)</li>
        </ul>
      </section>

      <section>
        <h2>Chapter Dialogue</h2>
        <p>
          When a chapter starts (and when it completes), dialogue plays across three on-screen
          slots. These are the narrative voice of Rome — atmospheric, world-building lines that
          set the tone without forcing you to read a wall of chat.
        </p>
        <WikiTable head={['Slot', 'Where it appears']}>
          {DIALOGUE_SLOTS.map((d) => (
            <tr key={d.slot}>
              <td><strong><code>{d.slot}</code></strong></td>
              <td>{d.where}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Story NPCs</h2>
        <p>
          The story is populated by <strong>50 named NPCs</strong> across every corner of the
          Roman world. Right-click an NPC (when the Citizens plugin is present) to see their
          chapter prompt. The cast spans every tier of Roman society and myth:
        </p>
        <ul>
          <li><strong>Dockworkers &amp; common folk</strong> — Titus your first contact, Marcus the dockworker, Lucia the fishwife.</li>
          <li><strong>The military</strong> — Centurion Cassius, legionary Brutus, Legatus Maximus, Aquilifer Sextus.</li>
          <li><strong>Merchants &amp; traders</strong> — Apicius the silk merchant, Gallus the smith, Livia the alchemist.</li>
          <li><strong>Politicians &amp; nobility</strong> — Senator Aurelius, Consul Octavian, Cicero the orator, Cato the censor.</li>
          <li><strong>Priests &amp; religion</strong> — Pontifex Maximus, the Vestal Aquila, Augur Marcellus, the haruspex Tiberius.</li>
          <li><strong>Gladiators &amp; the arena</strong> — Spartacus the champion, Flamma the veteran, Lanista Crassus.</li>
          <li><strong>Mythological figures</strong> — Hercules, Orpheus, Theseus, Daedalus.</li>
          <li><strong>The Olympians</strong> — Jupiter, Juno, Neptune, Mars, Venus, Minerva, Apollo, Diana, Vulcan, Mercury, Ceres, Bacchus, Pluto, Vesta.</li>
        </ul>
        <WikiNote icon="sparkles">
          <p>
            If the Citizens plugin is not installed, the NPC section is ignored and the story
            engine still works fully via the <code>/story</code> command. The NPCs are a
            roleplay layer on top of the always-on chapter progression.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Commands</h2>
        <WikiTable head={['Command', 'What it does']}>
          {COMMANDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>The Long Arc</h2>
        <p>
          The story is designed to span your entire Imperium career. Act I (Chapters I-III) wraps
          during your first ranks. Act II takes you to your first prestige. Acts III-V carry you
          from the consulship through godhood. Act VI — the prestige arc — tracks your climb from
          the first rebirth through Prestige 25 to the final title of <strong>Summus Deus</strong>,
          the supreme eternal god.
        </p>
        <p>
          The final chapter, <strong>Chapter L — Summus Deus</strong>, requires breaking 2,000,000
          blocks at the absolute pinnacle of progression. Its completion broadcast is the
          end-state of an Imperium career: <em>&quot;SUMMUS DEUS — You are the Eternal. The cycle
          is complete.&quot;</em>
        </p>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Check /story regularly.</strong> Chapters complete automatically, so you may have advanced without noticing the action-bar dialogue.</li>
          <li><strong>Story pairs with the mine loop.</strong> Most objectives are block-break or rank-based, so the story advances naturally as you mine and rank up — no separate grind.</li>
          <li><strong>Item-collect objectives need the items at once.</strong> "Hold 32 cobblestone" means 32 in your inventory simultaneously, not 32 mined cumulatively.</li>
          <li><strong>Late chapters pay in Civitas.</strong> The story is one of the few reliable Civitas sources, so pushing chapters funds your legion upgrades.</li>
          <li><strong>The story never resets on prestige.</strong> Chapter progress is your permanent saga — prestiges add new late chapters rather than restarting early ones.</li>
          <li><strong>Talk to NPCs for flavor.</strong> Right-click story NPCs to immerse yourself — each has a one-line prompt that ties them to the chapter arc.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
