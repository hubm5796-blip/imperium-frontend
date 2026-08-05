import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'FAQ, Questions from the Forum',
  description:
    'Comprehensive Imperium FAQ: how to join, supported versions (1.8–26.2) and all Bedrock devices, ranks, enchants, the 8 prestige eras, the four currencies, and the supporter store.',
  alternates: { canonical: '/faq' },
};

type QA = { q: string; a: string };

const CATEGORIES: { name: string; blurb: string; icon: string; items: QA[] }[] = [
  {
    name: 'Getting Started',
    blurb: 'Your first steps into the empire.',
    icon: '🏛️',
    items: [
      {
        q: 'What is Imperium?',
        a: 'Imperium is a free, Rome-themed OP prison Minecraft server built around grind-based progression, a true player economy, skill-based PvP, branching faction story, 8 prestige eras, and persistent cosmetics, with a supporter store full of perks that enhance your journey.',
      },
      {
        q: 'How do I join the server?',
        a: 'Launch Minecraft Java Edition, open the Direct Connect or multiplayer menu, and add the Imperium network. Once the realm launches in 2026, the exact address appears on the homepage and in our Discord. Bedrock players join through Geyser, see the Bedrock questions below.',
      },
      {
        q: 'What version of Minecraft do I need?',
        a: 'Imperium runs on Paper 26.2 and accepts every Java client from 1.8 through 26.2. You can connect with virtually any Java release of the last decade; we translate each version automatically so everyone plays together.',
      },
      {
        q: 'Can Bedrock players join?',
        a: 'Yes. Geyser bridges every Bedrock device to the Java server, Windows 10/11, Xbox, PlayStation, Switch, Android, and iOS can all connect using the Bedrock connect address. No Java account required.',
      },
      {
        q: 'What are the basic controls?',
        a: 'Standard Minecraft controls apply. Use /spawn to return to the forum, /mines to warp between mining tiers, /shop and /marketplace to trade, /cosmetics to equip flair, and /help for the full command list. Most actions also have clickable NPCs and menus.',
      },
      {
        q: 'Is it free to play?',
        a: 'Completely. There is no purchase required to access the full game, climb every rank, earn every currency, and reach the top of every leaderboard. The store offers cosmetics and convenience perks that enhance your experience, supporting the server is entirely optional.',
      },
    ],
  },
  {
    name: 'Gameplay',
    blurb: 'Ranks, enchants, prestige, and the climb.',
    icon: '⛏️',
    items: [
      {
        q: 'How do ranks work?',
        a: 'There are ten ranks at launch (I–X), with plans to expand to 100 over time. Each rank increases your currency multiplier and gates new content. You climb by paying the Denarius unlock cost, earned entirely in-game, never bought with real money.',
      },
      {
        q: 'What are enchants?',
        a: 'Imperium ships 126 bespoke enchantments themed to Roman lore, from Mars\u2019 Fury to Vulcan\u2019s Forge. Each has real gameplay impact on your pickaxe, armor, and weapons, and every enchant is earned in-game. Mix and match to build your ideal loadout.',
      },
      {
        q: 'How do I prestige?',
        a: 'Once you reach the top rank, you can prestige to restart the climb. There are 8 prestige eras, each a new historical period of Rome, from the Early Republic (Prestige 1) to the Byzantine Ascendancy (Prestige 8). Your cosmetics and era badges carry forward forever.',
      },
      {
        q: 'Any mining tips for a new citizen?',
        a: 'Focus on clearing full sections of each mine for bonus payouts, keep your pickaxe enchanted and upgraded, and sell ore through the player marketplace for better prices than the NPC vendor. Higher ranks pay more per block, so reinvest early earnings into the next rank unlock.',
      },
      {
        q: 'How does PvP work?',
        a: 'PvP is skill-based and balanced. Enter the arena for 1v1 duels or free-for-all brawls; kill/death ratios are tracked across seasons and tournaments. Your reflexes and build decide every fight, the arena rewards skill above all else.',
      },
      {
        q: 'What is the branching story?',
        a: 'Choose between four rival factions. Your decisions lock and unlock content, rewrite the fate of Rome across 50 story chapters, and grant unique faction cosmetics. The story reacts to the collective choices of the player base.',
      },
      {
        q: 'Are there quests?',
        a: 'Yes, daily, weekly, and story quests reward all four currencies. Quests guide new players through the ranks and give veterans steady goals between prestige runs.',
      },
    ],
  },
  {
    name: 'Economy',
    blurb: 'Four currencies, one living empire.',
    icon: '◈',
    items: [
      {
        q: 'What currencies exist?',
        a: 'Four: Denarius (daily trade), Auctoritas (influence, spent on cosmetics and unlocks), Civitas (civic contribution, funding your legion and weekly payouts), and Aureus (prestige gold, used for crate keys and rare items). Each is earned through a different kind of effort.',
      },
      {
        q: 'How do I earn currency?',
        a: 'Mine blocks for Denarius, win PvP and complete achievements for Auctoritas, contribute to your legion for Civitas, and hit milestones for Aureus. Coins flow from gameplay, and supporter tiers also grant monthly Aureus as a perk.',
      },
      {
        q: 'Is there a bank system?',
        a: 'Yes. The imperial bank lets you store Denarius securely, earn interest over time, and protect your wealth from PvP looting. Vault slots expand with rank, and convenience-tier store perks can add extra slots to your vault.',
      },
      {
        q: 'How does the trade exchange work?',
        a: 'The marketplace is entirely player-run. You list items for sale at any price you choose, browse other citizens\u2019 listings, haggle, and build a merchant empire. Prices reflect real supply and demand, the store never sets or overrides them.',
      },
      {
        q: 'Can I trade between currencies?',
        a: 'Some currencies convert through specific actions (for example, Civitas funds legion payouts that members receive), but there is no direct pay-to-convert button. Each currency keeps its distinct role so the economy stays balanced.',
      },
    ],
  },
  {
    name: 'Social',
    blurb: 'Legions, marriage, friends, and mentorship.',
    icon: '🛡️',
    items: [
      {
        q: 'How do I join a legion?',
        a: 'Legions are player-run guilds. Use /legions to browse open legions, read their charters, and apply, or found your own once you meet the requirement. Legion membership unlocks Civitas payouts, group events, and shared goals.',
      },
      {
        q: 'Can players marry?',
        a: 'Yes. The marriage system lets two citizens formally bond, share a private chat channel, teleport to one another, and earn joint bonuses. It is purely a social feature with no gameplay power attached.',
      },
      {
        q: 'Is there a friends list?',
        a: 'Yes, /friend add lets you build a friends list, see who is online, and warp to friends across the server. Friends also appear in your dashboard social panel once you have linked your account.',
      },
      {
        q: 'Is there a mentorship system?',
        a: 'Veterans can take on newer citizens as mentees, guiding them through the early ranks. Mentors earn Civitas for helping mentees reach milestones, giving high-rank players a reason to teach and welcome newcomers.',
      },
      {
        q: 'How do I link my Discord and Minecraft?',
        a: 'Once your web account is created, use the Link Discord and Link Minecraft pages in your dashboard to connect both identities. Linking unlocks cross-platform chat, role sync, and account recovery.',
      },
    ],
  },
  {
    name: 'Technical',
    blurb: 'Versions, devices, and chat translation.',
    icon: '⚙️',
    items: [
      {
        q: 'Which Java versions are supported?',
        a: 'Every Java release from 1.8 through 26.2. We run Paper 26.2 on the backend and translate every client version so players on old and new clients share one world.',
      },
      {
        q: 'Which Bedrock devices can connect?',
        a: 'All of them, Windows 10/11, Xbox One and Series X|S, PlayStation 4 and 5, Nintendo Switch, and Android and iOS phones and tablets. Geyser bridges each device to the Java server with no extra software on console and mobile.',
      },
      {
        q: 'Does the chat auto-translate?',
        a: 'Yes. Chat auto-translates between 45 supported languages in real time, so citizens from anywhere in the world can talk together. You can pin your preferred language in your account settings.',
      },
      {
        q: 'Do I need any mods or resource packs?',
        a: 'No. Imperium is fully vanilla-client compatible. Optional resource packs add cosmetic flair, but everything works on a clean install of any supported Minecraft version.',
      },
      {
        q: 'What is the server backend built on?',
        a: 'The plugin is written in Kotlin on Paper 26.2, backed by PostgreSQL for persistence, Redis for caching and leaderboards, and Geyser for Bedrock crossplay. The website is a Next.js app talking to the same data layer.',
      },
    ],
  },
  {
    name: 'Store',
    blurb: 'Cosmetics, convenience, and supporter perks.',
    icon: '✦',
    items: [
      {
        q: 'What payment methods are accepted?',
        a: 'PayNow supports 120+ payment methods worldwide, including major credit and debit cards, PayPal, Apple Pay, Google Pay, and a wide range of regional options. The exact methods shown at checkout depend on your country.',
      },
      {
        q: 'What is the refund policy?',
        a: 'All purchases are final and non-refundable, including chargebacks, filing a chargeback will result in account termination. If a purchase was made fraudulently or in error, contact support through the dashboard ticket system within 48 hours. See the Refund Policy page for full details.',
      },
      {
        q: 'Is everything EULA compliant?',
        a: 'Yes. Imperium complies with the Minecraft EULA and Mojang\u2019s Commercial Usage Guidelines. The store offers cosmetics and convenience perks, supporter tiers that grant sell bonuses, boosters, auto-sell, and monthly Aureus. We are not affiliated with Mojang AB or Microsoft.',
      },
      {
        q: 'What exactly does the store sell?',
        a: 'Imperial cosmetics (crowns, cloaks, laurels, auras), particle packs, pickaxe skins, cell themes, gadget tools, and convenience perks like extra vault slots and /hat access. Supporter tiers also bundle sell bonuses, boosters, auto-sell, and monthly Aureus to enhance your progression.',
      },
      {
        q: 'Do cosmetics carry over after prestige?',
        a: 'Yes. Every cosmetic you earn or unlock is permanent and carries across all 8 eras forever. Your collection is a running trophy case of every climb you have completed.',
      },
    ],
  },
];

