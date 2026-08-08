import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['pvp-mine'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const BLOCK_VALUES: { block: string; value: string; notes: string }[] = [
  { block: 'Netherite Block', value: '50,000', notes: 'The richest block in the game. Spawn is fiercely contested.' },
  { block: 'Ancient Debris', value: '30,000', notes: 'High value, moderately common in the PVP Mine.' },
  { block: 'Diamond Block', value: '20,000', notes: 'Reliable high-value target.' },
  { block: 'Emerald Block', value: '15,000', notes: 'Good value, slightly safer to reach than Netherite.' },
  { block: 'Deepslate Diamond Ore', value: '12,000', notes: 'Dense pockets make for fast fills.' },
  { block: 'Gold Block', value: '10,000', notes: 'Cheapest of the block-tier ores but still beats any normal mine.' },
  { block: 'Iron Block', value: '5,000', notes: 'Entry-tier value in the PVP Mine — far above normal Iron Ore.' },
];

const KILL_REWARDS: { event: string; reward: string }[] = [
  { event: 'Per kill', reward: '+100 Auctoritas tokens to the killer; victim loses 50.' },
  { event: '10 kills (milestone)', reward: '+500 Auctoritas bonus.' },
  { event: '50 kills (milestone)', reward: '+2,000 Auctoritas bonus.' },
  { event: 'Bounty kill', reward: 'Whatever Denarius bounty was placed on the target.' },
];

const COMBAT_MODES: { mode: string; how: string }[] = [
  { mode: '1.8 (legacy)', how: 'No attack cooldown. Click as fast as you want; every hit deals full damage. Spam-click combat — most veterans prefer it.' },
  { mode: '1.9 (modern)', how: 'Vanilla cooldown bar. Charge your sword for full damage. The default Minecraft feel.' },
];

const ABILITIES: { name: string; effect: string }[] = [
  { name: 'War Cry', effect: '+25% outgoing damage for a short window. Pop it right before engaging.' },
  { name: 'Shield Bash', effect: 'Strong knockback that can shove attackers off ledges or buy breathing room.' },
  { name: 'Mass Detonate', effect: 'From your pickaxe — instant-clear nearby blocks so you can grab loot and run.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/pvpmine', desc: 'Teleport to the PVP Mine (if you meet the entry requirement).' },
  { cmd: '/pvpmode', desc: 'See or change your combat style (1.8 vs 1.9).' },
  { cmd: '/pvpmode 1.8 | 1.9 | toggle', desc: 'Switch combat style directly.' },
  { cmd: '/bounty', desc: 'View, place, or claim bounties.' },
  { cmd: '/killstreak', desc: 'See your current and best killstreaks.' },
  { cmd: '/kit', desc: 'Claim the Gladiator\'s PVP kit (free netherite armor and sword).' },
  { cmd: '/ability', desc: 'View and cast combat abilities.' },
];

export default function PvpMinePage() {
  return (
    <WikiArticle article={article}>
      <p>
        The <strong>PVP Mine</strong> is a single shared mine where player-versus-player combat is
        always on and the ores are the richest in the entire empire. A single successful trip can pay
        as much as hours in a normal mine — but anyone can attack you while you work, and dying means
        losing your spot and your momentum. This page is the complete guide to surviving and
        profiting in the PVP Mine.
      </p>

      <section>
        <h2>How to Enter</h2>
        <ul>
          <li>Use <code>/pvpmine</code>, the PVP Mine warp at spawn, or the <code>/menu</code> PVP section.</li>
          <li>You need at least <strong>1 hour of playtime</strong> before you can enter. This stops brand-new players from walking straight into a gank.</li>
          <li>Once inside, you are <strong>fair game</strong>. There is no consent prompt — entering is consent.</li>
        </ul>
      </section>

      <section>
        <h2>The Ores (Why People Risk It)</h2>
        <p>
          Block values in the PVP Mine dwarf any normal mine. Even the cheapest block here (Iron
          Block) pays more than the best ores in a Rank-60 mine.
        </p>
        <WikiTable head={['Block', 'Value (Denarius)', 'Notes']}>
          {BLOCK_VALUES.map((b) => (
            <tr key={b.block}>
              <td><strong>{b.block}</strong></td>
              <td><code>{b.value}</code></td>
              <td>{b.notes}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          A focused 10-minute session with a decent pickaxe and Super Breaker can net hundreds of
          thousands of Denarius. The catch: so can everyone else, and they want your spot.
        </p>
      </section>

      <section>
        <h2>Combat Tagging</h2>
        <p>
          The moment you hit another player (or they hit you), you both become{' '}
          <strong>combat tagged</strong> for a short time.
        </p>
        <ul>
          <li>While tagged you <strong>cannot teleport, use /home, or run to a safe zone</strong>.</li>
          <li>A timer shows on your screen. Wait it out before trying to leave.</li>
          <li>Logging out while combat-tagged is dangerous — you may be killed where you stand.</li>
        </ul>
        <WikiNote icon="alert">
          <p>
            Combat tagging is what stops hit-and-run tactics. If you commit to a fight, you are in it
            until the tag expires. Plan your escape <em>before</em> you swing.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Kill Rewards, Bounties, and Killstreaks</h2>
        <WikiTable head={['Event', 'Reward']}>
          {KILL_REWARDS.map((k) => (
            <tr key={k.event}>
              <td><strong>{k.event}</strong></td>
              <td>{k.reward}</td>
            </tr>
          ))}
        </WikiTable>
        <h3>Bounties</h3>
        <p>
          Place a Denarius bounty on another player with <code>/bounty &lt;player&gt; &lt;amount&gt;</code>.
          Anyone who kills the target claims it. Bounties turn rivalries into profitable hunts and
          are the backbone of PVP events.
        </p>
        <h3>Killstreaks</h3>
        <p>
          Chain kills without dying to build a <strong>killstreak</strong>. Long streaks draw
          attention (and server-wide announcements), which means more players coming for you —
          raising both the glory and the risk. Track yours with <code>/killstreak</code>.
        </p>
      </section>

      <section>
        <h2>Combat Style: 1.8 vs 1.9</h2>
        <p>
          Imperium lets each player choose how combat feels for them:
        </p>
        <WikiTable head={['Mode', 'How it feels']}>
          {COMBAT_MODES.map((m) => (
            <tr key={m.mode}>
              <td><strong>{m.mode}</strong></td>
              <td>{m.how}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Switch with <code>/pvpmode 1.8</code>, <code>/pvpmode 1.9</code>, or{' '}
          <code>/pvpmode toggle</code>. Your choice is saved and reapplied every login, respawn, or
          world change. Most veterans run 1.8 for the faster clicking.
        </p>
      </section>

      <section>
        <h2>Combat Abilities</h2>
        <p>
          Several abilities turn fights. Equip and cast them from <code>/ability</code>:
        </p>
        <WikiTable head={['Ability', 'Effect']}>
          {ABILITIES.map((a) => (
            <tr key={a.name}>
              <td><strong>{a.name}</strong></td>
              <td>{a.effect}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>What to Bring (and What to Leave Behind)</h2>
        <h3>Do bring</h3>
        <ul>
          <li><strong>The Gladiator&apos;s Kit</strong> from <code>/kit</code> — free netherite armor and a sword so you never risk your mining gear.</li>
          <li><strong>Your prison pickaxe</strong> — it is soulbound and you cannot lose it, so mining with it is safe.</li>
          <li><strong>Food and potions</strong> — sustained fights are won by who outlasts.</li>
          <li><strong>A friend or three.</strong> Numbers win the PVP Mine.</li>
        </ul>
        <h3>Do NOT bring</h3>
        <ul>
          <li><strong>Your best non-soulbound gear</strong> if you can help it. Death drops it.</li>
          <li><strong>Banknotes or valuables</strong> you cannot afford to lose.</li>
          <li><strong>A full Sarcina</strong> — sell with <code>/sellall</code> before entering so a death does not waste a full run.</li>
        </ul>
      </section>

      <section>
        <h2>Survival Tactics</h2>
        <ol>
          <li><strong>Mine the edges first.</strong> The center has the richest ores but is the most exposed. Work the perimeter and watch the middle.</li>
          <li><strong>Keep auto-sell on.</strong> If you die, at least you banked everything you mined up to that second.</li>
          <li><strong>Listen for combat.</strong> The hit sounds and tag timer are your early-warning system.</li>
          <li><strong>Pre-cast War Cry</strong> before turning to fight — the damage spike wins 1v1s.</li>
          <li><strong>Use Mass Detonate</strong> to instantly strip a pocket of ore and bolt before rivals arrive.</li>
          <li><strong>Know your exits.</strong> Identify the safe-zone direction before you start mining so your escape route is muscle memory.</li>
          <li><strong>Travel as a legion.</strong> A coordinated legion controls the mine and splits the spoils.</li>
        </ol>
      </section>

      <section>
        <h2>Safe Zones</h2>
        <p>
          <strong>Spawn (Rome)</strong> and most public mines are safe zones where PVP is disabled.
          The PVP Mine is the main place PVP is on. Remember: combat tagging blocks teleporting, so
          once tagged you have to <strong>walk</strong> out to safety — you cannot warp away.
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
