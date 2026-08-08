import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['cosmetics'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const TYPES: { type: string; desc: string }[] = [
  { type: 'Trails', desc: 'Particles follow you as you walk (fire, hearts, rainbows, lightning, etc.).' },
  { type: 'Hats', desc: 'Wear a special item on your head.' },
  { type: 'Kill Effects', desc: 'A burst of particles plays when you kill another player in PVP.' },
  { type: 'Mine Effects', desc: 'Sparkly effects play when you mine a block.' },
  { type: 'Pickaxe Skins', desc: 'Changes the appearance of your pickaxe.' },
  { type: 'Tags', desc: 'A prefix shown before your name in chat (like [Aurarius]).' },
  { type: 'Capes', desc: 'Wear a custom cape.' },
  { type: 'Pets', desc: 'A small creature that follows you around.' },
  { type: 'Fireworks', desc: 'Custom firework effects.' },
  { type: 'Prestige Titles', desc: 'Special titles for reaching prestige levels.' },
];

const SOURCES: { source: string; how: string }[] = [
  { source: 'Store', how: 'Buy cosmetics at store.imperiummc.net.' },
  { source: 'Crates', how: 'Many crates reward exclusive cosmetics.' },
  { source: 'Achievements', how: 'Unlock some cosmetics by completing achievements.' },
  { source: 'Voting milestones', how: 'The 100-vote milestone grants a Voter cosmetic.' },
  { source: 'Prestige', how: 'Reaching prestige levels grants special prestige titles.' },
  { source: 'PVP kills', how: 'Some trails unlock at kill milestones (25, 50 kills).' },
  { source: 'Events', how: 'Limited-time cosmetics during holiday events.' },
];

const TRAILS: { trail: string; particle: string; unlock: string }[] = [
  { trail: "Vulcan's Wake", particle: 'Fire', unlock: 'Available to everyone' },
  { trail: "Venus' Wake", particle: 'Hearts', unlock: 'Available to everyone' },
  { trail: "Minerva's Wake", particle: 'Enchant glyphs', unlock: 'Available to everyone' },
  { trail: "Apollo's Wake", particle: 'Musical notes', unlock: 'Available to everyone' },
  { trail: "Boreas' Wake", particle: 'Snowflakes', unlock: 'Prestige 1' },
  { trail: "Caelum's Wake", particle: 'Clouds', unlock: 'Prestige 1' },
  { trail: "Iris' Wake", particle: 'Rainbow', unlock: 'Prestige 2' },
  { trail: "Draco's Wake", particle: 'Dragon breath', unlock: 'Prestige 3' },
  { trail: "Orcus' Wake", particle: 'Soul fire', unlock: 'Prestige 4' },
  { trail: "Pluto's Wake", particle: 'Portal energy', unlock: 'Prestige 5' },
  { trail: "Aetna's Wake", particle: 'Lava drips', unlock: 'Prestige 6' },
  { trail: "Jupiter's Wake", particle: 'Electric sparks', unlock: 'Prestige 7' },
  { trail: "Manes' Wake", particle: 'Totem energy', unlock: 'Prestige 8' },
  { trail: "Mars' Wake", particle: 'Critical hit sparks', unlock: '50 PVP kills' },
  { trail: "Circe's Wake", particle: 'Witch bubbles', unlock: '25 PVP kills' },
];

const TAGS: { rarity: string; examples: string }[] = [
  { rarity: 'Common', examples: 'Prisoner, Fossor, Operarius, Industria, Tiro' },
  { rarity: 'Uncommon', examples: 'Manus Ferrea (Iron Fist), Aurarius (Gold Rush), Gemmarius (Diamond Cutter), Noctua (Night Owl), Cursor (Speedrunner)' },
  { rarity: 'Rare / Epic / Legendary / Mythic', examples: 'Higher-tier tags unlocked through gameplay, crates, or the store' },
];

const EQUIP_CMDS: { cmd: string; opens: string }[] = [
  { cmd: '/cosmetics', opens: 'The full cosmetics menu.' },
  { cmd: '/tags', opens: 'Just the tags menu.' },
  { cmd: '/cape', opens: 'Just the cape menu.' },
  { cmd: '/pet', opens: 'Just the pet menu.' },
];

export default function CosmeticsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Cosmetics are <strong>visual-only</strong> customizations. They do not make you stronger —
        they make you look cool. Trails, tags, pickaxe skins, capes, kill effects, and more.
      </p>

      <section>
        <h2>What Cosmetics Are</h2>
        <p>
          Cosmetics change how you <strong>look</strong>, not how you play. They are purely for fun
          and showing off. None of them give a gameplay advantage.
        </p>
        <p>
          You can mix and match many cosmetics at once — for example, a fire trail, a diamond
          pickaxe skin, and a chat tag all together.
        </p>
      </section>

      <section>
        <h2>Types of Cosmetics</h2>
        <WikiTable head={['Type', 'What it does']}>
          {TYPES.map((t) => (
            <tr key={t.type}>
              <td><strong>{t.type}</strong></td>
              <td>{t.desc}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>How to Get Cosmetics</h2>
        <WikiTable head={['Source', 'How']}>
          {SOURCES.map((s) => (
            <tr key={s.source}>
              <td><strong>{s.source}</strong></td>
              <td>{s.how}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Trails (Walking Particles)</h2>
        <p>
          Trails are the most popular cosmetic. They leave a stream of particles wherever you walk.
        </p>
        <h3>Examples (by name)</h3>
        <WikiTable head={['Trail', 'Particle', 'How to unlock']}>
          {TRAILS.map((t) => (
            <tr key={t.trail}>
              <td><strong>{t.trail}</strong></td>
              <td>{t.particle}</td>
              <td>{t.unlock}</td>
            </tr>
          ))}
        </WikiTable>
        <p>There are also <strong>donor-exclusive trails</strong> that come with donor ranks.</p>
      </section>

      <section>
        <h2>Tags (Chat Prefixes)</h2>
        <p>
          Tags are short labels shown before your name in chat. They show off your rank,
          achievements, or style.
        </p>
        <h3>Examples by rarity</h3>
        <WikiTable head={['Rarity', 'Example tags']}>
          {TAGS.map((t) => (
            <tr key={t.rarity}>
              <td><strong>{t.rarity}</strong></td>
              <td>{t.examples}</td>
            </tr>
          ))}
        </WikiTable>
        <h3>How to equip a tag</h3>
        <ol>
          <li>Type <code>/tags</code> to open the tags menu.</li>
          <li>Click the tag you want to wear.</li>
          <li>It shows in chat before your name.</li>
        </ol>
        <p>You can switch tags any time. Some tags are permanent unlocks; others you earn through gameplay.</p>
      </section>

      <section>
        <h2>Pickaxe Skins</h2>
        <p>
          Pickaxe skins change the <strong>appearance</strong> of your pickaxe (the item in your
          hand). Your pickaxe keeps all its enchants and stats — the skin is purely visual.
        </p>
        <ul>
          <li>Type <code>/pickaxe</code> and look for the skins section, or use the cosmetics menu.</li>
          <li>Skins come from the store, crates, and achievements.</li>
          <li>There is a huge <strong>skin catalog</strong> (thousands of skins) available via the optional cosmetics pack.</li>
        </ul>
        <h3>The cosmetics pack (large download)</h3>
        <p>
          There is a separate, larger texture pack with thousands of item skins. It is{' '}
          <strong>optional</strong> and a big download.
        </p>
        <ul>
          <li>Type <code>/cosmeticspack</code> to download it.</li>
          <li>Only do this on a fast connection — it is large.</li>
          <li>You can decline it and still play normally.</li>
        </ul>
      </section>

      <section>
        <h2>Capes</h2>
        <p>
          Capes are worn on your back. They are visible to other players who have the same pack
          loaded.
        </p>
        <ul>
          <li>Type <code>/cape</code> to open the cape menu.</li>
          <li>Equip or unequip capes you own.</li>
          <li>Capes come from the store, events, and achievements.</li>
        </ul>
      </section>

      <section>
        <h2>Pets</h2>
        <p>
          Pets are small creatures (or custom models) that follow you around. They are purely
          cosmetic — they do not fight or mine for you.
        </p>
        <ul>
          <li>Type <code>/pet</code> to open the pet menu.</li>
          <li>Equip a pet, level it up, or rename it.</li>
          <li>Pets come from crates, prestige rewards (Prestige 5 gives a random pet), and the store.</li>
        </ul>
      </section>

      <section>
        <h2>How to Equip Cosmetics</h2>
        <ol>
          <li>Type <code>/cosmetics</code> to open the main cosmetics menu.</li>
          <li>Browse by type (Trails, Hats, Kill Effects, etc.).</li>
          <li>Click anything you own to equip or unequip it.</li>
          <li>You can preview most cosmetics before equipping.</li>
        </ol>
        <h3>Other equip commands</h3>
        <WikiTable head={['Command', 'What it opens']}>
          {EQUIP_CMDS.map((c) => (
            <tr key={c.cmd}>
              <td><code>{c.cmd}</code></td>
              <td>{c.opens}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Tips</h2>
        <ol>
          <li><strong>Cosmetics never affect gameplay.</strong> Pick whatever looks coolest to you.</li>
          <li><strong>Mix and match.</strong> A trail + a tag + a cape + a pet is a great combo.</li>
          <li><strong>Save rare cosmetics for show.</strong> Mythic trails and prestige titles are status symbols.</li>
          <li><strong>Check <code>/tags</code> often.</strong> You unlock new tags as you progress and may not notice.</li>
          <li><strong>Prestige unlocks more cosmetics.</strong> Many of the best trails require prestige levels.</li>
        </ol>
        <WikiNote icon="sparkles">
          <p>
            Every cosmetic you earn or unlock is <strong>permanent</strong> and carries across all
            prestige runs forever. Your collection is a running trophy case of every climb you have
            completed.
          </p>
        </WikiNote>
      </section>
    </WikiArticle>
  );
}
