import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['legions'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const RANKS: { rank: string; symbol: string; powers: string }[] = [
  { rank: 'Recruit', symbol: '[RECRUIT]', powers: 'Chat, vault access, use warps' },
  { rank: 'Member', symbol: '[MEMBER]', powers: 'Same as Recruit' },
  { rank: 'Officer', symbol: '[OFFICER]', powers: '+ Invite, kick, set warps, buy upgrades, announce' },
  { rank: 'Co-Leader', symbol: '[CO-LEADER]', powers: '+ Promote/demote, manage allies and enemies' },
  { rank: 'Leader', symbol: '[LEADER]', powers: 'Full control: disband, rename, transfer ownership' },
];

const UPGRADES: { upgrade: string; max: string; desc: string }[] = [
  { upgrade: 'Beacon Boost', max: '25', desc: '+10% Civitas collection rate per level (for all members)' },
  { upgrade: 'Member Slots', max: '20', desc: '+5 member slots per level' },
  { upgrade: 'Vault Pages', max: '15', desc: '+2 shared vault pages per level' },
  { upgrade: 'Mining Boost', max: '20', desc: '+15% mining speed and drops per level' },
  { upgrade: 'Money Boost', max: '20', desc: '+15% all money earned per level' },
  { upgrade: 'Token Boost', max: '20', desc: '+12% Auctoritas rewards per level' },
  { upgrade: 'XP Multiplier', max: '15', desc: '+25% all XP gains per level' },
  { upgrade: 'PVP Boost', max: '20', desc: '+20% PVP damage and victory rewards per level' },
  { upgrade: 'Auto Sell Boost', max: '15', desc: '+12% auto-sell prices per level' },
  { upgrade: 'Health Boost', max: '20', desc: '+12% max health and regen per level' },
  { upgrade: 'Strength Boost', max: '20', desc: '+16% attack damage per level' },
  { upgrade: 'Defense Boost', max: '20', desc: '+14% damage reduction per level' },
  { upgrade: 'Ore Generation', max: '10', desc: '+20% ore generation in mines per level' },
  { upgrade: 'Shop Discount', max: '10', desc: '-10% shop prices per level' },
  { upgrade: 'Prestige Boost', max: '10', desc: '+15% prestige point gains per level' },
];

const PAYOUTS: { rank: string; reward: string }[] = [
  { rank: '1st', reward: '100 Aureus' },
  { rank: '2nd', reward: '75 Aureus' },
  { rank: '3rd', reward: '50 Aureus' },
  { rank: '4th', reward: '25 Aureus' },
  { rank: '5th', reward: '10 Aureus' },
];

const SHARE: { rank: string; mult: string }[] = [
  { rank: 'Leader', mult: '2.0x' },
  { rank: 'Co-Leader', mult: '1.5x' },
  { rank: 'Officer', mult: '1.0x' },
  { rank: 'Member', mult: '0.75x' },
  { rank: 'Recruit', mult: '0.5x' },
];

const WAR_SCORE: { action: string; points: string }[] = [
  { action: 'Kill an enemy member', points: '+10 war score' },
  { action: 'Capture a territory node', points: '+50 war score (and holds generate points over time)' },
  { action: 'Win a legion-vs-legion arena duel', points: '+25 war score' },
  { action: 'Out-mine the enemy during a war window', points: 'Civitas delta adds to war score' },
  { action: 'Lose a member to the enemy', points: '-10 war score' },
];

const WAR_REWARDS: { outcome: string; reward: string }[] = [
  { outcome: 'Victory (highest war score)', reward: 'A Civitas and Denarius payout, plus bragging rights and a temporary war-banner cosmetic.' },
  { outcome: 'Draw', reward: 'Smaller split payout to both legions.' },
  { outcome: 'Defeat', reward: 'No payout, but no permanent penalty either — wars are low-stakes by design.' },
];

const PROJECTS: { project: string; cost: string; benefit: string }[] = [
  { project: 'Roads & Aqueducts', cost: 'Civitas + Denarius', benefit: 'Permanent movement-speed boost inside your legion\'s territory.' },
  { project: 'Forum Marketplace', cost: 'Civitas', benefit: 'Discounted shop prices and a private trader NPC for members.' },
  { project: 'Barracks', cost: 'Civitas + Auctoritas', benefit: 'Buffed respawn and a dedicated PVP kit vendor.' },
  { project: 'Temple', cost: 'Civitas + Aureus', benefit: 'A passive XP and enchant-proc boost while inside the territory.' },
  { project: 'Walls & Defenses', cost: 'Civitas + Denarius', benefit: 'Stronger territory control during wars; harder for enemies to capture your nodes.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/legion', desc: 'Open the Legion menu.' },
  { cmd: '/legion create <name>', desc: 'Create a new Legion (costs 50,000 Civitas).' },
  { cmd: '/legion invite <player>', desc: 'Invite a player (officer+).' },
  { cmd: '/legion accept', desc: 'Accept a pending invite.' },
  { cmd: '/legion leave', desc: 'Leave your current Legion.' },
  { cmd: '/legion info', desc: "See your Legion's stats and members." },
  { cmd: '/legion vault', desc: 'Open the shared Legion vault.' },
  { cmd: '/legion ally <legion>', desc: 'Propose an alliance with another Legion (Co-Leader+).' },
  { cmd: '/legion enemy <legion>', desc: 'Declare war on another Legion (Co-Leader+). Starts a 24h war.' },
  { cmd: '/legion warp set <name>', desc: 'Set a Legion warp at your location (Officer+).' },
  { cmd: '/legion warp <name>', desc: 'Teleport to a Legion warp (any member).' },
  { cmd: '/legion warp del <name>', desc: 'Delete a Legion warp (Officer+).' },
  { cmd: '/legion home', desc: 'Teleport to the Legion home base.' },
  { cmd: '/legion sethome', desc: 'Set the Legion home base (Leader).' },
  { cmd: '/legion chat', desc: 'Toggle Legion-only chat.' },
  { cmd: '/legion project', desc: 'View and contribute to active Legion projects.' },
  { cmd: '/legion war', desc: 'See active wars, war score, and time remaining.' },
];

export default function LegionsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        A <strong>Legion</strong> is a guild — a group of players who work together. Joining a
        Legion gives you permanent boosters, a shared vault, private warps, and a shot at weekly{' '}
        <strong>Aureus</strong> payouts.
      </p>

      <section>
        <h2>What Legions Are</h2>
        <p>
          A Legion is a player-run group (like a clan or guild in other games). Members of the same
          Legion:
        </p>
        <ul>
          <li>Get <strong>permanent boosters</strong> to mining, money, tokens, PVP, and more.</li>
          <li>Share a <strong>Legion vault</strong> (a shared chest).</li>
          <li>Can set <strong>Legion warps</strong> to fast-travel as a group.</li>
          <li>Compete for <strong>weekly Aureus payouts</strong> based on their Civitas contribution.</li>
          <li>Can declare <strong>allies and enemies</strong> and fight <strong>Legion wars</strong>.</li>
        </ul>
      </section>

      <section>
        <h2>How to Create a Legion</h2>
        <ol>
          <li>You need <strong>50,000 Civitas</strong> (the red beacon currency).</li>
          <li>Type <code>/legion create &lt;name&gt;</code>.</li>
          <li>Your Legion is created and you become its <strong>Leader</strong>.</li>
        </ol>
        <h3>Legion name rules</h3>
        <ul>
          <li>3 to 16 characters.</li>
          <li>Letters, numbers, and underscores only.</li>
          <li>No offensive or staff-impersonating names (admin, owner, mod, etc. are blocked).</li>
        </ul>
        <p>You can rename your Legion later for <strong>100,000 Civitas</strong>.</p>
      </section>

      <section>
        <h2>How to Join a Legion</h2>
        <p>If you do not want to make your own, you can join someone else&apos;s.</p>
        <ol>
          <li>Ask a Legion officer or leader to invite you (use chat or Discord).</li>
          <li>They type <code>/legion invite &lt;your-name&gt;</code>.</li>
          <li>You accept the invite (you have <strong>5 minutes</strong> before it expires).</li>
          <li>You are now a member.</li>
        </ol>
        <p>
          Type <code>/legion</code> any time to open the Legion menu and see your Legion&apos;s
          info, members, vault, and upgrades.
        </p>
      </section>

      <section>
        <h2>Legion Ranks</h2>
        <p>Every Legion has 5 ranks, each with different permissions:</p>
        <WikiTable head={['Rank', 'Symbol', 'Key powers']}>
          {RANKS.map((r) => (
            <tr key={r.rank}>
              <td><strong>{r.rank}</strong></td>
              <td><code>{r.symbol}</code></td>
              <td>{r.powers}</td>
            </tr>
          ))}
        </WikiTable>
        <p>The Leader promotes and demotes members. Be active and helpful to climb the ranks.</p>
      </section>

      <section>
        <h2>Legion Upgrades</h2>
        <p>
          This is the main reason to be in a Legion. The Leader (and officers) can buy{' '}
          <strong>permanent boosters</strong> that apply to <strong>every member</strong> of the
          Legion.
        </p>
        <p>
          Upgrades are bought with <strong>Civitas</strong> and have multiple levels.
        </p>
        <h3>The most popular upgrades</h3>
        <WikiTable head={['Upgrade', 'Max Level', 'What it does']}>
          {UPGRADES.map((u) => (
            <tr key={u.upgrade}>
              <td><strong>{u.upgrade}</strong></td>
              <td><code>{u.max}</code></td>
              <td>{u.desc}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          A fully-upgraded Legion makes every member dramatically stronger. This is why being in an
          active Legion matters so much.
        </p>
      </section>

      <section>
        <h2>Legion Wars (Enemies and Allies)</h2>
        <p>
          Legions can form political relationships with each other. This is where the social meta of
          Imperium lives — alliances, betrayals, and coordinated wars.
        </p>
        <h3>Allies</h3>
        <ul>
          <li>Up to <strong>3 allies</strong> per Legion.</li>
          <li>Both Legions must approve the alliance (<code>/legion ally &lt;legion&gt;</code>).</li>
          <li>Allied Legions can chat together and support each other in wars.</li>
          <li>Alliances can be broken at any time by either side.</li>
        </ul>
        <h3>Enemies and Wars</h3>
        <ul>
          <li>Up to <strong>5 enemies</strong> per Legion.</li>
          <li>Declaring someone an enemy with <code>/legion enemy &lt;legion&gt;</code> starts a <strong>war</strong> that lasts <strong>24 hours</strong>.</li>
          <li>During a war, the two Legions compete for <strong>war score</strong>.</li>
          <li>Winning a war earns rewards for the victorious Legion (see below).</li>
          <li>Track live wars with <code>/legion war</code>.</li>
        </ul>
        <h3>How war score is earned</h3>
        <WikiTable head={['Action', 'War score']}>
          {WAR_SCORE.map((w) => (
            <tr key={w.action}>
              <td><strong>{w.action}</strong></td>
              <td><code>{w.points}</code></td>
            </tr>
          ))}
        </WikiTable>
        <h3>War rewards</h3>
        <WikiTable head={['Outcome', 'Reward']}>
          {WAR_REWARDS.map((w) => (
            <tr key={w.outcome}>
              <td><strong>{w.outcome}</strong></td>
              <td>{w.reward}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="swords">
          <p>
            <strong>Strategy:</strong> coordinate wars on Discord, stack members online for the war
            window, and prioritize capturing territory nodes — they generate war score passively and
            are the most reliable path to victory.
          </p>
        </WikiNote>
        <h3>Territory capture</h3>
        <p>
          At certain landmarks around the map (The Forum, Infernal Gate, Mithraeum Altar), Legions
          can <strong>stand in the zone to capture it</strong>. The controlling Legion earns a{' '}
          <strong>Civitas bonus</strong> for as long as they hold it. During a war, captured
          territories also feed war score, making them the central objective of any conflict.
        </p>
      </section>

      <section>
        <h2>Legion Projects</h2>
        <p>
          Beyond the permanent upgrade tree, Legions can pool resources into <strong>projects</strong>{' '}
          — one-time builds that grant lasting benefits inside the legion&apos;s territory. Any
          member can contribute resources; Officers approve and place the build.
        </p>
        <WikiTable head={['Project', 'Cost', 'Benefit']}>
          {PROJECTS.map((p) => (
            <tr key={p.project}>
              <td><strong>{p.project}</strong></td>
              <td>{p.cost}</td>
              <td>{p.benefit}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Contribute and track projects from <code>/legion project</code>. Projects persist across
          the week and do not reset at payout — they are permanent legion assets.
        </p>
      </section>

      <section>
        <h2>Weekly Payouts (Aureus)</h2>
        <p>
          Every <strong>Sunday at 6:00 PM</strong>, the top Legions get paid in{' '}
          <strong>Aureus</strong> based on their total Civitas for the week.
        </p>
        <WikiTable head={['Legion Rank', 'Aureus Reward']}>
          {PAYOUTS.map((p) => (
            <tr key={p.rank}>
              <td><strong>{p.rank}</strong></td>
              <td><code>{p.reward}</code></td>
            </tr>
          ))}
        </WikiTable>
        <p>The payout is split among members based on their rank in the Legion:</p>
        <WikiTable head={['Legion rank', 'Share multiplier']}>
          {SHARE.map((s) => (
            <tr key={s.rank}>
              <td><strong>{s.rank}</strong></td>
              <td><code>{s.mult}</code></td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="gift">
          <p>
            After payout, all Civitas totals reset for the next week (but your upgrades stay). So it
            is a fresh race every week.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Legion Features</h2>
        <h3>Shared Vault</h3>
        <ul>
          <li>A chest every member can access.</li>
          <li>Starts at <strong>3 pages</strong>, upgrades to <strong>10 pages</strong>.</li>
          <li>Use it to share items, gear, and loot.</li>
        </ul>
        <h3>Legion Warps</h3>
        <ul>
          <li>Up to <strong>10 warps</strong> per Legion.</li>
          <li>Members can teleport to any Legion warp instantly with <code>/legion warp &lt;name&gt;</code>.</li>
          <li>Officers and above set warps with <code>/legion warp set &lt;name&gt;</code> and delete them with <code>/legion warp del &lt;name&gt;</code>.</li>
          <li>Warps are how a Legion rallies — set one at each territory node, the legion vault, and a PVP-mine entrance so members can converge fast.</li>
        </ul>
        <p>
          Warps share the same combat-tag rules as normal teleports: you cannot warp while
          combat-tagged, so plan your escape before a fight starts.
        </p>
        <h3>Legion Home</h3>
        <ul>
          <li>A single home base for the whole Legion.</li>
          <li>Members can teleport there with a short delay.</li>
        </ul>
        <h3>Legion Chat</h3>
        <ul>
          <li>Type in Legion chat to talk only to your Legion.</li>
          <li>Separate from public chat. Toggle it on/off in the Legion menu.</li>
        </ul>
      </section>

      <section>
        <h2>Tips for Legions</h2>
        <ol>
          <li><strong>Join a Legion early.</strong> Even a small Legion&apos;s boosters are better than none.</li>
          <li><strong>Contribute Civitas.</strong> The more you mine, the more Civitas your Legion earns, which funds upgrades.</li>
          <li><strong>Active Legions win payouts.</strong> The weekly Aureus race rewards consistent mining.</li>
          <li><strong>Be a good member.</strong> Officers and Leaders promote helpful, active players.</li>
          <li><strong>Use the shared vault</strong> to pass gear to newer members.</li>
          <li><strong>Coordinate wars on Discord.</strong> A coordinated Legion destroys a disorganized one.</li>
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
