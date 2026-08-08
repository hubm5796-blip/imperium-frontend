import type { Metadata } from 'next';
import WikiArticle, { WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['frequently-asked'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

type QA = { q: string; a: string };
type Section = { title: string; items: QA[] };

const SECTIONS: Section[] = [
  {
    title: 'Getting Started',
    items: [
      {
        q: 'How do I join the server?',
        a: 'In Minecraft Java Edition, open Multiplayer, click Add Server, and enter play.imperiummc.net. Bedrock players (phones, consoles, Windows 10/11) can join through Geyser — see the Bedrock Guide for exact steps.',
      },
      {
        q: 'I just spawned. What do I do first?',
        a: 'Type /mines, pick Mine I, and hold left-click to mine blocks. They fly into your Sarcina automatically. Type /sellall to sell them for Denarius, then /rank to see how much the next rank costs. /next is your always-available hint button.',
      },
      {
        q: 'What command should I memorize first?',
        a: '/menu. It opens the main menu and every other system is reachable from it. After that: /mines, /sellall, /rank, /next, and /help.',
      },
      {
        q: 'Where is my pickaxe?',
        a: 'You spawn with one. If you ever lose it, type /pickaxe to reclaim it instantly with all enchants and levels intact. You can also grab a starter pickaxe from /kit (the Tiro\'s Kit).',
      },
    ],
  },
  {
    title: 'Pickaxes & Mining',
    items: [
      {
        q: 'Do I lose my pickaxe if I die?',
        a: 'No. Prison pickaxes are soulbound — they cannot be dropped, traded, or permanently lost. They even auto-repair. If one goes missing from your inventory, /pickaxe brings it back.',
      },
      {
        q: 'Only diamond and netherite pickaxes can hold enchants?',
        a: 'Correct. Only DIAMOND and NETHERITE pickaxes count as prison pickaxes. A wood or iron pickaxe works for basic mining but cannot be enchanted.',
      },
      {
        q: 'Why is my income so low?',
        a: 'Usually one of three things: (1) auto-sell is off — toggle it with /sellall; (2) you have no income enchants — buy Denarius Boost and Auctoritas Boost from /enchant; (3) your mining streak reset — keep mining without 8-second pauses.',
      },
      {
        q: 'How do I mine faster?',
        a: 'Buy mining-speed enchants, level up your pickaxe, join a legion with the Mining Boost upgrade, pop a Mining Speed Booster, and unlock the Super Breaker ability (sneak-right-click with pickaxe).',
      },
    ],
  },
  {
    title: 'Ranks & Prestige',
    items: [
      {
        q: 'How do I rank up?',
        a: 'Mine blocks, sell them with /sellall for Denarius, then type /rankup when you can afford the next rank. /rank shows your current rank, the next rank, and the cost.',
      },
      {
        q: 'What happens when I prestige?',
        a: 'You reset to Rank 1 but gain permanent multipliers (sell, token, mining, XP), an extra enchant slot, and a prestige title. Your pickaxe, enchants, currencies, cosmetics, legion, and vault are all kept. See the Prestige article.',
      },
      {
        q: 'Should I save my Aureus for /rankskip or prestige?',
        a: 'Prestige. /rankskip skips a single rank; prestige grants permanent power that compounds across every future rank. Save /rankskip for one-off jumps past tedious ranks.',
      },
    ],
  },
  {
    title: 'Economy & Money',
    items: [
      {
        q: 'What are the four currencies?',
        a: 'Denarius (money, from mining), Auctoritas (tokens, for enchants), Civitas (red beacons, for legions), and Aureus (premium, from voting/crates/store). See the Economy article.',
      },
      {
        q: 'How do I get Aureus for free?',
        a: 'Vote daily (top 5 voters each month win Aureus), open crates (some drop Aureus), reach major prestige milestones, and claim monthly rewards. Voting is the most reliable free source.',
      },
      {
        q: 'Is there a tax on my money?',
        a: 'Only on balances of 100,000 Denarius or more, assessed once per hour. Below that, you pay zero. There is also a small 3% transfer tax on /pay and auction sales to keep the economy healthy.',
      },
      {
        q: 'How do I trade with another player?',
        a: 'Stand near them and type /trade <player>. Use the two-confirmation window to swap items and money safely. For just sending Denarius, use /pay <player> <amount>.',
      },
    ],
  },
  {
    title: 'Crates & Keys',
    items: [
      {
        q: 'How do I get crate keys?',
        a: 'Vote (every vote gives a Vote Crate Key), reach monthly vote milestones, be online for Vote Parties, open other crates (some drop keys), buy from the store, or receive them from events.',
      },
      {
        q: 'Is there a pity system?',
        a: 'Yes. After 50 crate opens without a rare reward, your next open is guaranteed to be rare. Type /crate luck to see your pity progress.',
      },
      {
        q: 'Should I save keys or open them as I get them?',
        a: 'Save them for bulk opening. Bulk opens still count each individual open toward pity, and stacking a Crate Luck Booster on top makes a pile of keys much more reliable.',
      },
    ],
  },
  {
    title: 'Legions & Community',
    items: [
      {
        q: 'Should I join a Legion?',
        a: 'Yes, as early as possible. Even a small legion\'s permanent boosters (money, tokens, mining speed) beat playing solo, and the shared vault and weekly Aureus payouts are huge. Find one in Discord or chat.',
      },
      {
        q: 'How do I create a Legion?',
        a: 'Type /legion create <name>. It costs 50,000 Civitas. You become its Leader and can invite players, buy upgrades with Civitas, and compete for weekly Aureus payouts.',
      },
      {
        q: 'Is PvP required?',
        a: 'No. PvP is opt-in and concentrated in the PVP Mine. Spawn and most public mines are safe zones. You can play for years without ever swinging a sword at another player.',
      },
    ],
  },
  {
    title: 'Technical & Account',
    items: [
      {
        q: 'Can I play from Bedrock (phone/console)?',
        a: 'Yes. Imperium runs Geyser, so Bedrock players join with no extra software. See the Bedrock Guide for the exact server address and controls.',
      },
      {
        q: 'How do I link my Discord?',
        a: 'Type /link in-game to get a 6-character code, then enter it on the website dashboard or run /link <code> in Discord. Linking unlocks full dashboard access.',
      },
      {
        q: 'I was banned. How do I appeal?',
        a: 'Type /appeal <reason> in-game (if you can connect) or open an appeal in our Discord. Provide your username, the ban reason if you know it, and your case.',
      },
      {
        q: 'The game lags. What can I do?',
        a: 'Try /texturequality low if you use the cosmetics pack, lower your render distance, and check /ping to see your latency and the server TPS. If it persists, ask in Discord — staff monitor performance.',
      },
    ],
  },
];

export default function FrequentlyAskedPage() {
  return (
    <WikiArticle article={article}>
      <p>
        The questions every new citizen asks, answered. Skim the sections below, or use{' '}
        <code>/help</code> and <code>/next</code> in-game for instant guidance. Still stuck? Our
        Discord community answers questions around the clock.
      </p>

      <WikiNote icon="help">
        <p>
          <strong>Just want the basics?</strong> Memorize <code>/menu</code>,{' '}
          <code>/mines</code>, <code>/sellall</code>, <code>/rank</code>, and{' '}
          <code>/next</code>. Everything else is reachable from <code>/menu</code>.
        </p>
      </WikiNote>

      {SECTIONS.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.items.map((item, i) => (
            <div key={i} style={{ marginBottom: '1.5rem' }}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </section>
      ))}

      <section>
        <h2>Where to Get More Help</h2>
        <ul>
          <li><strong>In-game:</strong> <code>/help</code> for the browsable help menu, <code>/next</code> for a hint on what to do, <code>/wiki</code> to open this wiki in your browser.</li>
          <li><strong>Discord:</strong> the community and staff answer questions 24/7. Use the in-game <code>/discord</code> command for the invite link.</li>
          <li><strong>This wiki:</strong> browse the full <a href="/wiki">article list</a> — every system has its own deep-dive page.</li>
          <li><strong>Staff:</strong> for rule violations, scams, or account issues, open a ticket in Discord. For bans, use <code>/appeal</code>.</li>
        </ul>
        <WikiNote icon="sparkles">
          <p>
            <strong>Pro tip:</strong> when asking for help in chat or Discord, mention your rank,
            prestige, and what you were doing when the problem happened. Context gets you faster,
            better answers.
          </p>
        </WikiNote>
      </section>
    </WikiArticle>
  );
}
