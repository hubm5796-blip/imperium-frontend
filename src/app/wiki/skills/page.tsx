import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['skills'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const BRANCHES: { name: string; theme: string; focus: string }[] = [
  { name: 'Virtus (Military)', theme: 'Combat prowess, battlefield discipline, and martial might.', focus: 'PvP damage, damage reduction, knockback resistance, lifesteal' },
  { name: 'Mercatura (Commerce)', theme: 'Trade acumen, market mastery, and financial dominance.', focus: 'Sell price, tax reduction, marketplace fees, token gain' },
  { name: 'Divinitas (Divine)', theme: 'Divine favor, blessings of the gods, and providence.', focus: 'XP gain, enchant proc, rare drops, crystal drops, luck' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/skills', desc: 'Open the perk tree GUI (the Arbor Peritiarum).' },
  { cmd: '/skills info', desc: 'Show your available, earned, and spent points plus every perk you have unlocked.' },
  { cmd: '/skills help', desc: 'Show the skill command reference.' },
  { cmd: '/skills menu', desc: 'Alias for opening the GUI (also /skills open, /skills gui).' },
];

const VIRTUS: { node: string; effect: string; cost: string }[] = [
  { node: 'Might of Mars', effect: '+5% damage in PvP', cost: '1' },
  { node: 'Valor of the Legion', effect: '+10% damage in PvP', cost: '2' },
  { node: 'Disciplina Belli', effect: '+12% damage, -10% damage taken', cost: '3' },
  { node: 'Fortitudo', effect: '+15% damage, -10% taken, +5% max health', cost: '4' },
  { node: 'Triumphus', effect: '+20% damage, +5% movement speed in combat', cost: '5' },
  { node: 'Praetorian Guard', effect: '+45% damage, -20% taken, immune to projectile knockback', cost: '10' },
  { node: 'Imperator', effect: '+60% damage, immune to knockback', cost: '12' },
  { node: 'Mars Avatar', effect: '+85% damage, -30% taken, +15% lifesteal', cost: '14' },
  { node: 'Mars Chosen (capstone)', effect: '+100% damage, -40% taken, immune to fall damage', cost: '15' },
];

const MERCATURA: { node: string; effect: string; cost: string }[] = [
  { node: 'Magister Mercatorum', effect: '+5% sell price at shops', cost: '1' },
  { node: 'Forum Romanum', effect: '+10% sell price at shops', cost: '2' },
  { node: 'Lex Commercii', effect: '+20% sell price at shops', cost: '4' },
  { node: 'Vectigal Remissum', effect: '+25% sell price, -20% tax', cost: '6' },
  { node: 'Imperial Monopoly', effect: '+40% sell price, -30% tax', cost: '9' },
  { node: 'Princeps Mercatorum', effect: '+55% sell price, -40% marketplace fees', cost: '12' },
  { node: 'Mercatura Supreme', effect: '+80% sell price, -60% fees, +25% token gain', cost: '14' },
  { node: 'Aureus Imperator (capstone)', effect: '+100% sell price, -75% fees, +30% tokens, no sales tax', cost: '15' },
];

const DIVINITAS: { node: string; effect: string; cost: string }[] = [
  { node: 'Fides', effect: '+5% XP gain from all sources', cost: '1' },
  { node: 'Devotio', effect: '+10% XP, +5% enchant proc chance', cost: '2' },
  { node: 'Pietas', effect: '+20% XP, +5% crystal drop chance', cost: '4' },
  { node: 'Fortuna Felix', effect: '+30% XP, +10% luck, +5% rare-drop chance', cost: '6' },
  { node: 'Pontifex Maximus', effect: '+50% XP, +15% rare-drop, +15% luck', cost: '10' },
  { node: 'Numen Divinum', effect: '+60% XP, +20% rare-drop, +15% enchant proc', cost: '12' },
  { node: 'Divinitas Eternal', effect: '+85% XP, +25% rare-drop, +20% crystal drop, keep XP on death', cost: '14' },
  { node: 'Numen Supremum (capstone)', effect: '+100% XP, +30% to all proc chances, immune to wither', cost: '15' },
];

export default function SkillsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        The <strong>Arbor Peritiarum</strong> — the Skill Tree — is Imperium&apos;s permanent perk
        system. Every rank you climb and every prestige you reset earns skill points you spend on
        three Roman branches of power: <strong>Virtus</strong> (the soldier),{' '}
        <strong>Mercatura</strong> (the merchant), and <strong>Divinitas</strong> (the divine).
        Points spent are forever — choose your path and become the citizen Rome needs.
      </p>

      <section>
        <h2>The Three Branches</h2>
        <p>
          Each branch is a single linear chain of 15 perks, from a tier-1 root to a tier-15
          capstone. A perk unlocks only when you can pay its cost <strong>and</strong> every perk
          above it in the chain is already unlocked. Effects escalate strictly as you climb.
        </p>
        <WikiTable head={['Branch', 'Theme', 'What it boosts']}>
          {BRANCHES.map((b) => (
            <tr key={b.name}>
              <td><strong>{b.name}</strong></td>
              <td>{b.theme}</td>
              <td>{b.focus}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Earning Skill Points</h2>
        <p>
          Points are not a grindable currency — they are earned from your overall progression, so
          you never have to worry about losing them in a rebalance.
        </p>
        <ul>
          <li><strong>+1 point per rank.</strong> Climbing from Rank I to Rank X is +10 points.</li>
          <li><strong>+5 points per prestige.</strong> Reaching Prestige 5 grants +25 more.</li>
        </ul>
        <p>
          Your available points are computed as <code>earned − spent</code>, where spent is the sum
          of the costs of every perk you have unlocked. Because earned points come straight from
          your rank and prestige, the system stays accurate even if those numbers change.
        </p>
        <WikiNote icon="sparkles">
          <p>
            A player who reaches <strong>Rank 100, Prestige 25</strong> has earned{' '}
            <strong>225 skill points</strong> — enough to fully capstone one branch and most of a
            second. You will not unlock every perk; the tree is built to force meaningful choices.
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
        <h2>How to Unlock a Perk</h2>
        <ol>
          <li>Type <code>/skills</code> to open the Arbor Peritiarum GUI.</li>
          <li>Click a branch (Virtus, Mercatura, or Divinitas) to view its chain.</li>
          <li>Hover a perk to see its cost, effect, and requirements.</li>
          <li>Click the lowest unlocked perk you can afford to spend the points and unlock it.</li>
          <li>Use <code>/skills info</code> any time to see your point balance and every perk you own.</li>
        </ol>
      </section>

      <section>
        <h2>Virtus — Military (Combat)</h2>
        <p>
          Virtus is the path of the legionary. Every perk increases your PvP damage, reduces the
          damage you take, or both. Higher tiers add max health, knockback resistance, lifesteal,
          and even an aura that buffs nearby allies. The capstone, <strong>Mars Chosen</strong>,
          doubles your PvP damage and makes you immune to fall damage.
        </p>
        <WikiTable head={['Perk', 'Effect', 'Cost']}>
          {VIRTUS.map((n) => (
            <tr key={n.node}>
              <td><strong>{n.node}</strong></td>
              <td>{n.effect}</td>
              <td><code>{n.cost}</code></td>
            </tr>
          ))}
        </WikiTable>
        <p className="wk-muted" style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>
          Sample of the 15-node Virtus chain. Costs escalate 1 → 15 along the chain.
        </p>
      </section>

      <section>
        <h2>Mercatura — Commerce (Economy)</h2>
        <p>
          Mercatura is the path of the merchant. Perks increase your sell price at shops, cut
          marketplace fees, reduce the wealth tax, and boost your token gain. The capstone,{' '}
          <strong>Aureus Imperator</strong>, doubles your sell price, removes sales tax entirely,
          and slashes marketplace fees by 75%.
        </p>
        <WikiTable head={['Perk', 'Effect', 'Cost']}>
          {MERCATURA.map((n) => (
            <tr key={n.node}>
              <td><strong>{n.node}</strong></td>
              <td>{n.effect}</td>
              <td><code>{n.cost}</code></td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Divinitas — Divine (Favor)</h2>
        <p>
          Divinitas is the path of the blessed. Perks increase your XP gain, enchant proc chance,
          rare-drop chance, crystal drop chance, and luck. Mid-tier perks grant stacking bonuses
          to every proc-based effect on your pickaxe. The capstone, <strong>Numen Supremum</strong>,
          doubles your XP gain, adds +30% to all proc chances, and grants immunity to wither.
        </p>
        <WikiTable head={['Perk', 'Effect', 'Cost']}>
          {DIVINITAS.map((n) => (
            <tr key={n.node}>
              <td><strong>{n.node}</strong></td>
              <td>{n.effect}</td>
              <td><code>{n.cost}</code></td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Choosing Your Path</h2>
        <p>
          With 225 points at the absolute ceiling and 45 total perks costing well over 200 points
          each to fully capstone, you will specialize. The three archetypes map cleanly to
          playstyles:
        </p>
        <ul>
          <li>
            <strong>The PvPer</strong> goes deep into Virtus for raw combat dominance. Pair with a
            PvP-money pet like Caligula&apos;s Stallion or Cerberus Pup for the richest PVP Mine runs.
          </li>
          <li>
            <strong>The Industrialist</strong> maxes Mercatura for the best sell prices and lowest
            fees. Every block mined and every auction listing earns more.
          </li>
          <li>
            <strong>The Enchanter</strong> climbs Divinitas for the highest enchant proc rates and
            rarest drops, supercharging a pickaxe loaded with proc enchants.
          </li>
        </ul>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Perks are permanent.</strong> Points spent are never refunded. Plan your chain before clicking.</li>
          <li><strong>Check /skills info often.</strong> It shows your exact point balance and every unlocked perk.</li>
          <li><strong>Prestige accelerates the tree.</strong> Each prestige is +5 points, so a prestige run is also a skill-point run.</li>
          <li><strong>Effects stack with pets and gemmae.</strong> A Divinitas enchant-proc perk plus a Sibyl&apos;s Owl pet plus a Gemma of Minerva is a triple-stacked proc engine.</li>
          <li><strong>One active chain per branch.</strong> You must unlock each perk in order — you cannot skip ahead to a capstone.</li>
        </ol>
        <WikiNote icon="star">
          <p>
            The Arbor Peritiarum is your long-term character build. While ranks and prestiges reset
            on a prestige, your skill tree carries the identity of your citizen across every cycle —
            pick the branch that matches how you want to play Rome.
          </p>
        </WikiNote>
      </section>
    </WikiArticle>
  );
}
