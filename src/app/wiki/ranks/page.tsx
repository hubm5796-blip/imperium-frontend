import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['ranks'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const TIERS: { ranks: string; tier: string; theme: string }[] = [
  { ranks: '1–10', tier: 'Plebeian', theme: 'The common citizen (Proletarius, Servus, Plebeius, Miles...)' },
  { ranks: '11–25', tier: 'Military Career', theme: "The soldier's path (Gregarius, Centurio, Tribunus, Legatus...)" },
  { ranks: '26–40', tier: 'Early Magistrates', theme: 'The Quaestor path (Quaestor, Aedilis, Praetor...)' },
  { ranks: '41–60', tier: 'Consular Path', theme: 'The Senator (Senator, Censor, Consul, Proconsul...)' },
  { ranks: '51–60', tier: 'Triumviral Path', theme: 'The Powers (Triumvir, Pontifex, Augur, Rex Sacrorum)' },
  { ranks: '61–80', tier: 'Imperial Court', theme: "The Emperor's court (Comes, Magister, Praefectus, Dux, Caesar)" },
  { ranks: '81–95', tier: 'Imperial Ascension', theme: 'The Augustus (Augustus, Pater Patriae, Princeps, Dominus, Divus)' },
  { ranks: '96–100', tier: 'Mythic Ascension', theme: 'The Apotheosis (Divi Filius, Semideus, Divus Maximus)' },
];

const MILESTONES: { rank: string; unlock: string }[] = [
  { rank: 'Rank 10', unlock: 'Coal Ore becomes prominent.' },
  { rank: 'Rank 25', unlock: 'Iron Ore becomes prominent.' },
  { rank: 'Rank 40', unlock: 'Gold Ore unlocks.' },
  { rank: 'Rank 50', unlock: 'Diamond Ore unlocks.' },
  { rank: 'Rank 60', unlock: 'Ancient Debris unlocks.' },
  { rank: 'Rank 75', unlock: 'End materials unlock.' },
  { rank: 'Rank 100', unlock: 'The final rank. You receive 3 Nether Stars and can now prestige.' },
];

const PRESTIGE_BONUSES: { bonus: string; per: string; max: string }[] = [
  { bonus: 'Sell multiplier', per: '+5% per prestige', max: 'Huge income boost' },
  { bonus: 'Token multiplier', per: '+3% per prestige', max: 'More Auctoritas' },
  { bonus: 'Mining multiplier', per: '+2% per prestige', max: 'Faster mining' },
  { bonus: 'XP multiplier', per: '+1% per prestige', max: 'Faster pickaxe leveling' },
  { bonus: 'Enchant slot', per: '+1 slot per prestige', max: 'Up to +25 extra slots' },
  { bonus: 'Auto-sell multiplier', per: '+10% per prestige', max: 'Bigger auto-sell payouts' },
];

const PRESTIGE_TITLES: { p: string; title: string }[] = [
  { p: '1', title: 'Primus Inter Pares ("First Among Equals")' },
  { p: '2', title: 'Restitutor ("Restorer")' },
  { p: '3', title: 'Restitutor Orbis ("Restorer of the World")' },
  { p: '5', title: 'Conditor ("Founder")' },
  { p: '10', title: 'Aeternus Augustus ("Eternal Emperor")' },
  { p: '15', title: 'Triumphalis Maximus' },
  { p: '20', title: 'Excelsus' },
  { p: '25', title: 'Summus Deus — The Eternal (maximum prestige)' },
];

const PRESTIGE_REWARDS: { p: string; reward: string }[] = [
  { p: '1', reward: '+100 Civitas' },
  { p: '5', reward: '+1,000 Civitas + a random pet' },
  { p: '10', reward: '+5,000 Civitas + 1 Aureus' },
  { p: '15', reward: '+10,000 Civitas + 2 Aureus' },
  { p: '20', reward: '+25,000 Civitas + 3 Aureus' },
  { p: '25', reward: '+100,000 Civitas + 10 Aureus + server-wide announcement' },
];

const TIMELINE: { goal: string; time: string }[] = [
  { goal: 'Rank 1 → 10', time: 'Day 1' },
  { goal: 'Rank 1 → 30', time: 'About a week' },
  { goal: 'Rank 1 → 60', time: 'About a month' },
  { goal: 'Rank 1 → 100', time: 'Around a year' },
  { goal: 'Prestige 25 (max)', time: 'Multiple years' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/rank', desc: 'See your current rank, next rank, and rank-up cost.' },
  { cmd: '/rankup', desc: 'Rank up if you can afford it.' },
  { cmd: '/prestige', desc: 'See prestige requirements, or prestige if ready.' },
  { cmd: '/rankskip', desc: 'Skip a rank using Aureus (premium currency).' },
  { cmd: '/next', desc: 'Tells you whether to mine, rank up, or prestige.' },
];

export default function RanksPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Ranks are the main way you progress in Imperium. You start at <strong>Rank 1</strong> and
        climb to <strong>Rank 100</strong>. Each rank gives you better mines, a bigger sell
        multiplier, and a new Roman title. When you hit Rank 100, you can{' '}
        <strong>prestige</strong> for permanent bonuses and start over even stronger.
      </p>

      <section>
        <h2>How to Rank Up</h2>
        <ol>
          <li><strong>Mine blocks and sell them</strong> to earn Denarius. (<code>/mines</code> then <code>/sellall</code>)</li>
          <li>Type <code>/rank</code> to see your current rank, the next rank, and how much it costs.</li>
          <li>When you can afford it, type <code>/rankup</code>.</li>
          <li>Your rank goes up by one. Repeat.</li>
        </ol>

        <WikiNote icon="help">
          <p>
            <strong>Example:</strong> You are Rank 1 (Proletarius). <code>/rank</code> shows the
            next rank is <strong>Rank 2</strong>, cost <strong>650 Denarius</strong>. Mine and sell
            until you have 650, type <code>/rankup</code>, and you are now Rank 2 (Captivus).
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>What Each Rank Gives You</h2>
        <p>Every rank you gain makes you stronger in several ways:</p>
        <WikiTable head={['Perk', 'How it grows']}>
          <tr><td><strong>Better mines unlocked</strong></td><td>Mine N unlocks at Rank N. Higher mines have richer ores.</td></tr>
          <tr><td><strong>Higher sell multiplier</strong></td><td>Each rank adds about +1.5% to all mined-block income. Rank 100 = 2.49x sell multiplier.</td></tr>
          <tr><td><strong>Stronger enchants available</strong></td><td>Some enchants only unlock at higher ranks.</td></tr>
          <tr><td><strong>New Roman title</strong></td><td>Every rank has a unique title shown next to your name.</td></tr>
        </WikiTable>
      </section>

      <section>
        <h2>The 100 Ranks and Their Titles</h2>
        <p>
          Ranks follow the <strong>Roman cursus honorum</strong> — the historical ladder of Roman
          political offices. Your title changes as you climb.
        </p>
        <WikiTable head={['Ranks', 'Tier', 'Theme']}>
          {TIERS.map((t) => (
            <tr key={t.tier}>
              <td><strong>{t.ranks}</strong></td>
              <td>{t.tier}</td>
              <td>{t.theme}</td>
            </tr>
          ))}
        </WikiTable>
        <p>You do not need to memorize these — they appear automatically as you rank up.</p>

        <h3>Rank milestones (server-wide broadcasts)</h3>
        <p>When you first reach certain ranks, the whole server sees a broadcast:</p>
        <WikiTable head={['Rank', 'What unlocks']}>
          {MILESTONES.map((m) => (
            <tr key={m.rank}>
              <td><strong>{m.rank}</strong></td>
              <td>{m.unlock}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Prestige: Reset for Permanent Power</h2>
        <p>
          When you reach <strong>Rank 100</strong>, you can <strong>prestige</strong>. This resets
          you back to Rank 1, but gives you <strong>permanent bonuses</strong> that make every
          future run stronger and faster.
        </p>

        <h3>How to prestige</h3>
        <ol>
          <li>Reach Rank 100.</li>
          <li>Meet the prestige requirements (Denarius, Auctoritas, Aureus, and playtime — check with <code>/prestige</code>).</li>
          <li>Type <code>/prestige</code>.</li>
          <li>You reset to Rank 1, but you are now permanently stronger.</li>
        </ol>

        <h3>What prestige gives you</h3>
        <WikiTable head={['Bonus', 'Per prestige', 'Max (at Prestige 25)']}>
          {PRESTIGE_BONUSES.map((b) => (
            <tr key={b.bonus}>
              <td><strong>{b.bonus}</strong></td>
              <td>{b.per}</td>
              <td>{b.max}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          There are <strong>25 prestige levels</strong>. Each one has its own title.
        </p>

        <h3>Prestige titles</h3>
        <WikiTable head={['Prestige', 'Title']}>
          {PRESTIGE_TITLES.map((t) => (
            <tr key={t.p}>
              <td><strong>{t.p}</strong></td>
              <td>{t.title}</td>
            </tr>
          ))}
        </WikiTable>

        <h3>Prestige rewards</h3>
        <p>Reaching major prestige levels grants bonus rewards:</p>
        <WikiTable head={['Prestige', 'Reward']}>
          {PRESTIGE_REWARDS.map((r) => (
            <tr key={r.p}>
              <td><strong>{r.p}</strong></td>
              <td>{r.reward}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>/rankskip — Skip Ranks Instantly (Aureus)</h2>
        <p>
          If you do not want to grind every single rank, you can <strong>skip ahead</strong> using{' '}
          <strong>Aureus</strong> (the premium currency).
        </p>
        <ul>
          <li>Type <code>/rankskip</code> to instantly rank up using Aureus instead of Denarius.</li>
          <li>There is a <strong>30-second cooldown</strong> between skips.</li>
          <li>The cost scales with your current rank.</li>
        </ul>
        <p>
          This is a paid shortcut. You earn Aureus from voting, crates, and the store. Most players
          save it for big jumps.
        </p>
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

      <section>
        <h2>The Long Game</h2>
        <p>Imperium is designed to take a long time to fully complete. Roughly:</p>
        <WikiTable head={['Goal', 'Realistic time for an active player']}>
          {TIMELINE.map((t) => (
            <tr key={t.goal}>
              <td><strong>{t.goal}</strong></td>
              <td>{t.time}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Do not rush. The journey is the point. Mine, sell, rank up, prestige, repeat — and enjoy
          the climb from prisoner to god-emperor.
        </p>
      </section>
    </WikiArticle>
  );
}
