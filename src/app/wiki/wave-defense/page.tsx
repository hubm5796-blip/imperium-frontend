import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['wave-defense'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const WAVE_SCALING: { stat: string; formula: string }[] = [
  { stat: 'Mob count', formula: 'min(wave, 20) — capped at 20 mobs per wave' },
  { stat: 'Mob health', formula: '20 + (wave × 15) — Wave 1 = 35hp, Wave 10 = 170hp, capped at 1024hp' },
  { stat: 'Mob damage', formula: '5 + (wave × 0.5) — Wave 1 = 5.5 dmg, Wave 20 = 15 dmg' },
  { stat: 'Reward per clear', formula: 'wave × $10,000 — Wave 1 = $10K, Wave 10 = $100K, Wave 50 = $500K' },
];

const MOB_TYPES: { mob: string; note: string }[] = [
  { mob: 'Zombie', note: 'Standard melee pressure — the backbone of every wave.' },
  { mob: 'Skeleton', note: 'Ranged attackers that punish players caught in the open.' },
  { mob: 'Spider', note: 'Fast and able to climb — hard to escape by running.' },
  { mob: 'Wither Skeleton', note: 'High-damage melee that applies Wither — the deadliest of the four.' },
];

const WAVE_CMDS: { cmd: string; desc: string }[] = [
  { cmd: '/wave', desc: 'Show the current session status and your personal best wave.' },
  { cmd: '/wave start', desc: 'Start an endless wave session at your current location. Only one session can run at a time.' },
  { cmd: '/wave stop', desc: 'End the active wave session. Your reached wave is recorded.' },
  { cmd: '/wave status', desc: 'Show the current wave number and how many mobs remain alive.' },
  { cmd: '/wave leaderboard', desc: 'View the top 10 players by highest wave reached. (alias: /wave top)' },
];

export default function WaveDefensePage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Endless Wave Survival</strong> is Imperium&apos;s solo PvE endurance mode. Start
        a session, and waves of increasingly tough mobs spawn around you — more mobs, more health,
        more damage, every single wave. There is no win condition; the only goal is to survive as
        long as possible and bank the escalating per-wave rewards. Clear a wave, catch a 10-second
        breather, and brace for the next. It is the purest test of your gear, your build, and your
        nerve.
      </p>

      <section>
        <h2>Starting a Session</h2>
        <p>
          A wave session begins wherever you stand. Run <code>/wave start</code> and the system
          locks in your current location as the spawn point — every mob will spawn within 5 blocks
          of that spot. Only <strong>one session can be active at a time</strong> server-wide, so
          if someone else is mid-run, you will have to wait.
        </p>
        <ol>
          <li>Travel to a safe, open area with room to kite — this is your arena.</li>
          <li>Run <code>/wave start</code>. A dragon-growl sound confirms the session is live.</li>
          <li>Wave 1 spawns immediately. Kill every mob to clear it.</li>
          <li>A 10-second break begins, then the next wave spawns automatically.</li>
          <li>Repeat until you die, leave, or run <code>/wave stop</code>.</li>
        </ol>
        <WikiNote icon="alert">
          <p>
            If you log out or disconnect mid-session, the session ends immediately and the
            remaining mobs are despawned. Your reached wave is still recorded, but you cannot
            pause a run — once you start, commit to finishing it.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Wave Scaling — It Gets Harder Fast</h2>
        <p>
          Each wave is tougher than the last along three axes simultaneously: mob count, mob
          health, and mob damage. The scaling is linear but unforgiving, and the per-wave reward
          scales with it — so deeper waves pay far more per clear than early ones.
        </p>
        <WikiTable head={['Stat', 'Scaling formula']}>
          {WAVE_SCALING.map((s) => (
            <tr key={s.stat}>
              <td><strong>{s.stat}</strong></td>
              <td><code>{s.formula}</code></td>
            </tr>
          ))}
        </WikiTable>
        <p>
          The mob count caps at 20 per wave, but health and damage keep climbing with no cap (only
          the hard 1024hp Minecraft ceiling on health). This means late waves are not about being
          swarmed — they are about surviving focused, hard-hitting mobs that can two- or
          three-shot an undergeared player.
        </p>
      </section>

      <section>
        <h2>The Mob Mix</h2>
        <p>
          Each wave spawns a random mix drawn from four mob types. The composition reshuffles
          every wave, so you cannot predict whether you will face a skeleton-heavy wave that
          punishes melee or a wither-skeleton wave that melts your health. Adaptability matters.
        </p>
        <WikiTable head={['Mob', 'Notes']}>
          {MOB_TYPES.map((m) => (
            <tr key={m.mob}>
              <td><strong>{m.mob}</strong></td>
              <td>{m.note}</td>
            </tr>
          ))}
        </WikiTable>
        <WikiNote icon="sparkles">
          <p>
            Wave mobs are tagged so they drop no vanilla loot and no XP — the only reward for
            clearing is the Denarius payout per wave. This keeps the economy clean and prevents
            wave sessions from being farmed for mob drops.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Clearing a Wave &amp; the Break</h2>
        <p>
          A wave is cleared when the last tagged mob in it dies. The moment it does, every
          surviving player hears a level-up chime, gets an action-bar message showing the Denarius
          payout, and the reward is credited instantly. Then a <strong>10-second break</strong>
          begins before the next wave spawns automatically — use it to eat, heal, reposition, and
          reload.
        </p>
        <p>
          The break is the only downtime. There is no voting, no between-wave shop, no save point.
          If you are low on health or gear when the break ends, the next wave spawns whether you
          are ready or not.
        </p>
      </section>

      <section>
        <h2>Rewards &amp; Records</h2>
        <p>
          The Denarius payout is <strong>wave × $10,000</strong>, paid per cleared wave. A
          10-wave run pays a total of $550,000 (the sum of waves 1 through 10); a 20-wave run
          pays over $2 million. The deeper you go, the more lucrative each individual wave
          becomes, which is the incentive to push rather than farm early waves.
        </p>
        <p>
          Your <strong>personal best wave</strong> is saved permanently in the database. Run
          <code>/wave</code> to see your record, and <code>/wave leaderboard</code> to see the
          top 10 wave survivors on the server. Because records persist, the leaderboard is a
          long-term prestige board — breaking into the top 10 means outlasting the server&apos;s
          best-geared players.
        </p>
      </section>

      <section>
        <h2>Ending a Session</h2>
        <p>
          A session ends in one of three ways: you die (the run is over), you run
          <code>/wave stop</code> manually (you keep your reached wave), or you log out (the
          session ends and despawns the mobs). In all cases, your reached wave is recorded if it
          beats your personal best. Stop a run on purpose if you are about to die — there is no
          penalty for stopping, and you bank everything you have cleared so far.
        </p>
      </section>

      <section>
        <h2>Commands</h2>
        <WikiTable head={['Command', 'What it does']}>
          {WAVE_CMDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Pick a defensible arena.</strong> A chokepoint or a wall at your back means mobs come from fewer directions — huge for surviving ranged waves.</li>
          <li><strong>Bring food and potions.</strong> The 10-second break is short; pre-stack regeneration and strength potions to survive the bursty late waves.</li>
          <li><strong>Prioritize wither skeletons.</strong> They hit hardest and apply Wither — kill them first or they will melt you through armor.</li>
          <li><strong>Stop before you die.</strong> Running <code>/wave stop</code> banks your reached wave and your rewards. Dying does the same for the record, but stopping on your terms lets you end a good run cleanly.</li>
          <li><strong>Deeper waves pay disproportionately.</strong> Wave 20 pays $200,000 in a single clear — the economy rewards pushing deep over restarting for easy early waves.</li>
          <li><strong>Stack a money booster.</strong> Wave payouts are Denarius deposits, so a money booster multiplies every wave clear for the duration of your run.</li>
          <li><strong>Watch the leaderboard.</strong> Knowing the server record tells you what wave to aim for — and gives you a target to chase for bragging rights.</li>
        </ol>
      </section>
    </WikiArticle>
  );
}
