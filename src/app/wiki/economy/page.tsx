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
  { cmd: '/bank', desc: 'Open the bank menu (deposit, withdraw, loan).' },
  { cmd: '/sellall', desc: 'Sell all mined blocks for Denarius.' },
  { cmd: '/shop', desc: 'Open the shop to buy and sell items.' },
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
