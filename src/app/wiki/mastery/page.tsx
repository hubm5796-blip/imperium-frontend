import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['mastery'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const MASTERY_CATEGORIES: { cat: string; tracks: string; thresholds: string }[] = [
  { cat: '⛏ Mining', tracks: 'Blocks broken', thresholds: '10K / 50K / 200K / 1M / 5M' },
  { cat: '💰 Economy', tracks: 'Denarius earned', thresholds: '100K / 500K / 2M / 10M / 50M' },
  { cat: '✨ Enchanting', tracks: 'Enchants upgraded', thresholds: '10 / 50 / 200 / 1K / 5K' },
  { cat: '🌟 Prestige', tracks: 'Prestiges reached', thresholds: '1 / 5 / 15 / 30 / 50' },
  { cat: '🔷 Civitas', tracks: 'Civitas earned', thresholds: '100 / 500 / 2K / 10K / 50K' },
  { cat: '🛡 Auctoritas', tracks: 'Tokens earned', thresholds: '5K / 25K / 100K / 500K / 2M' },
  { cat: '📋 Quests', tracks: 'Quests completed', thresholds: '5 / 25 / 100 / 500 / 2K' },
  { cat: '🐾 Pets', tracks: 'Pets unlocked', thresholds: '1 / 3 / 6 / 10 / 20' },
  { cat: '🔩 Auger', tracks: 'Drills used', thresholds: '10 / 50 / 200 / 1K / 5K' },
  { cat: '🤖 Automata', tracks: 'Robot-hours', thresholds: '1 / 5 / 20 / 100 / 500' },
  { cat: '⚔ Legions', tracks: 'Civitas contributed', thresholds: '500 / 2.5K / 10K / 50K / 250K' },
  { cat: '💣 Pyrobolus', tracks: 'Bombs used', thresholds: '5 / 25 / 100 / 500 / 2K' },
  { cat: '⭐ Battle Pass', tracks: 'Battle Pass tier', thresholds: '10 / 20 / 30 / 40 / 50' },
  { cat: '👥 Social', tracks: 'Leaderboard appearances', thresholds: '1 / 5 / 15 / 50 / 100' },
  { cat: '👑 Endgame', tracks: 'Prestiges (endgame)', thresholds: '10 / 25 / 40 / 50 / 60' },
];

const TIER_REWARDS: { tier: string; rank: string; money: string; tokens: string; passive: string }[] = [
  { tier: '1', rank: 'Apprentice', money: '$10,000', tokens: '500', passive: '+0.5%' },
  { tier: '2', rank: 'Journeyman', money: '$50,000', tokens: '2,000', passive: '+1.0%' },
  { tier: '3', rank: 'Expert', money: '$200,000', tokens: '8,000', passive: '+2.0%' },
  { tier: '4', rank: 'Master', money: '$500,000', tokens: '25,000', passive: '+3.0%' },
  { tier: '5', rank: 'Grandmaster', money: '$1,000,000', tokens: '100,000', passive: '+5.0%' },
];

const MASTERY_CMDS: { cmd: string; desc: string }[] = [
  { cmd: '/mastery', desc: 'Open the Mastery Board GUI — the central hub showing every category and your progress.' },
  { cmd: '/mastery menu', desc: 'Alias for /mastery — opens the GUI (also /mastery gui, /mastery board).' },
  { cmd: '/mastery progress [category] [page]', desc: 'View enchant-category mastery progress in chat — how many enchants you have maxed in each category.' },
  { cmd: '/mastery rewards [page]', desc: 'List the category-mastery rewards (pets, skins, mine unlocks) you can earn.' },
  { cmd: '/mastery completed', desc: 'Show which enchant categories you have fully maxed (the Category Mastery track).' },
];

export default function MasteryPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Mastery is the long-game progression layer that sits on top of everything else you do in
        Imperium. Every block you break, every Denarius you earn, every enchant you upgrade, every
        prestige you reach feeds into one of fifteen <strong>mastery categories</strong>. Each
        category has five tiers — Apprentice, Journeyman, Expert, Master, and Grandmaster — and
        every tier you cross pays out Denarius, Auctoritas, and a permanent passive bonus. Hit
        Tier 5 in a category and the whole server hears about it: you have made Grandmaster.
      </p>

      <section>
        <h2>What Mastery Tracks</h2>
        <p>
          Mastery is not a single bar. It is fifteen independent ladders, one per category. Your
          mining mastery only goes up when you mine; your economy mastery only when you earn. This
          means mastery naturally rewards specialists and completionists alike — a pure miner will
          hit Grandmaster Mining fast, while a well-rounded citizen climbs many ladders at once.
        </p>
        <WikiTable head={['Category', 'What it tracks', 'Tier thresholds (T1–T5)']}>
          {MASTERY_CATEGORIES.map((c) => (
            <tr key={c.cat}>
              <td><strong>{c.cat}</strong></td>
              <td>{c.tracks}</td>
              <td><code>{c.thresholds}</code></td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="sparkles">
          <p>
            Note the Endgame category: it tracks prestiges just like the Prestige category, but with
            higher thresholds (up to 60). It exists to give the longest-tenured citizens a ladder
            that keeps scaling well past Prestige 50.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>The Five Tiers &amp; Their Rewards</h2>
        <p>
          Every category uses the same five-tier ladder with the same reward curve. Cross a
          threshold and the reward pays out <strong>automatically</strong> — there is nothing to
          claim. You will see a gold <em>MASTERY TIER!</em> title flash on screen, hear a level-up
          chime (or, for Grandmaster, the rare challenge-complete fanfare), and the money and
          tokens land in your balance.
        </p>
        <WikiTable head={['Tier', 'Rank Name', 'Denarius', 'Auctoritas', 'Permanent Passive']}>
          {TIER_REWARDS.map((t) => (
            <tr key={t.tier}>
              <td><strong>Tier {t.tier}</strong></td>
              <td>{t.rank}</td>
              <td><code>{t.money}</code></td>
              <td><code>{t.tokens}</code></td>
              <td>{t.passive}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          The <strong>passive bonus</strong> is the real prize. It stacks permanently on top of
          your other multipliers (prestige multipliers, boosters, legion upgrades, pets) for the
          relevant category. A Grandmaster in every category would bank a hefty permanent edge on
          mining output, token gains, and more — and it never expires.
        </p>
      </section>

      <section>
        <h2>The Grandmaster Broadcast</h2>
        <p>
          Hitting Tier 5 in any category is a server-wide event. When you cross the Grandmaster
          threshold, Imperium broadcasts to every online player:
          <em> &quot;GRANDMASTER! &lt;player&gt; has achieved Grandmaster in &lt;category&gt;!&quot;</em>
          {' '}The tier-5 reward also fires a console command (a celebratory broadcast line) so the
          moment is logged for anyone who misses the live announcement.
        </p>
        <WikiNote icon="star">
          <p>
            Grandmaster is per-category, not global. There is no &quot;Grandmaster of
            Everything&quot; title — but completing all fifteen categories is a self-set endgame
            goal that only a handful of citizens will ever reach.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>The Mastery Board GUI</h2>
        <p>
          Run <code>/mastery</code> to open the Mastery Board, a 54-slot GUI that lays out all
          fifteen categories at a glance. Each category icon shows your current tier, your raw
          progress number, the next tier&apos;s threshold, and a progress bar with a percentage.
          Categories you have Grandmastered show a gold <em>✔ GRANDMASTER</em> tag. Click any
          category to drill into a detail view listing all five tiers, their thresholds, and
          whether you have unlocked each one.
        </p>
        <p>
          The top of the board also shows a summary: <strong>categories completed</strong> out of
          15 — your overall mastery scorecard. This is the number long-time players chase.
        </p>
        <WikiTable head={['Command', 'What it does']}>
          {MASTERY_CMDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Category Mastery — A Second Track</h2>
        <p>
          Alongside the stat-based mastery ladder, there is a separate <strong>Category
          Mastery</strong> track tied to your pickaxe enchants. Each of the 22 enchant categories
          (Luck, Denarius, Auctoritas, Civitas, Explosions, Lightning, and so on) has a set of
          enchants. <strong>Max every enchant in a category</strong> and you complete that
          category, unlocking a unique themed reward — typically an exclusive pet, a pickaxe skin,
          or a special mine unlock.
        </p>
        <p>
          Track your enchant-category progress with <code>/mastery progress</code>, which prints a
          chat bar for each category showing how many of its enchants you have maxed. Completed
          categories show a green <em>✔ COMPLETED</em> tag. Run <code>/mastery completed</code> to
          see only the ones you have finished, and <code>/mastery rewards</code> to browse the
          full list of category-completion rewards.
        </p>
        <WikiNote icon="gift">
          <p>
            Category-mastery rewards are powerful and exclusive: the Lucky Rabbit Pet (+2% money
            per block), the Fortune Mine (2x block values), the Ultimate Skin (all pickaxe
            effects), the Endgame Spirit Pet (+5% all), and more. They are the payoff for going
            deep on enchants rather than wide.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>How Progress Is Saved</h2>
        <p>
          Mastery stats persist in a database table (<code>player_mastery</code>) keyed by your
          UUID and category. A background task flushes every online player&apos;s state every
          minute, and your state is saved again when you log out. This means mastery progress
          survives restarts, world changes, and even long absences — your numbers are never wiped.
        </p>
        <p>
          Because the save uses an <code>UPSERT</code> (insert-on-conflict-update), your progress
          is atomic per category: you never lose partial progress to a crash, and the
          achieved-tier counter only ever moves up.
        </p>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Open /mastery regularly.</strong> The GUI is the fastest way to see which category is closest to its next tier, so you can focus your play.</li>
          <li><strong>Mining is the easiest first Grandmaster.</strong> At 5M blocks for Tier 5, a dedicated miner hits it well before the economy or prestige ladders.</li>
          <li><strong>Prestige counts twice.</strong> Every prestige advances both the Prestige category and the Endgame category, so prestiging is doubly good for mastery.</li>
          <li><strong>Stack the passive bonuses.</strong> The permanent multipliers from mastery stack with prestige multipliers, boosters, pets, and legion upgrades — chase them early for a compounding edge.</li>
          <li><strong>Use boosters during a push.</strong> A money or token booster accelerates the Economy and Auctoritas categories directly, since those track raw currency earned.</li>
          <li><strong>Category Mastery rewards are worth maxing for.</strong> The Ultimate Skin and Endgame Spirit Pet are among the strongest items in the game and only come from completing enchant categories.</li>
          <li><strong>Watch the leaderboard appearances.</strong> The Social category ticks up whenever you appear on a leaderboard, so ranking high in mining, voting, or PvP passively feeds your Social mastery.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
