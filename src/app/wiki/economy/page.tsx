import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['economy'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/balance', desc: 'See your balances in all four currencies (alias /bal).' },
  { cmd: '/balancetop', desc: 'See the richest players on the server (alias /baltop).' },
  { cmd: '/pay <player> <amount>', desc: 'Send Denarius to another player.' },
  { cmd: '/withdraw <amount>', desc: 'Create a physical banknote.' },
  { cmd: '/redeem', desc: 'Cash in a banknote (or right-click it).' },
  { cmd: '/bank', desc: 'Open the bank menu (deposit, withdraw, loan).' },
  { cmd: '/loan', desc: 'Manage bank loans.' },
  { cmd: '/sellall', desc: 'Sell all mined blocks for Denarius, or toggle auto-sell.' },
  { cmd: '/shop', desc: 'Open the shop to buy and sell items.' },
  { cmd: '/ah', desc: 'Open the Auction House (alias /auction).' },
  { cmd: '/trade <player>', desc: 'Trade items and money face-to-face with another player.' },
  { cmd: '/casino', desc: 'Open the casino (coinflip, crash, roulette).' },
  { cmd: '/coinflip <amount>', desc: 'Wager Denarius on a 50/50 flip (alias /cf).' },
  { cmd: '/crash <amount>', desc: 'Wager on the rising multiplier; cash out before the crash.' },
  { cmd: '/vault', desc: 'Open your personal item vault (alias /pv).' },
  { cmd: '/boosts', desc: 'View your active boosters (alias /boosters).' },
];

const SYSTEMS: { system: string; use: string; link: string }[] = [
  { system: 'Auction House (/ah)', use: 'List items for sale to the whole server asynchronously.', link: '/wiki/auction-house' },
  { system: 'Player Trading (/trade)', use: 'Safe two-confirmation swaps of items and money.', link: '/wiki/trading' },
  { system: 'Casino', use: 'Wager Denarius on coinflip, crash, and roulette.', link: '/wiki/casino' },
  { system: 'Boosters', use: 'Stack temporary multipliers on money, tokens, XP, and Civitas.', link: '/wiki/boosters' },
  { system: 'Bank & Banknotes', use: 'Store Denarius, withdraw physical notes, take loans.', link: '/wiki/economy' },
  { system: 'Vault (/vault)', use: 'Portable shared item storage that travels with you.', link: '/wiki/island-cells' },
];

