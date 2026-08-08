import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['auction-house'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const DURATIONS: { dur: string; use: string }[] = [
  { dur: '1 hour', use: 'Quick flips. Best for items in high demand where you expect a buyer fast.' },
  { dur: '4 hours', use: 'Good default for most gear and resources.' },
  { dur: '24 hours', use: 'The standard listing. Most players browse daily, so this catches the most eyes.' },
  { dur: '48 hours', use: 'Premium or niche items that need time to find the right buyer.' },
];

const FEES: { item: string; detail: string }[] = [
  { item: 'Listing fee', detail: 'A small non-refundable fee in Denarius to discourage spam listings. Scales with your asking price.' },
  { item: 'Sale tax', detail: 'A percentage of the sale price is taken when the item sells (similar to the 3% /pay tax). Keeps the economy balanced.' },
  { item: 'No fee on claiming', detail: 'Picking up your unsold or sold-item earnings is always free.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/ah', desc: 'Open the Auction House menu (alias /auction).' },
  { cmd: '/ah sell <price>', desc: 'List the item in your hand for the given Denarius price.' },
  { cmd: '/ah sell <price> <amount>', desc: 'List a specific quantity of a stackable item.' },
  { cmd: '/ah listings', desc: 'View and manage your own active listings.' },
  { cmd: '/ah expired', desc: 'Collect items whose listings expired without selling.' },
  { cmd: '/ah claimed', desc: 'Collect Denarius from items that sold while you were offline.' },
  { cmd: '/ah search <term>', desc: 'Filter the auction house by item name.' },
  { cmd: '/ah category <cat>', desc: 'Browse a category: weapons, tools, blocks, misc.' },
];

export default function AuctionHousePage() {
  return (
    <WikiArticle article={article}>
      <p>
        The <strong>Auction House</strong> (AH) is Imperium&apos;s server-wide marketplace. Instead
        of hunting for a buyer in chat, you list an item, set a price, and anyone on the server can
        browse and buy it. It is the safest and busiest way to sell gear, resources, cosmetics, and
        rare drops.
      </p>

      <section>
        <h2>Opening the Auction House</h2>
        <p>
          Type <code>/ah</code> (or <code>/auction</code>) to open the AH menu. You can also reach it
          from the main <code>/menu</code> under the Trading section.
        </p>
        <p>The menu has a few key views:</p>
        <ul>
          <li><strong>Browse</strong> — every active listing on the server, sortable and filterable.</li>
          <li><strong>Your Listings</strong> — items you currently have for sale, with the option to cancel.</li>
          <li><strong>Expired</strong> — items that did not sell before their timer ran out, ready to collect.</li>
          <li><strong>Claimed / Sold</strong> — Denarius waiting for you from items that sold while you were offline.</li>
        </ul>
      </section>

      <section>
        <h2>How to List an Item</h2>
        <ol>
          <li>Hold the item you want to sell in your main hand.</li>
          <li>
            Type <code>/ah sell &lt;price&gt;</code> — for example, <code>/ah sell 50000</code> lists
            the item for 50,000 Denarius.
          </li>
          <li>For stackable items, add a quantity: <code>/ah sell 5000 64</code> lists 64 of the item.</li>
          <li>Pick a duration when prompted (1h, 4h, 24h, 48h).</li>
          <li>Pay the small listing fee and your item goes live for the whole server.</li>
        </ol>
        <p>
          You can also list from the AH menu directly — drop the item into the listing slot, type a
          price, and confirm.
        </p>
        <WikiTable head={['Duration', 'When to use it']}>
          {DURATIONS.map((d) => (
            <tr key={d.dur}>
              <td><strong>{d.dur}</strong></td>
              <td>{d.use}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Fees and Taxes</h2>
        <p>To keep the marketplace healthy and spam-free, the AH charges a couple of small costs:</p>
        <WikiTable head={['Cost', 'How it works']}>
          {FEES.map((f) => (
            <tr key={f.item}>
              <td><strong>{f.item}</strong></td>
              <td>{f.detail}</td>
            </tr>
          ))}
        </WikiTable>
        <p>
          Because of the sale tax, the buyer pays the listed price but the seller receives slightly
          less. Factor this in when pricing expensive items.
        </p>
      </section>

      <section>
        <h2>How to Buy</h2>
        <ol>
          <li>Open <code>/ah</code> and browse, or use <code>/ah search &lt;term&gt;</code> to find a specific item.</li>
          <li>Click a listing to see its details: price, seller, time left, and the item&apos;s full enchant/lore.</li>
          <li>Click <strong>Buy</strong> to confirm. The Denarius is taken from your balance instantly.</li>
          <li>The item appears in your inventory. If your inventory is full, it goes to your vault.</li>
        </ol>
        <WikiNote icon="alert">
          <p>
            Always inspect the item&apos;s enchant levels and lore before buying. Listings are final —
            there is no refund for buyer&apos;s remorse.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>Claiming Your Earnings</h2>
        <p>
          When your item sells, the Denarius (minus sale tax) is held for you. You do not have to be
          online when it sells.
        </p>
        <ul>
          <li>Open <code>/ah</code> and check the <strong>Claimed / Sold</strong> tab.</li>
          <li>Click to collect your Denarius into your balance.</li>
          <li>If an item <strong>expires unsold</strong>, it moves to the <strong>Expired</strong> tab — collect it to return it to your inventory or vault.</li>
        </ul>
        <p>
          You can have multiple pending payouts stacked up. Claim them whenever convenient; they do
          not expire.
        </p>
      </section>

      <section>
        <h2>What Sells Best</h2>
        <p>The Auction House is where players trade everything the server shop will not:</p>
        <ul>
          <li><strong>Enchanted pickaxes and books</strong> — high-level enchant books are the biggest sellers.</li>
          <li><strong>Pre-built gear</strong> — armor and weapons with good enchants or custom names.</li>
          <li><strong>Rare cosmetics and pets</strong> — exclusive trails, tags, and pets from crates or events.</li>
          <li><strong>Banknotes</strong> — physical Denarius notes (<code>/withdraw</code>) for cross-currency deals.</li>
          <li><strong>Crate keys and LootBoxes</strong> — trade keys to other players.</li>
          <li><strong>Bulk resources</strong> — stacks of valuable blocks for crafters and builders.</li>
        </ul>
      </section>

      <section>
        <h2>Auction House vs Player Trading</h2>
        <p>
          The AH is best for <strong>asynchronous</strong> selling — you list and walk away. For{' '}
          <strong>face-to-face</strong> deals where both players put items in at the same time (and
          you want to bundle money plus items), use <code>/trade</code> instead. See the{' '}
          <a href="/wiki/trading">Player Trading article</a>.
        </p>
        <WikiTable head={['Need', 'Best tool']}>
          <tr><td>Sell to the whole server while you do something else</td><td><code>/ah</code></td></tr>
          <tr><td>Trade items + money together with a specific player</td><td><code>/trade</code></td></tr>
          <tr><td>Quick cash for unwanted loot</td><td><code>/ah sell</code></td></tr>
          <tr><td>Trusting a friend with a free set of gear</td><td><code>/trade</code></td></tr>
        </WikiTable>
      </section>

      <section>
        <h2>Tips for Auctioneers</h2>
        <ol>
          <li><strong>Price check first.</strong> Search the AH for similar items before listing yours so you do not undercut yourself.</li>
          <li><strong>Use the right duration.</strong> High-demand items in 1h; niche gear in 48h.</li>
          <li><strong>Cancel and relist if stale.</strong> If an item sits for a day with no bites, pull it and reprice.</li>
          <li><strong>Bundle stackables.</strong> Listing 64 at once is cheaper in fees than 64 single listings.</li>
          <li><strong>Watch the Claimed tab.</strong> Sold-item payouts do not auto-deposit — collect them.</li>
          <li><strong>Never list your pickaxe.</strong> Prison pickaxes are soulbound and cannot be listed anyway, but do not try to AH your best gear by accident.</li>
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