const TOTAL_QS = CATEGORIES.reduce((n, c) => n + c.items.length, 0);

export default function FaqPage() {
  return (
    <SiteLayout>
      <Styles
        css={`
          .page-head {
            text-align: center;
            max-width: 760px;
            margin: 0 auto 1.5rem;
          }
          .page-title {
            font-size: clamp(2.25rem, 6vw, 3.5rem);
            font-weight: 900;
            margin-bottom: 1rem;
          }
          .page-lead {
            font-size: 1.1rem;
            color: var(--text-muted);
            line-height: 1.75;
          }
          .qa-count {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            margin-top: 1.25rem;
          }
          .toc {
            display: grid;
            gap: 0.85rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
            max-width: 980px;
            margin: 0 auto 4rem;
          }
          .toc-card {
            display: flex;
            flex-direction: column;
            gap: 0.4rem;
            padding: 1.1rem 1.25rem;
          }
          .toc-icon {
            font-size: 1.4rem;
            line-height: 1;
          }
          .toc-name {
            font-family: var(--font-display);
            font-size: 1rem;
            font-weight: 700;
            color: var(--imperium-gold);
          }
          .toc-count {
            font-family: var(--font-mono);
            font-size: 0.78rem;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.06em;
          }
          .cat-section {
            max-width: 920px;
            margin: 0 auto 4rem;
            scroll-margin-top: 90px;
          }
          .cat-head {
            display: flex;
            align-items: baseline;
            gap: 0.85rem;
            margin-bottom: 1.5rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid var(--border-strong);
          }
          .cat-icon {
            font-size: 1.6rem;
            line-height: 1;
          }
          .cat-title {
            font-size: clamp(1.5rem, 3vw, 2rem);
            font-weight: 800;
          }
          .cat-blurb {
            margin-left: auto;
            color: var(--text-muted);
            font-size: 0.92rem;
            text-align: right;
            max-width: 320px;
          }
          @media (max-width: 640px) {
            .cat-blurb { display: none; }
          }
          .faq-list {
            display: flex;
            flex-direction: column;
            gap: 0.85rem;
          }
          .faq-item {
            padding: 1.15rem 1.4rem;
            cursor: pointer;
            background: var(--bg-card);
          }
          .faq-item[open] {
            border-color: var(--border-strong);
            box-shadow: 0 12px 30px -18px rgba(0, 0, 0, 0.7);
          }
          .faq-q {
            font-family: var(--font-display);
            font-weight: 700;
            font-size: 1.02rem;
            color: var(--imperium-gold);
            list-style: none;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1rem;
          }
          .faq-q::-webkit-details-marker { display: none; }
          .faq-q::after {
            content: '+';
            color: var(--imperium-gold-dark);
            font-family: var(--font-body);
            font-size: 1.4rem;
            font-weight: 400;
            line-height: 1;
            transition: transform var(--transition);
            flex-shrink: 0;
          }
          .faq-item[open] .faq-q::after { transform: rotate(45deg); color: var(--imperium-gold); }
          .faq-a {
            color: var(--text-muted);
            line-height: 1.75;
            margin-top: 0.85rem;
            font-size: 0.95rem;
          }
          .still-help {
            text-align: center;
            max-width: 640px;
            margin: 0 auto;
            padding: clamp(2rem, 5vw, 3rem);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.75rem;
          }
          .still-help h2 {
            font-size: clamp(1.4rem, 3vw, 1.9rem);
            font-weight: 900;
          }
          .still-help p {
            color: var(--text-muted);
            line-height: 1.7;
          }
          .still-cta {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
            justify-content: center;
            margin-top: 0.5rem;
          }
        `}
      />

      {/* Header */}
      <section className="page-head">
        <Reveal>
          <span className="eyebrow">FAQ</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="page-title">
            Questions from the <span className="text-gradient-gold">Forum</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="page-lead">
            Everything you need to know before joining the empire, from your first block mined to your
            first prestige. Can&apos;t find your answer? Reach out on Discord.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <span className="qa-count">
            <span className="chip">{TOTAL_QS} Questions</span>
            <span className="chip">{CATEGORIES.length} Categories</span>
          </span>
        </Reveal>
      </section>

      {/* Category index */}
      <Reveal>
        <nav className="toc" aria-label="FAQ categories">
          {CATEGORIES.map((cat) => (
            <a key={cat.name} href={`#faq-${slug(cat.name)}`} className="card card-hover toc-card">
              <span className="toc-icon" aria-hidden>
                {cat.icon}
              </span>
              <span className="toc-name">{cat.name}</span>
              <span className="toc-count">{cat.items.length} Questions</span>
            </a>
          ))}
        </nav>
      </Reveal>

      {/* Categories */}
      {CATEGORIES.map((cat) => (
        <section key={cat.name} id={`faq-${slug(cat.name)}`} className="cat-section">
          <Reveal className="cat-head">
            <span className="cat-icon" aria-hidden>
              {cat.icon}
            </span>
            <h2 className="cat-title">{cat.name}</h2>
            <span className="cat-blurb">{cat.blurb}</span>
          </Reveal>
          <Reveal delay={80}>
            <div className="faq-list">
              {cat.items.map((item) => (
                <details key={item.q} className="card faq-item">
                  <summary className="faq-q">{item.q}</summary>
                  <p className="faq-a">{item.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </section>
      ))}

      {/* Still need help */}
      <Reveal>
        <section className="card still-help">
          <h2>Still seeking counsel?</h2>
          <p>
            Our legates and citizens answer questions around the clock in the Discord forum. Drop in,
            introduce yourself, and a veteran will point you the right way.
          </p>
          <div className="still-cta">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Ask on Discord
            </a>
            <Link href="/support" className="btn btn-outline">
              Open a Ticket
            </Link>
          </div>
        </section>
      </Reveal>
    </SiteLayout>
  );
}

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
