import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['mining'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const BLOCK_VALUES: { block: string; value: string }[] = [
  { block: 'Stone', value: '0.50' },
  { block: 'Coal Ore', value: '2.00' },
  { block: 'Iron Ore', value: '10.00' },
  { block: 'Gold Ore', value: '18.00' },
  { block: 'Diamond Ore', value: '45.00' },
  { block: 'Emerald Ore', value: '70.00' },
  { block: 'Ancient Debris', value: '200.00' },
  { block: 'Diamond Block', value: '700.00' },
  { block: 'Netherite Block', value: '1,800.00' },
];

const MINE_TIERS: { mine: string; unlock: string; ores: string }[] = [
  { mine: 'Mine I – X', unlock: 'Ranks 1–10', ores: 'Mostly stone and coal, with some iron. Starter income.' },
  { mine: 'Mine XI – XXV', unlock: 'Ranks 11–25', ores: 'Iron and coal dominate; gold starts appearing.' },
  { mine: 'Mine XXVI – XL', unlock: 'Ranks 26–40', ores: 'Gold ore prominent; first diamonds appear.' },
  { mine: 'Mine XLI – L', unlock: 'Ranks 41–50', ores: 'Diamond ore unlocked — real money starts here.' },
  { mine: 'Mine LI – LX', unlock: 'Ranks 51–60', ores: 'Ancient Debris unlocks. Big jump in per-block value.' },
  { mine: 'Mine LXI – LXXV', unlock: 'Ranks 61–75', ores: 'End-tier materials and dense netherite pockets.' },
  { mine: 'Mine LXXVI – C', unlock: 'Ranks 76–100', ores: 'The richest normal mines in the game. Netherite blocks common.' },
  { mine: 'PVP Mine', unlock: '1 hour playtime', ores: 'Richest of all — but PvP is always on. See the PVP Mine article.' },
];

const ABILITIES: { name: string; effect: string; cooldown: string }[] = [
  { name: 'Super Breaker', effect: '30 seconds of instant-break mining plus 2x Auctoritas tokens.', cooldown: '5 min' },
  { name: 'Mass Detonate', effect: 'Instantly destroys every block within 10 blocks of you.', cooldown: '10 min' },
  { name: 'Token Storm', effect: '60 seconds of 2x Auctoritas token drops.', cooldown: '10 min' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/mines', desc: 'Open the mine menu and teleport to a public mine.' },
  { cmd: '/mine', desc: 'Info about your personal mine (if you create one).' },
  { cmd: '/backpack', desc: 'Open your Sarcina (mining backpack).' },
  { cmd: '/sellall', desc: 'Sell everything, or toggle auto-sell.' },
  { cmd: '/pickaxe', desc: 'View and upgrade your pickaxe.' },
  { cmd: '/kit', desc: 'Claim free kits (includes pickaxes).' },
  { cmd: '/next', desc: 'Get a hint on what to do next.' },
];

export default function MiningPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Mining is the heart of Imperium. You break blocks, you get paid. This page explains
        everything from your first swing to active mining abilities.
      </p>

      <section>
        <h2>Your Pickaxe</h2>
        <p>
          You already have a pickaxe when you join. It is a special <strong>prison pickaxe</strong> —
          you can upgrade it with enchants and it never gets permanently lost.
        </p>
        <h3>Lost your pickaxe?</h3>
        <p>Get a new one two ways:</p>
        <ul>
          <li>
            <code>/kit</code> — Opens the kits menu. The <strong>Tiro&apos;s Kit</strong> (starter kit)
            gives you a free pickaxe. Kits have cooldowns, so use them wisely.
          </li>
          <li>
            <code>/pickaxe</code> — Opens the pickaxe menu where you can view and upgrade your pickaxe.
          </li>
        </ul>
        <WikiNote icon="alert">
          <p>
            <strong>Important:</strong> only <strong>DIAMOND</strong> and <strong>NETHERITE</strong>{' '}
            pickaxes count as prison pickaxes. A wooden or iron pickaxe from <code>/kit</code> works
            for basic mining but cannot hold Imperium enchants.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>The Sarcina (Backpack)</h2>
        <p>
          When you break a block in a mine, it does <strong>not</strong> drop on the ground. It goes
          straight into your <strong>Sarcina</strong> — a magical backpack that holds unlimited mined
          blocks.
        </p>
        <ul>
          <li>Open it with <code>/backpack</code>.</li>
          <li>Blocks inside are sold when you run <code>/sellall</code>.</li>
          <li>It never fills up, so you can mine for hours without stopping.</li>
          <li>Right-click the Sarcina item in your hand to open its menu — you can sell directly from there too.</li>
        </ul>
        <h3>Sarcina vs inventory vs vault</h3>
        <p>
          The Sarcina is mining-only. Regular items you pick up (loot, gear) go to your normal
          inventory, and long-term storage lives in your <code>/vault</code> or a rented{' '}
          <a href="/wiki/island-cells">player cell</a>. Only mined blocks enter the Sarcina.
        </p>
        <WikiNote icon="help">
          <p>
            You cannot lose blocks in your Sarcina on death — they are sold or carried with you. But
            if you are heading into the <a href="/wiki/pvp-mine">PVP Mine</a>, sell first so a death
            does not waste a full run.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>How to Mine</h2>
        <ol>
          <li>
            Type <code>/mines</code> and pick a mine you have unlocked (Mine I to start).
          </li>
          <li>Walk into the mine area. You will see big walls of stone and ore.</li>
          <li>
            <strong>Hold left-click</strong> on a block to break it. Keep the mouse held down and
            look around to mine quickly.
          </li>
          <li>Blocks fly into your Sarcina automatically.</li>
          <li>The mine refills itself when it gets about half empty, so you never run out.</li>
        </ol>

        <h3>What blocks are worth</h3>
        <p>
          Different blocks sell for different amounts. Cheap blocks (stone, cobblestone) pay almost
          nothing. Valuable blocks (diamond ore, ancient debris) pay a lot.
        </p>
        <WikiTable head={['Block', 'Approx. Denarius each']}>
          {BLOCK_VALUES.map((b) => (
            <tr key={b.block}>
              <td><strong>{b.block}</strong></td>
              <td><code>{b.value}</code></td>
            </tr>
          ))}
        </WikiTable>
        <p>Higher mines have richer ores, so ranking up directly increases your income.</p>
      </section>

      <section>
        <h2>Mine Tiers and What They Contain</h2>
        <p>
          There are <strong>100 public mines</strong> (Mine I through Mine C), each unlocked by your
          rank. Higher mines contain denser, more valuable ores. Climbing the mine ladder is the most
          direct way to grow your income.
        </p>
        <WikiTable head={['Mine range', 'Unlocked at', 'What you will find']}>
          {MINE_TIERS.map((m) => (
            <tr key={m.mine}>
              <td><strong>{m.mine}</strong></td>
              <td>{m.unlock}</td>
              <td>{m.ores}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          You can always go back to a lower mine if you want a quieter spot, but the ores there pay
          less. Always mine at the <strong>highest mine you have unlocked</strong> for maximum
          income.
        </p>
      </section>

      <section>
        <h2>Mine Resets and Refills</h2>
        <p>
          Public mines do not stay mined-out. Each one <strong>refills itself automatically</strong>{' '}
          as blocks are removed:
        </p>
        <ul>
          <li>A mine refills when it gets roughly <strong>half empty</strong>, so you never run out of blocks to break.</li>
          <li>Refills are <strong>instant</strong> — the walls pop back to full and ore distribution is rerolled fresh.</li>
          <li>Personal mines (<code>/mine</code>) work differently: you control resets with <code>/mine reset</code> on your own timer.</li>
        </ul>
        <WikiNote icon="sparkles">
          <p>
            <strong>Reset surfing:</strong> the moment a public mine refills, the fresh ore pockets
            are richest. Experienced miners hop between a couple of adjacent mines to catch resets
            back-to-back.
          </p>
        </WikiNote>
        <h3>Personal mines</h3>
        <p>
          As you progress you can create a <strong>personal mine</strong> with{' '}
          <code>/mine create &lt;name&gt;</code>. It is yours alone (or shared with friends you
          invite), resets on your command with <code>/mine reset</code>, and can be made public for
          other players to visit and rate. See the commands table below.
        </p>
      </section>

      <section>
        <h2>Selling Your Blocks</h2>
        <h3>Sell everything at once: /sellall</h3>
        <p>
          Type <code>/sellall</code> to instantly sell every block in your Sarcina and inventory. You
          will see a chat message showing how much you earned.
        </p>
        <p>You can also:</p>
        <ul>
          <li>
            <strong>Right-click</strong> the Sarcina in your hand to open its menu, then click the{' '}
            <strong>Sell</strong> button.
          </li>
          <li>
            Open the <code>/menu</code> and click the <strong>Sell All</strong> icon (a chest
            minecart).
          </li>
        </ul>

        <h3>Auto-Sell</h3>
        <p>
          Auto-sell sells your blocks the moment you mine them — no need to type{' '}
          <code>/sellall</code> ever again.
        </p>
        <ul>
          <li>
            Toggle it on/off with <code>/sellall</code> (yes, the same command toggles it).
          </li>
          <li>When auto-sell is ON, you will see earnings pop up in your action bar as you mine.</li>
          <li>
            Your auto-sell multiplier grows with your <strong>prestige</strong> and{' '}
            <strong>rank</strong>, so it pays more as you progress.
          </li>
        </ul>
        <h3>How the auto-sell multiplier stacks</h3>
        <p>
          Your final per-block payout is the product of several multipliers, all of which apply to
          auto-sell:
        </p>
        <ul>
          <li><strong>Base block value</strong> (see the table above).</li>
          <li><strong>Rank sell multiplier</strong> — roughly +1.5% per rank, up to ~2.49x at Rank 100.</li>
          <li><strong>Prestige sell multiplier</strong> — +5% per prestige level (up to +125% at Prestige 25).</li>
          <li><strong>Mining streak bonus</strong> — up to +20% while you keep mining non-stop.</li>
          <li><strong>Enchant multipliers</strong> — Denarius Boost, multipliers, combo enchants.</li>
          <li><strong>Legion upgrades</strong> — Money Boost and Auto Sell Boost from your legion.</li>
          <li><strong>Active boosters</strong> — personal and server Money Boosters.</li>
        </ul>
        <WikiNote icon="star">
          <p>
            Because all of these stack multiplicatively, late-game players can earn{' '}
            <strong>hundreds or thousands of Denarius per block</strong> with auto-sell on. Turning
            auto-sell off is essentially throwing money away.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Mining Streaks (Free Bonus Income)</h2>
        <p>
          This is the most important thing to understand for earning fast: <strong>keep mining
          without stopping, and you earn more.</strong>
        </p>
        <h3>How it works</h3>
        <ul>
          <li>
            Every <strong>250 blocks</strong> you break in a row moves you up one{' '}
            <strong>streak tier</strong>.
          </li>
          <li>Each tier gives you <strong>+1% income</strong> on everything you earn while mining.</li>
          <li>There are <strong>20 tiers</strong>, so the maximum streak bonus is <strong>+20%</strong>.</li>
        </ul>
        <h3>How to keep your streak</h3>
        <ul>
          <li>
            <strong>Do not stop mining for more than 8 seconds.</strong> If you pause too long, your
            streak resets to zero.
          </li>
          <li>
            The action bar at the bottom of your screen shows your current streak tier and bonus in
            real time.
          </li>
        </ul>
        <WikiNote icon="sparkles">
          <p>
            <strong>Example:</strong> If you are on streak tier 10, you earn 10% extra on every
            block. Mine fast and without breaks to keep that bonus high.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Pickaxe Leveling</h2>
        <p>
          Your pickaxe earns <strong>XP</strong> as you mine. As it gains XP, it{' '}
          <strong>levels up</strong>, which improves its base stats (mining speed, durability,
          fortune).
        </p>
        <ul>
          <li>
            You can see your pickaxe&apos;s level and XP by holding it and typing{' '}
            <code>/pickaxe</code>.
          </li>
          <li>
            Higher pickaxe levels make mining smoother and unlock the ability to equip more powerful
            enchants.
          </li>
          <li>Pickaxe XP comes automatically — just keep mining.</li>
        </ul>
        <p>
          The real power-ups come from <strong>enchants</strong>. See the Enchants article for the
          full system.
        </p>
      </section>

      <section>
        <h2>Mining Abilities (Active Powers)</h2>
        <p>
          Once you unlock them, you have three powerful active abilities you trigger by{' '}
          <strong>sneaking and right-clicking with your pickaxe in hand</strong>:
        </p>
        <WikiTable head={['Ability', 'What it does', 'Cooldown']}>
          {ABILITIES.map((a) => (
            <tr key={a.name}>
              <td><strong>{a.name}</strong></td>
              <td>{a.effect}</td>
              <td><code>{a.cooldown}</code></td>
            </tr>
          ))}
        </WikiTable>
        <p>
          You can also cast them with <code>/ability cast &lt;name&gt;</code>. Unlock them in the
          abilities menu.
        </p>
      </section>

      <section>
        <h2>Tips for New Miners</h2>
        <ol>
          <li>
            <strong>Always toggle auto-sell on</strong> so you never forget to sell. Type{' '}
            <code>/sellall</code> to toggle.
          </li>
          <li><strong>Mine non-stop</strong> to keep your streak bonus maxed. Even a few seconds of pause resets it.</li>
          <li><strong>Go to the highest mine you have unlocked.</strong> Richer ores = more money per block.</li>
          <li><strong>Buy enchants early.</strong> Even cheap enchants like Denarius Boost and Auctoritas Boost pay for themselves fast.</li>
          <li><strong>Use <code>/next</code></strong> if you are ever unsure what to do — it will tell you whether to mine, rank up, or prestige.</li>
          <li><strong>Try the PVP Mine</strong> once you have good gear — it has the richest ores in the game but other players can kill you.</li>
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
