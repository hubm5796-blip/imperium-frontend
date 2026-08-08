import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['professions'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const PROFESSIONS: { id: string; name: string; role: string }[] = [
  { id: 'blacksmith', name: 'Blacksmith', role: 'Forge tools, weapon components, and metal gear.' },
  { id: 'armorer', name: 'Armorer', role: 'Craft armor sets and defensive upgrades.' },
  { id: 'alchemist', name: 'Alchemist', role: 'Brew potions, flasks, and consumable buffs.' },
  { id: 'enchanter', name: 'Enchanter', role: 'Produce enchant reagents and enchantment aids.' },
  { id: 'jewelcrafter', name: 'Jewelcrafter', role: 'Cut gems, rings, and other precision trinkets.' },
  { id: 'cook', name: 'Cook', role: 'Prepare food buffs and restorative meals.' },
];

export default function ProfessionsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Professions</strong> are Imperium's levelable crafting system: six independent trades
        you can grind from level 1 to 100. Unlike many servers where you pick one craft and are locked
        in, Imperium lets you <strong>level all six at once</strong>. Each profession has its own XP bar,
        its own recipe tree, and its own rewards — and every recipe you unlock consumes materials (and
        sometimes currency) to produce a useful buff, item, or bonus.
      </p>
      <p>
        Professions are the long-tail companion to mining. Mining earns the raw Denarius and materials;
        professions turn those materials into things you (and other players) actually want. A maxed
        profession is a serious time investment, but the recipes at the top of each tree are some of the
        most powerful buffs and items in the game.
      </p>

      <section>
        <h2>The Six Professions</h2>
        <p>
          Each profession covers a distinct slice of the crafting economy. They are independent — your
          Blacksmith level has no effect on your Cook level — so you can dabble in all of them or focus
          on one.
        </p>
        <WikiTable head={['Profession', 'What It Makes']}>
          {PROFESSIONS.map((p) => (
            <tr key={p.id}>
              <td><strong>{p.name}</strong> <code>({p.id})</code></td>
              <td>{p.role}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>How Leveling Works</h2>
        <p>
          Every profession runs on the same leveling model. The cap is <strong>level 100</strong>, and
          XP is earned exclusively by <strong>crafting</strong> — there is no passive XP gain, no AFK
          training, and no shortcut.
        </p>
        <WikiTable head={['Concept', 'Detail']}>
          <tr><td><strong>Level cap</strong></td><td>100 per profession</td></tr>
          <tr><td><strong>XP source</strong></td><td>Crafting recipes (each profession grants XP per craft)</td></tr>
          <tr><td><strong>XP per craft</strong></td><td>Set per profession in <code>professions.yml</code> (default 10)</td></tr>
          <tr><td><strong>Can level multiple?</strong></td><td>Yes — all six can be leveled simultaneously</td></tr>
          <tr><td><strong>Storage</strong></td><td>Per-player, per-profession level + XP, persisted to the database</td></tr>
        </WikiTable>
        <p>
          As your level rises, the XP required for the next level rises too — early levels fly by, while
          the push from 90 to 100 is a real grind. Recipes that unlock at higher levels typically grant
          the same XP per craft, so the slow part is the XP curve, not the recipes.
        </p>
      </section>

      <section>
        <h2>Recipes &amp; Unlocks</h2>
        <p>
          Each profession ships with a tree of <strong>recipes</strong>. A recipe has:
        </p>
        <ul>
          <li>A <strong>display name</strong> and a short effect description.</li>
          <li>An <strong>unlock level</strong> — the minimum profession level required to use it.</li>
          <li>Material and currency costs (defined per recipe in the config).</li>
          <li>An output: a buff, an item, or a bonus that takes effect when crafted.</li>
        </ul>
        <p>
          When you run <code>/profession info &lt;name&gt;</code>, you see every recipe you have already
          unlocked, plus a preview of the next few locked recipes and the levels at which they unlock.
          This makes it easy to plan your crafting path — you always know what is coming next.
        </p>
        <WikiNote icon="sparkles">
          <p>
            <strong>Crafting grants XP even on recipes you can already make.</strong> If you are pushing
            for level 100, the most efficient path is often to mass-craft a cheap, low-level recipe that
            uses abundant materials.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>The /profession Command Family</h2>
        <WikiTable head={['Command', 'What It Does']}>
          <tr><td><code>/profession</code></td><td>View all six professions, your current level and XP in each.</td></tr>
          <tr><td><code>/profession list</code></td><td>Same as above — list every profession and your status.</td></tr>
          <tr><td><code>/profession info &lt;name&gt;</code></td><td>Deep dive on one profession: description, level, XP, unlocked recipes, and locked recipes with their unlock levels.</td></tr>
          <tr><td><code>/profession help</code></td><td>Show all profession commands and the list of profession IDs.</td></tr>
        </WikiTable>
        <p>
          Tab-completion covers the subcommands and the six profession IDs
          (<code>blacksmith</code>, <code>armorer</code>, <code>alchemist</code>, <code>enchanter</code>,
          <code>jewelcrafter</code>, <code>cook</code>), so navigating the system is fast.
        </p>
      </section>

      <section>
        <h2>Reading Your Profession Panel</h2>
        <p>
          Running <code>/profession</code> shows a line per profession with your status. For each one,
          you see either <strong>“Not started”</strong> (level 0) or your current <strong>level and XP
          progress</strong> toward the next level. The output looks roughly like:
        </p>
        <ul>
          <li>Blacksmith — Level 42 <em>(1,840/2,200 XP)</em></li>
          <li>Armorer — Level 0 <em>(Not started)</em></li>
          <li>Alchemist — Level 18 <em>(420/600 XP)</em></li>
          <li>Enchanter — Level 7 <em>(90/150 XP)</em></li>
          <li>Jewelcrafter — Level 0 <em>(Not started)</em></li>
          <li>Cook — Level 100 <em>(max)</em></li>
        </ul>
        <p>
          The footer reminds you to use <code>/profession info &lt;name&gt;</code> for recipe details —
          that is where you go to see what you can craft right now.
        </p>
      </section>

      <section>
        <h2>Why Level Professions?</h2>
        <p>
          The recipes at the top of each profession tree are some of the best buffs and items in
          Imperium. Depending on the profession and the server's recipe configuration, maxed crafters
          can produce:
        </p>
        <ul>
          <li><strong>Combat and pickaxe buffs</strong> from Alchemist and Cook recipes.</li>
          <li><strong>Gear and tools</strong> from Blacksmith and Armorer that other players want to buy.</li>
          <li><strong>Enchantment aids</strong> from Enchanter that complement the pickaxe enchant system.</li>
          <li><strong>Gems and trinkets</strong> from Jewelcrafter with permanent stat bonuses.</li>
        </ul>
        <p>
          Because every player can level every profession, the choice is really about <strong>which to
          max first</strong>. A focused crafter who pushes one trade to 100 unlocks high-value recipes
          early and can sell the output on the <code>/ah</code> auction house.
        </p>
      </section>

      <section>
        <h2>Tips for the Crafting Grind</h2>
        <ul>
          <li>
            <strong>Pick one to focus first.</strong> Spreading crafts across all six dilutes your XP.
            Max one, then move on.
          </li>
          <li>
            <strong>Mass-craft cheap recipes for XP.</strong> The XP per craft is fixed per profession,
            so the cheapest recipe is the fastest leveler.
          </li>
          <li>
            <strong>Check <code>/profession info</code> before crafting.</strong> See what you can make
            and what unlocks next so you never waste materials.
          </li>
          <li>
            <strong>Sell high-level output on the AH.</strong> Other players will pay well for recipes
            they have not unlocked yet.
          </li>
          <li>
            <strong>Pair professions with mining.</strong> Mining stockpiles the materials and Denarius
            you need to fund your crafting habit.
          </li>
          <li>
            <strong>Use a Legion vault.</strong> Share raw materials with legionmates so multiple crafters
            can specialize and trade outputs.
          </li>
          <li>
            <strong>The 90–100 push is the real grind.</strong> Budget materials for it — the XP curve
            steepens sharply near the cap.
          </li>
        </ul>
        <WikiNote icon="star">
          <p>
            Professions are the only system in Imperium where your effort directly unlocks exclusive,
            tradeable output. A maxed crafter is a valuable asset to any legion and a steady source of
            income on the auction house.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Quick Reference</h2>
        <WikiTable head={['Fact', 'Detail']}>
          <tr><td><strong>Professions</strong></td><td>6 (blacksmith, armorer, alchemist, enchanter, jewelcrafter, cook)</td></tr>
          <tr><td><strong>Level cap</strong></td><td>100 each</td></tr>
          <tr><td><strong>Can level all six?</strong></td><td>Yes — simultaneously</td></tr>
          <tr><td><strong>XP source</strong></td><td>Crafting recipes only</td></tr>
          <tr><td><strong>Recipe unlocks</strong></td><td>Gated by profession level</td></tr>
          <tr><td><strong>Main command</strong></td><td><code>/profession</code></td></tr>
        </WikiTable>
      </section>
    </WikiArticle>
  );
}
