import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['pvp'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const PVP_MINE: { block: string; value: string }[] = [
  { block: 'Netherite Block', value: '50,000' },
  { block: 'Ancient Debris', value: '30,000' },
  { block: 'Diamond Block', value: '20,000' },
  { block: 'Emerald Block', value: '15,000' },
  { block: 'Deepslate Diamond Ore', value: '12,000' },
  { block: 'Gold Block', value: '10,000' },
  { block: 'Iron Block', value: '5,000' },
];

const KILL_MILESTONES: { kills: string; reward: string }[] = [
  { kills: '10 kills', reward: '+500 Auctoritas' },
  { kills: '50 kills', reward: '+2,000 Auctoritas' },
];

const MODES: { mode: string; how: string }[] = [
  { mode: '1.8 (legacy)', how: 'No attack cooldown. Click as fast as you want, every hit does full damage. "Spam-click" combat.' },
  { mode: '1.9 (modern)', how: 'Vanilla cooldown bar. Charge up your sword for full damage. The default Minecraft feel.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/pvpmode', desc: 'See or change your combat style (1.8 vs 1.9).' },
  { cmd: '/bounty', desc: 'View, place, or claim bounties.' },
  { cmd: '/killstreak', desc: 'See your killstreak stats.' },
  { cmd: '/kit', desc: "Claim the Gladiator's PVP kit." },
  { cmd: '/ability', desc: 'View and cast combat abilities.' },
];

export default function PvpPage() {
  return (
    <WikiArticle article={article}>
      <p>
        PvP (player vs player combat) is optional but rewarding. The main attraction is the{' '}
        <strong>PVP Mine</strong> — a special mine with the richest ores in the game, but other
        players can kill you and steal your spot.
      </p>

      <section>
        <h2>The PVP Mine (High Risk, High Reward)</h2>
        <p>
          The PVP Mine is a single shared mine where <strong>PvP is always on</strong>. The blocks
          here are far more valuable than any normal mine:
        </p>
        <WikiTable head={['Block', 'Value (Denarius)']}>
          {PVP_MINE.map((b) => (
            <tr key={b.block}>
              <td><strong>{b.block}</strong></td>
              <td><code>{b.value}</code></td>
            </tr>
          ))}
        </WikiTable>
        <p>
          A single trip can earn you a fortune — <strong>but</strong> anyone can attack you while
          you mine. If you die, you lose your spot and the killer gets rewarded.
        </p>
        <h3>How to get there</h3>
        <ul>
          <li>Use <code>/menu</code> or look for the PVP Mine warp at spawn.</li>
          <li>You need at least <strong>1 hour of playtime</strong> before you can enter PVP.</li>
        </ul>
      </section>

      <section>
        <h2>Combat Tagging</h2>
        <p>
          When you hit another player (or they hit you), you become <strong>combat tagged</strong>{' '}
          for a short time.
        </p>
        <ul>
          <li>While combat-tagged, you <strong>cannot teleport, use /home, or run to a safe zone</strong>.</li>
          <li>The point is to stop people from attacking and then instantly escaping.</li>
          <li>A timer shows on your screen. Wait it out before trying to leave.</li>
        </ul>
        <WikiNote icon="alert">
          <p>
            If you log out while combat-tagged, you may be killed where you stand. Do not log out
            mid-fight.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Kill Rewards and Bounties</h2>
        <h3>Kill rewards</h3>
        <p>When you kill another player, you earn rewards:</p>
        <ul>
          <li><strong>+100 Auctoritas tokens</strong> per kill.</li>
          <li>The victim loses <strong>50 Auctoritas tokens</strong>.</li>
        </ul>
        <h3>Milestone bonuses</h3>
        <p>Reach kill milestones for bonus rewards:</p>
        <WikiTable head={['Kills', 'Reward']}>
          {KILL_MILESTONES.map((k) => (
            <tr key={k.kills}>
              <td><strong>{k.kills}</strong></td>
              <td>{k.reward}</td>
            </tr>
          ))}
        </WikiTable>

        <h3>Bounties</h3>
        <p>
          Place a bounty on another player with <code>/bounty</code>. Anyone who kills the target
          claims the bounty. Great for rivalries and PVP events.
        </p>
        <ul>
          <li>Open <code>/bounty</code> to see active bounties.</li>
          <li>Place one with <code>/bounty &lt;player&gt; &lt;amount&gt;</code>.</li>
          <li>Top bounty hunters can make serious money.</li>
        </ul>
      </section>

      <section>
        <h2>/pvpmode — Choose Your Combat Style</h2>
        <p>
          Different players like different combat feels. Imperium lets <strong>each player
          choose</strong> between two styles:
        </p>
        <WikiTable head={['Mode', 'How it feels']}>
          {MODES.map((m) => (
            <tr key={m.mode}>
              <td><strong>{m.mode}</strong></td>
              <td>{m.how}</td>
            </tr>
          ))}
        </WikiTable>
        <h3>How to switch</h3>
        <ul>
          <li><code>/pvpmode</code> — See your current mode.</li>
          <li><code>/pvpmode 1.8</code> — Switch to no-cooldown combat.</li>
          <li><code>/pvpmode 1.9</code> — Switch to cooldown combat.</li>
          <li><code>/pvpmode toggle</code> — Flip between the two.</li>
        </ul>
        <p>
          Your choice is saved and reapplied every time you log in, respawn, or change worlds. Set
          it once and forget it.
        </p>
      </section>

      <section>
        <h2>Killstreaks</h2>
        <p>
          Chain kills without dying to build a <strong>killstreak</strong>. The higher your streak,
          the more attention you draw — and the better your rewards.
        </p>
        <ul>
          <li>Use <code>/killstreak</code> to see your current and best streaks.</li>
          <li>Long streaks may trigger server-wide announcements.</li>
        </ul>
      </section>

      <section>
        <h2>Safe Zones</h2>
        <p>
          Not everywhere is dangerous. <strong>Safe zones</strong> are areas where PVP is disabled
          and you cannot be attacked.
        </p>
        <ul>
          <li><strong>Spawn (Rome)</strong> is always a safe zone.</li>
          <li>Most public mines are safe.</li>
          <li>The <strong>PVP Mine</strong> is the main place where PVP is on.</li>
        </ul>
        <p>
          If you are being chased, run to a safe zone — but remember,{' '}
          <strong>combat tagging blocks teleporting</strong>. You have to walk out.
        </p>
      </section>

      <section>
        <h2>Tips for PvP</h2>
        <ol>
          <li><strong>Bring a PVP kit.</strong> Type <code>/kit</code> and claim the <strong>Gladiator&apos;s Kit</strong> for free netherite armor and a sword. You will not lose your mining gear this way.</li>
          <li><strong>Travel light.</strong> Do not bring your best pickaxe to the PVP mine unless you are willing to risk it.</li>
          <li><strong>Watch your back.</strong> Other players will wait until your inventory is full of valuable ores to attack.</li>
          <li><strong>Use abilities.</strong> Combat abilities like <em>War Cry</em> (+25% damage) and <em>Shield Bash</em> (knockback) can turn a fight.</li>
          <li><strong>Team up.</strong> Go with friends or legion-mates. Numbers win fights.</li>
          <li><strong>Set your /pvpmode</strong> to whatever feels best for you. Most veterans prefer 1.8 for fast clicking.</li>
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
