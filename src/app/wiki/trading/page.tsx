import type { Metadata } from 'next';
import WikiArticle, { WikiTable, WikiNote } from '@/components/WikiArticle';
import { WIKI_BY_SLUG } from '@/lib/wiki';

const article = WIKI_BY_SLUG['trading'];

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.description,
  alternates: { canonical: `/wiki/${article.slug}` },
};

const TRADEABLE: { thing: string; detail: string }[] = [
  { thing: 'Items & gear', detail: 'Weapons, armor, tools, blocks, food — anything you can hold (except soulbound items).' },
  { thing: 'Denarius', detail: 'Add money from your balance into the trade window.' },
  { thing: 'Auctoritas tokens', detail: 'Trade tokens for enchants or services.' },
  { thing: 'Banknotes', detail: 'Physical /withdraw notes can be dropped into the window as items.' },
  { thing: 'Enchant books', detail: 'Trade extracted or fused enchant books to build up another player.' },
  { thing: 'Crate keys & LootBoxes', detail: 'Transfer keys or physical crates to a friend.' },
];

const NOT_TRADEABLE: { thing: string; why: string }[] = [
  { thing: 'Prison pickaxe', why: 'Soulbound to you. Use /enchant extract to turn enchants into tradeable books instead.' },
  { thing: 'Prestige and rank progress', why: 'Tied to your account. You can gift money toward a rank-up, but not the rank itself.' },
  { thing: 'Cosmetics (mostly)', why: 'Most cosmetics are account-bound. Some event cosmetics may be tradeable — check the item.' },
  { thing: 'Vault contents', why: 'Move items into your inventory first if you want to trade them.' },
];

const COMMANDS: { cmd: string; desc: string }[] = [
  { cmd: '/trade <player>', desc: 'Send a trade request to a nearby player.' },
  { cmd: '/trade accept', desc: 'Accept an incoming trade request (alias /trade yes).' },
  { cmd: '/trade deny', desc: 'Decline an incoming trade request (alias /trade no).' },
  { cmd: '/trade cancel', desc: 'Cancel a trade you started or are in the middle of.' },
  { cmd: '/pay <player> <amount>', desc: 'Send Denarius only, no trade window needed.' },
];

export default function TradingPage() {
  return (
    <WikiArticle article={article}>
      <p>
        Trading lets you safely swap items, money, and tokens with another player face-to-face. It
        uses a <strong>two-confirmation window</strong> so neither side can scam the other — once
        both players have locked in and re-confirmed, the swap happens instantly. No dropping items
        on the ground, no &quot;trust falls.&quot;
      </p>

      <section>
        <h2>How to Start a Trade</h2>
        <ol>
          <li>Stand near the player you want to trade with.</li>
          <li>
            Type <code>/trade &lt;player&gt;</code> — for example, <code>/trade Caesar</code>.
          </li>
          <li>The other player gets a request in chat. They type <code>/trade accept</code> (or click the message).</li>
          <li>The trade window opens for both of you.</li>
        </ol>
        <p>
          Both players must be in the same world and reasonably close together. You cannot trade with
          someone on the other side of the map.
        </p>
      </section>

      <section>
        <h2>The Two-Confirmation Window</h2>
        <p>
          The trade window is split into two sides (yours and theirs). Each side has slots for items
          and fields for Denarius and tokens. The flow is designed so neither player can change the
          deal at the last second:
        </p>
        <ol>
          <li><strong>Both players add their items and money.</strong> Each side can see exactly what the other is offering in real time.</li>
          <li>
            <strong>First confirmation.</strong> When you are happy, click your <strong>Ready</strong>{' '}
            button. This <strong>locks your side</strong> — you cannot add or remove anything after
            this without un-readying.
          </li>
          <li>
            <strong>Second confirmation.</strong> Once both sides are ready, a final{' '}
            <strong>Confirm</strong> button appears. Both players must click it for the trade to go
            through.
          </li>
          <li>The swap happens instantly. Items and currency move between inventories.</li>
        </ol>
        <WikiNote icon="alert">
          <p>
            <strong>Always re-read the window before the final confirm.</strong> If the other player
            un-readies and removes an item, your ready status is cleared and you will have to
            re-confirm. This is the anti-scam protection — never click Confirm without checking the
            other side again.
          </p>
        </WikiNote>
      </section>

      <section>
        <h2>What You Can Trade</h2>
        <WikiTable head={['You can trade', 'Detail']}>
          {TRADEABLE.map((t) => (
            <tr key={t.thing}>
              <td><strong>{t.thing}</strong></td>
              <td>{t.detail}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>What You Cannot Trade</h2>
        <WikiTable head={['Cannot trade', 'Why']}>
          {NOT_TRADEABLE.map((t) => (
            <tr key={t.thing}>
              <td><strong>{t.thing}</strong></td>
              <td>{t.why}</td>
            </tr>
          ))}
        </WikiTable>
      </section>

      <section>
        <h2>Trade vs /pay vs /ah</h2>
        <p>Imperium gives you three ways to move value between players. Pick the right one:</p>
        <WikiTable head={['Need', 'Use']}>
          <tr><td>Just send Denarius to someone</td><td><code>/pay &lt;player&gt; &lt;amount&gt;</code></td></tr>
          <tr><td>Swap items and money together, face-to-face</td><td><code>/trade &lt;player&gt;</code></td></tr>
          <tr><td>Sell an item to the whole server asynchronously</td><td><code>/ah sell &lt;price&gt;</code> (see <a href="/wiki/auction-house">Auction House</a>)</td></tr>
        </WikiTable>
        <p>
          Note: <code>/pay</code> has a small 3% transfer tax that is destroyed to keep the economy
          balanced. Trade itself does not tax item swaps, though the same logic applies to any
          Denarius added to the window.
        </p>
      </section>

      <section>
        <h2>Trading Etiquette</h2>
        <ul>
          <li><strong>Be clear about what you want.</strong> State your offer in chat before sending the request.</li>
          <li><strong>Do not spam trade requests.</strong> One is enough; if they decline, respect it.</li>
          <li><strong>Trade in a safe zone.</strong> Spawn (Rome) is PVP-free, so you cannot be killed mid-trade.</li>
          <li><strong>Be patient with new players.</strong> Not everyone knows the two-confirm flow.</li>
          <li><strong>Honor your deals.</strong> Backing out after agreeing in chat is a quick way to ruin your reputation.</li>
        </ul>
      </section>

      <section>
        <h2>Avoiding Scams</h2>
        <p>The two-confirmation window makes most scams impossible, but a few patterns still exist:</p>
        <ul>
          <li>
            <strong>The swap-and-confirm.</strong> A scammer puts in a good item, you ready, then they
            swap it for a fake and try to confirm fast. <strong>Defense:</strong> your ready status
            resets if they change anything, so always re-check before the final confirm.
          </li>
          <li>
            <strong>&quot;Drop trade&quot; requests.</strong> Anyone asking you to drop items on the
            ground instead of using <code>/trade</code> is trying to scam you. Always use the window.
          </li>
          <li>
            <strong>Impersonators.</strong> Check the exact username in the trade window — do not
            trust chat alone.
          </li>
          <li>
            <strong>Too-good-to-be-true offers.</strong> If a deal seems impossibly generous, it
            probably is. Verify the item&apos;s enchant levels in the trade tooltip.
          </li>
        </ul>
        <WikiNote icon="shield">
          <p>
            Staff take scam reports seriously, but the trade window is your first line of defense. If
            a trade feels wrong, cancel it. Report persistent scammers in Discord with screenshots.
          </p>
        </WikiNote>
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
