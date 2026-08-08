import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['prestige'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const REQUIREMENTS: { req: string; detail: string }[] = [
  { req: 'Rank 100', detail: 'You must be at the top rank before the prestige option unlocks.' },
  { req: 'Denarius cost', detail: 'A lump-sum Denarius payment that scales with your next prestige level.' },
  { req: 'Auctoritas cost', detail: 'A token payment — usually meaningful but achievable for an active Rank 100.' },
  { req: 'Aureus cost', detail: 'A small premium-currency cost. Save Aureus from voting and crates for this.' },
  { req: 'Playtime', detail: 'A minimum total playtime threshold so prestiging reflects real commitment.' },
];

const BONUSES: { bonus: string; per: string; at25: string }[] = [
  { bonus: 'Sell multiplier', per: '+5% per prestige', at25: '+125% sell value' },
  { bonus: 'Token multiplier', per: '+3% per prestige', at25: '+75% Auctoritas' },
  { bonus: 'Mining multiplier', per: '+2% per prestige', at25: '+50% mining speed' },
  { bonus: 'XP multiplier', per: '+1% per prestige', at25: '+25% all XP' },
  { bonus: 'Enchant slot', per: '+1 slot per prestige', at25: '+25 enchant slots' },
  { bonus: 'Auto-sell multiplier', per: '+10% per prestige', at25: '+250% auto-sell value' },
];

const TITLES: { p: string; title: string }[] = [
  { p: '1', title: 'Primus Inter Pares ("First Among Equals")' },
  { p: '2', title: 'Restitutor ("Restorer")' },
  { p: '3', title: 'Restitutor Orbis ("Restorer of the World")' },
  { p: '5', title: 'Conditor ("Founder")' },
  { p: '10', title: 'Aeternus Augustus ("Eternal Emperor")' },
  { p: '15', title: 'Triumphalis Maximus' },
  { p: '20', title: 'Excelsus' },
  { p: '25', title: 'Summus Deus — The Eternal (maximum prestige)' },
];

const REWARDS: { p: string; reward: string }[] = [
  { p: '1', reward: '+100 Civitas' },
  { p: '5', reward: '+1,000 Civitas + a random pet' },
  { p: '10', reward: '+5,000 Civitas + 1 Aureus' },
  { p: '15', reward: '+10,000 Civitas + 2 Aureus' },
  { p: '20', reward: '+25,000 Civitas + 3 Aureus' },
  { p: '25', reward: '+100,000 Civitas + 10 Aureus + server-wide announcement' },
];

const COMPARE: { path: string; cost: string; result: string }[] = [
  { path: '/rankup (Denarius)', cost: 'Mined Denarius only', result: 'Climb one rank at a time. Free, just slow.' },
  { path: '/rankskip (Aureus)', cost: 'Premium currency', result: 'Instantly jump a single rank. Fast but uses Aureus.' },
  { path: '/prestige', cost: 'Denarius + tokens + Aureus + playtime', result: 'Resets rank to 1 but grants permanent multipliers. The real long game.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/prestige', desc: 'See prestige requirements, or prestige if you meet them all.' },
  { cmd: '/rank', desc: 'See your current rank and progress toward Rank 100.' },
  { cmd: '/rankup', desc: 'Rank up using Denarius.' },
  { cmd: '/rankskip', desc: 'Skip a single rank using Aureus (premium currency).' },
  { cmd: '/next', desc: 'Tells you whether to mine, rank up, or prestige next.' },
];

export default function PrestigePage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Prestige</strong> is Imperium&apos;s endgame progression loop. When you reach Rank
        100, you can choose to reset back to Rank 1 in exchange for <strong>permanent
        bonuses</strong> that make every future run faster, richer, and stronger. There are{' '}
        <strong>25 prestige levels</strong>, each stacking on the last, leading all the way up to the
        final title of <strong>Summus Deus</strong>.
      </p>

      <section>
        <h2>The Prestige Loop</h2>
        <ol>
          <li>Mine and sell to climb from Rank 1 to <strong>Rank 100</strong>.</li>
          <li>Meet the prestige requirements (Denarius, tokens, Aureus, playtime).</li>
          <li>Type <code>/prestige</code> to reset to Rank 1.</li>
          <li>Your prestige level goes up by one and permanent bonuses kick in.</li>
          <li>Climb again — faster this time, thanks to the bonuses.</li>
          <li>Repeat up to Prestige 25.</li>
        </ol>
        <p>
          Your <strong>pickaxe, enchants, cosmetics, and currencies are all kept</strong>. Only your{' '}
          <strong>rank</strong> resets. The grind back to Rank 100 gets shorter every prestige
          because your multipliers snowball.
        </p>
      </section>

      <section>
        <h2>Requirements to Prestige</h2>
        <p>
          Type <code>/prestige</code> any time to see exactly what you still need. The requirements
          scale up with each prestige level:
        </p>
        <WikiTable head={['Requirement', 'Detail']}>
          {REQUIREMENTS.map((r) => (
            <tr key={r.req}>
              <td><strong>{r.req}</strong></td>
              <td>{r.detail}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="help">
          <p>
            The Aureus cost is the main bottleneck for most players. Vote daily, win Vote Top, and
            open crates to stockpile Aureus between prestiges.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>What Prestige Gives You</h2>
        <p>
          Every prestige level grants the following permanent bonuses, all of which stack on top of
          your rank and enchant multipliers:
        </p>
        <WikiTable head={['Bonus', 'Per prestige', 'At Prestige 25 (max)']}>
          {BONUSES.map((b) => (
            <tr key={b.bonus}>
              <td><strong>{b.bonus}</strong></td>
              <td>{b.per}</td>
              <td>{b.at25}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          The <strong>enchant slot</strong> bonus is the single most impactful: each prestige lets
          you equip one more enchant on your pickaxe, and enchants multiply each other. A Prestige 25
          pickaxe with 35 enchant slots earns exponentially more than a Prestige 0 pickaxe with 10.
        </p>
      </section>

      <section>
        <h2>Prestige Titles</h2>
        <p>
          Each prestige level grants a unique Roman title shown next to your name in chat. Here are
          the milestone titles:
        </p>
        <WikiTable head={['Prestige', 'Title']}>
          {TITLES.map((t) => (
            <tr key={t.p}>
              <td><strong>{t.p}</strong></td>
              <td>{t.title}</td>
            </tr>
          ))}
        </WikiTable>
        <p>The titles between milestones exist too — open <code>/prestige</code> to see the full ladder in-game.</p>
      </section>

      <section>
        <h2>Prestige Rewards</h2>
        <p>Reaching major prestige levels grants bonus one-time rewards:</p>
        <WikiTable head={['Prestige', 'Reward']}>
          {REWARDS.map((r) => (
            <tr key={r.p}>
              <td><strong>{r.p}</strong></td>
              <td>{r.reward}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          The Prestige 25 payout includes a <strong>server-wide announcement</strong> — the whole
          community sees that you have completed the cursus honorum.
        </p>
      </section>

      <section>
        <h2>What You Keep and What Resets</h2>
        <WikiTable head={['Thing', 'On prestige']}>
          <tr><td><strong>Rank</strong></td><td>Resets to Rank 1.</td></tr>
          <tr><td><strong>Pickaxe, level, enchants</strong></td><td>Kept entirely.</td></tr>
          <tr><td><strong>Denarius, tokens, Civitas, Aureus</strong></td><td>Kept (though the prestige cost is consumed).</td></tr>
          <tr><td><strong>Cosmetics, pets, tags, capes</strong></td><td>Kept.</td></tr>
          <tr><td><strong>Legion and legion upgrades</strong></td><td>Kept.</td></tr>
          <tr><td><strong>Vault and cell contents</strong></td><td>Kept.</td></tr>
          <tr><td><strong>Mining streak</strong></td><td>Resets (it is short-term anyway).</td></tr>
          <tr><td><strong>Unlocked mines</strong></td><td>Re-gated by rank — you re-unlock them as you climb again.</td></tr>
        </WikiTable>
      </section>

      <section>
        <h2>Prestige vs /rankskip vs /rankup</h2>
        <p>Three different ways to move on the rank ladder. Know the difference:</p>
        <WikiTable head={['Path', 'Cost', 'Result']}>
          {COMPARE.map((c) => (
            <tr key={c.path}>
              <td><code>{c.path}</code></td>
              <td>{c.cost}</td>
              <td>{c.result}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          <strong>/rankskip</strong> is a single-rank shortcut using Aureus — useful for skipping a
          tedious rank, not for replacing prestige. Prestige is the only path that grants the
          permanent multipliers that define endgame power.
        </p>
      </section>

      <section>
        <h2>When to Prestige</h2>
        <ul>
          <li><strong>Prestige as soon as you meet the requirements.</strong> The bonuses apply to your very next block — there is no benefit to waiting at Rank 100.</li>
          <li><strong>Sell your Sarcina first</strong> so you re-enter Rank 1 with Denarius in hand.</li>
          <li><strong>Bank any loose banknotes</strong> so they do not expire during a long session.</li>
          <li><strong>Stockpile Aureus between runs.</strong> Voting every day is how most free-to-play players fund their prestiges.</li>
        </ul>
        <WikiNote icon="star">
          <p>
            <strong>Don&apos;t fear the reset.</strong> Because your pickaxe, enchants, and multipliers
            carry over, Rank 1 after a prestige feels dramatically faster than your first time
            through. The snowball is the whole point.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>The Long Game</h2>
        <p>Imperium is designed to take real time to fully complete:</p>
        <WikiTable head={['Goal', 'Realistic time for an active player']}>
          <tr><td><strong>Rank 1 → 100 (first time)</strong></td><td>Around a year</td></tr>
          <tr><td><strong>Prestige 1</strong></td><td>~1 year (first prestige)</td></tr>
          <tr><td><strong>Prestige 5</strong></td><td>A couple of years; the snowball is noticeable</td></tr>
          <tr><td><strong>Prestige 25 (max)</strong></td><td>Multiple years of consistent play</td></tr>
        </WikiTable>
        <p>
          Do not rush. Mine, sell, rank up, prestige, repeat — and enjoy the climb from prisoner to
          god-emperor.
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
    </WikiArticle>
  );
}