export default function EconomyPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Imperium has <strong>four currencies</strong>. Each one is earned a different way and spent
        on different things. This page explains them all in simple terms.
      </p>

      <section>
        <h2>The 4 Currencies</h2>
        <WikiTable head={['Currency', 'Symbol', 'Color', 'Earned by', 'Spent on']}>
          <tr>
            <td><strong>Denarius</strong></td>
            <td>◈</td>
            <td>Green</td>
            <td>Mining and selling blocks</td>
            <td>Ranking up, the shop, bank</td>
          </tr>
          <tr>
            <td><strong>Auctoritas</strong></td>
            <td>⛁</td>
            <td>Orange</td>
            <td>Mining (drops automatically)</td>
            <td>Pickaxe enchants</td>
          </tr>
          <tr>
            <td><strong>Civitas</strong></td>
            <td>⚡</td>
            <td>Red</td>
            <td>Mining + Legion activity</td>
            <td>Legions (guilds) and legion upgrades</td>
          </tr>
          <tr>
            <td><strong>Aureus</strong></td>
            <td>✦</td>
            <td>Pink</td>
            <td>Voting, crates, store</td>
            <td>Premium items, rank skips</td>
          </tr>
        </WikiTable>

        <h3>Denarius (the main money)</h3>
        <ul>
          <li>This is the money you use to <strong>rank up</strong>.</li>
          <li>You earn it by mining blocks and running <code>/sellall</code>.</li>
          <li>Every new player starts with <strong>1,000 Denarius</strong>.</li>
          <li>Higher ranks and prestige give you a <strong>multiplier</strong>, so you earn more per block as you progress.</li>
        </ul>

        <h3>Auctoritas (tokens)</h3>
        <ul>
          <li>Used to buy <strong>pickaxe enchants</strong>.</li>
          <li>Drops automatically while you mine — you do not have to pick anything up.</li>
          <li>Buy enchants like <em>Denarius Boost</em> and <em>Auctoritas Boost</em> to earn them faster.</li>
        </ul>

        <h3>Civitas (beacons)</h3>
        <ul>
          <li>The <strong>guild currency</strong>. Used to create and upgrade Legions.</li>
          <li>Earned by mining. Your Legion also collects Civitas based on its members&apos; activity.</li>
          <li>Top legions each week win <strong>Aureus</strong> payouts.</li>
        </ul>

        <h3>Aureus (premium)</h3>
        <ul>
          <li>The <strong>premium currency</strong>. You cannot mine for it.</li>
          <li>Earned by <strong>voting</strong> every day, winning <strong>vote top</strong> monthly, opening <strong>crates</strong>, or buying from the <strong>store</strong>.</li>
          <li>Spent on <strong>rank skips</strong> (<code>/rankskip</code>), premium cosmetics, and other high-value items.</li>
        </ul>
        <p>
          You can see all four balances on your <strong>scoreboard</strong> (right side of screen),
          or type <code>/balance</code>.
        </p>
      </section>

      <section>
        <h2>How to Earn Money</h2>
        <p>The core loop never changes:</p>
        <ol>
          <li><strong>Mine blocks</strong> at a public mine (<code>/mines</code>).</li>
          <li><strong>Sell them</strong> with <code>/sellall</code> (or turn on auto-sell).</li>
          <li><strong>Use enchants</strong> to multiply your earnings.</li>
          <li><strong>Keep your mining streak</strong> high — it adds up to +20% income.</li>
          <li><strong>Join a Legion</strong> for permanent boosters.</li>
          <li><strong>Vote daily</strong> for free Denarius, tokens, and crate keys.</li>
        </ol>
      </section>

      <section>
        <h2>Banknotes: /withdraw and /redeem</h2>
        <p>
          You can turn your digital money into a <strong>physical paper banknote</strong> you can
          trade, gift, or sell to other players.
        </p>
        <h3>Withdraw (create a banknote)</h3>
        <ul>
          <li>Type <code>/withdraw &lt;amount&gt;</code> to pull Denarius out of your balance as a paper note.</li>
          <li>The note shows the amount and which currency it holds.</li>
          <li>Max per note: <strong>1,000,000 Denarius</strong> (or 1,000,000 tokens, 50,000 Civitas, 25,000 Aureus).</li>
        </ul>
        <h3>Redeem (cash a banknote in)</h3>
        <ul>
          <li><strong>Right-click</strong> the banknote while holding it to deposit the money back into your balance.</li>
          <li>You can also use <code>/redeem</code>.</li>
        </ul>
        <h3>Why use banknotes?</h3>
        <ul>
          <li><strong>Trading.</strong> Drop a banknote to pay another player safely.</li>
          <li><strong>Storage.</strong> Keep wealth as items in your vault.</li>
          <li><strong>Gifts.</strong> Give money to friends.</li>
        </ul>
        <WikiNote icon="alert">
          <p>
            Banknotes expire after <strong>24 hours</strong> if not redeemed. Do not hold them too
            long.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>The Bank: /bank</h2>
        <p>
          The bank lets you <strong>store, withdraw, and borrow</strong> Denarius. Type{' '}
          <code>/bank</code> to open the bank menu.
        </p>
        <h3>Deposit</h3>
        <p>Move Denarius from your balance into the bank for safekeeping.</p>
        <h3>Withdraw</h3>
        <p>Take Denarius back out of the bank.</p>
        <h3>Loan</h3>
        <ul>
          <li><strong>Borrow</strong> Denarius from the bank and pay it back later (with interest).</li>
          <li>Useful when you are close to a rank-up but a few thousand short.</li>
          <li>Loans have a credit system — borrow responsibly or you may be blocked from future loans.</li>
        </ul>
      </section>

      <section>
        <h2>/pay — Transfer to Another Player</h2>
        <p>Send money directly to another player.</p>
        <p>
          <code>/pay &lt;player&gt; &lt;amount&gt;</code> — for example,{' '}
          <code>/pay Caesar 500</code> sends 500 Denarius to the player named Caesar.
        </p>
        <ul>
          <li>Minimum: 1 Denarius.</li>
          <li>Maximum: 1,000,000 per transfer.</li>
          <li>
            There is a small <strong>transfer tax</strong> (3%) that is destroyed on each transfer.
            This keeps the economy healthy — so if you send 100, the other player receives 97.
          </li>
        </ul>
      </section>

      <section>
        <h2>Taxes (How They Work)</h2>
        <p>
          To keep the economy balanced over the long run, there is a <strong>wealth tax</strong> on
          large balances.
        </p>
        <ul>
          <li><strong>Only balances of 100,000 Denarius or more are taxed.</strong> If you have less, you pay zero tax.</li>
          <li>Tax is assessed <strong>once per hour</strong>.</li>
          <li>The rate is progressive and adjusts automatically based on the server economy.</li>
          <li>Donors with the tax-exempt permission pay nothing.</li>
        </ul>
        <p>
          Taxes only affect players who have built up large fortunes — new and casual players are
          completely protected.
        </p>
      </section>

      <section>
        <h2>The Broader Money Ecosystem</h2>
        <p>
          Mining is the engine of the economy, but Denarius flows through a whole ecosystem of
          systems. Each one is a tool for moving money around safely or multiplying it:
        </p>
        <WikiTable head={['System', 'What it is for', 'Deep dive']}>
          {SYSTEMS.map((s) => (
            <tr key={s.system}>
              <td><strong>{s.system}</strong></td>
              <td>{s.use}</td>
              <td><a href={s.link}>Read more</a></td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Auction House and Player Trading</h2>
        <p>
          Beyond <code>/pay</code>, there are two main ways to move value between players:
        </p>
        <h3>Auction House (<code>/ah</code>)</h3>
        <p>
          The server-wide marketplace. List an item, set a price, and anyone can buy it. Best for
          asynchronous selling — you list and walk away. A small listing fee and sale tax apply. See
          the <a href="/wiki/auction-house">Auction House article</a>.
        </p>
        <h3>Player Trading (<code>/trade</code>)</h3>
        <p>
          Face-to-face swaps using a secure two-confirmation window. Best for trading items plus money
          together with a specific player. No item-loss risk if you re-check the window before the
          final confirm. See the <a href="/wiki/trading">Player Trading article</a>.
        </p>
      </section>

      <section>
        <h2>The Casino</h2>
        <p>
          For the thrill-seekers, the <a href="/wiki/casino">casino</a> lets you wager Denarius on
          <strong> coinflip</strong> (50/50), <strong>crash</strong> (cash out before the multiplier
          crashes), and <strong>roulette</strong> (classic wheel bets). Every game has a house edge,
          so treat it as entertainment — over thousands of bets the casino always wins. Set a budget,
          use fixed bet sizes, and walk away while ahead.
        </p>
      </section>

      <section>
        <h2>Boosters: Multiplying Your Income</h2>
        <p>
          <a href="/wiki/boosters">Boosters</a> are temporary multipliers (money, tokens, XP,
          Civitas) that stack on top of your rank and prestige bonuses. Personal boosters apply only
          to you; server boosters (often bought from the store) apply to everyone online. Stack a
          personal Money Booster with an active server Money Booster and your mining income briefly
          multiplies several times over.
        </p>
      </section>

      <section>
        <h2>The Vault: Portable Item Storage</h2>
        <p>
          The <code>/vault</code> (alias <code>/pv</code>, for &quot;player vaults&quot;) is your
          portable shared inventory. Unlike the Sarcina (mining-only) or a{' '}
          <a href="/wiki/island-cells">cell</a> (fixed in place), the vault travels with you across
          sessions and worlds.
        </p>
        <ul>
          <li>Store backup gear, valuables, and loot you want to keep.</li>
          <li>Multiple pages, unlocked by rank and donor tier.</li>
          <li>Accessible from anywhere with <code>/vault</code>.</li>
          <li>Items inside are safe on death.</li>
        </ul>
        <p>
          Pair the vault with the bank for full financial security: banknotes for wealth, vault for
          items, Sarcina for blocks.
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
