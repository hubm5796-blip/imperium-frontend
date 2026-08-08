import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['contraband'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const GOODS: { name: string; base: string; volatility: string; tier: string }[] = [
  { name: 'Garum', base: '500', volatility: '±15%', tier: 'Entry-level fish sauce. Cheap, fast flips.' },
  { name: 'Wine', base: '1,000', volatility: '±20%', tier: 'Solid mid-tier good for steady profit.' },
  { name: 'Spice', base: '2,500', volatility: '±25%', tier: 'Volatile — big swings, big opportunities.' },
  { name: 'Silk', base: '5,000', volatility: '±30%', tier: 'High-value, high-risk. Watch the swings.' },
  { name: 'Frankincense', base: '10,000', volatility: '±35%', tier: 'The big one. Largest price swings of all.' },
];

export default function ContrabandPage() {
  return (
    <WikiArticle article={article}>
      <p>
        <strong>Contraband</strong> is Imperium's pure trading game — a Roman-themed commodities market
        where you buy low at spawn and sell high at the mines. Five goods (Garum, Wine, Spice, Silk, and
        Frankincense) fluctuate in price every few minutes, and your job is to read the market, stock up
        when prices dip, and offload when they spike. The catch: every shipment you carry has a chance of
        being inspected by the <strong>Aedile</strong>, costing you the goods and a fine.
      </p>
      <p>
        Unlike mining (steady, passive income), contraband rewards active market-watching and timing. A
        well-timed Frankincense run can clear more Denarius in a few minutes than an hour of mining — but
        a bad inspection roll wipes out the gains. It is the highest-skill, highest-variance way to make
        money in the empire.
      </p>

      <section>
        <h2>The Five Trade Goods</h2>
        <p>
          Each good has a base price and a volatility rating. The base price is the anchor the market
          fluctuates around (bounded at 0.5× to 2.0× of base), and volatility is how wildly it swings.
          Higher-tier goods have bigger absolute profit potential — and bigger swings.
        </p>
        <WikiTable head={['Good', 'Base Buy Price', 'Volatility', 'Profile']}>
          {GOODS.map((g) => (
            <tr key={g.name}>
              <td><strong>{g.name}</strong></td>
              <td><code>{g.base}</code> Denarius</td>
              <td><code>{g.volatility}</code></td>
              <td>{g.tier}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          The buy price is always set so that the <strong>sell price is exactly 1.3× the buy price</strong>{' '}
          at any given moment. That means a flat 30% markup is available on every good at every price —
          but because prices fluctuate, the absolute Denarius profit per unit is much higher when you buy
          low.
        </p>
      </section>

      <section>
        <h2>How Prices Move</h2>
        <p>
          Every <strong>5 minutes</strong>, the market re-rolls. Each good's buy price is shifted by a
          random amount within its volatility band, then clamped to <strong>50%–200% of its base
          price</strong>. The sell price is recomputed as 1.3× the new buy price.
        </p>
        <WikiTable head={['Price State', 'Multiplier']}>
          <tr><td><strong>Floor (lowest)</strong></td><td>0.5× base price</td></tr>
          <tr><td><strong>Ceiling (highest)</strong></td><td>2.0× base price</td></tr>
          <tr><td><strong>Buy → Sell spread</strong></td><td>Always 1.3× (30% markup)</td></tr>
          <tr><td><strong>Re-roll interval</strong></td><td>5 minutes</td></tr>
        </WikiTable>
        <p>
          So a Frankincense bought at the floor (5,000) and sold at the same moment still yields 6,500 —
          but if you wait for the buy price to climb to its ceiling (20,000), the spread on a stockpile
          bought cheap is enormous. The skill is in <strong>buying when the market is low</strong> and
          waiting for it to rise.
        </p>
      </section>

      <section>
        <h2>The Aedile — Inspection Risk</h2>
        <p>
          Every time you buy a good, there is a <strong>10% chance</strong> the Aedile (the Roman market
          official) inspects your shipment. If that happens:
        </p>
        <ul>
          <li>Your purchased goods are <strong>confiscated</strong> (removed from your holdings).</li>
          <li>You are fined <strong>50% of what you just paid</strong> for the shipment.</li>
          <li>You hear an angry villager "no" sound and a red warning message.</li>
        </ul>
        <p>
          The inspection roll happens at the moment of purchase, not at sale — so you know immediately
          whether your shipment survived. Over many trades, the 10% loss averages out, but a single bad
          roll on a big Frankincense buy can sting.
        </p>
        <WikiNote icon="alert">
          <p>
            <strong>Risk management:</strong> Smaller, more frequent buys spread the inspection risk
            across many rolls. A single 50-unit buy loses everything on a bad roll; ten 5-unit buys will
            only lose one shipment on average to the Aedile.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>The /contraband Command Family</h2>
        <WikiTable head={['Command', 'What It Does']}>
          <tr><td><code>/contraband</code></td><td>View the live market — buy price, sell price, and how much you hold of each good.</td></tr>
          <tr><td><code>/contraband info</code></td><td>Same as <code>/contraband</code> (aliases: <code>prices</code>, <code>market</code>).</td></tr>
          <tr><td><code>/contraband buy &lt;good&gt; [qty]</code></td><td>Purchase units of a good at the current buy price. Default qty is 1.</td></tr>
          <tr><td><code>/contraband sell &lt;good&gt; [qty]</code></td><td>Sell units from your holdings at the current sell price.</td></tr>
          <tr><td><code>/contraband help</code></td><td>Show all contraband commands and the list of goods.</td></tr>
        </WikiTable>
        <p>
          Tab-completion works for both subcommands and good names, so you can type{' '}
          <code>/con&lt;tab&gt; buy fr&lt;tab&gt; 10</code> in a couple keystrokes. The good names accept
          any case (<code>garum</code>, <code>GARUM</code>, <code>Garum</code> all work).
        </p>
      </section>

      <section>
        <h2>Reading the Market Board</h2>
        <p>
          When you run <code>/contraband</code>, you see a row per good with the current buy price, sell
          price, and how many units you currently hold. The spread between buy and sell is always 30% —
          the question is whether the absolute prices are low (good time to buy) or high (good time to
          sell stockpiles you bought cheap).
        </p>
        <p>A simple mental model for each good:</p>
        <ul>
          <li>
            If the buy price is <strong>near the floor (0.5× base)</strong>, it is a great time to stock
            up — the market can only rise.
          </li>
          <li>
            If the buy price is <strong>near the ceiling (2.0× base)</strong>, sell any stockpiles you
            bought cheap and wait for it to fall before buying again.
          </li>
          <li>
            The middle of the range is a holding zone — neither a great buy nor a great sell.
          </li>
        </ul>
      </section>

      <section>
        <h2>A Sample Trade Run</h2>
        <ol>
          <li>Run <code>/contraband</code> and check Frankincense. Buy price reads 6,200 — near its 5,000 floor.</li>
          <li>Buy 10 units: <code>/contraband buy frankincense 10</code>. Cost: 62,000 Denarius.</li>
          <li>The 10% inspection roll fails this time — your 10 units land in your holdings.</li>
          <li>Wait two re-rolls (10 minutes). The buy price climbs to 15,000; sell price is now 19,500.</li>
          <li>Sell: <code>/contraband sell frankincense 10</code>. Revenue: 195,000 Denarius.</li>
          <li><strong>Net profit on this run: 133,000 Denarius in ~10 minutes.</strong></li>
        </ol>
        <p>
          Of course, if the Aedile had inspected step 2, you would have lost the goods and a 31,000
          Denarius fine — which is why spreading risk across smaller buys matters.
        </p>
      </section>

      <section>
        <h2>Tips for Profitable Trading</h2>
        <ul>
          <li>
            <strong>Buy low, sell high is the whole game.</strong> Patience is the skill. Wait for floor
            prices before loading up.
          </li>
          <li>
            <strong>Trade the volatile goods for bigger swings.</strong> Frankincense and Silk move the
            most in absolute Denarius terms.
          </li>
          <li>
            <strong>Spread your buys</strong> to dilute the 10% inspection risk across many rolls.
          </li>
          <li>
            <strong>Keep capital on hand.</strong> You need Denarius ready when the market dips — do not
            tie up all your money in long-term investments.
          </li>
          <li>
            <strong>Check the board often.</strong> The 5-minute re-roll means opportunities open and
            close fast.
          </li>
          <li>
            <strong>Mind the floor and ceiling.</strong> A good at 0.5× base is a buy signal; a good at
            2.0× base is a sell signal.
          </li>
          <li>
            <strong>Pair contraband with mining.</strong> Mine between re-rolls so you are earning
            passively while you wait for the market to move.
          </li>
        </ul>
        <WikiNote icon="gift">
          <p>
            Contraband is the only economy system in Imperium where player skill — reading prices and
            timing trades — meaningfully beats passive income. A sharp trader can out-earn a miner of the
            same rank by a wide margin.
          </p>
        </WikiNote>
      </section>
    </WikiArticle>
  );
}
