import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['commands'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

type Cmd = { cmd: string; desc: string };
type Group = { title: string; note?: string; rows: Cmd[] };

const GROUPS: Group[] = [
  {
    title: 'Getting Started',
    rows: [
      { cmd: '/menu', desc: 'Open the main menu. Everything is one click away.' },
      { cmd: '/help', desc: 'Full browsable help menu in-game.' },
      { cmd: '/next', desc: 'Tells you the single best thing to do right now.' },
      { cmd: '/tutorial', desc: 'Short getting-started guide in chat.' },
      { cmd: '/wiki', desc: 'Opens this wiki in your browser.' },
      { cmd: '/rules', desc: 'Opens the server rules.' },
      { cmd: '/website', desc: 'Opens the Imperium website.' },
      { cmd: '/store', desc: 'Opens the web store.' },
      { cmd: '/vote', desc: 'Opens the vote page.' },
    ],
  },
  {
    title: 'Mining',
    rows: [
      { cmd: '/mines', desc: 'Open the mine menu and teleport to a public mine.' },
      { cmd: '/mine', desc: 'Open your personal mine menu (info, create, etc.).' },
      { cmd: '/mine home', desc: 'Teleport to your personal mine.' },
      { cmd: '/mine create <name>', desc: 'Create a new personal mine.' },
      { cmd: '/mine reset', desc: 'Reset your personal mine.' },
      { cmd: '/mine visit <player>', desc: "Visit another player's public mine." },
      { cmd: '/mine sell', desc: 'Sell all items in your personal mine.' },
      { cmd: '/mine gui', desc: 'Open the mine info GUI.' },
      { cmd: '/mine stats', desc: 'View mine statistics.' },
      { cmd: '/mine info', desc: 'Detailed mine info.' },
      { cmd: '/mine list', desc: 'List public mines.' },
      { cmd: '/mine rate <player> <1-5>', desc: "Rate another player's mine." },
      { cmd: '/mine public', desc: 'Toggle your mine public/private.' },
      { cmd: '/mine invite <player>', desc: 'Invite someone to your private mine.' },
      { cmd: '/backpack', desc: 'Open your Sarcina (mining backpack).' },
      { cmd: '/sellall', desc: 'Sell everything in your backpack/inventory, OR toggle auto-sell.' },
      { cmd: '/next', desc: 'Get a hint on what to do next.' },
    ],
  },
  {
    title: 'Pickaxe & Enchants',
    rows: [
      { cmd: '/pickaxe', desc: 'View stats, reclaim, upgrade, and manage enchants on your pickaxe.' },
      { cmd: '/enchant', desc: 'Open the enchant menu on your held pickaxe.' },
      { cmd: '/kit', desc: 'Open the kits menu (includes starter pickaxe).' },
      { cmd: '/ability', desc: 'View and manage your active abilities.' },
      { cmd: '/ability cast <name>', desc: 'Cast an ability by name (Super Breaker, Mass Detonate, Token Storm).' },
    ],
  },
  {
    title: 'Ranks & Prestige',
    rows: [
      { cmd: '/rank', desc: 'See your current rank, next rank, and rank-up cost.' },
      { cmd: '/rankup', desc: 'Rank up if you can afford it.' },
      { cmd: '/prestige', desc: 'See prestige requirements, or prestige if ready.' },
      { cmd: '/rankskip', desc: 'Skip a rank using Aureus (premium currency).' },
      { cmd: '/next', desc: 'Tells you whether to mine, rank up, or prestige.' },
    ],
  },
  {
    title: 'Economy & Money',
    rows: [
      { cmd: '/balance', desc: 'See your balances in all four currencies (alias /bal).' },
      { cmd: '/balancetop', desc: 'See the richest players on the server (alias /baltop).' },
      { cmd: '/pay <player> <amount>', desc: 'Send Denarius to another player (3% transfer tax).' },
      { cmd: '/withdraw <amount>', desc: 'Create a physical banknote (paper item).' },
      { cmd: '/redeem', desc: 'Cash in a banknote (or right-click it while held).' },
      { cmd: '/bank', desc: 'Open the bank menu (deposit, withdraw, loan).' },
      { cmd: '/loan', desc: 'Manage bank loans.' },
      { cmd: '/sellall', desc: 'Sell all mined blocks for Denarius, OR toggle auto-sell.' },
      { cmd: '/shop', desc: 'Open the shop to buy and sell items.' },
      { cmd: '/vault', desc: 'Open your personal item vault (alias /pv for playervaults).' },
    ],
  },
  {
    title: 'Crates',
    rows: [
      { cmd: '/crate', desc: 'Open the crate menu.' },
      { cmd: '/crate open <type>', desc: 'Open a specific crate (e.g. /crate open vote).' },
      { cmd: '/crate keys', desc: 'See how many keys you have for each crate.' },
      { cmd: '/crate preview <type>', desc: "Preview a crate's rewards." },
      { cmd: '/crate odds <type>', desc: 'See the drop odds for a crate.' },
      { cmd: '/crate luck', desc: 'See your pity progress.' },
      { cmd: '/crate reroll', desc: 'Reroll your last crate open (within time window).' },
      { cmd: '/crate transfer <type> <player> <amount>', desc: 'Give keys to another player.' },
      { cmd: '/crate claim', desc: 'Claim pending keys/rewards.' },
      { cmd: '/crate list', desc: 'List all crates.' },
    ],
  },
  {
    title: 'PvP',
    rows: [
      { cmd: '/pvpmine', desc: 'Teleport to the PVP Mine (requires 1 hour playtime).' },
      { cmd: '/pvpmode', desc: 'See or change your combat style (1.8 vs 1.9).' },
      { cmd: '/pvpmode 1.8', desc: 'No-cooldown combat (legacy).' },
      { cmd: '/pvpmode 1.9', desc: 'Cooldown-bar combat (modern).' },
      { cmd: '/pvpmode toggle', desc: 'Flip between 1.8 and 1.9.' },
      { cmd: '/bounty', desc: 'View, place, or claim bounties.' },
      { cmd: '/killstreak', desc: 'See your killstreak stats.' },
      { cmd: '/kit', desc: "Claim the Gladiator's PVP kit." },
      { cmd: '/ability', desc: 'View and cast combat abilities.' },
    ],
  },
  {
    title: 'Voting',
    note: 'Vote rewards arrive automatically. See the Voting article for milestone and vote-top details.',
    rows: [
      { cmd: '/vote', desc: 'See featured vote sites and vote.' },
      { cmd: '/vote all', desc: 'See all 40+ vote sites.' },
    ],
  },
  {
    title: 'Legions (Guilds)',
    rows: [
      { cmd: '/legion', desc: 'Open the Legion menu.' },
      { cmd: '/legion create <name>', desc: 'Create a new Legion (costs 50,000 Civitas).' },
      { cmd: '/legion invite <player>', desc: 'Invite a player (officer+).' },
      { cmd: '/legion accept', desc: 'Accept a pending invite.' },
      { cmd: '/legion leave', desc: 'Leave your current Legion.' },
      { cmd: '/legion info', desc: "See your Legion's stats and members." },
      { cmd: '/legion vault', desc: 'Open the shared Legion vault.' },
      { cmd: '/legion ally <legion>', desc: 'Propose an alliance with another Legion (Co-Leader+).' },
      { cmd: '/legion enemy <legion>', desc: 'Declare war on another Legion — starts a 24h war.' },
      { cmd: '/legion war', desc: 'See active wars, war score, and time remaining.' },
      { cmd: '/legion warp set <name>', desc: 'Set a Legion warp at your location (Officer+).' },
      { cmd: '/legion warp <name>', desc: 'Teleport to a Legion warp (any member).' },
      { cmd: '/legion warp del <name>', desc: 'Delete a Legion warp (Officer+).' },
      { cmd: '/legion home', desc: 'Teleport to the Legion home base.' },
      { cmd: '/legion sethome', desc: 'Set the Legion home base (Leader).' },
      { cmd: '/legion chat', desc: 'Toggle Legion-only chat.' },
      { cmd: '/legion project', desc: 'View and contribute to active Legion projects.' },
    ],
  },
  {
    title: 'Cosmetics',
    rows: [
      { cmd: '/cosmetics', desc: 'Open the full cosmetics menu.' },
      { cmd: '/tags', desc: 'Open the chat tags menu.' },
      { cmd: '/cape', desc: 'Open the cape menu.' },
      { cmd: '/pet', desc: 'Open the pet menu.' },
      { cmd: '/cosmeticspack', desc: 'Download the large cosmetics/skin texture pack (optional).' },
      { cmd: '/texturequality <high|low>', desc: 'Toggle texture pack effects for performance.' },
    ],
  },
  {
    title: 'Teleportation & Homes',
    rows: [
      { cmd: '/homes', desc: 'Open the homes menu.' },
      { cmd: '/sethome <name>', desc: 'Set a home at your current location.' },
      { cmd: '/delhome <name>', desc: 'Delete a saved home.' },
      { cmd: '/home <name>', desc: 'Teleport to a saved home.' },
      { cmd: '/home', desc: 'Open the homes menu (or teleport home if you have one).' },
      { cmd: '/tpa <player>', desc: 'Request to teleport to another player.' },
      { cmd: '/tpahere <player>', desc: 'Request a player to teleport to you.' },
      { cmd: '/tpaccept', desc: 'Accept a teleport request.' },
      { cmd: '/tpdeny', desc: 'Deny a teleport request.' },
      { cmd: '/tpcancel', desc: 'Cancel your pending teleport request.' },
      { cmd: '/back', desc: 'Return to your last location (before a teleport).' },
      { cmd: '/warps', desc: 'Open the server warps menu.' },
      { cmd: '/warp <name>', desc: 'Teleport to a named warp.' },
      { cmd: '/spawn', desc: 'Teleport to spawn (Rome).' },
    ],
  },
  {
    title: 'Social',
    rows: [
      { cmd: '/msg <player> <message>', desc: 'Send a private message (aliases /message, /tell, /whisper).' },
      { cmd: '/reply <message>', desc: 'Reply to your last private message (alias /r).' },
      { cmd: '/mail', desc: 'Read and send offline mail.' },
      { cmd: '/friend', desc: 'Manage your friends list (alias /friends).' },
      { cmd: '/party', desc: 'Create or manage a party.' },
      { cmd: '/trade <player>', desc: 'Trade with another player.' },
      { cmd: '/ignore <player>', desc: "Ignore a player's chat messages." },
      { cmd: '/discord', desc: 'See the Discord invite and your link status.' },
      { cmd: '/link', desc: 'Generate a code to link your Discord account.' },
      { cmd: '/unlink', desc: 'Remove your Discord account link.' },
      { cmd: '/webcode', desc: 'Generate a code to log in to the website.' },
    ],
  },
  {
    title: 'Trading & Market',
    rows: [
      { cmd: '/ah', desc: 'Open the Auction House (alias /auction).' },
      { cmd: '/ah sell <price>', desc: 'List the item in your hand for a Denarius price.' },
      { cmd: '/ah sell <price> <amount>', desc: 'List a specific quantity of a stackable item.' },
      { cmd: '/ah listings', desc: 'View and manage your own active listings.' },
      { cmd: '/ah expired', desc: 'Collect items whose listings expired unsold.' },
      { cmd: '/ah claimed', desc: 'Collect Denarius from items that sold while offline.' },
      { cmd: '/ah search <term>', desc: 'Filter the auction house by item name.' },
      { cmd: '/ah category <cat>', desc: 'Browse a category: weapons, tools, blocks, misc.' },
      { cmd: '/trade <player>', desc: 'Start a player-to-player trade.' },
      { cmd: '/trade accept | deny | cancel', desc: 'Accept, decline, or cancel a trade request.' },
      { cmd: '/shop', desc: 'Open the server shop.' },
      { cmd: '/bounty', desc: 'View, place, or claim bounties.' },
    ],
  },
  {
    title: 'Casino & Gambling',
    rows: [
      { cmd: '/casino', desc: 'Open the casino menu.' },
      { cmd: '/coinflip <amount>', desc: 'Wager Denarius on a 50/50 flip (alias /cf).' },
      { cmd: '/crash <amount>', desc: 'Wager on the rising multiplier; cash out before the crash.' },
      { cmd: '/roulette <amount> <bet>', desc: 'Place a roulette bet (color, parity, range, or number).' },
    ],
  },
  {
    title: 'Boosters & Multipliers',
    rows: [
      { cmd: '/boosts', desc: 'View your active boosters and remaining time (alias /boosters).' },
      { cmd: '/boost activate <type>', desc: 'Activate a personal booster from your inventory.' },
      { cmd: '/boost send <type>', desc: 'Activate a server-wide booster for everyone online.' },
    ],
  },
  {
    title: 'Player Cells & Housing',
    rows: [
      { cmd: '/cell', desc: 'Open the player cell menu — rent, manage, and teleport.' },
      { cmd: '/cell home', desc: 'Teleport to your rented cell.' },
      { cmd: '/cell rent <tier>', desc: 'Rent a cell of the chosen tier.' },
      { cmd: '/cell info', desc: 'See your cell tier, rent due date, and rent cost.' },
      { cmd: '/cell invite <player>', desc: 'Invite a player to enter and build in your cell.' },
      { cmd: '/cell uninvite <player>', desc: "Revoke a player's cell access." },
      { cmd: '/cell visit <player>', desc: "Visit another player's cell if permitted." },
      { cmd: '/cell public', desc: 'Toggle whether other players can visit your cell.' },
      { cmd: '/cell evict', desc: 'Surrender your cell early (items remain claimable for a grace period).' },
    ],
  },
  {
    title: 'Quests, Challenges & Progression',
    rows: [
      { cmd: '/quest', desc: 'Open the quest menu (aliases /quests).' },
      { cmd: '/challenge', desc: 'View daily/weekly challenges (alias /challenges).' },
      { cmd: '/dailyquests', desc: 'View daily quests.' },
      { cmd: '/battlepass', desc: 'Open the Battle Pass menu.' },
      { cmd: '/mastery', desc: 'View your block mastery.' },
      { cmd: '/skills', desc: 'Open the skill tree.' },
      { cmd: '/profession', desc: 'View your profession.' },
      { cmd: '/achievement', desc: 'View achievements (alias /achievements).' },
      { cmd: '/stats', desc: 'View your profile statistics.' },
      { cmd: '/leaderboard', desc: 'See top players (alias /leaderboards).' },
      { cmd: '/collection', desc: 'View your collections.' },
    ],
  },
  {
    title: 'Rewards',
    rows: [
      { cmd: '/daily', desc: 'Claim your daily reward.' },
      { cmd: '/weekly', desc: 'Claim your weekly reward.' },
      { cmd: '/monthly', desc: 'Claim your monthly reward.' },
      { cmd: '/rewards', desc: 'Open the rewards menu.' },
      { cmd: '/loyalty', desc: 'View or claim playtime rewards (aliases /playtimerewards, /ptr).' },
      { cmd: '/playtime', desc: 'See your playtime (aliases /pt, /onlinetime).' },
    ],
  },
  {
    title: 'Boosters & Events',
    rows: [
      { cmd: '/boosts', desc: 'View your active boosters (alias /boosters).' },
      { cmd: '/event', desc: 'See active events (alias /events).' },
      { cmd: '/festival', desc: 'View festivals.' },
      { cmd: '/droparty', desc: 'View drop party info.' },
      { cmd: '/envoy', desc: 'View envoy drops.' },
      { cmd: '/koth', desc: 'King of the Hill info.' },
      { cmd: '/colosseum', desc: 'Colosseum event info.' },
    ],
  },
  {
    title: 'Items & Storage',
    rows: [
      { cmd: '/vault', desc: 'Open your personal item vault (alias /pv for playervaults).' },
      { cmd: '/backpack', desc: 'Open your mining Sarcina.' },
      { cmd: '/pouch', desc: 'Open your pouch.' },
      { cmd: '/armor', desc: 'Manage your armor sets.' },
      { cmd: '/crystal', desc: 'Manage your crystals.' },
      { cmd: '/automata', desc: 'Manage your auto-mining automata.' },
      { cmd: '/autominer', desc: 'Manage your auto miner.' },
      { cmd: '/auger', desc: 'Manage your augers.' },
      { cmd: '/pyrobolus', desc: 'Buy and throw mining pyroboli (bombs).' },
      { cmd: '/rename', desc: 'Rename an item.' },
      { cmd: '/gadget', desc: 'Manage your gadgets.' },
      { cmd: '/gemma', desc: 'Manage your Gemma currency/items.' },
    ],
  },
  {
    title: 'Account & Preferences',
    rows: [
      { cmd: '/afk', desc: 'Toggle your Away-From-Keyboard status.' },
      { cmd: '/ping', desc: 'See your ping and server TPS.' },
      { cmd: '/namecolor <color>', desc: 'Change your name color (if permitted).' },
      { cmd: '/chatcolor <color>', desc: 'Change your chat color (if permitted).' },
      { cmd: '/language', desc: 'Change your language (alias /lang).' },
      { cmd: '/appeal <reason>', desc: 'Submit a ban appeal.' },
    ],
  },
];

const TOP_TEN: { cmd: string; desc: string }[] = [
  { cmd: '/menu', desc: 'Everything in one place.' },
  { cmd: '/mines', desc: 'Go mine.' },
  { cmd: '/sellall', desc: 'Sell your blocks (toggles auto-sell).' },
  { cmd: '/rank', desc: 'Check your rank progress.' },
  { cmd: '/rankup', desc: 'Rank up.' },
  { cmd: '/next', desc: 'What should I do now?' },
  { cmd: '/enchant', desc: 'Upgrade your pickaxe.' },
  { cmd: '/vote', desc: 'Get free rewards.' },
  { cmd: '/backpack', desc: 'Check your Sarcina.' },
  { cmd: '/help', desc: 'When in doubt.' },
];

export default function CommandsPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Every player-facing command on Imperium, grouped by category. Commands are{' '}
        <strong>not case-sensitive</strong> — <code>/Rank</code> and <code>/rank</code> both work.
      </p>
      <WikiNote icon="help">
        <p>
          You can see many of these in-game with <code>/help</code>, and everything is reachable
          from <code>/menu</code>.
        </p>
      </WikiNote>

      {GROUPS.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          {group.note ? (
            <p style={{ fontStyle: 'italic' }}>{group.note}</p>
          ) : null}
          <WikiTable head={['Command', 'What it does']}>
            {group.rows.map((r) => (
              <tr key={r.cmd}>
                <td><code>{r.cmd}</code></td>
                <td>{r.desc}</td>
              </tr>
            ))}
          </WikiTable>
        </section>
      ))}

      <section>
        <h2>Quick-Reference: The 10 Most-Used Commands</h2>
        <p>If you only memorize ten commands, make it these:</p>
        <ol>
          {TOP_TEN.map((c, i) => (
            <li key={c.cmd}>
              <code>{c.cmd}</code> — {c.desc}
            </li>
          ))}
        </ol>
      </section>
    </WikiArticle>
  );
}
