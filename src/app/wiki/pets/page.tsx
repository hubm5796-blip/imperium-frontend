import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['pets'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const EFFECT_TYPES: { type: string; what: string }[] = [
  { type: 'Money Percent', what: 'A flat bonus to Denarius earned per block mined (e.g. +5% money).' },
  { type: 'All Currency Percent', what: 'A bonus to every currency at once — Denarius, Auctoritas, and Civitas.' },
  { type: 'Dual Percent', what: 'Two bonuses combined, usually money + tokens (e.g. Legionary Eagle: +3% money, +2% Auctoritas).' },
  { type: 'Combo Money', what: 'Each consecutive block mined within 60s adds a stacking % bonus, capped (e.g. Combo Dragon caps at +50%).' },
  { type: 'Random Money Burst', what: 'Every N blocks, triggers a random multiplier burst (e.g. Chaos Monkey: 2-5× every 50 blocks).' },
  { type: 'Token Burst', what: 'Every N blocks, dumps a chunk of bonus Auctoritas (e.g. Thunder Bird: +25 tokens every 100 blocks).' },
  { type: 'Civitas Burst', what: 'Every N blocks, grants bonus Civitas (e.g. Crystal Spider: +1 Civitas every 20 blocks).' },
  { type: 'Timed All Percent', what: 'After a continuous mining session threshold, all income gains a bonus (e.g. Phoenix: +15% after 10 minutes).' },
  { type: 'Token Passive', what: 'Generates Auctoritas passively every minute while you are online — even while AFK.' },
  { type: 'Enchant Proc Percent', what: 'Increases your pickaxe&apos;s enchant proc rate (queried on demand by the enchant system).' },
  { type: 'PvP Money Percent', what: 'A bonus to Denarius earned from PvP kills (queried by the combat system).' },
  { type: 'Crate Luck Percent', what: 'Increases your luck on crate opens — better odds on the rare tiers (queried by the crate system).' },
  { type: 'Sell Price Percent', what: 'Increases the price shops pay when you sell (queried by the shop).' },
  { type: 'Mining Speed & Currency', what: 'Increases mining speed plus a currency bonus.' },
];

const XP_TABLE: { level: string; xp: string }[] = [
  { level: '1 → 2', xp: '100' },
  { level: '2 → 3', xp: '250' },
  { level: '3 → 4', xp: '500' },
  { level: '4 → 5', xp: '1,000' },
  { level: '5 → 6', xp: '2,000' },
  { level: '6 → 7', xp: '4,000' },
  { level: '7 → 8', xp: '7,500' },
  { level: '8 → 9', xp: '12,000' },
  { level: '9 → 10', xp: '20,000' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/pet', desc: 'Open the pet menu — equip, unequip, level, and rename your pets.' },
  { cmd: '/pets', desc: 'Alias for the pet menu.' },
  { cmd: '/cosmetics', desc: 'The full cosmetics menu — pets are one tab inside it.' },
];

const SOURCE_TABLE: { source: string; how: string }[] = [
  { source: 'Crates', how: 'Many crate tiers reward pets directly, including exclusive mythic pets.' },
  { source: 'Prestige rewards', how: 'Prestige 5 grants a random pet; higher prestiges can unlock more.' },
  { source: 'Store', how: 'Buy specific pets at store.imperiummc.net.' },
  { source: 'Events', how: 'Limited-time and seasonal pets during holiday events.' },
  { source: 'Achievements', how: 'Some pets unlock by completing collection milestones.' },
];

const SPOTLIGHT: { pet: string; rarity: string; effect: string }[] = [
  { pet: 'Lucky Rabbit', rarity: 'Common', effect: '+2% bonus money from every block mined. The starter pet.' },
  { pet: 'Golden Goose', rarity: 'Rare', effect: '+10% bonus money per block — the goose that lays golden blocks.' },
  { pet: 'Combo Dragon', rarity: 'Epic', effect: 'Each consecutive block within 60s adds +0.5% money (caps +50%).' },
  { pet: 'Phoenix', rarity: 'Legendary', effect: 'After 10 continuous minutes mining, all income gains +15%.' },
  { pet: 'Endgame Spirit', rarity: 'Legendary', effect: '+5% bonus to ALL currency income.' },
  { pet: 'Cerberus', rarity: 'Mythic', effect: 'Three heads, three bonuses: +5% money, +5% tokens, +5% Civitas.' },
  { pet: 'Imperial Pegasus', rarity: 'Mythic', effect: '+15% mining speed, +3% all currency.' },
  { pet: 'Colossus Golem', rarity: 'Mythic', effect: '+8% money, reduces all damage taken by 10%.' },
  { pet: 'Augustus&apos;s Eagle', rarity: 'Legendary', effect: '+6% money and +4% Auctoritas per block.' },
  { pet: 'Croesus&apos; Legacy', rarity: '—', effect: 'Reserved for the rarest economy pets — see gems for the matching gemma.' },
];

export default function PetsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Pets are companions that follow you through the mines and grant a passive bonus while
        active. Unlike pure cosmetics, <strong>every pet has a real gameplay effect</strong> —
        extra money per block, passive tokens, crate luck, PvP bonuses, and more. You can own many
        pets but only <strong>one</strong> is active at a time. Level them up to magnify their
        effect.
      </p>

      <section>
        <h2>What Pets Do</h2>
        <p>
          A pet grants its effect while it is your <strong>active</strong> pet (set via{' '}
          <code>/pet</code>). Most effects fire as you mine blocks in a mine world; a few
          (passive token generation, sell price, crate luck, enchant proc, PvP money) are queried
          on demand by the system that needs them. Pets are persistent across login, death, and
          respawn — your active pet re-summons automatically.
        </p>
        <p>
          Visually, your active pet spawns as a small marker wearing its emblem as a helmet,
          trailing just behind you. It is invulnerable, marker-tagged, and excluded from combat —
          purely a visual cue that your bonus is live.
        </p>
      </section>

      <section>
        <h2>Effect Types</h2>
        <p>
          Pets are defined entirely in <code>pets.yml</code>, so the catalog grows over time. Every
          pet maps to one of these effect archetypes:
        </p>
        <WikiTable head={['Effect Type', 'What it does']}>
          {EFFECT_TYPES.map((e) => (
            <tr key={e.type}>
              <td><strong>{e.type}</strong></td>
              <td>{e.what}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>How to Get Pets</h2>
        <WikiTable head={['Source', 'How']}>
          {SOURCE_TABLE.map((s) => (
            <tr key={s.source}>
              <td><strong>{s.source}</strong></td>
              <td>{s.how}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Leveling Pets</h2>
        <p>
          Every active pet gains <strong>+1 XP per block mined</strong> in a mine world. Each level
          multiplies the pet&apos;s effect by <strong>+25%</strong> — a Level 10 Golden Goose gives
          a much bigger bonus than a Level 1 Golden Goose. The level multiplier formula is{' '}
          <code>1.0 + (level − 1) × 0.25</code>.
        </p>
        <p>The XP required to advance each level:</p>
        <WikiTable head={['Level Up', 'XP Required']}>
          {XP_TABLE.map((x) => (
            <tr key={x.level}>
              <td><strong>{x.level}</strong></td>
              <td><code>{x.xp}</code></td>
            </tr>
          ))}
        </WikiTable>
        <p>
          The maximum pet level is <strong>10</strong>. Reaching it on a rare or mythic pet is a
          serious long-term investment — pick a pet that matches your playstyle and stick with it.
        </p>
      </section>

      <section>
        <h2>Commands</h2>
        <WikiTable head={['Command', 'What it opens']}>
          {COMMANDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Pet Spotlight</h2>
        <p>
          With 50+ pets across Common, Uncommon, Rare, Epic, Legendary, and Mythic rarities, here
          are some standout companions to look out for:
        </p>
        <WikiTable head={['Pet', 'Rarity', 'Effect']}>
          {SPOTLIGHT.map((p) => (
            <tr key={p.pet}>
              <td><strong>{p.pet}</strong></td>
              <td>{p.rarity}</td>
              <td>{p.effect}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          The full menagerie spans Roman military animals (War Elephant, Cavalry Horse, Eagle
          Scout), mythological beasts (Griffin, Hydra, Chimera, Kraken), historical figures&apos;
          companions (Caesar&apos;s Horse, Cleopatra&apos;s Cat, Nero&apos;s Lyre Bird), and even
          sea creatures and insects sacred to the gods. Each one is named and themed for the world
          of Rome.
        </p>
      </section>

      <section>
        <h2>Equipping &amp; Managing</h2>
        <ol>
          <li>Type <code>/pet</code> to open the pet menu.</li>
          <li>Browse pets you have unlocked. Locked pets show their source.</li>
          <li>Click an owned pet to make it your active companion. The follower spawns behind you.</li>
          <li>Click the active pet (or use the unequip slot) to dismiss it.</li>
          <li>The same menu lets you view each pet&apos;s level and XP progress.</li>
        </ol>
        <WikiNote icon="sparkles">
          <p>
            When you unlock your <strong>first</strong> pet, it is automatically equipped. After
            that, you choose which companion is active. Only one pet&apos;s effect applies at a
            time, so the decision matters.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Match the pet to your loop.</strong> Mining for money? Golden Goose or Baby Dragon. AFK? Automaton Drone or Carrier Pigeon for passive tokens. Pushing crates? Oracle Serpent or Golden Scarab for luck.</li>
          <li><strong>PvP pets only pay in the PVP Mine.</strong> Imperial Lion, Cerberus Pup, and Caligula&apos;s Stallion give bonuses only on PvP kills.</li>
          <li><strong>Level one pet at a time.</strong> XP goes only to your active pet, so swapping constantly slows everyone down.</li>
          <li><strong>Combo pets reward pace.</strong> Combo Dragon and Macedonian Hound want you mining quickly — pause for 60s and the combo resets.</li>
          <li><strong>Pets stack with skills and gemmae.</strong> A maxed Golden Goose + Mercatura sell perks + a Gemma of Fortuna is how the richest citizens mine.</li>
          <li><strong>Token Passive pets are the AFK engine.</strong> Equip one before you go offline — well, online-AFK — and the Auctoritas trickles in.</li>
        </ol>
        <WikiNote icon="star">
          <p>
            Pets are the single most impactful passive system in Imperium. A maxed mythic pet can
            more than double a specific income stream — pick the one that funds your next goal,
            whether that is a prestige, a crate binge, or a PvP killing spree.
          </p>
        </WikiNote>
      </section>
    </WikiArticle>
  );
}
